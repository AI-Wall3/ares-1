/* Classic browser script or worker importScripts(). No network or image inputs.
 * MarsAssetGenerator.generateModuleSprite(spec) accepts an object or JSON string.
 * width/height are grid tiles (1–24); tier is 1–3; seed is a string or number.
 * hull_style: auto, ceramic, metal, industrial; terrain also accepts natural,
 * rocky and paved. roof_detail: auto, minimal, utility, solar.
 * palette: mars, frost, basalt, or overrides such as { accent: "#488d88" }.
 * Palette keys: hull, trim, metal, dark, accent, glass, solar, plant, soil.
 * ports: [{ side: "east", type: "airlock" }] (north/east/south/west,
 * airlock/pipe/path). Optional pixelsPerTile is the diamond width (64–384).
 * Returned anchor is the footprint center at ground level, in image pixels.
 * bounds are the padded raster rectangle in pixels relative to that anchor.
 * The returned canvas is caller-owned. toPNG(sprite) resolves to a PNG Blob.
 *
 * registerBlueprint(objectOrJSON) installs or replaces a recipe in this runtime.
 * getBlueprint(id) returns an editable copy; listArchetypes() lists available IDs.
 * Blueprint: { id, label?, version?, palette?, lighting?, foundation?, ports?, route?, parts }.
 * foundation: "regolith" or "paved"; lighting: { sun: [x,y,z], ambient, direct, shadow }.
 * +x points down-right, +y down-left, +z up. sun points toward the light (z > 0).
 * Part: { id, kind, box: [x,y,width,depth], height, on?, minTier?, variance?,
 *         repeat?: { axis, count, perTier?, gap? }, material?, color?, axis? }.
 * box uses fractions of the buildable footprint, or of the named parent's
 * usable roof when using on. height is in world units before footprint scaling.
 * A scalar height grows with tier; [tier1,tier2,tier3] gives explicit heights.
 * Rounded bodies derive a bounded footprint aspect ratio from the available box.
 * Missing minTier defaults to 1. variance (0–.25) controls geometry jitter.
 * repeat subdivides box; count + perTier * (tier - 1) copies share its area.
 * gap is a fraction of each subdivision. color is a palette key or #rrggbb.
 * Part kinds: hall, dome, cylinder, frame, archive, tank, conveyor, beds,
 * antenna, airlock, radiator, dock, dish, hopper, pad, berm, drill, rover, glazed-bay, manifold.
 * Conveyor axis: "x" or "y" to fix the direction, otherwise follows the longer side.
 * getBlueprint("library") and getBlueprint("compute-core") provide examples.
 * A route blueprint may use parts: [] and route: { style, connections }.
 * Styles: regolith, plates, grating, approach, guidance, tube, cargo.
 * spec.connections overrides the route's sides. All routes meet side midpoints
 * at ground level using the same grid width. Sprite.route describes the layout
 * and supported traffic; see getBlueprint("cargo-route") for a route recipe.
 */
