/* HY7 grid geometry and isometric draw order. */
(function (root) {
 "use strict";
 const keys = ["x", "y", "w", "h"];
 const valid = box => !!box && keys.every(key => Number.isFinite(box[key])) && box.w > 0 && box.h > 0;
 const same = (a,b) => !!a && !!b && keys.every(key => a[key] === b[key]);
 const within = (box,w,h) => valid(box) && box.x >= 0 && box.y >= 0 && box.x + box.w <= w && box.y + box.h <= h;
 const overlap = (a,b) => valid(a) && valid(b) &&
  a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
 const contains = (box,point) => valid(box) && point.x >= box.x && point.x < box.x + box.w &&
  point.y >= box.y && point.y < box.y + box.h;
 const solidZones = scene => (scene.zones || []).filter(z => z.kind !== "district");
 const occupied = scene => (scene.modules || []).concat(solidZones(scene)).filter(valid);

 function issue(box,scene,w,h,previous) {
  if (!within(box,w,h)) return "Fläche liegt außerhalb der Karte oder ist ungültig";
  if (box.kind === "district") return null;
  const hit = occupied(scene).find(other => other !== previous && overlap(box,other));
  return hit ? "Fläche überschneidet " + (hit.n || hit.id) : null;
 }
 function pairs(items) {
  return items.flatMap((a,i) => items.slice(i+1).filter(b => overlap(a,b)).map(b => [a.id,b.id]));
 }
 function audit(scene,w,h) {
  const modules = scene.modules || [], zones = solidZones(scene);
  return {
   overlaps: pairs(modules),
   zoneOverlaps: modules.flatMap(m => zones.filter(z => overlap(m,z)).map(z => [m.id,z.id])),
   zonePairs: pairs(zones),
   outside: modules.concat(scene.zones || []).filter(box => !within(box,w,h)).map(box => box.id)
  };
 }
 const left = box => box.x - box.y - box.h;
 const right = box => box.x + box.w - box.y;
 const front = box => box.x + box.y + box.w + box.h;
 const behind = (a,b) => a.x + a.w <= b.x || a.y + a.h <= b.y;

 function sortModules(modules) {
  const ordered = modules.slice().sort((a,b) => front(a) - front(b));
  const waiting = new Set(ordered), result = [];
  while (waiting.size) {
   const next = ordered.find(a => waiting.has(a) && !ordered.some(b => waiting.has(b) && b !== a &&
    right(b) > left(a) && right(a) > left(b) && behind(b,a) && !behind(a,b)));
   const module = next || waiting.values().next().value;
   waiting.delete(module);
   result.push(module);
  }
  return result;
 }

 function personSlot(person,modules) {
  const cross = person.x - person.y, depth = person.x + person.y;
  const index = modules.findIndex(({m}) => {
   if (cross < left(m) || cross > right(m)) return false;
   const edge = Math.min(2*(m.x + m.w) - cross, 2*(m.y + m.h) + cross);
   return depth < edge - .001;
  });
  return index < 0 ? modules.length : index;
 }
 root.AresHy7Map = Object.freeze({valid,same,within,contains,occupied,issue,audit,sortModules,personSlot});
})(globalThis);