(() => {
  "use strict";

  const PALETTES = {
    mars: {
      hull: "#d9cbbb", trim: "#8d7f72", metal: "#aeb8b7", dark: "#343c40",
      accent: "#5a9993", glass: "#72b4a8", solar: "#263c5b", plant: "#729453", soil: "#a65d42"
    },
    frost: {
      hull: "#d4dce0", trim: "#7e909d", metal: "#9faebd", dark: "#353f52",
      accent: "#bd784f", glass: "#70b7c2", solar: "#26385b", plant: "#779d66", soil: "#944f3b"
    },
    basalt: {
      hull: "#a8a7a4", trim: "#595965", metal: "#929ca5", dark: "#292e37",
      accent: "#da9a51", glass: "#64a89d", solar: "#333c65", plant: "#849952", soil: "#834937"
    }
  };
  const SIDES = ["north", "east", "south", "west"];
  const SIDE_VECTORS = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  const ROUTE_WIDTH = .64;
  const ROUTE_TRAFFIC = {
    regolith: ["rover", "freight"], plates: ["rover", "pedestrian"], grating: ["pedestrian"],
    approach: ["rover", "freight", "landing-service"], guidance: ["rover", "pedestrian"],
    tube: ["pressurized"], cargo: ["freight", "rover"]
  };
  const PORT_TYPES = ["airlock", "pipe", "path"];
  const CACHE_LIMIT = 24;
  const CACHE_PIXELS = 12_000_000;
  const MAX_CANVAS_SIDE = 8192;
  const registry = new Map();
  const cache = new Map();
  let cachedPixels = 0;

  function normalize(input) {
    const spec = typeof input === "string" ? JSON.parse(input) : input;
    if (!spec || typeof spec !== "object" || Array.isArray(spec)) {
      throw new TypeError("Expected a sprite specification object or JSON object.");
    }
    function integer(name, fallback, min, max) {
      const value = spec[name] ?? fallback;
      if (!Number.isInteger(value) || value < min || value > max) {
        throw new RangeError(`${name} must be an integer from ${min} to ${max}.`);
      }
      return value;
    }
    const seed = spec.seed ?? "ARES-1";
    if (typeof seed !== "string" && !Number.isFinite(seed)) {
      throw new TypeError("seed must be a string or finite number.");
    }
    const type = spec.type ?? "habitat";
    if (!registry.has(type)) throw new RangeError(`Unknown type: ${type}.`);
    const blueprint = registry.get(type).blueprint;
    const hullStyles = ["auto", "ceramic", "metal", "industrial"];
    if (type === "terrain") hullStyles.push("natural", "rocky", "paved");
    const palette = normalizePalette(spec.palette, blueprint?.palette);
    return {
      seed: String(seed), type, width: integer("width", 2, 1, 24),
      height: integer("height", 2, 1, 24), tier: integer("tier", 1, 1, 3),
      pixelsPerTile: integer("pixelsPerTile", 224, 64, 384),
      hull_style: choice(spec.hull_style ?? "auto", hullStyles, "hull_style"),
      roof_detail: choice(spec.roof_detail ?? "auto", ["auto", "minimal", "utility", "solar"], "roof_detail"),
      palette, ports: normalizePorts(spec.ports ?? []).map(({ side, type }) => [side, type]),
      ...(blueprint?.route && { connections: normalizeConnections(spec.connections ?? blueprint.route.connections) })
    };
  }

  function choice(value, options, name) {
    if (!options.includes(value)) throw new RangeError(`Unknown ${name}: ${value}.`);
    return value;
  }

  function normalizePalette(value, defaults = PALETTES.mars) {
    if (value == null) return { ...defaults };
    if (typeof value === "string") return { ...PALETTES[choice(value, Object.keys(PALETTES), "palette")] };
    if (typeof value !== "object" || Array.isArray(value)) {
      throw new TypeError("palette must be a preset name or color overrides.");
    }
    const palette = { ...defaults };
    for (const [key, hex] of Object.entries(value)) {
      if (!Object.hasOwn(palette, key) || typeof hex !== "string" || !/^#[0-9a-f]{6}$/i.test(hex)) {
        throw new TypeError(`Invalid palette color for ${key}; use a #rrggbb color.`);
      }
      palette[key] = hex.toLowerCase();
    }
    return palette;
  }

  function normalizePorts(value) {
    if (!Array.isArray(value)) throw new TypeError("ports must be an array.");
    const bySide = new Map();
    for (const port of value) {
      const side = choice(port?.side, SIDES, "port side");
      if (bySide.has(side)) throw new RangeError(`Use one port per side: ${side}.`);
      bySide.set(side, choice(port.type, PORT_TYPES, "port type"));
    }
    return SIDES.filter(side => bySide.has(side)).map(side => ({ side, type: bySide.get(side) }));
  }

  function normalizeConnections(value) {
    if (!Array.isArray(value) || !value.length || value.length > SIDES.length) {
      throw new RangeError("connections must contain one to four grid sides.");
    }
    const selected = new Set(value);
    if (selected.size !== value.length || [...selected].some(side => !SIDES.includes(side))) {
      throw new RangeError("connections must contain distinct north/east/south/west sides.");
    }
    return SIDES.filter(side => selected.has(side));
  }

  function randomFrom(seed) {
    let state = 2166136261;
    for (let i = 0; i < seed.length; i++) {
      state = Math.imul(state ^ seed.charCodeAt(i), 16777619);
    }
    return () => {
      state = (state + 0x6d2b79f5) | 0;
      let value = Math.imul(state ^ (state >>> 15), state | 1);
      value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
      return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
    };
  }

  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const lerp = (a, b, t) => a + (b - a) * t;
  const mix = (a, b, t) => a.map((value, index) => lerp(value, b[index], t));
  const rgb = hex => [1, 3, 5].map(offset => parseInt(hex.slice(offset, offset + 2), 16));
  const color = (base, light = 1, alpha = 1) => {
    const [r, g, b] = base.map(value => clamp(Math.round(value * light), 0, 255));
    return `rgba(${r},${g},${b},${alpha})`;
  };
  const dot = (a, b) => a.reduce((sum, value, index) => sum + value * b[index], 0);
  const unit = vector => vector.map(value => value / Math.hypot(...vector));
  // World X projects southeast, Y southwest, and +Z straight up.
  const VIEW = unit([1, 1, 1]);
  const SUN = unit([-.58, .35, .74]);
  const HALF_LIGHT = unit(SUN.map((value, index) => value + VIEW[index]));
  const TOP = [0, 0, 1];
  const PANEL_WHITE = [247, 234, 211];
  const TAU = 2 * Math.PI;
  const midpoint = (a, b, t = .5) => a.map((value, i) => lerp(value, b[i], t));

  function canvasFor(width, height) {
    if (typeof OffscreenCanvas === "function") return new OffscreenCanvas(width, height);
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    return canvas;
  }

  function rasterContext(canvas) {
    // Use the software raster path to keep antialiasing and compositing stable
    // across independent renders in the same browser.
    return canvas.getContext("2d", { willReadFrequently: true });
  }

  function path(ctx, points, closed = true) {
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    if (closed) ctx.closePath();
  }

  function silhouette(points) {
    const ordered = points.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const cross = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    function half(sequence) {
      const result = [];
      for (const point of sequence) {
        while (result.length > 1 && cross(result.at(-2), result.at(-1), point) <= 0) result.pop();
        result.push(point);
      }
      return result.slice(0, -1);
    }
    return half(ordered).concat(half(ordered.reverse()));
  }

  function textureTile(material, seed) {
    const tile = canvasFor(128, 128);
    const ctx = rasterContext(tile);
    const random = randomFrom(`${seed}/material/${material}`);
    const soil = material === "soil";
    const brush = material === "metal";
    for (let i = 0; i < (soil ? 1600 : 840); i++) {
      const x = random() * 128;
      const y = random() * 128;
      const length = brush ? 3 + random() * 22 : .5 + random() * (soil ? 3.2 : 2.2);
      const thickness = .5 + random() * (soil ? 1.5 : .7);
      const bright = random() > .53;
      const alpha = .012 + random() * (soil ? .23 : .12);
      ctx.fillStyle = bright ? `rgba(255,233,199,${alpha})` : `rgba(29,19,19,${alpha})`;
      ctx.fillRect(x, y, length, thickness);
      if (x + length > 128) ctx.fillRect(x - 128, y, length, thickness);
      if (y + thickness > 128) ctx.fillRect(x, y - 128, length, thickness);
      if (x + length > 128 && y + thickness > 128) ctx.fillRect(x - 128, y - 128, length, thickness);
    }
    return tile;
  }

  class Scene {
    constructor(spec, lighting) {
      this.spec = spec;
      this.u = spec.pixelsPerTile / 2;
      this.colors = Object.fromEntries(Object.entries(spec.palette).map(([key, value]) => [key, rgb(value)]));
      this.random = randomFrom(spec.seed + "/" + spec.type);
      this.sun = lighting ? unit(lighting.sun) : SUN;
      this.halfLight = lighting ? unit(this.sun.map((value, index) => value + VIEW[index])) : HALF_LIGHT;
      this.ambient = lighting?.ambient ?? .61;
      this.direct = lighting?.direct ?? .43;
      this.shadow = lighting?.shadow ?? .29;
      this.batches = [[], []]; // Ground and construction, with shadows composited between them.
      this.batch = 1;
      this.extent = [Infinity, Infinity, -Infinity, -Infinity];
      this.shadows = [];
      this.contacts = [];
      this.patterns = new Map();
    }

    project([x, y, z]) {
      return [(x - y) * this.u, ((x + y) / 2 - z) * this.u];
    }

    measure(points, spread = 0) {
      for (const [x, y] of points) {
        this.extent[0] = Math.min(this.extent[0], x - spread);
        this.extent[1] = Math.min(this.extent[1], y - spread);
        this.extent[2] = Math.max(this.extent[2], x + spread);
        this.extent[3] = Math.max(this.extent[3], y + spread);
      }
    }

    add(draw) {
      this.batches[this.batch].push(draw);
    }

    // Each face is painted through a UV-mapped, seed-generated offscreen tile.
    // Construction is submitted back-to-front. Opaque rings cull their back faces.
    face(vertices, base, normal = TOP, options = {}) {
      const points = vertices.map(point => this.project(point));
      const { material, alpha = 1, join = false, gloss = 0, variation = 0, ao = 0 } = options;
      const light = this.ambient + this.direct * Math.max(0, dot(normal, this.sun)) + .07 * Math.max(0, normal[2]);
      const shine = gloss * Math.pow(Math.max(0, dot(normal, this.halfLight)), 12);
      const lit = light + variation;
      this.measure(points, join ? .8 : 0);
      this.add(ctx => {
        const from = midpoint(points[0], points[1]);
        const to = midpoint(points.at(-1), points.at(-2));
        const gradient = ctx.createLinearGradient(...from, ...to);
        gradient.addColorStop(0, color(mix(base, PANEL_WHITE, shine * .45), lit - ao, alpha));
        gradient.addColorStop(.52, color(mix(base, PANEL_WHITE, shine), lit + .025, alpha));
        gradient.addColorStop(1, color(mix(base, PANEL_WHITE, shine * .6), lit + .065, alpha));
        ctx.beginPath();
        path(ctx, points);
        ctx.fillStyle = gradient;
        ctx.fill();
        if (join) {
          ctx.lineJoin = "round";
          ctx.strokeStyle = gradient;
          ctx.lineWidth = .68;
          ctx.stroke();
        }
        if (!material) return;
        if (!this.patterns.has(material)) {
          this.patterns.set(material, ctx.createPattern(textureTile(material, this.spec.seed), "repeat"));
        }
        const pattern = this.patterns.get(material);
        const [x, y] = points[0];
        const u = points[1].map((value, index) => value - points[0][index]);
        const v = points.at(-1).map((value, index) => value - points[0][index]);
        const size = (a, b) => Math.hypot(...a.map((value, index) => value - b[index]));
        const uScale = .86 / (128 * Math.max(.001, size(vertices[0], vertices[1])));
        const vScale = .86 / (128 * Math.max(.001, size(vertices[0], vertices.at(-1))));
        pattern.setTransform({ a: u[0] * uScale, b: u[1] * uScale, c: v[0] * vScale, d: v[1] * vScale, e: x, f: y });
        ctx.fillStyle = pattern;
        ctx.fill();
      });
    }

    flat(vertices, fill) {
      const points = vertices.map(point => this.project(point));
      this.measure(points);
      this.add(ctx => {
        ctx.beginPath();
        path(ctx, points);
        ctx.fillStyle = fill;
        ctx.fill();
      });
    }

    line(vertices, stroke, thickness) {
      const points = vertices.map(point => this.project(point));
      const width = thickness * this.u;
      this.measure(points, width / 2);
      this.add(ctx => {
        ctx.beginPath();
        path(ctx, points, false);
        ctx.lineJoin = "round";
        ctx.lineCap = "round";
        ctx.strokeStyle = stroke;
        ctx.lineWidth = width;
        ctx.stroke();
      });
    }

    dot(point, rx, ry, fill) {
      const [x, y] = this.project(point);
      this.measure([[x - rx * this.u, y - ry * this.u], [x + rx * this.u, y + ry * this.u]]);
      this.add(ctx => {
        ctx.beginPath();
        ctx.ellipse(x, y, rx * this.u, ry * this.u, 0, 0, TAU);
        ctx.fillStyle = fill;
        ctx.fill();
      });
    }

    cast(vertices, footprint) {
      const shape = silhouette(vertices.map(([x, y, z]) => this.project([
        x - Math.max(0, z) * this.sun[0] / this.sun[2], y - Math.max(0, z) * this.sun[1] / this.sun[2], 0
      ])));
      this.shadows.push(shape);
      this.measure(shape, this.u * .13);
      if (footprint) {
        const contact = footprint.map(([x, y]) => this.project([x, y, 0]));
        this.contacts.push(contact);
        this.measure(contact, this.u * .073);
      }
    }

    paintShadows(ctx, side, top, width, height, shapes, tint, feather, strength) {
      if (!shapes.length) return;
      const mask = canvasFor(width, height);
      const layer = rasterContext(mask);
      layer.translate(-side, -top);
      layer.beginPath();
      for (const shape of shapes) path(layer, shape);
      layer.lineJoin = "round";
      layer.strokeStyle = tint;
      layer.fillStyle = tint;
      for (const [radius, alpha] of [[1, .11], [.73, .16], [.47, .22], [.23, .30]]) {
        layer.globalAlpha = alpha;
        layer.lineWidth = feather * this.u * radius * 2;
        layer.stroke();
      }
      layer.globalAlpha = 1;
      layer.fill();
      ctx.globalAlpha = strength;
      ctx.drawImage(mask, side, top);
      ctx.globalAlpha = 1;
    }

    render() {
      const [minX, minY, maxX, maxY] = this.extent;
      const pad = Math.max(5, Math.ceil(this.u * .045));
      const left = Math.floor(minX) - pad;
      const top = Math.floor(minY) - pad;
      const width = Math.ceil(maxX) + pad - left;
      const height = Math.ceil(maxY) + pad - top;
      if (width > MAX_CANVAS_SIDE || height > MAX_CANVAS_SIDE || width * height > 24_000_000) {
        throw new RangeError("Sprite exceeds the raster limit; lower pixelsPerTile or the footprint.");
      }
      const canvas = canvasFor(width, height);
      const ctx = rasterContext(canvas);
      ctx.translate(-left, -top);
      for (const draw of this.batches[0]) draw(ctx);
      this.paintShadows(ctx, left, top, width, height, this.shadows, "#322326", .13, this.shadow);
      this.paintShadows(ctx, left, top, width, height, this.contacts, "#272025", .073, .49);
      for (const draw of this.batches[1]) draw(ctx);
      const [centerX, centerY] = this.project([this.spec.width / 2, this.spec.height / 2, 0]);
      return {
        canvas, anchorX: centerX - left, anchorY: centerY - top,
        bounds: { x: left - centerX, y: top - centerY, width, height }
      };
    }
  }

  function rect(x0, y0, x1, y1, z) {
    return [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]];
  }

  function chamfer(bounds, z, trim = .09) {
    const [x0, y0, x1, y1] = bounds;
    const d = Math.min(trim, (x1 - x0) * .24, (y1 - y0) * .24);
    return [
      [x0 + d, y0, z], [x1 - d, y0, z], [x1, y0 + d, z], [x1, y1 - d, z],
      [x1 - d, y1, z], [x0 + d, y1, z], [x0, y1 - d, z], [x0, y0 + d, z]
    ];
  }

  const inset = ([x0, y0, x1, y1], amount) => [x0 + amount, y0 + amount, x1 - amount, y1 - amount];

  function ringBand(scene, bottom, top, base, options = {}) {
    for (let i = 0; i < bottom.length; i++) {
      const j = (i + 1) % bottom.length;
      const [a, b, c, d] = [bottom[i], bottom[j], top[j], top[i]];
      const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
      const [tx, ty, tz] = [d[0] - a[0], d[1] - a[1], d[2] - a[2]];
      if (Math.hypot(dx, dy) < 1e-8) continue;
      const normal = unit([dy * tz, -dx * tz, dx * ty - dy * tx]);
      if (dot(normal, VIEW) > .00001) scene.face([a, b, c, d], base, normal, { join: true, ...options });
    }
  }

  function slab(scene, bounds, z, height, base, options = {}) {
    const { bevel = .035, material = "ceramic", shadow = false, corner = .09 } = options;
    const step = Math.min(height * .42, bevel);
    const bottom = chamfer(bounds, z, corner);
    const rim = chamfer(bounds, z + height - step, corner);
    const top = chamfer(inset(bounds, step), z + height, corner * .82);
    ringBand(scene, bottom, rim, base, { material, ao: .10 });
    ringBand(scene, rim, top, base, { material });
    scene.face(top, base, TOP, { material, join: true });
    scene.line(top.slice(3, 7), color(PANEL_WHITE, 1, .33), .007);
    if (shadow) scene.cast([...bottom, ...top], bottom);
    return top;
  }

  function ring(cx, cy, rx, ry, z, count = 48) {
    return Array.from({ length: count }, (_, index) => {
      const angle = TAU * index / count;
      return [cx + Math.cos(angle) * rx, cy + Math.sin(angle) * ry, z];
    });
  }

  function roundBody(scene, cx, cy, rx, ry, profile, base, material = "metal", shadow = false) {
    const rings = profile.map(([z, radius]) => ring(cx, cy, rx * radius, ry * radius, z));
    const gloss = material === "metal" ? .70 : .27;
    for (let i = 1; i < rings.length; i++) {
      ringBand(scene, rings[i - 1], rings[i], base, { material, gloss, ao: i === 1 ? .08 : 0 });
    }
    scene.face(rings.at(-1), base, TOP, { material, gloss, join: true });
    if (shadow) scene.cast(rings.flat(), rings[0]);
    return rings;
  }

  function pipe(scene, points, radius, material = scene.colors.metal) {
    scene.line(points, "#33363b", radius * 2.35);
    scene.line(points, color(material, .67), radius * 1.92);
    scene.line(points.map(([x, y, z]) => [x, y + radius * .18, z + radius * .26]), color(material, .97), radius * 1.11);
    scene.line(points.map(([x, y, z]) => [x, y + radius * .36, z + radius * .43]), color(PANEL_WHITE, 1, .57), radius * .30);
  }

  function solarPanel(scene, x0, y0, x1, y1, z, tilt, columns, rows) {
    const { solar, metal, dark } = scene.colors;
    const heightAt = y => z + tilt * (1 - (y - y0) / (y1 - y0));
    const point = (x, y, delta = 0) => [x, y, heightAt(y) + delta];
    const normal = unit([0, tilt / (y1 - y0), 1]);
    const surface = [point(x0, y0), point(x1, y0), point(x1, y1), point(x0, y1)];
    const under = surface.map(([x, y, height]) => [x, y, height - .035]);
    ringBand(scene, under, surface, metal, { material: "metal" });
    scene.face(surface, metal, normal, { gloss: .36, join: true });
    const rim = Math.min(.024, (x1 - x0) * .09, (y1 - y0) * .09);
    const dx = (x1 - x0 - 2 * rim) / columns;
    const dy = (y1 - y0 - 2 * rim) / rows;
    for (let row = 0; row < rows; row++) {
      for (let column = 0; column < columns; column++) {
        const x = x0 + rim + column * dx;
        const y = y0 + rim + row * dy;
        const sx = x + dx - rim * .34;
        const sy = y + dy - rim * .34;
        const corners = [point(x, y), point(sx, y), point(sx, sy), point(x, sy)];
        const variation = (scene.random() - .5) * .16;
        scene.face(corners, solar, normal, { gloss: .12, variation });
        for (let bus = 1; bus <= 2; bus++) {
          const xx = lerp(x, sx, bus / 3);
          scene.line([point(xx, y), point(xx, sy)], color(metal, 1, .37), .0037);
        }
        scene.line([point(x, lerp(y, sy, .51)), point(sx, lerp(y, sy, .51))], color(metal, .92, .28), .003);
      }
    }
    scene.add(ctx => {
      const corners = surface.map(item => scene.project(item));
      const shine = ctx.createLinearGradient(...corners[0], ...corners[2]);
      shine.addColorStop(.16, "rgba(183,223,255,0)");
      shine.addColorStop(.42, "rgba(183,223,255,.28)");
      shine.addColorStop(.49, "rgba(183,223,255,.12)");
      shine.addColorStop(.8, "rgba(183,223,255,0)");
      ctx.beginPath();
      path(ctx, corners);
      ctx.fillStyle = shine;
      ctx.fill();
    });
    scene.line([surface[3], surface[2], surface[1]], color(PANEL_WHITE, 1, .73), .008);
    scene.line([under[3], under[2], under[1]], color(dark, .83), .009);
    scene.cast([...surface, ...under]);
  }

  function wallDetails(scene, a, b, z, top, accent, variant) {
    const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const count = Math.max(2, Math.ceil(length * 3.6));
    const panelPoint = (t, height) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), height];
    const strip = (from, to, low, high, fill) => scene.flat([
      panelPoint(from, low), panelPoint(to, low), panelPoint(to, high), panelPoint(from, high)
    ], fill);
    const { dark, metal } = scene.colors;
    scene.line([panelPoint(0, z), panelPoint(1, z)], color(dark, .71, .66), .013);
    scene.line([panelPoint(0, top), panelPoint(1, top)], color(PANEL_WHITE, 1, .48), .007);
    for (let i = 0; i < count; i++) {
      const from = (i + .16) / count;
      const to = (i + .84) / count;
      const panelMode = (i + variant) % 4;
      if (i) {
        const seam = i / count;
        scene.line([panelPoint(seam, z), panelPoint(seam, top)], color(dark, .78, .55), .007);
        scene.line([panelPoint(seam + .009 / length, z), panelPoint(seam + .009 / length, top)], color(PANEL_WHITE, 1, .28), .004);
      }
      const low = lerp(z, top, .27);
      const high = lerp(z, top, .72);
      if (panelMode === 0 || panelMode === 3) {
        strip(from, to, high - (top - z) * .18, high, color(dark, .68));
        scene.line([panelPoint(from, high), panelPoint(to, high)], color(metal, 1.05, .80), .006);
        if (panelMode === 0) {
          strip(lerp(from, to, .12), lerp(from, to, .88), low, low + (top - z) * .072, color(accent, 1.04));
        }
      } else if (panelMode === 1) {
        strip(from, to, low, high, color(dark, 1.1, .29));
        for (let slat = 1; slat <= 4; slat++) {
          const height = lerp(low, high, slat / 5);
          scene.line([panelPoint(from, height), panelPoint(to, height)], color(dark, .67, .73), .006);
        }
      } else {
        strip(from + (to - from) * .74, to, low, high, color(accent, .92));
        scene.line([panelPoint(from, low), panelPoint(to, low)], color(PANEL_WHITE, 1, .48), .005);
      }
      for (const t of [from, to]) {
        scene.dot(panelPoint(t, lerp(z, top, .88)), .008, .006, color(dark, .68, .69));
        scene.dot(panelPoint(t, lerp(z, top, .90)), .004, .003, color(PANEL_WHITE, 1, .66));
      }
    }
  }

  function hull(scene, bounds, z, height, accent = scene.colors.accent, appearance) {
    const { hull: shell, trim, metal, dark } = scene.colors;
    const style = scene.spec.hull_style;
    const material = appearance?.material ?? (style === "metal" || style === "industrial" ? "metal" : "ceramic");
    const walls = appearance?.base ?? (style === "industrial" ? mix(metal, trim, .53) : material === "metal" ? metal : shell);
    const corner = style === "industrial" ? .045 : .14;
    const shoulder = appearance
      ? Math.min(.08, height * .23, (bounds[2] - bounds[0]) * .18, (bounds[3] - bounds[1]) * .18)
      : Math.min(.08, height * .23);
    const sill = Math.min(.045, height * .14);
    const base = chamfer(bounds, z, corner);
    const low = chamfer(bounds, z + sill, corner);
    const high = chamfer(bounds, z + height - shoulder, corner);
    const roof = chamfer(inset(bounds, shoulder), z + height, corner * .67);
    ringBand(scene, base, low, dark, { material: "metal" });
    ringBand(scene, low, high, walls, { material, ao: .14, gloss: material === "metal" ? .31 : .10 });
    ringBand(scene, high, roof, walls, { material, gloss: .36 });
    scene.face(roof, walls, TOP, { material, join: true });
    const variant = Math.floor(scene.random() * 4);
    for (const [a, b] of [[2, 3], [4, 5]]) wallDetails(scene, low[a], low[b], low[a][2], high[a][2], accent, variant + a);
    scene.line(roof.slice(2, 7), color(PANEL_WHITE, 1, .73), .009);
    scene.cast([...base, ...roof], base);
    return z + height;
  }

  function foundation(scene, paved = false) {
    const { width, height, tier } = scene.spec;
    const { soil, trim, dark, accent } = scene.colors;
    const endX = width - .055;
    const endY = height - .055;
    const bounds = [.055, .055, endX, endY];
    scene.batch = 0;
    slab(scene, bounds, 0, .075, mix(trim, soil, paved ? .15 : .45), { corner: .15, material: "soil" });
    const deck = inset(bounds, .055);
    const z = .085;
    const top = slab(scene, deck, .075, .010, mix(trim, soil, paved ? .06 : .32), { corner: .105 });
    scene.line([...top, top[0]], color(PANEL_WHITE, 1, .32), .010);
    for (let x = 1; x < width; x++) {
      scene.line([[x, deck[1] + .015, z], [x, deck[3] - .015, z]], color(dark, .71, .38), .006);
    }
    for (let y = 1; y < height; y++) {
      scene.line([[deck[0] + .015, y, z], [deck[2] - .015, y, z]], color(dark, .71, .38), .006);
    }
    for (const [x, y] of [[.19, endY - .10], [endX - .10, .19], [endX - .19, endY - .10]]) {
      scene.dot([x, y, z], .025, .012, color(dark, .72, .77));
      scene.dot([x, y, z + .008], .015, .008, color(accent, 1.35 + tier * .08));
    }
    scene.batch = 1;
    scene.cast(chamfer(bounds, .075, .15), chamfer(bounds, 0, .15));
    return z;
  }

  function roofDetails(scene, bounds, z, mode, tier) {
    const { dark, metal, accent, trim } = scene.colors;
    const [x0, y0, x1, y1] = bounds;
    const w = x1 - x0;
    const h = y1 - y0;
    if (mode === "solar") {
      solarPanel(scene, x0 + .06, y0 + .05, x1 - .05, y1 - .08, z + .03, h * .08,
        Math.max(3, Math.ceil(w * 5)), Math.max(2, Math.ceil(h * 4)));
      return;
    }
    const rails = rect(x0 + .025, y0 + .025, x1 - .025, y1 - .025, z);
    scene.line([...rails, rails[0]], color(dark, .8, .57), .010);
    if (mode === "minimal") return;
    const count = Math.min(tier + 1, Math.max(1, Math.floor(w / .22)));
    const usable = w * .82 / count;
    const y = y0 + h * .16;
    for (let index = 0; index < count; index++) {
      const x = x0 + w * .09 + index * usable;
      const fanWidth = Math.min(usable * .78, .32);
      const fanHeight = Math.min(h * .6, .29);
      const centerX = x + fanWidth / 2;
      const centerY = y + fanHeight / 2;
      const rim = Math.min(fanWidth, fanHeight) * .35;
      slab(scene, [x, y, x + fanWidth, y + fanHeight], z, .065, metal, { material: "metal", corner: .034 });
      scene.face(ring(centerX, centerY, rim, rim, z + .066, 24), dark, TOP);
      for (let fin = -2; fin <= 2; fin++) {
        const dy = fin * rim * .29;
        const dx = Math.sqrt(rim * rim - dy * dy) * .85;
        scene.line([[centerX - dx, centerY + dy, z + .066], [centerX + dx, centerY + dy, z + .066]], color(trim, 1.05), .005);
      }
    }
    if (h > .4 && w > .38) {
      const a = [x0 + w * .1, y1 - .08, z + .02];
      const b = [x1 - w * .12, y1 - .08, z + .02];
      pipe(scene, [a, b], .014, accent);
    }
  }

  function antenna(scene, x, y, z, height, radar = false, appearance) {
    const { dark, metal, accent } = scene.colors;
    if (appearance) {
      const { bounds, base, material } = appearance;
      recipeSlab(scene, bounds, z, Math.min(.058, height * .45), base, material);
    } else {
      slab(scene, [x - .06, y - .06, x + .06, y + .06], z, .058, dark, { corner: .018 });
    }
    const top = z + height;
    const mast = [[x, y, z + (appearance ? Math.min(.04, height * .32) : .04)], [x, y, top]];
    const detail = appearance ? Math.min(1, height / .25, appearance.w / .16, appearance.d / .14) : 1;
    pipe(scene, mast, .014);
    if (radar) {
      const base = [[x - .12 * detail, y + .045 * detail, top - .08 * detail], [x + .12 * detail, y + .045 * detail, top - .08 * detail],
        [x + .13 * detail, y - .035 * detail, top + .06 * detail], [x - .13 * detail, y - .035 * detail, top + .06 * detail]];
      scene.face(base, metal, unit([0, .8, .6]), { material: "metal", gloss: .40 });
      scene.line([...base, base[0]], color(dark, .72), .012);
      scene.line([midpoint(base[0], base[3]), midpoint(base[1], base[2])], color(accent, 1.25), .009);
    } else {
      scene.line([[x - .09 * detail, y, top - .11 * detail], [x + .09 * detail, y, top - .11 * detail]], color(dark, .97), .012);
      scene.line([[x, y - .074 * detail, top - .20 * detail], [x, y + .074 * detail, top - .20 * detail]], color(metal, 1.1), .010);
    }
    scene.dot([x, y, top + .008 * detail], .017, .015, "#f1a566");
    scene.cast([[x - .02 * detail, y, 0], [x + .12 * detail, y - .05 * detail, top + .06 * detail], [x - .12 * detail, y + .05 * detail, top - .08 * detail]]);
  }

  function pressureTank(scene, x, y, rx, ry, z, height, accent, material = "metal", base = scene.colors.metal) {
    const { dark, trim } = scene.colors;
    roundBody(scene, x, y, rx, ry, [[z, .86], [z + height * .14, .86]], dark);
    const profiles = [[0, .76], [.065, .92], [.14, 1], [.74, 1], [.83, .95], [.91, .84], [.965, .65], [1, .34]];
    const rings = roundBody(scene, x, y, rx, ry, profiles.map(([h, r]) => [z + h * height, r]),
      base, material, true);
    const collar = ring(x, y, rx * 1.008, ry * 1.008, z + height * .58);
    const upper = ring(x, y, rx * 1.008, ry * 1.008, z + height * .64);
    ringBand(scene, collar, upper, accent, { gloss: .43 });
    for (const index of [2, 3]) {
      const lip = rings[index].slice(41).concat(rings[index].slice(0, 20));
      scene.line(lip, color(trim, .49, .72), .008);
    }
    roundBody(scene, x, y, rx * .28, ry * .28, [[z + height, 1], [z + height + .04, .79]], dark);
    pipe(scene, [[x, y, z + height + .04], [x, y, z + height + .085],
      [x + rx * .65, y, z + height + .085]], .019);
  }

  function airlock(scene, attach, direction, breadth, length, baseZ, height, appearance) {
    const { dark, hull: shell, accent, metal } = scene.colors;
    const [dx, dy] = direction;
    const point = (along, across, z) => [attach[0] + dx * along - dy * across,
      attach[1] + dy * along + dx * across, z];
    const outward = [dx, dy, 0];
    const rim = (offset, scale) => [
      [-.50, 0], [.50, 0], [.50, .69], [.34, 1], [-.34, 1], [-.50, .69]
    ].map(([u, v]) => point(offset, u * breadth * scale, baseZ + v * height * scale));
    const front = rim(length, 1);
    const back = rim(appearance ? -length * .34 : -.07, .94);
    for (let i = 0; i < front.length; i++) {
      const j = (i + 1) % front.length;
      const edge = front[j].map((value, index) => value - front[i][index]);
      const normal = unit([dy * edge[2], -dx * edge[2], dx * edge[1] - dy * edge[0]].map(value => -value));
      if (dot(normal, VIEW) > 0) {
        scene.face([back[i], back[j], front[j], front[i]], appearance?.base ?? shell, normal, { material: appearance?.material ?? "ceramic", join: true });
      }
    }
    if (dot(outward, VIEW) > 0) {
      scene.face(front, metal, outward, { material: "metal", join: true });
      const door = rim(length + .001, .70).map(([x, y, z]) => [x, y, z + height * .09]);
      scene.face(door, dark, outward, { material: "metal", ao: .13 });
      scene.line(door.slice(2, 6), color(accent, 1.1), .013);
      scene.line([point(length + .002, 0, baseZ + height * .12), point(length + .002, 0, baseZ + height * .73)],
        color(metal, .84, .70), .008);
      for (const sign of [-1, 1]) {
        scene.dot(point(length, sign * breadth * .41, baseZ + height * .59), .011, .010, "#f6be76");
      }
    }
    const rampEnd = length + (appearance ? appearance.w * .17 : .105);
    const rampGround = appearance ? baseZ : .015;
    const ramp = [point(length - .012, -.46 * breadth, baseZ + .012), point(rampEnd, -.51 * breadth, rampGround),
      point(rampEnd, .51 * breadth, rampGround), point(length - .012, .46 * breadth, baseZ + .012)];
    scene.face(ramp, metal, TOP, { material: "metal" });
    for (let i = 1; i < 5; i++) {
      scene.line([midpoint(ramp[0], ramp[1], i / 5), midpoint(ramp[3], ramp[2], i / 5)], color(dark, .86, .62), .006);
    }
    scene.cast(front.concat(back, ramp));
  }

  function ports(scene, bounds, base, requests, lateralOffset = 0) {
    const { accent, trim, dark } = scene.colors;
    const [x0, y0, x1, y1] = bounds;
    const w = scene.spec.width;
    const h = scene.spec.height;
    const x = (x0 + x1) / 2;
    const y = (y0 + y1) / 2;
    const sites = {
      north: [[x, y0], [0, -1], [w / 2 + lateralOffset, 0]], east: [[x1, y], [1, 0], [w, h / 2 + lateralOffset]],
      south: [[x, y1], [0, 1], [w / 2 + lateralOffset, h]], west: [[x0, y], [-1, 0], [0, h / 2 + lateralOffset]]
    };
    for (const [side, type] of requests) {
      const [at, [dx, dy], edge] = sites[side];
      const lateral = (point, across, z) => [point[0] - dy * across, point[1] + dx * across, z];
      if (type === "airlock") {
        airlock(scene, at, [dx, dy], .27, .19, base, .29);
      } else if (type === "pipe") {
        for (const offset of [-.047, .047]) {
          const start = lateral(at, offset, base + .14);
          const elbow = lateral(edge, offset, .095);
          const end = [elbow[0] + dx * .17, elbow[1] + dy * .17, elbow[2]];
          const middle = [lerp(start[0], elbow[0], .43), lerp(start[1], elbow[1], .43), elbow[2]];
          pipe(scene, [start, middle, elbow, end], .027);
          pipe(scene, [midpoint(elbow, end, .70), midpoint(elbow, end, .83)], .036, accent);
          scene.cast([start, [middle[0] - .04, middle[1], middle[2]], end, [end[0], end[1] + .035, end[2]]]);
        }
      } else {
        const finish = [edge[0] + dx * .17, edge[1] + dy * .17];
        const pointList = sign => [lateral(at, sign * .14, base + .005), lateral(edge, sign * .14, .061),
          lateral(finish, sign * .14, .06)];
        const a = pointList(-1);
        const b = pointList(1);
        scene.face([a[0], a[1], b[1], b[0]], trim, TOP, { material: "ceramic" });
        scene.face([a[1], a[2], b[2], b[1]], trim, TOP, { material: "ceramic" });
        scene.line(a, color(dark, .81), .018);
        scene.line(b, color(PANEL_WHITE, 1, .77), .012);
        for (const t of [.28, .58, .88]) {
          scene.line([midpoint(a[1], a[2], t), midpoint(b[1], b[2], t)], color(accent, 1.05), .012);
        }
      }
    }
  }

  function habitat(scene, b, z, scale) {
    const { tier } = scene.spec;
    const { hull: shell, accent, dark, trim, metal, glass } = scene.colors;
    const [x0, y0, x1, y1] = b;
    const w = x1 - x0;
    const h = y1 - y0;
    const cx = (x0 + x1) / 2;
    const cy = (y0 + y1) / 2;
    const rx = w * .47;
    const ry = h * .46;
    const style = scene.spec.hull_style;
    const base = style === "industrial" ? mix(metal, trim, .49) : style === "metal" ? metal : shell;
    const material = style === "industrial" || style === "metal" ? "metal" : "ceramic";
    roundBody(scene, cx, cy, rx * 1.035, ry * 1.035, [[z, .95], [z + .09, 1], [z + .13, .96]], dark);
    const sill = z + .11;
    const spring = sill + .29 * scale;
    const rings = roundBody(scene, cx, cy, rx, ry, [[sill, .94], [sill + .04, 1], [spring, 1]],
      base, material, true);
    const front = rings[2];
    const windowZ = lerp(sill, spring, .42);
    const lenses = ring(cx, cy, rx * 1.007, ry * 1.007, windowZ);
    const rail = ring(cx, cy, rx * 1.008, ry * 1.008, windowZ - .045 * scale);
    const windowCount = Math.min(16, Math.max(5, Math.round((w + h) * 1.9)));
    for (let pane = 0; pane < windowCount; pane++) {
      const start = Math.floor(47 + pane * 23 / windowCount) % 48;
      const end = Math.floor(47 + (pane + .76) * 23 / windowCount) % 48;
      if (start === end) continue;
      const a = lenses[start], c = lenses[end];
      const frame = unit([(a[0] + c[0]) / 2 - cx, (a[1] + c[1]) / 2 - cy, 0]);
      const high = point => [point[0], point[1], point[2] + .082 * scale];
      scene.face([a, c, high(c), high(a)], dark, frame, { join: true });
      scene.line([high(a), high(c)], color(glass, 1.21), .010);
      scene.line([rail[start], rail[end]], color(accent, .99), .020);
    }
    const roofMode = scene.spec.roof_detail;
    const vault = (.41 + tier * .08) * scale;
    const capProfile = [[spring, 1], [spring + vault * .11, 1.018], [spring + vault * .28, .975],
      [spring + vault * .52, .88], [spring + vault * .73, .74], [spring + vault * .91, .54],
      [spring + vault, .29]];
    const cap = roundBody(scene, cx, cy, rx, ry, capProfile, base, material, true);
    const ribOffset = Math.floor(scene.random() * 4);
    for (let index = ribOffset; index < front.length; index += 6) {
      const [dx, dy] = [front[index][0] - cx, front[index][1] - cy];
      const visible = cap.map(row => row[index]).filter((_, i) => {
        const vertical = i < 2 ? 0 : (1 - capProfile[i][1]) * Math.min(rx, ry) / vault;
        return dx / rx + dy / ry + vertical > .08;
      });
      if (visible.length < 2) continue;
      scene.line(visible, color(trim, .66, .70), .011);
      scene.line(visible.map(([x, y, zz]) => [x + .006, y, zz + .006]), color(PANEL_WHITE, 1, .53), .006);
    }
    const top = spring + vault;
    const r = roofMode === "minimal" ? .18 : .27;
    roundBody(scene, cx, cy, rx * r, ry * r, [[top, .97], [top + .043, 1], [top + .065, .79]], trim);
    roundBody(scene, cx, cy, rx * r * .73, ry * r * .73, [[top + .065, 1], [top + .078, .86]],
      roofMode === "solar" ? scene.colors.solar : glass, "ceramic");
    if (roofMode === "utility" || (roofMode === "auto" && tier > 1)) {
      antenna(scene, cx + rx * .22, cy - ry * .12, top + .075, .26 * scale, tier === 3);
    }
    if (roofMode === "solar") {
      const deckX = Math.min(.17, rx * .37);
      const deckY = Math.min(.14, ry * .38);
      solarPanel(scene, cx - deckX, cy - deckY, cx + deckX, cy + deckY, top + .080, .045, 3, 2);
    }
    return [cx - rx * .94, cy - ry * .94, cx + rx * .94, cy + ry * .94];
  }

  function cropRows(scene, bounds, z, tier) {
    const { dark, trim, soil, plant } = scene.colors;
    const [x0, y0, x1, y1] = bounds;
    const w = x1 - x0, h = y1 - y0;
    const rows = Math.max(2, Math.ceil(h * 3 + tier - 1));
    const dy = h / rows;
    const count = Math.max(4, Math.ceil(w * 12));
    for (let row = 0; row < rows; row++) {
      const y = y0 + (row + .18) * dy;
      const yEnd = y + dy * .61;
      scene.face(rect(x0, y, x1, yEnd, z), mix(soil, dark, .43), TOP, { material: "soil" });
      scene.line([[x0, yEnd, z], [x1, yEnd, z]], color(trim, .92), .010);
      for (let i = 0; i < count; i++) {
        const x = x0 + (i + .26 + scene.random() * .46) * w / count;
        const yy = lerp(y, yEnd, .35 + scene.random() * .3);
        const radius = Math.min(.07, w / count * .64, dy * .31);
        scene.dot([x, yy, z + .012], radius * 1.27, radius * .57, color(dark, .57, .71));
        const base = mix(plant, [168, 177, 93], scene.random() * .43);
        for (let leaf = 0; leaf < 3; leaf++) {
          const shift = leaf - 1;
          scene.dot([x + shift * radius * .36, yy + radius * .19 * shift, z + .028 + scene.random() * .022],
            radius * (.73 + scene.random() * .43), radius * .42, color(base, .79 + scene.random() * .39));
        }
      }
    }
  }

  function greenhouse(scene, b, z, scale, profile) {
    const { tier, roof_detail, hull_style } = scene.spec;
    const { hull: shell, trim, glass, accent, dark, metal } = scene.colors;
    const [x0, y0, x1, y1] = b;
    const w = x1 - x0, h = y1 - y0;
    const cy = (y0 + y1) / 2;
    const frame = hull_style === "metal" ? metal : hull_style === "industrial" ? trim : shell;
    const baseHeight = profile ? profile * .16 : .14;
    const deck = z + baseHeight;
    const rise = profile ? profile * .73 : (.47 + .07 * tier) * scale;
    const spring = deck + (profile ? profile * .11 : .08);
    const segments = 24;
    const arch = (x, i) => {
      const angle = Math.PI * i / segments;
      return [x, cy - h * .49 * Math.cos(angle), spring + rise * Math.sin(angle)];
    };
    const end = x => Array.from({ length: segments + 1 }, (_, i) => arch(x, i));
    const sash = (a, b) => {
      scene.line([a, b], color(dark, .69, .64), .015);
      scene.line([a, b], color(frame, 1.11, .81), .007);
    };
    slab(scene, b, z, baseHeight, trim, { shadow: true });
    const rear = end(x0);
    const front = end(x1);
    scene.face(rear, mix(glass, dark, .59), [-1, 0, 0], { alpha: .68 });
    scene.line(rear, color(frame, .83), .024);
    cropRows(scene, [x0 + w * .035, y0 + h * .10, x1 - w * .035, y1 - h * .10], deck + .006, tier);
    const ribs = Math.max(3, Math.ceil(w * 3.0) + tier - 1);
    // The far glazing is painted before the near glazing within each arch.
    for (let i = 0; i < segments; i++) {
      const angle = Math.PI * (i + .5) / segments;
      const normal = unit([0, -Math.cos(angle) / (h * .49), Math.sin(angle) / rise]);
      for (let section = 0; section < ribs; section++) {
        const left = lerp(x0, x1, section / ribs);
        const right = lerp(x0, x1, (section + 1) / ribs);
        const reflection = .16 + .32 * Math.pow(Math.max(0, dot(normal, scene.halfLight)), 11);
        const tint = mix(glass, PANEL_WHITE, reflection + (scene.random() - .5) * .10);
        scene.face([arch(left, i), arch(right, i), arch(right, i + 1), arch(left, i + 1)], tint,
          normal, { alpha: .16 + reflection * .43, gloss: .23 });
      }
    }
    scene.face(front, mix(glass, dark, .44), [1, 0, 0], { alpha: .39, gloss: .31 });
    for (const step of [4, 8, 12, 16, 20]) sash(arch(x0, step), arch(x1, step));
    for (let i = 1; i <= ribs; i++) {
      const x = lerp(x0, x1, i / ribs);
      const hoop = end(x);
      scene.line(hoop, color(dark, .83, .80), i === ribs ? .027 : .018);
      scene.line(hoop, color(frame, 1.15, .92), i === ribs ? .017 : .010);
    }
    for (let i = 1; i <= 3; i++) {
      const y = lerp(y0, y1, i / 4);
      const angle = Math.acos(clamp((cy - y) / (h * .49), -1, 1));
      sash([x1, y, deck], [x1, y, spring + rise * Math.sin(angle)]);
    }
    scene.line([[x0, y1, deck + .04], [x1, y1, deck + .04]], color(accent, .99), .027);
    scene.cast([...rear, ...front]);
    if (roof_detail === "solar") {
      solarPanel(scene, x0 + w * .11, y0 + h * .41, x0 + w * .44, y0 + h * .58,
        spring + rise + .008, .028, Math.max(2, Math.ceil(w * 1.8)), 2);
    } else if (roof_detail === "utility" || (roof_detail === "auto" && tier === 3)) {
      const x = x0 + w * .16;
      pipe(scene, [[x, cy, spring + rise], [x, cy, spring + rise + .09],
        [x + w * .25, cy, spring + rise + .09]], .025, frame);
    }
    return b;
  }

  function refinery(scene, bounds, z, scale) {
    const { tier, roof_detail } = scene.spec;
    const { accent, metal, dark, trim } = scene.colors;
    const [x0, y0, x1, y1] = bounds;
    const w = x1 - x0, h = y1 - y0;
    const station = [x0, y0, x0 + w * .54, y0 + h * .49];
    const stationTop = hull(scene, station, z, (.38 + tier * .075) * scale);
    const roof = inset(station, .075);
    roofDetails(scene, roof, stationTop, roof_detail, tier);
    if (roof_detail !== "minimal" && tier > 1) {
      const x = x0 + w * .445, y = y0 + h * .34;
      const chimney = stationTop + .26 * scale;
      roundBody(scene, x, y, .038, .038, [[stationTop, 1.2], [stationTop + .06, 1], [chimney, 1]], metal);
      roundBody(scene, x, y, .048, .048, [[chimney, 1], [chimney + .035, 1]], trim);
      scene.dot([x, y, chimney + .036], .027, .015, color(dark, .74));
      scene.cast([[x - .04, y, stationTop], [x + .04, y, chimney], [x, y - .04, chimney]]);
    }
    const manifoldY = y0 + h * .63;
    const manifoldHeight = z + .15;
    const cy = y0 + h * .33;
    const count = tier + 1 + Math.min(4, Math.floor(w / 1.7));
    const tankRange = w * .91;
    const pitch = tankRange / count;
    const radius = Math.min(pitch * .39, h * .16, .38);
    const tanks = Array.from({ length: count }, (_, i) => ({
      x: x0 + w * .04 + (i + .5) * pitch,
      y: i < Math.ceil(count / 2) ? y0 + h * .82 : cy,
      height: (.45 + .12 * tier + scene.random() * .16) * scale
    })).sort((a, b) => a.x + a.y - b.x - b.y);
    const header = [[x0 + w * .13, y0 + h * .46, z + .25], [x0 + w * .13, manifoldY, manifoldHeight],
      [x1 - w * .05, manifoldY, manifoldHeight]];
    pipe(scene, header, .028, metal);
    for (const tank of tanks) {
      const manifold = [tank.x, manifoldY, manifoldHeight];
      const feed = [tank.x, tank.y, manifoldHeight];
      if (tank.y > manifoldY) pipe(scene, [manifold, feed], .024, trim);
      pressureTank(scene, tank.x, tank.y, radius, Math.min(radius * 1.04, h * .16), z, tank.height, accent);
      if (tank.y < manifoldY) {
        pipe(scene, [[tank.x, tank.y + radius * .72, z + tank.height * .32], feed, manifold], .024, metal);
      }
    }
    for (const t of [.18, .56, .87]) {
      const point = midpoint(header[1], header[2], t);
      pipe(scene, [point, [point[0] + .044, point[1], point[2]]], .040, accent);
    }
    return bounds;
  }

  function solarFarm(scene, bounds, z, scale) {
    const { tier, roof_detail, hull_style } = scene.spec;
    const { dark, accent, metal, trim } = scene.colors;
    const [x0, y0, x1, y1] = bounds;
    const w = x1 - x0, h = y1 - y0;
    const across = Math.min(8, Math.max(1, Math.ceil(w / 1.55)));
    const rows = Math.min(12, Math.max(1, Math.floor(h / .75) + tier - 1 - (h < 1 ? 1 : 0)));
    const rowDepth = h * .85 / rows;
    const bayWidth = w / across;
    const pitch = h / rows;
    const bracket = hull_style === "ceramic" ? trim : metal;
    for (let row = 0; row < rows; row++) {
      const y = y0 + (row + .07) * pitch;
      const rise = Math.min(rowDepth * .34, .29 * scale);
      const lower = z + Math.min(.18 * scale, rowDepth * .47);
      for (let col = 0; col < across; col++) {
        const x = x0 + (col + .035) * bayWidth;
        const end = x + bayWidth * .9;
        for (const t of [.18, .83]) {
          const leg = lerp(x, end, t);
          const legY = y + rowDepth * .63;
          slab(scene, [leg - .037, legY - .046, leg + .037, legY + .046], z, .035, dark,
            { material: "metal", corner: .016 });
          pipe(scene, [[leg, legY, z + .026], [leg, legY, lower + rise * .37]], .019, bracket);
        }
        const columns = Math.max(4, Math.ceil(bayWidth * 6.5));
        const cells = Math.max(2, Math.ceil(rowDepth * 5.5));
        solarPanel(scene, x, y, end, y + rowDepth, lower, rise, columns, cells);
      }
    }
    if (roof_detail !== "minimal") {
      const rackWidth = Math.min(w * .30, .35);
      const rackDepth = Math.min(h * .18, .19);
      const endX = x1 - w * .045;
      const endY = y1 + Math.min(.10, pitch * .20);
      const rack = [endX - rackWidth, endY - rackDepth, endX, endY];
      const top = slab(scene, rack, z, .13, dark, { material: "metal", shadow: true, corner: .029 });
      scene.line([top[0], top[1]], color(accent, 1.27), .020);
      if (roof_detail === "utility" || (roof_detail === "auto" && tier === 3)) {
        antenna(scene, endX - rackWidth * .36, endY - rackDepth * .48, z + .13, .24 * scale);
      }
    }
    return bounds;
  }

  function gantry(scene, bounds, z, scale) {
    const { accent, metal, dark } = scene.colors;
    const [x0, y0, x1, y1] = bounds;
    const y = (y0 + y1) / 2;
    const height = z + .54 * scale;
    const warning = mix(accent, [224, 151, 72], .81);
    const post = Math.min(.035, (x1 - x0) * .13);
    for (const x of [x0 + post, x1 - post]) {
      slab(scene, [x - post * 1.6, y - .055, x + post * 1.6, y + .055], z, .035, dark,
        { material: "metal", corner: .018 });
      slab(scene, [x - post / 2, y - .026, x + post / 2, y + .026], z + .03, height - z - .03,
        warning, { material: "metal", bevel: .012, corner: .009, shadow: true });
    }
    const beam = slab(scene, [x0, y - .039, x1, y + .039], height, .069, warning,
      { material: "metal", bevel: .012, corner: .012, shadow: true });
    const stripes = Math.max(3, Math.ceil((x1 - x0) * 14));
    for (let i = 0; i < stripes; i++) {
      const a = lerp(x0, x1, (i + .25) / stripes);
      const b = lerp(x0, x1, (i + .65) / stripes);
      scene.line([[a, y + .04, height + .012], [b, y + .04, height + .052]], color(dark, .76, .81), .012);
    }
    const trolley = lerp(x0, x1, .33 + scene.random() * .34);
    slab(scene, [trolley - .047, y - .048, trolley + .047, y + .048], beam[0][2], .049, dark,
      { material: "metal", corner: .014 });
    const drops = .22 + scene.random() * .16;
    scene.line([[trolley, y + .045, height + .01], [trolley, y + .045, height - drops]], color(dark, .82), .008);
    pipe(scene, [[trolley, y + .045, height - drops], [trolley, y + .045, height - drops - .050],
      [trolley + .045, y + .045, height - drops - .050], [trolley + .054, y + .045, height - drops - .025]],
      .012, metal);
  }

  function workshop(scene, bounds, z, scale) {
    const { tier, roof_detail } = scene.spec;
    const { trim, dark, accent, metal } = scene.colors;
    const [x0, y0, x1, y1] = bounds;
    const w = x1 - x0, h = y1 - y0;
    const hall = [x0, y0, x1, y0 + h * .68];
    const top = hull(scene, hall, z, (.54 + tier * .11) * scale, mix(accent, [216, 133, 66], .56));
    const roof = inset(hall, .086);
    const skylight = [lerp(roof[0], roof[2], .12), lerp(roof[1], roof[3], .43),
      lerp(roof[0], roof[2], .88), lerp(roof[1], roof[3], .77)];
    if (roof_detail !== "solar") {
      const spine = slab(scene, skylight, top, .075 * scale, trim, { material: "metal", corner: .036 });
      scene.face(rect(...inset(skylight, .025), spine[0][2]),
        mix(dark, scene.colors.solar, .44), TOP, { gloss: .61 });
      const bays = Math.max(3, Math.ceil(w * 4));
      for (let i = 1; i < bays; i++) {
        const x = lerp(skylight[0], skylight[2], i / bays);
        scene.line([[x, skylight[1], spine[0][2]], [x, skylight[3], spine[0][2]]], color(metal, 1.03), .011);
      }
      if (roof_detail === "utility" || (roof_detail === "auto" && tier > 1)) {
        const equipment = [roof[0], roof[1], roof[2], lerp(roof[1], roof[3], .39)];
        if (equipment[3] - equipment[1] >= .085) roofDetails(scene, equipment, top, "utility", tier);
      }
    } else {
      roofDetails(scene, roof, top, roof_detail, tier);
    }
    const bay = x0 + w * .64;
    const mouth = .25 * scale;
    const y = hall[3] + .002;
    const door = [[bay - mouth / 2, y, z + .026], [bay + mouth / 2, y, z + .026],
      [bay + mouth / 2, y, top - .12], [bay - mouth / 2, y, top - .12]];
    scene.face(door, dark, [0, 1, 0], { material: "metal", ao: .13 });
    for (let i = 1; i < 12; i++) {
      scene.line([midpoint(door[0], door[3], i / 12), midpoint(door[1], door[2], i / 12)], color(metal, .82, .52), .006);
    }
    scene.line([...door, door[0]], color(trim, .80), .020);
    if (!scene.spec.ports.some(([side]) => side === "south")) {
      airlock(scene, [x0 + w * .25, hall[3]], [0, 1], Math.min(.26 * scale, w * .32), .12, z, .30 * scale);
    }
    gantry(scene, [x0 + w * .40, y0 + h * .86, x1 - w * .045, y1], z, scale);
    return hall;
  }

  function commandCenter(scene, bounds, z, scale) {
    const { tier, roof_detail } = scene.spec;
    const { accent, dark, trim, hull: shell, glass } = scene.colors;
    const [x0, y0, x1, y1] = bounds;
    const w = x1 - x0, h = y1 - y0;
    const top = hull(scene, bounds, z, (.37 + .095 * tier) * scale);
    const pod = [x0 + w * .15, y0 + h * .14, x0 + w * .86, y0 + h * .63];
    const podTop = slab(scene, pod, top, (.14 + tier * .027) * scale, mix(shell, accent, .32),
      { corner: .08, shadow: true });
    const upper = podTop[0][2];
    const viewport = (from, to, z0, z1) => [
      [from, pod[3] + .001, z0], [to, pod[3] + .001, z0],
      [to, pod[3] + .001, z1], [from, pod[3] + .001, z1]
    ];
    const count = Math.max(3, Math.ceil(w * 4));
    for (let i = 0; i < count; i++) {
      const left = lerp(pod[0], pod[2], (i + .23) / count);
      const right = lerp(pod[0], pod[2], (i + .89) / count);
      const pane = viewport(left, right, top + .022, upper - .048);
      scene.face(pane, mix(dark, glass, .36 + scene.random() * .18), [0, 1, 0], { gloss: .61 });
      scene.line(pane.slice(2, 4), color(glass, 1.20, .87), .008);
    }
    const store = [x0 + w * .22, y0 + h * .72, x1 - w * .14, y1 - h * .12];
    if (h > .64 && roof_detail !== "minimal") {
      const lid = slab(scene, store, top, .045, trim, { material: "metal", corner: .034 });
      const [a, b, c, d] = store;
      for (let i = 1; i < 5; i++) {
        const y = lerp(b, d, i / 5);
        scene.line([[a + .027, y, lid[0][2]], [c - .027, y, lid[0][2]]], color(dark, .87), .006);
      }
    }
    if (roof_detail === "solar") {
      solarPanel(scene, lerp(pod[0], pod[2], .39), lerp(pod[1], pod[3], .15),
        lerp(pod[0], pod[2], .92), lerp(pod[1], pod[3], .80), upper + .018, .04, 4, 3);
    }
    antenna(scene, lerp(pod[0], pod[2], .25), lerp(pod[1], pod[3], .45),
      upper, (.27 + tier * .10) * scale, tier >= 2);
    if (roof_detail === "utility" || (roof_detail === "auto" && tier === 3)) {
      antenna(scene, lerp(pod[0], pod[2], .79), lerp(pod[1], pod[3], .59), upper, .28 * scale);
    }
    return bounds;
  }

  function terrain(scene) {
    const { width: w, height: h, tier, hull_style, roof_detail } = scene.spec;
    const { soil, dark, trim, accent } = scene.colors;
    const paving = hull_style === "paved" || hull_style === "metal" || roof_detail === "utility";
    const rocky = hull_style === "rocky" || hull_style === "industrial";
    const outline = chamfer([0, 0, w, h], 0, .065);
    const atHeight = z => outline.map(([x, y]) => [x, y, z]);
    const top = mix(soil, trim, paving ? .69 : .07);
    scene.batch = 0;
    ringBand(scene, atHeight(-.16), atHeight(-.11), mix(soil, dark, .46), { material: "soil" });
    ringBand(scene, atHeight(-.11), atHeight(-.046), mix(soil, dark, .20), { material: "soil" });
    ringBand(scene, atHeight(-.046), outline, mix(soil, trim, .24), { material: "soil" });
    scene.face(outline, top, TOP, { material: paving ? "ceramic" : "soil", join: true });
    if (paving) {
      const thickness = .010 + tier * .002;
      for (let x = 1; x < w; x++) scene.line([[x, .018, 0], [x, h - .018, 0]], color(dark, .8, .55), thickness);
      for (let y = 1; y < h; y++) scene.line([[.018, y, 0], [w - .018, y, 0]], color(dark, .8, .55), thickness);
      for (const y of [.095, h - .095]) {
        for (let x = .17; x < w - .15; x += .34) {
          scene.line([[x, y, 0], [Math.min(w - .11, x + .15), y, 0]], color(accent, 1.17, .81), .023);
        }
      }
    } else {
      const ground = outline.map(p => scene.project(p));
      const wear = Math.min(450, Math.ceil(w * h * (7 + tier * 2)));
      const strokes = Array.from({ length: wear }, () => {
        const x = scene.random() * w, y = scene.random() * h;
        const run = .09 + scene.random() * .53;
        return { points: [[x, y, 0], [x + run, y + run * .25, 0], [x + run * 1.22, y + run * .38, 0]],
          opacity: .06 + scene.random() * .21 };
      });
      scene.add(ctx => {
        ctx.save();
        ctx.beginPath();
        path(ctx, ground);
        ctx.clip();
        for (const { points, opacity } of strokes) {
          ctx.beginPath();
          path(ctx, points.map(p => scene.project(p)), false);
          ctx.lineCap = "round";
          ctx.lineWidth = .016 * scene.u;
          ctx.strokeStyle = color(soil, .59, opacity);
          ctx.stroke();
          ctx.translate(0, -.010 * scene.u);
          ctx.strokeStyle = color(PANEL_WHITE, 1, opacity * .55);
          ctx.stroke();
          ctx.translate(0, .010 * scene.u);
        }
        ctx.restore();
      });
      const craterCount = Math.min(12, Math.floor(w * h * (rocky ? .52 : .25)) + (tier - 1));
      for (let i = 0; i < craterCount; i++) {
        const radius = .095 + scene.random() * .20;
        const x = lerp(radius + .055, w - radius - .055, scene.random());
        const y = lerp(radius + .055, h - radius - .055, scene.random());
        const rim = ring(x, y, radius, radius * .86, 0, 44);
        const inner = ring(x, y, radius * .89, radius * .76, 0, 44);
        scene.flat(rim, color(soil, 1.32, .70));
        scene.face(inner, mix(soil, dark, .22), TOP, { material: "soil", ao: .24 });
        scene.line(rim.slice(18, 36), color(soil, .56, .66), .018);
        scene.line(inner.slice(40).concat(inner.slice(0, 16)), color(soil, 1.32, .76), .014);
      }
    }
    scene.batch = 1;
    if (!paving) {
      const rocks = [];
      const rockCount = Math.min(830, Math.ceil(w * h * (rocky ? 20 : 8) * (.65 + tier * .27)));
      for (let i = 0; i < rockCount; i++) {
        const radius = .017 + scene.random() ** 3 * (rocky ? .13 : .077);
        rocks.push([lerp(.13 + radius, w - .13 - radius, scene.random()),
          lerp(.13 + radius, h - .13 - radius, scene.random()), radius]);
      }
      rocks.sort((a, b) => a[0] + a[1] - b[0] - b[1]);
      for (const [x, y, size] of rocks) {
        const base = mix(soil, trim, .28 + scene.random() * .44);
        const low = ring(x, y, size, size * .73, 0, 6);
        const high = ring(x - size * .13, y + size * .15, size * .54, size * .43, size * .68, 6);
        scene.dot([x + size * .6, y - size * .3, 0], size * 1.24, size * .49, color(dark, .58, .18));
        ringBand(scene, low, high, base);
        scene.face(high, base, TOP, { join: true, variation: .05 });
      }
    }
    ports(scene, [0, 0, w, h], 0, scene.spec.ports);
  }


  const recipeParts = {
    hall(scene, part) {
      hull(scene, part.bounds, part.z, part.height, scene.colors.accent, part);
    },
    dome(scene, part) {
      const { x, y, w, d, z, height, base, material } = part;
      const profile = [[z, .86], [z + height * .14, 1]];
      for (let i = 0; i <= 12; i++) {
        const angle = i / 12 * Math.acos(.18);
        profile.push([z + height * (.26 + .74 * Math.sin(angle) / Math.sqrt(1 - .18 ** 2)), Math.cos(angle)]);
      }
      const rings = roundBody(scene, x, y, w / 2, d / 2, profile, base, material, true);
      const visibleArc = points => points.slice(0, 13);
      for (const index of [2, 6, 10]) {
        scene.line(visibleArc(rings[index]), color(scene.colors.dark, .83, .57), .008);
      }
      for (const index of [0, 6, 12]) {
        scene.line(rings.slice(2).map(ring => ring[index]), color(PANEL_WHITE, 1, .58), .009);
      }
      ringBand(scene, ring(x, y, w * .502, d * .502, z + height * .16),
        ring(x, y, w * .502, d * .502, z + height * .24), scene.colors.accent, { gloss: .32 });
    },
    cylinder(scene, part) {
      const { x, y, w, d, z, height, base, material } = part;
      const profile = [[0, .89], [.12, 1], [.75, 1], [.89, .97], [1, .82]];
      roundBody(scene, x, y, w / 2, d / 2, profile.map(([level, radius]) => [z + height * level, radius]),
        base, material, true);
      for (const level of [.18, .61]) {
        ringBand(scene, ring(x, y, w * .504, d * .504, z + height * level),
          ring(x, y, w * .504, d * .504, z + height * (level + .075)),
          scene.colors.accent, { gloss: .43 });
      }
    },
    frame(scene, part) {
      const { bounds, w, d, z, height, base, material } = part;
      const [x0, y0, x1, y1] = bounds;
      const beam = Math.min(.075, w * .19, d * .19);
      const roofZ = z + height * .84;
      for (const y of [y0, y1 - beam]) {
        const near = y > y0;
        pipe(scene, [[x0 + beam / 2, y + beam / 2, z + height * .32],
          [x1 - beam / 2, y + beam / 2, roofZ]], beam * .17, near ? scene.colors.accent : base);
        for (const x of [x0, x1 - beam]) {
          recipeSlab(scene, [x, y, x + beam, y + beam], z, roofZ - z, base, material);
        }
      }
      recipeSlab(scene, bounds, roofZ, height * .16, base, material);
    },
    archive(scene, part) {
      const { bounds, w, d, z, height, base, material } = part;
      const { dark, accent, metal } = scene.colors;
      recipeSlab(scene, bounds, z, height * .16, metal, "metal");
      const [x0, y0, x1, y1] = inset(bounds, Math.min(w, d) * .057);
      const bottom = z + height * .16;
      recipeSlab(scene, [x0, y0, x1, y1], bottom, height * .84, base, material);
      const slots = clamp(Math.round((y1 - y0) * 7), 2, 8);
      for (let i = 0; i < slots; i++) {
        const row = (y1 - y0) / slots;
        const from = y0 + (i + .13) * row, to = y0 + (i + .87) * row;
        const lo = bottom + height * .15, hi = bottom + height * .56;
        scene.face([[x1, from, lo], [x1, to, lo], [x1, to, hi], [x1, from, hi]],
          dark, [1, 0, 0], { material: "metal", ao: .13 });
        for (const level of [.26, .40]) {
          const railZ = bottom + height * level;
          scene.line([[x1, from + row * .09, railZ], [x1, to - row * .12, railZ]],
            color(accent, i % 2 ? 1.22 : .9), Math.min(.012, row * .16, height * .08));
        }
      }
      scene.line([[x0 + w * .19, y0 + d * .15, z + height], [x0 + w * .19, y1 - d * .15, z + height]],
        color(accent, 1.15), Math.min(.025, w * .11));
    },
    tank(scene, part) {
      const { x, y, w, d, z, height, base, material } = part;
      pressureTank(scene, x, y, w * .48, d * .48, z, height, scene.colors.accent, material, base);
    },
    conveyor(scene, part) {
      const { bounds, x, y, w, d, z, height, base, material, axis } = part;
      const { dark, metal, accent } = scene.colors;
      const alongX = axis ? axis === "x" : w >= d;
      const length = alongX ? w : d;
      const span = Math.min(alongX ? d : w, length * .70);
      // An explicit direction keeps a belt narrow on a tall or wide plot.
      const deckBounds = axis ? (alongX ? [bounds[0], y - span / 2, bounds[2], y + span / 2]
        : [x - span / 2, bounds[1], x + span / 2, bounds[3]]) : bounds;
      const [x0, y0, x1, y1] = deckBounds;
      const point = (along, across, level) => alongX
        ? [lerp(x0, x1, along), lerp(y0, y1, across), level]
        : [lerp(x0, x1, across), lerp(y0, y1, along), level];
      const legs = clamp(Math.ceil(length * 1.8), 2, 9);
      const deck = z + height * .68;
      for (let i = 0; i < legs; i++) {
        const along = (i + .5) / legs;
        const [a, b] = [point(along - .17 / legs, .19, z), point(along + .17 / legs, .81, z)];
        recipeSlab(scene, [a[0], a[1], b[0], b[1]], z, deck - z, metal, "metal");
      }
      recipeSlab(scene, deckBounds, deck, height * .32, base, material);
      const top = z + height;
      const belt = [.09, .91, .14, .86];
      scene.face([point(belt[0], belt[2], top), point(belt[1], belt[2], top),
        point(belt[1], belt[3], top), point(belt[0], belt[3], top)], dark, TOP, { material: "metal" });
      const rollers = clamp(Math.ceil(length * 14), 5, 65);
      for (let i = 0; i < rollers; i++) {
        const at = lerp(.10, .90, (i + .5) / rollers);
        scene.line([point(at, .16, top), point(at, .84, top)], color(metal, .72),
          Math.min(.016, length / rollers * .30));
      }
      for (const edge of [.105, .895]) {
        scene.line([point(.08, edge, top), point(.92, edge, top)], color(accent, 1.14),
          Math.min(.023, (axis ? span : Math.min(w, d)) * .08));
      }
    },
    beds(scene, part) {
      const { bounds, w, d, z, height, base, material } = part;
      recipeSlab(scene, bounds, z, height, base, material);
      cropRows(scene, inset(bounds, Math.min(.055, w * .14, d * .14)), z + height, scene.spec.tier);
    },
    antenna(scene, part) {
      antenna(scene, part.x, part.y, part.z, part.height, scene.random() > .45, part);
    },
    airlock(scene, part) {
      airlock(scene, [part.bounds[0] + part.w * .28, part.y], [1, 0],
        part.d, part.w * .55, part.z, part.height, part);
    },
    radiator(scene, part) {
      const { bounds, w, d, z, height, base, material } = part;
      const { dark, metal, accent } = scene.colors;
      const cap = Math.min(w * .16, d * .16, .075);
      const foot = height * .22;
      const core = inset(bounds, cap * .4);
      recipeSlab(scene, bounds, z, foot, dark, "metal");
      recipeSlab(scene, core, z + foot, height - foot, base, material);
      const [x0, y0, x1, y1] = core;
      const top = z + height;
      const fins = clamp(Math.round(d * 25), 5, 32);
      for (let i = 0; i < fins; i++) {
        const y = lerp(y0 + cap, y1 - cap, (i + .5) / fins);
        const fin = [[x0 + cap, y, top], [x1 - cap * .42, y, top],
          [x1, y, top - height * .16], [x1, y, z + foot * 1.35]];
        scene.line(fin, color(dark, .67), Math.min(.021, d / fins * .58));
        scene.line(fin.map(([x, y, z]) => [x, y + d / fins * .22, z]),
          color(PANEL_WHITE, 1, .47), Math.min(.009, d / fins * .19));
      }
      for (const y of [y0 + cap * .52, y1 - cap * .52]) {
        pipe(scene, [[x0 + cap * .64, y, top], [x1 - cap * .53, y, top]], cap * .22, metal);
      }
      scene.line([[x0 + cap * .7, y1, z + foot], [x1 - cap * .6, y1, z + foot]],
        color(accent, 1.32), Math.min(.016, height * .11));
    },
    dock(scene, part) {
      const { bounds: [x0, y0, x1, y1], w, d, z, height, base, material } = part;
      const { accent, dark, metal } = scene.colors;
      const front = y0 + d * .73;
      const apron = [x0, front, x1, y1];
      const platform = z + Math.min(.036, height * .10);
      recipeSlab(scene, apron, z, platform - z, metal, "metal");
      const roof = hull(scene, [x0, y0, x1, front], z, height, accent, part);
      const track = [x0 + w * .23, y0 + d * .28, x1 - w * .23, y0 + d * .46];
      recipeParts.radiator(scene, { bounds: track, w: w * .54, d: d * .18, z: roof,
        height: height * .12, base: metal, material: "metal" });

      const insetX = Math.min(.15, w * .24, d * .16);
      const span = w - insetX * 2;
      const count = clamp(Math.round(w * (1.2 + .28 * scene.spec.tier)), 1, 6);
      const bay = span / count;
      const door = (a, b, y, lo, hi) => [[a, y, lo], [b, y, lo], [b, y, hi], [a, y, hi]];
      const top = z + height * .67;
      for (let i = 0; i < count; i++) {
        const a = x0 + insetX + (i + .06) * bay, b = a + bay * .88;
        const post = Math.min(.042, bay * .092, height * .11);
        const sill = platform + post * .3;
        scene.face(door(a, b, front, sill, top), base, [0, 1, 0], { material, gloss: .5 });
        scene.face(door(a + post, b - post, front + .002, sill, top - post),
          dark, [0, 1, 0], { material: "metal", ao: .28 });
        const shutter = lerp(sill, top - post, .65 + scene.random() * .17);
        scene.face(door(a + post, b - post, front + .003, shutter, top - post),
          metal, [0, 1, 0], { material: "metal", gloss: .46 });
        for (const end of [a + post * .55, b - post * .55]) {
          scene.line([[end, front, sill], [end, front, top]], color(accent, 1.17), post * .60);
          scene.line([[end, front, platform], [end, y1 - d * .03, platform]],
            color(accent, 1.03), post * .36);
        }
        scene.line([[a + post, front + .005, shutter], [b - post, front + .005, shutter]],
          color(PANEL_WHITE, 1, .69), post * .28);
        scene.line([[a + bay * .27, front, top + post * .64], [b - bay * .27, front, top + post * .64]],
          color(accent, 1.43), post * .50);
      }
    },
    dish(scene, part) {
      const { x, y, w, d, z, height, base, material } = part;
      const { dark, metal, accent } = scene.colors;
      const radius = Math.min(w * .46, d * .46, height * .55);
      const pedestal = z + height * .43;
      roundBody(scene, x, y, radius * .49, radius * .49,
        [[z, 1], [z + height * .09, 1], [z + height * .14, .52], [pedestal, .43]], metal, "metal", true);

      const bearing = .08 + scene.random() * .25;
      const normal = unit([bearing, .80, .58]);
      const east = unit([normal[1], -normal[0], 0]);
      const up = [normal[2] * east[1], -normal[2] * east[0], normal[1] * east[0] - normal[0] * east[1]];
      const center = [x, y, z + height - radius * .66];
      const point = (fraction, angle, axial = .30 * fraction ** 2) => center.map((value, i) =>
        value + radius * (axial * normal[i] + fraction * (Math.cos(angle) * east[i] + Math.sin(angle) * up[i])));
      const segments = 32;
      const rim = Array.from({ length: segments }, (_, i) => point(1, TAU * i / segments));
      const inner = Array.from({ length: segments }, (_, i) => point(.54, TAU * i / segments));
      pipe(scene, [[x, y, pedestal], center], radius * .082, dark);
      scene.face(rim.map(point => point.map((value, axis) => value - normal[axis] * radius * .07)),
        dark, normal, { material: "metal", join: true });
      for (let i = 0; i < segments; i++) {
        const j = (i + 1) % segments;
        const angle = TAU * (i + .5) / segments;
        const facet = offset => unit(normal.map((value, axis) =>
          value - offset * (east[axis] * Math.cos(angle) + up[axis] * Math.sin(angle))));
        const variation = (scene.random() - .5) * .054;
        scene.face([rim[i], rim[j], inner[j], inner[i]], base, facet(.38), { material, join: true, gloss: .43, variation });
        scene.face([inner[i], inner[j], center], base, facet(.16), { material, join: true, gloss: .35, variation });
      }
      const closed = points => [...points, points[0]];
      scene.line(closed(rim), color(dark, .80), radius * .087);
      scene.line(closed(rim), color(accent, 1.19), radius * .041);
      scene.line(closed(inner), color(metal, .81, .55), radius * .018);
      const focus = point(0, 0, .66);
      for (const i of [3, 13, 23]) {
        scene.line([rim[i], focus], color(dark, .81), radius * .041);
        scene.line([rim[i], inner[i], center], color(dark, 1.10, .47), radius * .021);
      }
      pipe(scene, [point(0, 0, .57), point(0, 0, .75)], radius * .058, accent);
      scene.cast([...rim, focus, [x, y, z]]);
    },
    hopper(scene, part) {
      const { bounds, x, y, w, d, z, height, base, material } = part;
      const { accent, dark, metal, soil } = scene.colors;
      const edge = Math.min(w, d);
      const lip = Math.min(.085, edge * .12, height * .11);
      const foot = Math.min(.096, edge * .14);
      const top = z + height;
      for (const xx of [bounds[0] + foot * .20, bounds[2] - foot * 1.20]) {
        for (const yy of [bounds[1] + foot * .20, bounds[3] - foot * 1.20]) {
          recipeSlab(scene, [xx, yy, xx + foot, yy + foot], z, height * .69, dark, "metal");
        }
      }
      const outlet = chamfer(inset(bounds, edge * .30), z + height * .32, lip);
      const shoulder = chamfer(bounds, top - height * .29, lip);
      const outer = chamfer(bounds, top, lip);
      const inner = chamfer(inset(bounds, lip), top - lip * .15, lip * .64);
      ringBand(scene, outlet, shoulder, base, { material, gloss: .29 });
      ringBand(scene, shoulder, outer, base, { material, gloss: .43, ao: .10 });
      const lining = chamfer(inset(bounds, lip * 1.8), top - lip * .69, lip * .49);
      scene.face(inner, dark, TOP, { ao: .30 });
      ringBand(scene, inner, lining, dark, { material: "metal", ao: .26 });
      scene.face(lining, mix(dark, soil, .29), TOP, { material: "soil", ao: .21 });
      const rockCount = clamp(Math.round(w * d * 75), 7, 70);
      for (let i = 0; i < rockCount; i++) {
        const rx = x + (scene.random() - .5) * (w - lip * 3.6) * .86;
        const ry = y + (scene.random() - .5) * (d - lip * 3.6) * .86;
        const size = Math.min(.073, edge * .17) * (.45 + scene.random() * .55);
        const rock = mix(soil, accent, scene.random() * .59);
        const bottom = ring(rx, ry, size, size * .74, top - lip * .69, 5);
        const cap = ring(rx + size * .12, ry, size * .67, size * .50, top + size * .57 - lip * .69, 5);
        ringBand(scene, bottom, cap, rock);
        scene.face(cap, rock, TOP, { material: "soil", join: true });
      }
      for (let i = 0; i < outer.length; i++) {
        const j = (i + 1) % outer.length;
        scene.face([outer[i], outer[j], inner[j], inner[i]], metal, TOP, { material: "metal", gloss: .4, join: true });
      }
      scene.line(outer.slice(2, 7), color(accent, 1.12), lip * .26);
      scene.line(shoulder.slice(2, 7), color(dark, .81), lip * .20);
      scene.cast([...outlet, ...outer]);
    },
    pad(scene, part) {
      const { bounds, x, y, w, d, z, height, base, material } = part;
      const { metal, trim, dark, accent } = scene.colors;
      const radius = Math.min(w, d) * .34;
      const top = z + height;
      const edge = chamfer(bounds, top, Math.min(w, d) * .20);
      if (scene.spec.connections) {
        for (const arm of routeGeometry(scene.spec).filter(arm => arm.open)) {
          const [cx, cy] = arm.point(0, 0);
          const face = arm.dx ? bounds[arm.dx > 0 ? 2 : 0] : bounds[arm.dy > 0 ? 3 : 1];
          const along = (face - (arm.dx ? cx : cy)) * (arm.dx || arm.dy);
          const offset = arm.dx * (y - cy) - arm.dy * (x - cx);
          const mouth = ROUTE_WIDTH / 2;
          const neck = Math.min(mouth, (arm.dx ? d : w) * .5 - Math.min(w, d) * .20);
          // The inner lip overlaps the deck to keep the status stripes continuous at the threshold.
          const inside = along - Math.min(.04, neck * .18);
          const taper = sign => [arm.point(arm.length, sign * mouth), arm.point(inside, offset + sign * neck, top)];
          const left = taper(-1), right = taper(1);
          const ramp = [left[0], right[0], right[1], left[1]];
          for (const [sign, rim] of [[-1, left], [1, right]]) {
            scene.face([rim[0], [rim[1][0], rim[1][1], 0], rim[1]], trim,
              [-sign * arm.dy, sign * arm.dx, 0], { material: "metal" });
          }
          scene.face(ramp, trim, unit([arm.dx * top, arm.dy * top, arm.length - inside]), { material, join: true });
          for (const sign of [-1, 1]) {
            scene.line([arm.point(arm.length, sign * (mouth - .029)),
              arm.point(inside, offset + sign * (neck - .018), top)], color(accent, 1.32), .023);
          }
        }
      }
      ringBand(scene, chamfer(inset(bounds, radius * .06), z, radius * .53), edge, trim,
        { material, gloss: .26 });
      scene.face(edge, base, TOP, { material, join: true });
      scene.cast(edge);
      const marker = color(PANEL_WHITE, .94, .84);
      const stripe = Math.min(.034, radius * .10);
      const orbit = ring(x, y, radius, radius, top, 48);
      for (let i = 0; i < orbit.length; i += 12) {
        scene.line(orbit.slice(i, i + 9), marker, stripe * .72);
      }
      for (const offset of [-.42, .42]) {
        scene.line([[x + radius * offset, y - radius * .47, top],
          [x + radius * offset, y + radius * .47, top]], marker, stripe * 1.24);
      }
      scene.line([[x - radius * .42, y, top], [x + radius * .42, y, top]], marker, stripe * 1.24);
      for (let i = 0; i < edge.length; i++) {
        const a = edge[i], b = edge[(i + 1) % edge.length];
        const lamps = clamp(Math.round(Math.hypot(a[0] - b[0], a[1] - b[1]) * 2.4), 1, 9);
        for (let j = 1; j <= lamps; j++) {
          const fraction = j / (lamps + 1);
          const px = lerp(lerp(a[0], b[0], fraction), x, .10);
          const py = lerp(lerp(a[1], b[1], fraction), y, .10);
          const size = Math.min(.024, radius * .16);
          scene.dot([px, py, top + size * .13], size, size * .60, color(dark, .85));
          scene.dot([px, py, top + size * .28], size * .57, size * .32,
            color(i % 2 ? accent : PANEL_WHITE, 1.36));
        }
        scene.line([
          [lerp(a[0], x, .046), lerp(a[1], y, .046), top],
          [lerp(b[0], x, .046), lerp(b[1], y, .046), top]
        ], color(metal, 1.05, .67), stripe * .32);
      }
    },
    berm(scene, part) {
      const { bounds, x, y, w, d, z, height, base } = part;
      const { trim, hull, dark, accent } = scene.colors;
      const rockRing = (level, span, jagged) => ring(x, y, w * span, d * span, z + height * level, 20)
        .map(([px, py, pz]) => [lerp(x, px, 1 - jagged * scene.random()),
          lerp(y, py, 1 - jagged * scene.random()), pz + height * jagged * scene.random() * .34]);
      const toe = rockRing(0, .50, .075), slope = rockRing(.44, .43, .12);
      const shoulder = rockRing(.82, .33, .12), plateau = rockRing(.98, .24, .075);
      ringBand(scene, toe, slope, mix(base, dark, .13), { material: "soil" });
      ringBand(scene, slope, shoulder, base, { material: "soil" });
      ringBand(scene, shoulder, plateau, mix(base, trim, .24), { material: "soil" });
      scene.face(plateau, base, TOP, { material: "soil", join: true });
      scene.cast([...toe, ...plateau], toe);
      const entry = [x - w * .24, y + d * .25, x + w * .24, bounds[3]];
      recipeSlab(scene, entry, z, height * .54, trim, "ceramic");
      const [a, , b, front] = entry;
      const opening = [[lerp(a, b, .16), front, z], [lerp(a, b, .84), front, z],
        [lerp(a, b, .84), front, z + height * .41], [lerp(a, b, .16), front, z + height * .41]];
      scene.face(opening, dark, [0, 1, 0], { ao: .25 });
      scene.line(opening.slice(1).concat([opening[0]]), color(hull, 1.04), Math.min(.024, w * .035));
      scene.line([[a, front, z + height * .48], [b, front, z + height * .48]],
        color(accent, 1.10), Math.min(.02, w * .035));
      const vent = [x - w * .11, y - d * .12, x + w * .14, y + d * .13];
      recipeSlab(scene, vent, z + height * .96, height * .11, trim, "metal");
    },
    drill(scene, part) {
      const { bounds, x, y, w, d, z, height, base, material } = part;
      const { dark, metal, accent, soil, glass } = scene.colors;
      const deck = z + height * .070;
      const top = z + height;
      const bar = Math.min(.036, w * .095, d * .10, height * .055);
      const bore = ring(x, y, w * .36, d * .33, deck + .002, 16);
      recipeSlab(scene, bounds, z, deck - z, dark, "metal");
      scene.face(bore, mix(soil, glass, .45), TOP, { material: "soil" });
      scene.line([...bore, bore[0]], color(metal, .86), bar * .85);
      const foot = (sx, sy) => [x + sx * w * .43, y + sy * d * .41, deck];
      const cap = (sx, sy) => [x + sx * w * .19, y + sy * d * .18, top - bar];
      const brace = (sx, sy, ex, ey) => pipe(scene, [foot(sx, sy), cap(ex, ey)], bar, base);
      brace(-1, -1, -1, -1);
      brace(1, -1, 1, -1);
      brace(-1, 1, -1, 1);
      pipe(scene, [[x, y, deck + height * .05], [x, y, top - bar]], bar * 1.19, metal);
      for (let i = 0; i < 9; i++) {
        const level = deck + height * (.07 + i * .034);
        pipe(scene, [[x - bar * 1.8, y, level - bar * .27], [x + bar * 1.8, y, level + bar * .27]],
          bar * .57, i % 2 ? metal : accent);
      }
      brace(1, 1, 1, 1);
      pipe(scene, [foot(-1, 1), cap(1, 1)], bar * .42, accent);
      pipe(scene, [foot(1, 1), cap(1, -1)], bar * .40, accent);
      recipeSlab(scene, [x - w * .23, y - d * .22, x + w * .23, y + d * .22],
        top - height * .11, height * .11, base, material);
      scene.cast([foot(-1, -1), foot(1, -1), foot(1, 1), foot(-1, 1), cap(1, 1), cap(-1, -1)]);
    },
    rover(scene, part) {
      const { x, y, w, d, z, height, bounds, base, material } = part;
      const { dark, metal, glass, accent } = scene.colors;
      const [x0, y0, x1, y1] = bounds;
      const wheel = Math.min(w * .16, height * .24);
      const body = inset(bounds, Math.min(w, d) * .17);
      function wheels(py) {
        for (const px of [x0 + w * .18, x, x1 - w * .18]) {
          const tread = Array.from({ length: 16 }, (_, i) => {
            const angle = TAU * i / 16;
            return [px + wheel * Math.cos(angle), py, z + wheel * (1 + Math.sin(angle))];
          });
          scene.face(tread, dark, [0, 1, 0], { material: "metal", join: true });
          scene.dot([px, py, z + wheel], wheel * .35, wheel * .41, color(metal, .77));
        }
      }
      wheels(y0 + d * .13);
      recipeSlab(scene, body, z + wheel * .82, height * .36, base, material);
      const cab = [x, body[1] + d * .065, body[2], body[3] - d * .065];
      recipeSlab(scene, cab, z + wheel * .82 + height * .36, height * .29, glass, "metal");
      const lampZ = z + wheel * .82 + height * .23;
      for (const py of [body[1] + d * .065, body[3] - d * .065]) {
        scene.dot([body[2], py, lampZ], wheel * .22, wheel * .17, color(accent, 1.42));
      }
      wheels(y1 - d * .13);
    },
    "glazed-bay"(scene, part) {
      greenhouse(scene, part.bounds, part.z, 1, part.height);
    },
    manifold(scene, part) {
      const { bounds, w, d, z, height, base, material } = part;
      const { accent, metal, dark } = scene.colors;
      const [x0, y0, x1, y1] = bounds;
      const radius = Math.min(.033, d * .11, w * .053, height * .13);
      recipeSlab(scene, bounds, z, height * .15, dark, "metal");
      for (let i = 1; i <= 3; i++) {
        const y = lerp(y0, y1, i / 4);
        const pipeTop = z + height * (.56 + i * .10);
        const left = x0 + radius * 1.8, right = x1 - radius * 1.8;
        pipe(scene, [[left, y, z + height * .15], [left, y, pipeTop],
          [right, y, pipeTop], [right, y, z + height * .15]], radius, i === 2 ? accent : metal);
        recipeSlab(scene, [right - radius * 2.2, y - radius * 1.5, right + radius * 1.5, y + radius * 1.5],
          z + height * .20, height * .27, base, material);
      }
    }
  };

  // Rectangular load-bearing surfaces expressed as a fraction of the part footprint.
  const roofWidth = { hall: .59, dome: .11, cylinder: .54, frame: .76 };
  const roundAspect = { dome: 2, cylinder: 1.65, tank: 1.65 };

  function recipeSlab(scene, bounds, z, height, base, material) {
    const narrow = Math.min(bounds[2] - bounds[0], bounds[3] - bounds[1]);
    slab(scene, bounds, z, height, base,
      { material, corner: Math.min(.08, narrow * .13), bevel: Math.min(.035, narrow * .15), shadow: true });
  }

  function numberIn(value, min, max, name, integer = false) {
    if (!Number.isFinite(value) || value < min || value > max || (integer && !Number.isInteger(value))) {
      throw new RangeError(name + " must be " + (integer ? "an integer" : "a number") + " from " + min + " to " + max + ".");
    }
    return value;
  }

  function identifier(value, name) {
    if (typeof value !== "string" || !/^[a-z][a-z0-9-]{0,47}$/.test(value)) {
      throw new TypeError(name + " must start with a lowercase letter and contain only a–z, 0–9 or hyphens.");
    }
    return value;
  }

  function record(value, keys, name) {
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      throw new TypeError(name + " must be an object.");
    }
    for (const key of Object.keys(value)) {
      if (!keys.includes(key)) throw new TypeError("Unknown " + name + " field: " + key + ".");
    }
    return value;
  }

  function normalizePart(input) {
    const part = record(input,
      ["id", "kind", "box", "height", "on", "minTier", "variance", "repeat", "material", "color", "axis"], "part");
    const id = identifier(part.id, "part id");
    const kind = choice(part.kind, Object.keys(recipeParts), "part kind");
    if (!Array.isArray(part.box) || part.box.length !== 4) throw new TypeError(id + " needs a four-value box.");
    const box = Array.from(part.box, (value, i) => numberIn(value, i < 2 ? 0 : .02, 1, id + " box"));
    if (box[0] + box[2] > 1 || box[1] + box[3] > 1) throw new RangeError(id + " box exceeds its parent footprint.");
    const height = Array.isArray(part.height)
      ? Array.from(part.height, value => numberIn(value, .05, 3, id + " height"))
      : numberIn(part.height, .05, 3, id + " height");
    if (Array.isArray(height) && height.length !== 3) throw new RangeError(id + " needs one height per tier.");
    const output = { id, kind, box, height };
    if (part.on != null) output.on = identifier(part.on, id + " parent");
    if (part.axis != null) {
      if (kind !== "conveyor") throw new TypeError(id + " axis is only supported by conveyors.");
      output.axis = choice(part.axis, ["x", "y"], id + " axis");
    }
    if (part.material != null) output.material = choice(part.material, ["ceramic", "metal", "soil"], "part material");
    if (part.color != null) {
      if (typeof part.color !== "string" || (!Object.hasOwn(PALETTES.mars, part.color) && !/^#[0-9a-f]{6}$/i.test(part.color))) {
        throw new TypeError(id + " color must be a palette key or a #rrggbb value.");
      }
      output.color = part.color.toLowerCase();
    }
    output.minTier = numberIn(part.minTier ?? 1, 1, 3, id + " minTier", true);
    output.variance = numberIn(part.variance ?? .06, 0, .25, id + " variance");
    if (part.repeat != null) {
      const repeat = record(part.repeat, ["axis", "count", "perTier", "gap"], "repeat");
      output.repeat = {
        axis: choice(repeat.axis, ["x", "y"], "repeat axis"),
        count: numberIn(repeat.count, 1, 12, id + " repeat count", true),
        perTier: numberIn(repeat.perTier ?? 0, 0, 4, id + " repeat perTier", true),
        gap: numberIn(repeat.gap ?? .12, 0, .8, id + " repeat gap")
      };
    }
    return output;
  }

  const repeatCount = (part, tier) => part.repeat ? part.repeat.count + part.repeat.perTier * (tier - 1) : 1;

  function routeGeometry(spec) {
    const center = [spec.width / 2, spec.height / 2];
    return SIDES.map((side, index) => {
      const [dx, dy] = SIDE_VECTORS[index];
      return {
        open: spec.connections.includes(side), dx, dy, length: (dx ? spec.width : spec.height) / 2,
        point: (along, across, z = 0) => [center[0] + along * dx - across * dy, center[1] + along * dy + across * dx, z]
      };
    });
  }

  function routeTunnel(scene, arms) {
    const { dark, metal, hull, accent } = scene.colors;
    const half = ROUTE_WIDTH / 2;
    const profile = [[-half, .045], [-.28, .17], [-.18, .268], [-.075, .307],
      [.075, .307], [.18, .268], [.28, .17], [half, .045]];
    const cross = (arm, at) => profile.map(([lateral, z]) => arm.point(at, lateral, z));
    function shell(arm) {
      const inner = cross(arm, half), outer = cross(arm, arm.length);
      for (const sign of [-1, 1]) {
        scene.face([arm.point(half, sign * half), arm.point(arm.length, sign * half),
          arm.point(arm.length, sign * half, .045), arm.point(half, sign * half, .045)],
        dark, [-sign * arm.dy, sign * arm.dx, 0]);
      }
      for (let i = 1; i < profile.length; i++) {
        const [a, b] = [profile[i - 1], profile[i]];
        const normal = unit([(b[1] - a[1]) * arm.dy, (a[1] - b[1]) * arm.dx, b[0] - a[0]]);
        scene.face([inner[i - 1], outer[i - 1], outer[i], inner[i]],
          mix(hull, metal, i % 2 ? .26 : .50), normal, { material: "metal", gloss: .31 });
      }
      const ribs = Math.max(1, Math.ceil((arm.length - half) * (2.9 + scene.spec.tier * .7)));
      for (let i = 0; i < ribs; i++) {
        const at = lerp(half, arm.length, (i + .58) / ribs);
        const rib = cross(arm, at);
        scene.line(rib, color(dark, .96), .026);
        scene.line(cross(arm, at - .013), color(metal, 1.33), .013);
      }
      const near = arm.dx + arm.dy > 0;
      if (near) {
        const inside = profile.map(([side, z]) => arm.point(arm.length, side * .85, z * .84));
        for (let i = 1; i < outer.length; i++) {
          scene.face([outer[i - 1], outer[i], inside[i], inside[i - 1]], metal, [arm.dx, arm.dy, 0]);
        }
      }
    }

    const openArms = arms.filter(arm => arm.open);
    for (const arm of openArms.filter(arm => arm.dx + arm.dy < 0)) shell(arm);
    for (const arm of arms) {
      const rim = cross(arm, half);
      if (!arm.open) {
        scene.face([arm.point(half, -half), arm.point(half, half), ...rim.slice().reverse()],
          dark, [arm.dx, arm.dy, 0], { material: "metal" });
      }
      const hip = index => arm.point(.09, profile[index][0] * .09 / half, .35);
      for (let i = 1; i < rim.length; i++) {
        scene.face([rim[i - 1], rim[i], hip(i), hip(i - 1)], metal,
          unit([arm.dx * .55, arm.dy * .55, 1]), { material: "metal", join: true, gloss: .35 });
      }
      if (!arm.open) {
        scene.line(rim, color(accent, .95), .016);
      }
    }
    const [cx, cy] = arms[0].point(0, 0);
    scene.face(rect(cx - .09, cy - .09, cx + .09, cy + .09, .35), hull, TOP, { material: "metal", join: true });
    for (const arm of openArms.filter(arm => arm.dx + arm.dy > 0)) shell(arm);
  }

  function renderRoute(scene, style, ground = 0) {
    const half = ROUTE_WIDTH / 2;
    const arms = routeGeometry(scene.spec);
    const { soil, dark, hull, metal, accent, trim } = scene.colors;
    const surface = {
      regolith: [mix(soil, trim, .16), "soil"], plates: [trim, "metal"], grating: [mix(dark, metal, .40), "metal"],
      approach: [mix(dark, trim, .57), "metal"], guidance: [mix(soil, dark, .33), "soil"],
      tube: [dark, "metal"], cargo: [mix(dark, trim, .42), "metal"]
    };
    const [base, material] = surface[style];
    // A one-pixel overlap covers antialiasing when adjacent sprites are composited.
    const rasterEnd = arm => arm.length + 1 / scene.u;
    const open = arms.filter(arm => arm.open);
    const variation = (scene.random() - .5) * .027;
    if (!ground || style === "tube") {
      const outline = arms.flatMap(arm => arm.open
        ? [arm.point(half, -half), arm.point(rasterEnd(arm), -half), arm.point(rasterEnd(arm), half)]
        : [arm.point(half, -half)]);
      // Start at an outer corner so the material mapping always has two independent axes.
      const corner = arms.indexOf(open[0]) + 1;
      scene.batch = 0;
      scene.face([...outline.slice(corner), ...outline.slice(0, corner)], base, TOP, { material, variation });
      scene.batch = 1;
    }
    if (style === "tube") {
      routeTunnel(scene, arms);
      return;
    }

    const railWidth = .029;
    const deck = color(PANEL_WHITE, .98, .79);
    const amber = color(accent, 1.32);
    const grade = .15;
    const onSurface = (arm, along, across, lift = 0) =>
      arm.point(along, across, ground * clamp((arm.length - along) / grade, 0, 1) + lift);
    const band = (arm, start, end, low, high, fill) => scene.flat(
      [onSurface(arm, start, low), onSurface(arm, end, low), onSurface(arm, end, high), onSurface(arm, start, high)], fill);
    const [x, y] = arms[0].point(0, 0);
    const plate = style === "plates" || style === "grating";
    if (plate && !ground) {
      const cover = chamfer([x - .24, y - .24, x + .24, y + .24], .003, .044);
      scene.face(cover, metal, TOP, { material: "metal" });
      scene.line([...cover, cover[0]], color(dark, .9), .015);
      for (const i of [-.154, .154]) {
        for (const j of [-.154, .154]) scene.dot([x + i, y + j, .004], .019, .011, color(dark, .79));
      }
    }
    if (!ground && (style === "guidance" || style === "cargo")) {
      const signal = style === "guidance" ? amber : deck;
      for (const arm of open) {
        scene.line([arm.point(.155, -.068), arm.point(.242, 0), arm.point(.155, .068)], signal, .024);
      }
    }

    for (const arm of open) {
      const start = ground ? arm.length - .35 : half;
      const end = arm.length;
      const crest = end - grade;
      if (ground) {
        for (const sign of [-1, 1]) {
          scene.face([arm.point(end, sign * half), arm.point(crest, sign * half),
            onSurface(arm, crest, sign * half)], dark, [-sign * arm.dy, sign * arm.dx, 0]);
        }
        const apron = [onSurface(arm, start, -half), onSurface(arm, crest, -half), onSurface(arm, crest, half),
          onSurface(arm, start, half)];
        const ramp = [onSurface(arm, crest, -half), arm.point(rasterEnd(arm), -half), arm.point(rasterEnd(arm), half),
          onSurface(arm, crest, half)];
        scene.face(apron, base, TOP, { material, variation });
        scene.face(ramp, base, unit([arm.dx * ground, arm.dy * ground, grade]), { material, variation, join: true });
      }
      for (const sign of [-1, 1]) {
        const mid = sign * (half - railWidth);
        const edge = plate ? color(metal, 1.13) : style === "regolith" ? color(soil, .75, .6) : amber;
        if (ground) band(arm, start, crest, mid - railWidth * .39, mid + railWidth * .39, edge);
        band(arm, ground ? crest : start, rasterEnd(arm), mid - railWidth * .39, mid + railWidth * .39, edge);
        if (style === "regolith") {
          const rut = sign * .14;
          band(arm, start, end, rut - .026, rut + .026, color(dark, .8, .19));
          band(arm, start, end, rut + .016, rut + .027, color(soil, 1.23, .46));
        }
      }
      const tier = scene.spec.tier;
      const stride = style === "grating" ? .095 : style === "approach" ? .37 : .30;
      for (let from = end - stride * .43; from >= start + .018; from -= stride) {
        if (plate) {
          scene.line([onSurface(arm, from, -.253), onSurface(arm, from, .253)], color(dark, .86),
            style === "grating" ? .033 : .014);
          scene.line([onSurface(arm, from - .018, -.253), onSurface(arm, from - .018, .253)], color(metal, 1.15), .008);
          if (style === "plates") {
            for (const offset of [-.224, .224]) scene.dot(onSurface(arm, from + .029, offset), .012, .008, color(dark, .75));
          }
        } else if (style === "regolith") {
          if (tier === 1 && scene.random() < .4) continue;
          const tread = (scene.random() - .5) * .021;
          for (const offset of [-.14, .14]) scene.line(
            [onSurface(arm, from, offset - .02), onSurface(arm, from + .022, offset + .016 + tread)], color(dark, .8, .36), .012);
        } else {
          const reach = Math.min(.078, end - from - .015);
          band(arm, from, from + reach, -.014, .014, deck);
          if (style === "cargo") band(arm, from, from + reach, .205, .253, amber);
          if (style === "approach" || style === "guidance" || tier === 3) {
            for (const offset of [-.27, .27]) {
              const tint = style === "approach" ? accent : PANEL_WHITE;
              const lamp = onSurface(arm, from - .005, offset, .018 + tier * .003);
              scene.dot(lamp, .021, .017, color(dark, .76));
              scene.dot(lamp, .011, .008, color(tint, 1.34));
            }
          }
        }
      }
    }
  }

  function hierarchy(parts, hasRoute) {
    const byId = new Map(parts.map(part => [part.id, part]));
    if (byId.size !== parts.length) throw new RangeError("Part IDs must be unique.");
    const children = new Map();
    for (const part of parts) {
      if (part.on != null && !Object.hasOwn(roofWidth, byId.get(part.on)?.kind)) {
        throw new RangeError(part.id + " needs an existing hall, dome, cylinder or frame as its parent.");
      }
      const group = children.get(part.on) ?? [];
      group.push(part);
      children.set(part.on, group);
    }
    let visited = 0;
    function count(parts, tier, level) {
      if (level > 8) throw new RangeError("Parts may be stacked up to eight levels deep.");
      let total = 0;
      for (const part of parts ?? []) {
        if (tier === 3) visited++;
        const nested = children.has(part.id) ? count(children.get(part.id), tier, level + 1) : 0;
        if (tier >= part.minTier) total += repeatCount(part, tier) * (1 + nested);
        if (total > 96) throw new RangeError("A recipe may produce up to 96 parts per tier.");
      }
      return total;
    }
    const tierCounts = [1, 2, 3].map(tier => count(children.get(undefined), tier, 1));
    if (visited !== parts.length) throw new RangeError("Part parents contain a cycle.");
    if (!hasRoute && tierCounts.some(total => !total)) throw new RangeError("A recipe must contain a visible part at every tier.");
    return children;
  }

  function registerBlueprint(input) {
    const parsed = typeof input === "string" ? JSON.parse(input) : input;
    const source = record(parsed, ["id", "label", "version", "palette", "lighting", "foundation", "ports", "route", "parts"], "blueprint");
    const id = identifier(source.id, "blueprint id");
    const existing = registry.get(id);
    if (id === "all" || (existing && !existing.blueprint)) throw new RangeError("Reserved archetype ID: " + id + ".");
    const label = source.label ?? id;
    if (typeof label !== "string" || !label.trim() || label.trim().length > 80) {
      throw new TypeError("label must contain 1–80 characters.");
    }
    if (!Array.isArray(source.parts) || source.parts.length < (source.route ? 0 : 1) || source.parts.length > 32) {
      throw new RangeError("A blueprint needs up to 32 parts, with at least one part or a route.");
    }
    const light = record(source.lighting ?? {}, ["sun", "ambient", "direct", "shadow"], "lighting");
    const lightVector = light.sun ?? [-.58, .35, .74];
    if (!Array.isArray(lightVector) || lightVector.length !== 3) throw new TypeError("sun needs three coordinates.");
    const blueprint = {
      id, label: label.trim(), version: numberIn(source.version ?? 1, 1, Number.MAX_SAFE_INTEGER, "version", true),
      foundation: choice(source.foundation ?? "regolith", ["regolith", "paved"], "foundation"),
      palette: normalizePalette(source.palette),
      lighting: {
        sun: Array.from(lightVector, (value, i) => numberIn(value, i === 2 ? .25 : -1, 1, "sun coordinate")),
        ambient: numberIn(light.ambient ?? .61, .15, 1, "ambient"),
        direct: numberIn(light.direct ?? .43, 0, .85, "direct"),
        shadow: numberIn(light.shadow ?? .29, 0, .8, "shadow")
      },
      ports: normalizePorts(source.ports ?? []), parts: Array.from(source.parts, normalizePart)
    };
    if (source.route != null) {
      const route = record(source.route, ["style", "connections"], "route");
      blueprint.route = {
        style: choice(route.style, Object.keys(ROUTE_TRAFFIC), "route style"),
        connections: normalizeConnections(route.connections)
      };
    }
    const children = hierarchy(blueprint.parts, Boolean(blueprint.route));
    const signature = JSON.stringify(blueprint);
    if (signature !== existing?.signature) {
      registry.set(id, { id, label: blueprint.label, version: blueprint.version, blueprint, children, signature });
      for (const key of cache.keys()) {
        if (key.startsWith(id + ":")) evict(key);
      }
    }
    return id;
  }

  function getBlueprint(id) {
    const signature = registry.get(id)?.signature;
    return signature ? JSON.parse(signature) : null;
  }

  function listArchetypes() {
    return Array.from(registry.values(), ({ id, label, version, blueprint }) =>
      ({ id, label, version, hasBlueprint: Boolean(blueprint) }));
  }

  function compose(scene, entry) {
    const { blueprint, children } = entry;
    const { width, height, tier, seed, hull_style: style } = scene.spec;
    const buildable = [.17, .17, width - .17, height - .17];
    const scale = .90 + .29 * (Math.sqrt(Math.min(width, height)) - 1);
    if (blueprint.route && !blueprint.parts.length) {
      renderRoute(scene, blueprint.route.style);
      return;
    }
    const ground = foundation(scene, blueprint.foundation === "paved");
    if (blueprint.route) renderRoute(scene, blueprint.route.style, ground);
    const overrides = scene.spec.ports;
    const requested = [...blueprint.ports.filter(port => !overrides.some(([side]) => side === port.side))
      .map(({ side, type }) => [side, type]), ...overrides];
    const fixedFacing = side => side === "north" || side === "west";
    const available = [];
    const roots = [];
    let order = 0;

    function enqueue(group, area, z, parentPath, minDepth) {
      for (const definition of group ?? []) {
        if (tier < definition.minTier) continue;
        const [u, v, spanX, spanY] = definition.box;
        const { repeat, variance, kind } = definition;
        const [x0, y0, x1, y1] = area;
        const count = repeatCount(definition, tier);
        for (let i = 0; i < count; i++) {
          const path = parentPath + "/" + definition.id + "/" + i;
          const random = randomFrom(JSON.stringify([seed, blueprint.id, path]));
          const splitX = repeat?.axis === "x", splitY = repeat?.axis === "y";
          const cellW = (x1 - x0) * spanX / (splitX ? count : 1);
          const cellD = (y1 - y0) * spanY / (splitY ? count : 1);
          const size = (cell, split) => cell * (1 - (split ? repeat.gap : 0)) * (1 - variance * random());
          const boxW = size(cellW, splitX), boxD = size(cellD, splitY);
          const aspect = roundAspect[kind] ?? Infinity;
          const w = Math.min(boxW, boxD * aspect), d = Math.min(boxD, boxW * aspect);
          const x = lerp(x0, x1, u) + (splitX ? cellW * i : 0) + boxW / 2 + (cellW - boxW) * random();
          const y = lerp(y0, y1, v) + (splitY ? cellD * i : 0) + boxD / 2 + (cellD - boxD) * random();
          const levels = definition.height;
          const partHeight = (Array.isArray(levels) ? levels[tier - 1] : levels * (1 + .16 * (tier - 1))) *
            scale * (1 + (random() * 2 - 1) * variance);
          const defaultMaterial = kind === "hall" || kind === "dome" || kind === "airlock" || kind === "beds"
            ? "ceramic" : "metal";
          const material = definition.material ?? (style === "auto" ? defaultMaterial : style === "ceramic" ? "ceramic" : "metal");
          const swatch = definition.color;
          const base = swatch?.startsWith("#") ? rgb(swatch) : scene.colors[swatch ?? (material === "ceramic" ? "hull" : material)];
          const item = {
            kind, id: definition.id, axis: definition.axis, path, bounds: [x - w / 2, y - d / 2, x + w / 2, y + d / 2],
            x, y, w, d, z, height: partHeight, material, base, random, order: order++, depth: Math.max(minDepth, x + y)
          };
          available.push(item);
          if (!parentPath) roots.push(item);
        }
      }
    }

    function addPorts(far) {
      if (!roots.length) return;
      for (const request of requested) {
        const [side, type] = request;
        if (fixedFacing(side) !== far) continue;
        const [axis, sign] = side === "north" ? [1, -1] : side === "west" ? [0, -1]
          : side === "east" ? [0, 1] : [1, 1];
        const edge = axis + (sign === 1 ? 2 : 0);
        const tanks = type === "pipe" ? roots.filter(part => part.kind === "tank") : [];
        const supporting = roots.filter(part => Object.hasOwn(roofWidth, part.kind));
        const candidates = tanks.length ? tanks : supporting.length ? supporting : roots;
        const site = candidates.reduce((best, part) => sign * part.bounds[edge] > sign * best.bounds[edge] ? part : best);
        const bounds = site.bounds;
        // Ports begin at the center of the selected face and run straight to the grid edge.
        const otherAxis = 1 - axis;
        const center = (bounds[otherAxis] + bounds[otherAxis + 2]) / 2;
        const oldCenter = (axis === 0 ? height : width) / 2;
        ports(scene, bounds, ground, [request], center - oldCenter);
      }
    }

    const originalRandom = scene.random;
    enqueue(children.get(undefined), buildable, ground, "", 0);
    addPorts(true);
    while (available.length) {
      available.sort((a, b) => b.depth - a.depth || b.order - a.order);
      const part = available.pop();
      scene.random = part.random;
      recipeParts[part.kind](scene, part);
      if (children.has(part.id)) {
        const fraction = roofWidth[part.kind];
        const w = part.w * fraction / 2, d = part.d * fraction / 2;
        enqueue(children.get(part.id), [part.x - w, part.y - d, part.x + w, part.y + d],
          part.z + part.height, part.path, part.depth);
      }
    }
    scene.random = originalRandom;
    addPorts(false);
  }

  const legacy = [
    ["habitat", "Habitat-Kuppel", habitat], ["greenhouse", "Gewächshaus", greenhouse],
    ["isru", "ISRU-Raffinerie", refinery], ["solar", "Solar-Array", solarFarm],
    ["workshop", "Werkstatt", workshop], ["command", "Kommandozentrale", commandCenter],
    ["terrain", "Mars-Terrain", terrain]
  ];
  for (const [id, label, render] of legacy) registry.set(id, { id, label, version: 1, render });

  function renderSprite(spec, entry) {
    const scene = new Scene(spec, entry.blueprint?.lighting);
    if (entry.blueprint) {
      compose(scene, entry);
    } else if (spec.type === "terrain") {
      entry.render(scene);
    } else {
      const base = foundation(scene, spec.type === "solar" || spec.type === "workshop");
      const bounds = [.17, .17, spec.width - .17, spec.height - .17];
      const scale = .90 + .29 * (Math.sqrt(Math.min(spec.width, spec.height)) - 1);
      const defaults = ["habitat", "command", "greenhouse"].includes(spec.type) ? [["east", "airlock"]] : [];
      const requested = [...defaults.filter(([side]) => !spec.ports.some(([selected]) => side === selected)), ...spec.ports];
      const far = requested.filter(([side]) => side === "north" || side === "west");
      const near = requested.filter(([side]) => side === "east" || side === "south");
      ports(scene, bounds, base, far);
      const attachment = entry.render(scene, bounds, base, scale);
      ports(scene, attachment, base, near);
    }
    return scene.render();
  }

  function generateModuleSprite(input) {
    const spec = normalize(input);
    const entry = registry.get(spec.type);
    const style = entry.blueprint?.route?.style;
    let route;
    if (style) {
      const connections = spec.connections;
      const opposite = connections.length === 2 && (SIDES.indexOf(connections[1]) - SIDES.indexOf(connections[0]) === 2);
      const topology = ["end", opposite ? "straight" : "corner", "tee", "cross"][connections.length - 1];
      route = { style, connections, topology, width: ROUTE_WIDTH, traffic: [...ROUTE_TRAFFIC[style]] };
    }
    const key = spec.type + ":" + JSON.stringify([entry.version, spec]);
    let sprite = cache.get(key);
    if (sprite) {
      cache.delete(key);
      cache.set(key, sprite);
    } else {
      sprite = renderSprite(spec, entry);
      const pixels = sprite.canvas.width * sprite.canvas.height;
      if (pixels <= CACHE_PIXELS) {
        while (cache.size >= CACHE_LIMIT || cachedPixels + pixels > CACHE_PIXELS) {
          evict(cache.keys().next().value);
        }
        cache.set(key, sprite);
        cachedPixels += pixels;
      } else {
        return route ? { ...sprite, route } : sprite;
      }
    }
    const canvas = canvasFor(sprite.canvas.width, sprite.canvas.height);
    rasterContext(canvas).drawImage(sprite.canvas, 0, 0);
    return { canvas, anchorX: sprite.anchorX, anchorY: sprite.anchorY, bounds: { ...sprite.bounds }, ...(route && { route }) };
  }

  function toPNG(sprite) {
    const { canvas } = sprite;
    if (typeof canvas.convertToBlob === "function") return canvas.convertToBlob({ type: "image/png" });
    return new Promise((resolve, reject) => {
      canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error("Could not encode the sprite as PNG.")), "image/png");
    });
  }

  function evict(key) {
    const { canvas } = cache.get(key);
    cachedPixels -= canvas.width * canvas.height;
    cache.delete(key);
  }

  function clearCache() {
    cache.clear();
    cachedPixels = 0;
  }

  registerBlueprint({
    id: "library", label: "Bibliothek · Wissensarchiv", version: 1,
    palette: { accent: "#61b3aa", hull: "#ddd2bd", metal: "#9faaa9" },
    ports: [{ side: "south", type: "path" }],
    parts: [
      { id: "reading-hall", kind: "hall", box: [.045, .15, .63, .66], height: [.50, .63, .75], variance: .065 },
      { id: "vault", kind: "archive", on: "reading-hall", box: [.03, .30, .94, .64], height: [.22, .29, .36],
        repeat: { axis: "x", count: 2, perTier: 1, gap: .14 }, color: "trim", material: "ceramic" },
      { id: "relay", kind: "antenna", on: "reading-hall", box: [.11, .02, .28, .22], height: [.29, .43, .58], minTier: 2 },
      { id: "rotunda", kind: "dome", box: [.69, .06, .29, .50], height: [.41, .51, .64], color: "hull" },
      { id: "entrance", kind: "airlock", box: [.59, .58, .35, .33], height: .26, color: "accent", variance: .025 }
    ]
  });

  registerBlueprint({
    id: "production", label: "Produktionsanlage · Fertigungswerk", version: 1, foundation: "paved",
    palette: { accent: "#dba053", hull: "#bebdb4", trim: "#73665a", metal: "#a6b1b5" },
    lighting: { sun: [-.61, .36, .74], ambient: .58, direct: .46, shadow: .34 },
    ports: [{ side: "east", type: "pipe" }],
    parts: [
      { id: "machine-hall", kind: "hall", box: [.025, .055, .53, .78], height: [.43, .57, .70],
        material: "metal", color: "hull", variance: .05 },
      { id: "exchangers", kind: "cylinder", on: "machine-hall", box: [.12, .18, .76, .67], height: [.18, .25, .34],
        minTier: 2, repeat: { axis: "y", count: 1, perTier: 1, gap: .22 }, color: "trim" },
      { id: "pressure-vessels", kind: "tank", box: [.61, .035, .35, .30], height: [.29, .37, .48],
        repeat: { axis: "y", count: 1, perTier: 1, gap: .18 }, variance: .12 },
      { id: "feed-line", kind: "conveyor", box: [.55, .365, .43, .20], height: [.13, .19, .24],
        material: "metal", color: "trim" },
      { id: "support-bay", kind: "frame", box: [.60, .64, .36, .32], height: [.28, .36, .46], color: "accent" },
      { id: "control", kind: "antenna", on: "support-bay", box: [.46, .38, .41, .48], height: .31, minTier: 3 }
    ]
  });

  registerBlueprint({
    id: "compute-core", label: "Rechenkern", version: 1, foundation: "paved",
    palette: { hull: "#6e8990", trim: "#53626b", dark: "#222f39", metal: "#a1bec0", accent: "#62d6d4" },
    parts: [
      { id: "core", kind: "hall", box: [.065, .065, .86, .76], height: [.32, .42, .52], variance: .035 },
      { id: "data-racks", kind: "archive", on: "core", box: [.03, .04, .94, .38], height: [.17, .25, .33],
        color: "dark", repeat: { axis: "x", count: 1, perTier: 1, gap: .14 } },
      { id: "roof-cooling", kind: "radiator", on: "core", box: [.04, .49, .92, .48], height: [.16, .20, .25],
        repeat: { axis: "x", count: 2, perTier: 1, gap: .10 } },
      { id: "external-cooling", kind: "radiator", box: [.14, .84, .73, .14], height: [.13, .16, .22],
        color: "trim", repeat: { axis: "x", count: 1, perTier: 1, gap: .12 } }
    ]
  });

  registerBlueprint({
    id: "robot-depot", label: "Roboterdepot", version: 1, foundation: "paved",
    palette: { hull: "#c2b59b", metal: "#a19f97", trim: "#806b56", dark: "#343b43", accent: "#edba57" },
    parts: [
      { id: "service-bays", kind: "dock", box: [.045, .06, .90, .70], height: [.44, .54, .66],
        material: "ceramic", color: "hull", variance: .035 },
      { id: "charging-gantry", kind: "frame", box: [.52, .78, .40, .21], height: [.21, .28, .38], color: "accent" },
      { id: "charger", kind: "archive", box: [.075, .80, .28, .16], height: [.15, .19, .24], color: "trim" }
    ]
  });

  registerBlueprint({
    id: "relay-station", label: "Relaisstation", version: 1,
    palette: { hull: "#d9d4c6", metal: "#c7d4da", trim: "#718390", accent: "#519cac" },
    parts: [
      { id: "control", kind: "hall", box: [.045, .07, .40, .56], height: [.31, .38, .46], variance: .035 },
      { id: "telemetry", kind: "antenna", on: "control", box: [.11, .12, .73, .60], height: [.30, .43, .59], minTier: 2 },
      { id: "tracking-dish", kind: "dish", box: [.42, .14, .54, .65], height: [.73, .93, 1.12],
        color: "hull", variance: .075 },
      { id: "signal-cabinet", kind: "archive", box: [.11, .69, .29, .25], height: [.16, .21, .27], color: "trim", minTier: 3 }
    ]
  });

  registerBlueprint({
    id: "ore-processing", label: "Erzaufbereitung", version: 1,
    palette: { hull: "#ba9674", metal: "#a89986", trim: "#79614e", dark: "#37332d", accent: "#e2a054", soil: "#96573e" },
    parts: [
      { id: "crusher", kind: "hall", box: [.035, .055, .45, .59], height: [.38, .49, .62],
        color: "hull", material: "metal", variance: .03 },
      { id: "screening", kind: "radiator", on: "crusher", box: [.04, .18, .92, .66], height: [.12, .16, .21], minTier: 2 },
      { id: "feed-belt", kind: "conveyor", box: [.29, .57, .56, .19], height: [.19, .26, .33], color: "trim",
        axis: "x", variance: 0 },
      { id: "ore-inlet", kind: "hopper", box: [.69, .28, .29, .44], height: [.42, .57, .73], color: "trim", variance: .035 },
      { id: "stockpile", kind: "hopper", box: [.40, .80, .43, .18], height: [.17, .21, .26],
        color: "metal", minTier: 3 }
    ]
  });

  for (const blueprint of [
    {
      id: "research-lab", label: "Forschungslabor", foundation: "paved",
      palette: { hull: "#deddd1", trim: "#718085", glass: "#75bdce", accent: "#53b7bb" },
      parts: [
        { id: "clean-room", kind: "hall", box: [.04, .04, .59, .65], height: [.42, .53, .63], color: "hull" },
        { id: "instrument-deck", kind: "dish", on: "clean-room", box: [.16, .12, .68, .75], height: [.34, .43, .51], color: "hull" },
        { id: "sample-vaults", kind: "archive", box: [.67, .08, .29, .34], height: .28, color: "trim",
          repeat: { axis: "y", count: 1, perTier: 1, gap: .18 } },
        { id: "observation-bay", kind: "glazed-bay", box: [.66, .46, .30, .49], height: [.25, .32, .39] },
        { id: "clean-entry", kind: "airlock", box: [.23, .72, .41, .24], height: .27, color: "accent" }
      ]
    },
    {
      id: "fission-power", label: "Kernreaktor · Fission Surface Power",
      palette: { hull: "#ded1a8", trim: "#786f62", dark: "#31373d", metal: "#9ca6a7", accent: "#edb75d" },
      parts: [
        { id: "shield-housing", kind: "cylinder", box: [.045, .065, .46, .53], height: [.49, .61, .73], color: "hull" },
        { id: "housing-cap", kind: "cylinder", on: "shield-housing", box: [.10, .10, .78, .78], height: .12, color: "dark" },
        { id: "heat-rejection", kind: "radiator", box: [.58, .07, .35, .54], height: [.61, .75, .88], color: "dark",
          repeat: { axis: "x", count: 2, perTier: 1, gap: .27 } },
        { id: "transfer-loop", kind: "manifold", box: [.19, .63, .75, .20], height: .20, color: "trim" },
        { id: "control", kind: "archive", box: [.04, .86, .35, .12], height: .18, minTier: 2, color: "metal" }
      ]
    },
    {
      id: "propellant-plant", label: "Treibstoffproduktion", foundation: "paved",
      palette: { hull: "#dbd5bb", metal: "#9eaaa9", trim: "#777d7b", accent: "#df945c" },
      parts: [
        { id: "process-building", kind: "hall", box: [.03, .05, .41, .58], height: [.35, .45, .54], color: "hull", material: "metal" },
        { id: "heat-exchange", kind: "radiator", on: "process-building", box: [.12, .15, .74, .70], height: .19, minTier: 2 },
        { id: "storage", kind: "tank", box: [.48, .045, .49, .65], height: [.43, .57, .65],
          repeat: { axis: "x", count: 2, perTier: 1, gap: .13 }, color: "metal" },
        { id: "transfer", kind: "manifold", box: [.15, .71, .81, .24], height: [.21, .27, .32], color: "accent" }
      ]
    },
    {
      id: "landing-pad", label: "Landeplatz", foundation: "paved",
      route: { style: "approach", connections: ["south"] },
      palette: { dark: "#393939", trim: "#837d6c", metal: "#9e9c90", accent: "#e9ba63" },
      parts: [
        { id: "deck", kind: "pad", box: [.04, .02, .92, .92], height: [.065, .082, .10], variance: 0,
          material: "metal", color: "trim" },
        { id: "field-light", kind: "antenna", box: [.04, .06, .12, .13], height: [.16, .22, .28], color: "accent" }
      ]
    },
    {
      id: "logistics-hub", label: "Logistikzentrum", foundation: "paved",
      route: { style: "cargo", connections: ["south"] },
      palette: { hull: "#d6c3a8", trim: "#7e7565", accent: "#dfaa54" },
      parts: [
        { id: "freight-doors", kind: "dock", box: [.04, .04, .90, .55], height: [.44, .53, .64], color: "hull" },
        { id: "staging-left", kind: "archive", box: [.04, .64, .25, .31], height: .19, color: "accent",
          repeat: { axis: "y", count: 2, perTier: 1, gap: .17 } },
        { id: "staging-right", kind: "archive", box: [.72, .65, .24, .31], height: .20, color: "trim",
          repeat: { axis: "y", count: 1, perTier: 1, gap: .16 } },
        { id: "transfer-gantry", kind: "frame", box: [.32, .67, .35, .26], height: [.28, .40, .50], color: "accent" }
      ]
    },
    {
      id: "airlock-module", label: "Druckschleuse",
      route: { style: "plates", connections: ["east", "west"] },
      palette: { hull: "#dbd4bf", trim: "#747873", accent: "#7db2aa" },
      parts: [
        { id: "pressure-chamber", kind: "hall", box: [.16, .18, .59, .64], height: [.26, .34, .41], color: "hull", variance: 0 },
        { id: "outer-collar", kind: "airlock", box: [.67, .23, .33, .54], height: [.22, .26, .30], variance: 0, color: "accent" },
        { id: "inner-collar", kind: "airlock", box: [.00, .23, .30, .54], height: [.22, .26, .30], variance: 0, color: "trim" },
        { id: "vent", kind: "radiator", on: "pressure-chamber", box: [.27, .12, .48, .74], height: .12, color: "metal" }
      ]
    },
    {
      id: "radiation-shelter", label: "Strahlungsschutzraum",
      palette: { soil: "#9e6047", hull: "#d1b99e", trim: "#827268", accent: "#e5b575" },
      parts: [
        { id: "shielded-vault", kind: "berm", box: [.03, .025, .94, .95], height: [.39, .50, .62],
          material: "soil", color: "soil", variance: .045 },
        { id: "emergency-relay", kind: "antenna", box: [.81, .10, .14, .16], height: [.23, .33, .41], minTier: 2 }
      ]
    },
    {
      id: "rover-depot", label: "Garage · Rover-Depot", foundation: "paved",
      route: { style: "regolith", connections: ["south"] },
      palette: { hull: "#c5c8b8", glass: "#76a7b2", trim: "#717a75", accent: "#d6bd62" },
      parts: [
        { id: "service-garage", kind: "dock", box: [.035, .04, .93, .68], height: [.38, .49, .59],
          material: "ceramic", color: "hull" },
        { id: "rover-fleet", kind: "rover", box: [.055, .77, .37, .20], height: [.16, .20, .24],
          color: "hull", repeat: { axis: "y", count: 1, perTier: 1, gap: .13 } },
        { id: "charger", kind: "frame", box: [.70, .76, .26, .20], height: .27, color: "accent", minTier: 2 }
      ]
    },
    {
      id: "regolith-processing", label: "Regolith-Verarbeitung",
      palette: { hull: "#bfb6a0", metal: "#a6a08e", trim: "#826753", soil: "#ac674b", accent: "#dc954e" },
      parts: [
        { id: "sieve-tower", kind: "cylinder", box: [.05, .08, .34, .55], height: [.54, .67, .82], color: "hull" },
        { id: "raw-feed", kind: "hopper", box: [.56, .06, .39, .41], height: [.27, .34, .47], color: "trim" },
        { id: "sorting-belt", kind: "conveyor", box: [.24, .45, .68, .18], height: [.15, .22, .28], axis: "x", color: "accent" },
        { id: "bagging", kind: "frame", box: [.05, .70, .36, .25], height: .25, color: "trim" },
        { id: "processed-stock", kind: "archive", box: [.47, .72, .47, .20], height: .15,
          repeat: { axis: "x", count: 1, perTier: 1, gap: .23 }, color: "hull" }
      ]
    },
    {
      id: "ice-mining", label: "Eisbergbau",
      palette: { hull: "#c8d0cd", glass: "#9ccedb", soil: "#8d6c66", trim: "#667b83", accent: "#80c5d8" },
      parts: [
        { id: "extraction-mast", kind: "drill", box: [.04, .07, .50, .64], height: [.77, .99, 1.19], color: "trim" },
        { id: "ice-feed", kind: "hopper", box: [.59, .05, .37, .30], height: .33, color: "metal" },
        { id: "reservoir", kind: "tank", box: [.61, .42, .35, .51], height: [.36, .46, .55], color: "hull",
          repeat: { axis: "y", count: 1, perTier: 1, gap: .17 } },
        { id: "transfer", kind: "manifold", box: [.06, .77, .50, .19], height: .19, color: "glass" }
      ]
    },
    {
      id: "agri-sector", label: "Agrarsektor · Gewächshausverbund",
      route: { style: "grating", connections: ["south"] },
      palette: { hull: "#ded6bc", trim: "#898667", glass: "#82b792", plant: "#7aaa58", accent: "#8ab57f" },
      parts: [
        { id: "crop-halls", kind: "glazed-bay", box: [.04, .04, .91, .50], height: [.30, .35, .39],
          repeat: { axis: "y", count: 2, perTier: 1, gap: .17 }, variance: .025 },
        { id: "nursery-left", kind: "glazed-bay", box: [.05, .59, .34, .36], height: .27, variance: .035 },
        { id: "nursery-right", kind: "glazed-bay", box: [.61, .59, .34, .36], height: .27, variance: .035 },
        { id: "water-loop", kind: "manifold", box: [.18, .545, .64, .04], height: .068, color: "accent", minTier: 2 }
      ]
    }
  ]) registerBlueprint(blueprint);

  for (const [id, label, style, connections, palette] of [
    ["regolith-track", "Piste · Verdichteter Regolith", "regolith", ["north", "south"], { soil: "#aa7658" }],
    ["plate-walkway", "Plattenweg", "plates", ["north", "south"], { metal: "#acaaa0" }],
    ["grate-walkway", "Gittersteg", "grating", ["east", "west"], { metal: "#929e9e" }],
    ["landing-access", "Landefeld-Zufahrt", "approach", ["north", "south"], { accent: "#e9ba63" }],
    ["guidance-route", "Leitweg · Markierungen und Baken", "guidance", ["north", "east", "south"], { accent: "#a7d6ba" }],
    ["pressure-tube", "Drucktunnel · Verbindungsröhre", "tube", ["east", "west"], { accent: "#71b9b2" }],
    ["cargo-route", "Logistikweg · Frachtkorridor", "cargo", ["north", "east", "south", "west"], { accent: "#dfaa54" }]
  ]) registerBlueprint({ id, label, palette, route: { style, connections }, parts: [] });

  globalThis.MarsAssetGenerator = Object.freeze({
    generateModuleSprite, toPNG, clearCache, registerBlueprint, getBlueprint, listArchetypes,
    get types() { return Object.freeze([...registry.keys()]); }
  });
})();
