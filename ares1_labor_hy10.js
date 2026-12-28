
(()=>{
const Mission=globalThis.AresHy9Mission;
const Questions=globalThis.AresHy10Questions;
let HY9,hy10Trace,hy10Report,hy10Origin;
const $=i=>document.getElementById(i),T=10,SOL=Mission.SOL,BASE_W=80,BASE_H=45;let W=BASE_W,H=BASE_H,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
/* Ein Token-System für DOM und Canvas. WORLD.assets.styleGuide zeigt hierauf. */
const TOKENS={bg:"#12100e",panel:"#221d18",line:"#3a3128",text:"#f2e8dc",muted:"#b6a895",accent:"#e8a33d",warn:"#c86b3c",danger:"#c4553b",exe:"#8fa876",arc:"#7fa6c4",night:"#1c2033",draft:"#c9bca8",terrain:"#6b4430",road:"#b79a78",label:"#2a1e16"};
const TOKCSS={bg:"--bg",panel:"--p",line:"--l",text:"--t",muted:"--m",accent:"--a",warn:"--r",danger:"--danger",exe:"--exe",arc:"--arc",night:"--night",draft:"--draft"};
function syncTokens(){for(const k in TOKCSS)document.documentElement.style.setProperty(TOKCSS[k],TOKENS[k])}
syncTokens();
const M={hab:{n:"Habitat",x:34,y:18,w:12,h:9,c:"#b98a62"},gh:{n:"Gewächshaus",x:8,y:6,w:14,h:8,c:"#8fa86b"},isru:{n:"ISRU-Anlage",x:58,y:6,w:13,h:8,c:"#9baec4"},
sol:{n:"Solarfeld",x:8,y:30,w:16,h:9,c:"#d9a441"},fab:{n:"Fabrik",x:56,y:31,w:14,h:8,c:"#c4774c"},lab:{n:"Labor",x:34,y:5,w:12,h:7,c:"#a98ba6"},
med:{n:"Klinik",x:20,y:19,w:8,h:7,c:"#c88c80"},gov:{n:"Rat",x:52,y:19,w:8,h:7,c:"#e8a33d"},pad:{n:"Landepad",x:34,y:33,w:12,h:8,c:"#cfc0ae"}};
const homeAreas=Object.fromEntries(Object.entries(M).map(([id,m])=>[id,m.w*m.h]));
const R={gh:"Agrartechniker:in",isru:"ISRU-Techniker:in",sol:"Energietechniker:in",fab:"Ingenieur:in",lab:"Wissenschaftler:in",med:"Mediziner:in",gov:"Verwalter:in",pad:"Pilot:in",smith:"Werkzeugbauer:in"};
const TL={gh:"Hydroponik-Kit",isru:"Elektrolyse-Modul",sol:"Wartungsdrohne",fab:"CNC-Fräse",lab:"Analysegerät",med:"Medizin-Kit",gov:"Rats-Terminal",pad:"Lande-Rig",smith:"Replikator"};
const JD={gh:"Betreibt die Hydroponik; braucht ein Hydroponik-Kit.",isru:"Gewinnt O₂ und Wasser; braucht ein Elektrolyse-Modul.",sol:"Wartet Solarfelder; braucht eine Wartungsdrohne.",fab:"Fertigt Teile und repariert; braucht eine CNC-Fräse.",lab:"Forscht; braucht ein Analysegerät.",med:"Versorgt Kranke; braucht ein Medizin-Kit.",gov:"Koordiniert den Rat; braucht ein Terminal.",pad:"Betreut Landungen; braucht ein Lande-Rig.",smith:"Baut Werkzeuge für alle (6 kg Material, ca. 2 h); braucht einen Replikator."};
const K={isru:12,gh:8.5,fab:12},Wt={gh:24,isru:17,sol:9,fab:15,lab:13,med:7,gov:6,pad:6,smith:3},wm=k=>M[k=="smith"?"fab":k],N={...Mission.NEED,ma:.3};
const RL={o2:"Sauerstoff",wa:"Wasser",fo:"Nahrung",ma:"Material",pf:"Strom"},RC={o2:"#8fb8c4",wa:"#8faec4",fo:"#9cb07a",ma:"#c98a5e",pf:"#e0ae4a"};
const F=["Lukas","Amara","Yuki","Mateo","Ingrid","Omar","Priya","Chen","Elena","Kofi","Sven","Lina","Noah","Mira","Jonas","Ayla","Felix","Nadia","Tomas","Freya","Karim","Zoe","Ivan","Hana","Leo","Sofia","Elias","Nora","Milo","Ada","Ruben","Kira","Oskar","Layla","Ben","Maya","Arne","Selin","Dario","Lena"],L=["Weber","Okafor","Tanaka","Silva","Novak","Haddad","Rao","Lindqvist","Moreau","Mensah","Petrov","Cruz","Berg","Sato","Khan","Vogel","Reyes","Fischer","Olsen","Duarte","Brandt","Ito","Kovac","Larsen","Meyer","Nakamura","Solberg","Wolff","Bauer","Cohen","Jensen","Rossi","Fuchs","Morgan","Ahmadi","Schmidt","Yilmaz","Novotny","Kaya","Ehler"];
let lc=0,lcn=0,tf=1,evl=[],ext=0,A,S,pol,dust,simMin,series,dead,treas,rnd,speed=1,pause=0,run=0,sel=null,bub,sol,pf,solW,medW,padW,scar,coop,ints,dir,rr,intAcc,seed,evs,llm={act:0,down:0,on:1},last=0,ids,BAU,LAYOUT,INO,TOOL;
function resetGlobals(){pause=0;run=0;speed=1;rr=0;intAcc=0;lc=lcn=0;llm.act=0;llm.down=0;llm.on=0;if(typeof GOD!=="undefined"){GOD.energy=GOD.maxEnergy;GOD.stability=100;GOD.discoveries=[];GOD.pending=[];}ANDROID.time=0;ANDROID.mouseX=ANDROID.mouseY=null;sel=null;$("pz").textContent="Pause";document.querySelectorAll(".sp").forEach((b,i)=>b.classList.toggle("on",i==0))}
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const isHex=c=>/^#[0-9a-fA-F]{6}$/.test(c);
const copyLayout=L=>JSON.parse(JSON.stringify(L));
const mul=a=>{const next=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};next.state=()=>a;return next};
const BT={lager:{n:"Lager",res:"ma",bonus:.35,c:"#c98a5e",kw:/lager|speicher|storage|depot/i},gewaechshaus:{n:"Gewächshaus",res:"fo",bonus:.25,c:"#8fa86b",kw:/gewächs|farm|garten|grün|pflanze/i},wassertank:{n:"Wassertank",res:"wa",bonus:.25,c:"#8faec4",kw:/wasser|tank/i},o2tank:{n:"Sauerstofftank",res:"o2",bonus:.25,c:"#8fb8c4",kw:/sauerstoff|o2|oxygen|atmer/i},solar:{n:"Solarpark",power:.1,c:"#e0ae4a",kw:/solar|energie|strom|photovoltaik/i},labor:{n:"Labor",sci:.15,c:"#a98ba6",kw:/labor|forschung|analyse/i},klinik:{n:"Klinik",heal:.15,c:"#c88c80",kw:/klinik|medizin|gesundheit/i},werkstatt:{n:"Werkstatt",tool:.12,c:"#c4774c",kw:/werkstatt|werkzeug|replikator/i},unbekannt:{n:"Bauwerk",c:"#b6a895",kw:/.*/}};
const inoSum=key=>ecoSites.reduce((sum,m)=>sum+(BT[m.kind]?.[key]||0),0);
const cap=k=>Math.max(1,ecoCaps[k]||0);
const hr=()=>(simMin%SOL)/SOL*24,clock=()=>{const h=hr();return String(h|0).padStart(2,"0")+":"+String((h%1)*60|0).padStart(2,"0")};
/* Update #001/#002: getrennte, scrollbare Kommunikations- und Ereignis-Logs.
   Die Karte traegt nur noch kompakte Rollen-Badges. */
const lg=(w,m,hl,empf)=>{
  const s=String(m==null?"":m),kategorie=hl?"Ereignis":"Kommunikation";
  evl.push({Zeitstempel:`S${sol} ${clock()}`,Kategorie:kategorie,Akteur:w,Empfaenger:hl?"ALLE":empf||"",Inhalt:s});
  if(evl.length>5000)evl.shift();
  const main=hl?$("evlog"):$("comm");
  const line=`<span class="mono">S${sol} ${clock()}</span> ${hl?"<b>":""}${esc(w)}${hl?"</b>":""}: ${esc(s)}`;
  /* Kommunikation: gleiche Standardfloskeln im Panel zusammenfassen.
     Roh-Log (evl/#log/CSV-Export) bleibt unveraendert vollstaendig. */
  if(main&&!hl){
    const key=String(idHash(s)),hit=[...main.children].find(el=>el.dataset&&el.dataset.k===key);
    if(hit){const cnt=(+hit.dataset.n||1)+1;hit.dataset.n=String(cnt);hit.innerHTML=line+` <b style="color:var(--a)">×${cnt}</b>`;main.prepend(hit)}
    else{const p=document.createElement("p");p.dataset.k=key;p.dataset.n="1";p.innerHTML=line;main.prepend(p)}
    while(main.children.length>120)main.lastChild.remove();
  }else if(main){const p=document.createElement("p");p.innerHTML=line;main.prepend(p);while(main.children.length>120)main.lastChild.remove()}
  const old=$("log");if(old){const q=document.createElement("p");q.innerHTML=line;old.prepend(q);while(old.children.length>40)old.lastChild.remove()}
};
const COL=globalThis.AresHy6Colony;
const HY7=globalThis.AresHy7Map;
const resourceName={...RL,kn:"Wissen",regolith:"Regolith",ice:"Roh-Eis",feed:"Nährstoffe / CO₂",power:"Strom"};
let econ,ecoSites=[],ecoCaps={},ecoFocus,ecoHudAt=0;
function freshEconomy(saved){
 econ={today:{},last:{},lastSol:0,minutes:0,lastMinutes:0,startCrew:A.length,...saved};
 ecoSites=[];ecoCaps={};ecoHudAt=0;
 refreshEconomy();
}
function refreshEconomy(){
 ecoSites=(LAYOUT?.modules||[]).map(m=>{
  const type=INO?.registry.find(b=>b.id===m.id)?.type;
  const added=Object.hasOwn(COL.builds,type)?COL.builds[type]:null;
  const base=Object.hasOwn(COL.homes,m.id)?COL.homes[m.id]:null;
  const area=m.w*m.h,referenceArea=base?homeAreas[m.id]:added?added[2]*added[3]:area;
  const referenceTier=base?2:1,tier=clamp(Number(m.tier??m.spec?.tier)||referenceTier,1,3);
  const scale=Math.max(.25,area/referenceArea)*(1+(tier-referenceTier)*.25)*(base?Math.max(.06,econ.startCrew/100):1);
  const storage={};
  for(const [k,v] of Object.entries(base?.[2]||added?.[6]||{}))storage[k]=Math.round(v*scale);
  return {id:m.id,n:m.n,kind:base?m.id:type,purpose:base?.[0]||added?.[0]||"Ohne Betriebsprofil",load:(base?.[1]??added?.[5]??Math.max(.5,m.w*m.h*.03))*scale,scale,storage};
 });
 ecoCaps=Object.fromEntries(Object.keys(N).map(k=>[k,ecoSites.reduce((sum,m)=>sum+(m.storage[k]||0),0)]));
}
function rollEconomy(){
 econ.last=econ.today;econ.lastSol=sol-1;econ.lastMinutes=econ.minutes;
 econ.today={};econ.minutes=0;
}
function flow(id,key,amount){
 const actual=COL.move(S,key,amount,key==="kn"?Infinity:cap(key));
 COL.record(econ.today,id,key,actual);
 return actual;
}
function stockRoom(key){return Math.max(0,cap(key)-S[key])}
function installedSolarKW(){return ecoSites.filter(m=>m.kind==="solar").reduce((kW,m)=>kW+15*m.scale,0)}
function powerStep(s,n){
 const start=simMin-s;
 const experimentDust=RESEARCH.experiment?.kind==="dust"&&RESEARCH.experiment.trialSol===sol ? 0.35 : 1;
 const result=Mission.balance(HY9,{
  start,minutes:s,crew:n,dust:Math.min(dust.f,experimentDust,M.sol.down?.5:1),phase:((start+s/2)%SOL)/SOL,stock:S,cap,
  move:(key,amount)=>COL.move(S,key,amount,cap(key)),
  record:(id,key,amount)=>COL.record(econ.today,id,key,amount),
  ration:Math.min(pol.ration,HY8.ration),solarExtraKW:installedSolarKW(),civicExtraKW:0,harvestFactor:1
 });
 Questions.recordPower(hy10Trace,start,s,result,SOL);
 pf=result.critical?.55+.45*result.maintenancePower:0;
 const served=Object.values(result.loadKWh).reduce((total,load)=>total+load,0);
 HY8.powerDemand+=(served+result.civicShortKWh+result.criticalShortKWh)*60;
 HY8.unserved+=(result.civicShortKWh+result.criticalShortKWh)*60;
 HY8.powerMinutes+=s;
 HY8.powerDisrupted ||= dust.f<1||experimentDust<1||!!M.sol.down||Object.values(HY9.faults).some(Boolean)||HY9.isolation;
}
function industryStep(k,q){
 if(k==="fab"){
  const made=flow(k,"ma",K.fab*N.ma*q);
  COL.record(econ.today,k,"regolith",-made);
 }else if(k==="lab")flow(k,"kn",3*q*(1+inoSum("sci")));
}
function hy9Boundary(s){
 const pending=[...Object.values(HY9.faults).map(f=>f?.until),HY9.crack?.verifyAt,HY9.crack?.returnAt,HY9.cargo?.returnAt];
 if(HY9.bio.running)pending.push(HY9.bio.lastSample+SOL);
 return pending.reduce((slice,at)=>at>simMin+1e-8?Math.min(slice,at-simMin):slice,s);
}
function economyHud(){
 const el=$("buildingValues");
 if(!el||!econ||Date.now()<ecoHudAt)return;
 const picker=$("buildingChoice");
 if(!el.open)return;
 ecoHudAt=Date.now()+1000;
 const options=ecoSites.map(m=>[m.id,m.n]).concat([["reserve","Versorgung und Lieferungen"]]);
 const key=JSON.stringify(options);
 if(ecoFocus!==key){
  ecoFocus=key;
  const prev=picker.value;
  picker.replaceChildren(...options.map(([id,name])=>new Option(name,id)));
  if(options.some(o=>o[0]===prev))picker.value=prev;
 }
 const id=picker.value,m=ecoSites.find(b=>b.id===id),cur=econ.today[id],prior=econ.last[id];
 const items=[...new Set([...Object.keys(m?.storage||{}),...Object.keys(cur?.in||{}),...Object.keys(cur?.out||{}),...Object.keys(prior?.in||{}),...Object.keys(prior?.out||{}),...(m?.load||["sol","solar"].includes(m?.kind)?["power"]:[])])];
 const number=(n,d=1)=>Number(n||0).toLocaleString("de-DE",{maximumFractionDigits:d});
 const val=(v,k)=>v?number(v,2)+(k==="power"?" kWh":k==="kn"?" Pkt.":" kg"):"–";
 $("buildingProfile").textContent=m?m.purpose+(m.kind==="hab"?" · "+number(Math.max(m.load,A.length*.48))+" kW Soll":m.load?" · "+number(m.load)+" kW Soll":""):"Notkäufe und Reservestrom";
 $("buildingPeriods").textContent="Sol "+sol+" · "+number(econ.minutes/60)+" h bilanziert"+(econ.lastSol?" / Sol "+econ.lastSol+" · "+number(econ.lastMinutes/60)+" h":"");
 $("buildingBody").innerHTML=items.map(k=>`<tr><th scope="row">${esc(resourceName[k]||k)}</th><td>${val(cur?.in?.[k],k)}</td><td>${val(cur?.out?.[k],k)}</td><td>${val(prior?.in?.[k],k)}</td><td>${val(prior?.out?.[k],k)}</td><td>${val(m?.storage[k],k)}</td></tr>`).join("")||'<tr><td colspan="6">Noch keine gebuchten Werte.</td></tr>';
}

const spot=k=>{let m=null;if(INO&&INO.registry&&INO.registry.some(b=>b.id==k))m=LAYOUT.modules.find(x=>x.id==k);if(!m)m=wm(k);if(!m)return[40,28];return[m.x+1+rnd()*Math.max(1,m.w-2),m.y+1+rnd()*Math.max(1,m.h-2)]};
function mk(){let r=rnd()*100,k;for(k in Wt){if((r-=Wt[k])<0)break}const id=ids++;
return{id,name:F[id%F.length]+" "+L[(Math.floor(id/F.length)+id*7)%L.length],role:k,x:M.hab.x+rnd()*M.hab.w,y:M.hab.y+M.hab.h+1,tx:40,ty:28,e:60+rnd()*40,h:100,mo:.7+rnd()*.3,aw:rnd()*300,sl:0,ws:0,w:50,flex:rnd(),n:{s:rnd(),d:rnd(),r:rnd()},nx:rnd()*40,mem:[],inv:rnd()<.85?{tk:k,t:50+rnd()*50,name:TL[k],wear:.003,eff:1}:{tk:"",t:0,name:"",wear:.003,eff:1},hist:[],P:{goal:"Rolle erfüllen",tag:"role",rel:{},ltm:[],aw:[],sa:"",help:null,ex:0,cc:{act:"social",intent:"",tag:"role"},t:{m:rnd()*120,a:rnd()*15,g:rnd()*180,s:rnd()*60}},cv:null,job:null,jp:0,cl:0,th:"Schichtbeginn.",act:"social",wk:0,lu:0,helps:0}}
function init(n,sd){resetGlobals();HY8=freshHY8();W=BASE_W;H=BASE_H;WORLD.zones=[];WORLD.terrainPatches=[];EXPANSION.pending=[];RESEARCH.samples=[];RESEARCH.findings=[];RESEARCH.experiment=null;RESEARCH.rq="rq1";PB_BRIDGED.clear();seed=sd;rnd=mul(sd);ids=0;evl=[];ext=0;A=[];for(let i=0;i<n;i++)A.push(mk());S={o2:0,wa:0,fo:0,ma:0,kn:0};
tf=A.filter(x=>x.inv.tk==x.role&&x.inv.t>15).length/A.length;pol={ration:1,sci:.3,tax:15};dust={f:1,until:0};simMin=6*60;series=[];dead=0;treas=300;bub=[];sol=1;pf=1;solW=A.length*.09;medW=1;padW=0;coop=0;ints=1;dir="Überlebt, baut die Kolonie aus, forscht verantwortungsvoll.";rr=0;intAcc=0;evs=0;["log","comm","evlog"].forEach(id=>{const el=$(id);if(el)el.innerHTML=""});$("dir").textContent="Direktive: "+dir;
for(const k in M)M[k].down=0;LAYOUT=defaultLayout();ISO.fit=true;ISO.motion=new WeakMap();BAU={status:"idle",mailbox:[],wait:[],history:[],draft:null,cache:null,draftVersion:0,cachedVersion:0,activeVersion:1,deployedSol:0,lastPost:{},lastOps:0,note:""};
INO={known:new Set(Object.keys(M)),registry:[],queue:[],status:"idle"};HY9=Mission.create(sd,n,simMin);hy10Reset("Neuer Lauf");freshEconomy();for(const k in N)S[k]=cap(k)*.67;
TOOL={status:"idle",mailbox:[],jobs:[],registry:{},logs:[],lastReq:{}};duoReset();Object.keys(TL).forEach(k=>TOOL.registry[k]={id:k,name:TL[k],role:k,eff:1,wear:.003,cost:6});
lg("MISSION",`ARES-1 gelandet: ${n} Kolonisten, Seed ${sd}.`,1);bg();makeSpecialistSprites();
 if(typeof researchSample==="function"){researchSample();researchEvaluate();researchHud()}}
function defaultLayout(){return{v:1,theme:{font:"bold 10px sans-serif",label:TOKENS.label,road:TOKENS.road,terrain:TOKENS.terrain},terrain:{cx:400,cy:225,rx:380,ry:205},modules:Object.keys(M).map(k=>({id:k,n:M[k].n,x:M[k].x,y:M[k].y,w:M[k].w,h:M[k].h,c:M[k].c,label:1})),roads:Object.keys(M).filter(k=>k!="hab").map(k=>["hab",k]),decor:[]}}
const DECOR=["crater","rock","pipe","panel"];
function placeBuilderModule(layout, previous, next){
 if(!HY7.same(previous,next)&&HY7.issue(next,{modules:layout.modules,zones:WORLD.zones},W,H,previous))return;
 if(previous)Object.assign(previous,next);
 else layout.modules.push(next);
}
const OPS={
addModule(L,o){
 if(!/^b[A-Za-z0-9_]{0,10}$/.test(o.id||"")||L.modules.length>=28||L.modules.some(m=>m.id===o.id))return;
 placeBuilderModule(L,null,{id:o.id,n:String(o.n||"Modul").slice(0,18),x:+o.x||0,y:+o.y||0,w:clamp(+o.w||4,2,20),h:clamp(+o.h||3,2,15),c:isHex(o.c)?o.c:"#9cb07a",label:1});
},
moveModule(L,o){
 const m=L.modules.find(x=>x.id===o.id);
 if(m)placeBuilderModule(L,m,{...m,x:+o.x||0,y:+o.y||0});
},
resizeModule(L,o){
 const m=L.modules.find(x=>x.id===o.id);
 if(m)placeBuilderModule(L,m,{...m,w:clamp(+o.w||m.w,2,20),h:clamp(+o.h||m.h,2,15)});
},
styleModule(L,o){const m=L.modules.find(x=>x.id==o.id);if(!m)return;if(isHex(o.c))m.c=o.c;if(o.n)m.n=String(o.n).slice(0,18);if(o.label!=null)m.label=o.label?1:0},
removeModule(L,o){if(M[o.id]||o.id=="hab")return;L.modules=L.modules.filter(m=>m.id!=o.id);L.roads=L.roads.filter(q=>q[0]!=o.id&&q[1]!=o.id)},
addRoad(L,o){const ids={};L.modules.forEach(m=>ids[m.id]=1);if(!ids[o.from]||!ids[o.to]||o.from==o.to||L.roads.length>=60)return;if(!L.roads.some(q=>(q[0]==o.from&&q[1]==o.to)||(q[0]==o.to&&q[1]==o.from)))L.roads.push([o.from,o.to])},
removeRoad(L,o){L.roads=L.roads.filter(q=>!(q[0]==o.from&&q[1]==o.to))},
addDecor(L,o){if(!DECOR.includes(o.type)||L.decor.length>=120)return;L.decor.push({type:o.type,x:clamp(+o.x||0,0,W),y:clamp(+o.y||0,0,H),r:clamp(+o.r||1,.5,5),c:isHex(o.c)?o.c:"#7c4a34"})},
clearDecor(L){L.decor=[]},
setTheme(L,o){if(isHex(o.road))L.theme.road=o.road;if(isHex(o.label))L.theme.label=o.label;if(isHex(o.terrain))L.theme.terrain=o.terrain;if(o.font&&String(o.font).length<40)L.theme.font=String(o.font)},
reset(L){
 const base=defaultLayout(), scene={modules:[],zones:WORLD.zones};
 for(const m of base.modules){
  const prior=L.modules.find(x=>x.id===m.id);
  if(!HY7.same(prior,m)&&HY7.issue(m,scene,W,H))return;
  scene.modules.push(m);
 }
 return {...base,zones:L.zones,terrainPatches:L.terrainPatches};
}};
const HEXNAME={weiss:"#ffffff",white:"#ffffff",schwarz:"#000000",black:"#000000",gruen:"#9cb07a",green:"#9cb07a",rot:"#c4553b",red:"#c4553b",blau:"#7fa6c4",blue:"#7fa6c4",gelb:"#e0ae4a",yellow:"#e0ae4a",orange:"#c86b3c",lila:"#a98ba6",cyan:"#8fb8c4",grau:"#b6a895",gray:"#b6a895"};
const normColor=c=>isHex(c)?c:HEXNAME[String(c||"").toLowerCase().replace(/^#/,"")]||null;
const DECORALIAS={baum:"crater",tree:"crater",krater:"crater",crater:"crater",fels:"rock",rock:"rock",rohr:"pipe",pipe:"pipe",tafel:"panel",panel:"panel"};
function normalizeOps(base,ops){return (Array.isArray(ops)?ops:[]).slice(0,12).map(o=>{if(!o||typeof o!="object")return null;const q=Object.assign({},o);
if(q.op=="addModule"&&!/^b[A-Za-z0-9_]{0,10}$/.test(q.id||"")){let i=1;while(base.modules.some(m=>m.id=="b"+i))i++;q.id="b"+i}
if(q.c)q.c=normColor(q.c)||q.c;if(q.road)q.road=normColor(q.road)||q.road;if(q.label&&typeof q.label=="string")q.label=normColor(q.label)||q.label;if(q.terrain)q.terrain=normColor(q.terrain)||q.terrain;
if(q.type)q.type=DECORALIAS[String(q.type).toLowerCase()]||q.type;return q}).filter(Boolean)}
function applyOps(base,ops){let L=copyLayout(base),n=0;
for(const o of normalizeOps(base,ops)){const f=Object.prototype.hasOwnProperty.call(OPS,o.op)?OPS[o.op]:null;if(typeof f!="function")continue;const snap=JSON.stringify(L);const r=f(L,o);if(r)L=r;if(JSON.stringify(L)!==snap)n++}
const changed=n>0;L.v=changed?base.v+1:base.v;return{layout:L,n,changed}}
function syncModulesFromLayout(){const mods={};LAYOUT.modules.forEach(m=>mods[m.id]=m);for(const k in M){const m=mods[k];if(!m)continue;M[k].x=m.x;M[k].y=m.y;M[k].w=m.w;M[k].h=m.h;M[k].c=m.c;M[k].n=m.n}if(econ)refreshEconomy()}
function bg(){
 seedDefaultAssets();worldPullFromLayout();ISO.ground=null;ISO.modules=null;ISO.audit=null;
 isoResize();
}
function commissionFallback(m){const s=(m.n+" "+(BAU&&BAU.note||"")+" "+((BAU&&BAU.history)||[]).slice(-3).map(x=>x.text).join(" ")).toLowerCase();
for(const k in BT)if(k!="unbekannt"&&BT[k].kw.test(s))return{type:k,name:BT[k].n};
let best="unbekannt",bd=1e9;const h=c=>[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];const mc=h(isHex(m.c)?m.c:"#b6a895");
for(const k in BT){if(k=="unbekannt")continue;const c=h(BT[k].c),d=Math.abs(c[0]-mc[0])+Math.abs(c[1]-mc[1])+Math.abs(c[2]-mc[2]);if(d<bd){bd=d;best=k}}return{type:best,name:BT[best].n}}
async function processCommissionQueue(){if(!INO||!INO.queue.length||INO.status=="identifying")return;const item=INO.queue[0],m=LAYOUT.modules.find(x=>x.id==item.id);
if(!m){INO.queue.shift();return}INO.status="identifying";llm.act++;let type,name;
try{const d=await llmJ(`Du bist INBETRIEBNAHME-Agent der Mars-Kolonie ARES-1. Du erkennst neue Bauwerke im Canvas-Layout, bestimmst ihren Typ und gibst ihnen einen korrekten deutschen Namen. Typen: ${Object.keys(BT).join(", ")}. Bauwerk: ${JSON.stringify(m)}. Baumeister-Notiz: ${(BAU&&BAU.note)||"–"}. Antworte nur als JSON: {"type":"lager","name":"Lager","note":"..."}`,200);
if(d&&BT[d.type]){type=d.type;name=String(d.name||BT[type].n).slice(0,18)}else{const c=commissionFallback(m);type=c.type;name=c.name}}catch(e){const c=commissionFallback(m);type=c.type;name=c.name}finally{llm.act--}
if(!BT[type]){type="unbekannt";name=name||"Bauwerk"}INO.registry.push({id:m.id,type,name,openedSol:sol,source:(BAU&&BAU.note)||""});INO.known.add(m.id);m.n=name;refreshEconomy();bg();
INO.queue.shift();INO.status="idle";lg("INBETRIEBNAHME",`${name} eröffnet (Typ ${type}) – für alle Kolonisten nutzbar.`,1)}
function scanNewBuildings(){if(!INO)return;const fresh=LAYOUT.modules.filter(m=>!INO.known.has(m.id));
fresh.forEach(m=>{if(!INO.queue.some(q=>q.id==m.id))INO.queue.push({id:m.id})});if(fresh.length)lg("INBETRIEBNAHME",`${fresh.length} neue Bauwerke im Canvas erkannt.`,1);processCommissionQueue()}

const ANDROID={time:0,spec:{}};
function drawAndroidHead(g,cx,cy,s,st){
 st=st||{};const t=ANDROID.time,A=st.accent||TOKENS.accent,B=st.secondary||TOKENS.exe,INK="#2a1e16",BASE="#6b5540",LIGHT="#9a7c5c",DARK="#3d2f24";
 g.save();g.translate(cx,cy);g.scale(s,s);g.globalAlpha=st.glow==null?1:st.glow;
 g.fillStyle=DARK;g.beginPath();g.moveTo(-45,110);g.lineTo(45,110);g.lineTo(70,250);g.lineTo(-70,250);g.closePath();g.fill();g.strokeStyle=INK;g.lineWidth=3;g.stroke();
 for(let i=-2;i<=2;i++){g.strokeStyle=A;g.lineWidth=1.2;g.beginPath();g.moveTo(i*18,120);g.lineTo(i*12,240);g.stroke()}
 g.fillStyle=BASE;g.beginPath();g.moveTo(0,-170);g.bezierCurveTo(90,-170,135,-80,120,20);g.bezierCurveTo(110,90,70,140,45,170);g.lineTo(0,185);g.lineTo(-45,170);g.bezierCurveTo(-70,140,-110,90,-120,20);g.bezierCurveTo(-135,-80,-90,-170,0,-170);g.closePath();g.fill();g.strokeStyle=INK;g.lineWidth=3;g.stroke();
 g.fillStyle=LIGHT;g.beginPath();g.moveTo(0,-145);g.bezierCurveTo(75,-145,105,-70,95,10);g.bezierCurveTo(85,90,50,130,35,155);g.lineTo(0,165);g.lineTo(-35,155);g.bezierCurveTo(-50,130,-85,90,-95,10);g.bezierCurveTo(-105,-70,-75,-145,0,-145);g.closePath();g.fill();g.strokeStyle=INK;g.lineWidth=2;g.stroke();
 g.fillStyle=DARK;g.beginPath();g.moveTo(-95,15);g.quadraticCurveTo(0,45,95,15);g.lineTo(85,90);g.quadraticCurveTo(0,115,-85,90);g.closePath();g.fill();
 g.fillStyle=A;for(let i=-3;i<=3;i++)if(i)g.fillRect(i*7-1,-115,2,6);
 g.strokeStyle=A;g.lineWidth=1.5;g.beginPath();g.moveTo(0,-135);g.lineTo(0,-85);g.moveTo(-30,-70);g.lineTo(-50,-40);g.lineTo(-45,20);g.lineTo(-65,60);g.moveTo(30,-70);g.lineTo(50,-40);g.lineTo(45,20);g.lineTo(65,60);g.stroke();
 const pulse=Math.sin(t*4)*.2+.8;g.fillStyle=B;[[-50,-40],[50,-40],[-65,60],[65,60]].forEach(p=>{g.beginPath();g.arc(p[0],p[1],2.2*pulse,0,7);g.fill()});
 const gx=st.gazeX||0,gy=st.gazeY||0,px=clamp(gx,-8,8),py=clamp(gy,-6,6);
 [-38,38].forEach(ex=>{g.save();g.translate(ex,-25);g.fillStyle="#19120d";g.beginPath();g.ellipse(0,0,36,20,0,0,7);g.fill();g.strokeStyle=INK;g.lineWidth=2;g.stroke();
 if(st.sleep){g.strokeStyle=A;g.lineWidth=3;g.beginPath();g.moveTo(-14,0);g.lineTo(14,0);g.stroke()}
 else{g.fillStyle=A;g.beginPath();g.arc(px,py,10,0,7);g.fill();g.fillStyle="#120c08";g.beginPath();g.arc(px,py,4,0,7);g.fill();g.fillStyle="#f2e8dc";g.beginPath();g.arc(px-3,py-3,1.8,0,7);g.fill()}g.restore()});
 g.strokeStyle=INK;g.lineWidth=3;g.beginPath();g.moveTo(-55,10);g.quadraticCurveTo(-75,45-Math.sin(t*2)*2,-45,80);g.moveTo(55,10);g.quadraticCurveTo(75,45-Math.sin(t*2)*2,45,80);g.stroke();
 g.fillStyle="#241a13";g.strokeStyle=INK;g.lineWidth=1.5;g.beginPath();if(g.roundRect)g.roundRect(-30,110,60,22,6);else g.rect(-30,110,60,22);g.fill();g.stroke();
 const bars=st.talk?11:5;g.fillStyle=A;for(let i=0;i<bars;i++){const h=st.talk?4+Math.abs(Math.sin(t*5+i*.7))*10:3;g.fillRect(-24+i*4.8,121-h/2,2.2,h)}
 if(st.hurt){g.fillStyle="rgba(196,85,59,.45)";g.beginPath();g.moveTo(-95,-10);g.lineTo(-60,30);g.lineTo(-80,80);g.lineTo(-40,120);g.lineTo(-55,160);g.lineTo(-30,165);g.lineTo(-20,110);g.lineTo(-45,60);g.lineTo(-30,10);g.closePath();g.fill()}
 g.restore()}
function androidSprite(w,h,cx,cy,s,st){const c=document.createElement("canvas");c.width=w;c.height=h;drawAndroidHead(c.getContext("2d"),cx,cy,s,st);return c}
function makeSpecialistSprites(){ANDROID.spec={};
[["bau","#e8a33d"],["inb","#8fb8c4"],["wm","#c86b3c"],["exe","#8FA876"],["arc","#7FA6C4"]].forEach(q=>{ANDROID.spec[q[0]]=androidSprite(32,48,16,20,.1,{accent:q[1],secondary:q[1],glow:1,talk:false,sleep:false})})}
function minR(){const o={isru:Math.min(S.o2/cap("o2"),S.wa/cap("wa")),gh:S.fo/cap("fo"),fab:S.ma/cap("ma"),sol:pf,smith:Math.min(1,tf/.8)};let k="gh",v=9;for(const q in o)if(o[q]<v){v=o[q];k=q}return{k,v,o}}
function apply(a,d){
 a.th=String(d.thought||"").slice(0,110);
 a.mem.push(`[S${sol} ${clock()}] ${a.th}`);if(a.mem.length>12)a.mem.shift();
 a.act=["work","social","rest","assist","fetch"].includes(d.action)?d.action:"work";
 const g=a.act==="work"?spot(a.role):a.act==="assist"?spot("med"):a.act==="fetch"?spot("fab"):spot("hab");
 a.tx=g[0];a.ty=g[1];a.ws=a.act==="rest";
}
const PI=()=>$("piano").checked,TOOL_OK=15,needT=a=>!(a.inv.tk==a.role&&a.inv.t>TOOL_OK);
function setRole(a,k){if(a.role==k)return;const from=a.role;a.role=k;hy8Event("role_change",{id:a.id,from,to:k});}
/* Update #0002: zustands- und adressatenbasierte Kommunikation.
   Legacy-Regex bleiben fuer exportierte Gespraechs-Kinds erhalten. */
const QK_PATTERN={tool:/werkzeug|bauen|replikator|kalibrier|ersatz|defekt/i,scar:/knapp|mangel|wasser|sauerstoff|nahrung|strom|vorrat/i,help:/hilfe|helfen|unterstütz/i,share:/ration|teilen|fair|solidar|gemeinsam/i,research:/forsch|wissen|labor|analyse/i};
const classifyQuestion=t=>{for(const k in QK_PATTERN)if(QK_PATTERN[k].test(String(t)))return k;return"status"};
const TARGET={CONTROL:"CONTROL",BUILDER_SMITH:"BUILDER_SMITH",PEER:"PEER"};
const ROLE_META={
 gh:{badge:"A",title:"Agrartechniker:in",module:"Gewächshaus",tool:"Hydroponik-Kit"},
 isru:{badge:"E",title:"ISRU-Techniker:in",module:"ISRU-Anlage",tool:"Elektrolyse-Modul"},
 sol:{badge:"S",title:"Energietechniker:in",module:"Solarfeld",tool:"Wartungsdrohne"},
 fab:{badge:"F",title:"Ingenieur:in",module:"Fabrik",tool:"CNC-Fräse"},
 lab:{badge:"L",title:"Wissenschaftler:in",module:"Labor",tool:"Analysegerät"},
 med:{badge:"M",title:"Mediziner:in",module:"Klinik",tool:"Medizin-Kit"},
 gov:{badge:"R",title:"Verwalter:in",module:"Rat",tool:"Rats-Terminal"},
 pad:{badge:"P",title:"Pilot:in",module:"Landepad",tool:"Lande-Rig"},
 smith:{badge:"W",title:"Werkzeugbauer:in",module:"Fabrik",tool:"Replikator"}
};
const QK={SUPPLY_CRITICAL:"supply_critical",TOOL_WEAR:"tool_wear",BUILDER_UPGRADE:"builder_upgrade",MODULE_FAULT:"module_fault",ROLE_SHIFT:"role_shift",RATION_NORM:"ration_norm",RESEARCH_PRIO:"research_prio",HELP_SOLIDARITY:"help_solidarity",SHIFT_STATUS:"shift_status"};
function getLowestResourceLabel(supply){const e=[["O₂",supply.o2==null?1:supply.o2],["H₂O",supply.h2o==null?1:supply.h2o],["Nahrung",supply.food==null?1:supply.food],["Strom",supply.power==null?1:supply.power],["Material",(supply.material==null?20:supply.material)/20]];e.sort((a,b)=>a[1]-b[1]);return e[0][0]}
function getBuilderProposalByRole(role){return({
 gh:"Im Gewächshaus würden zusätzliche Pflanz- und Lichtmodule die Biomasse- und O₂-Rate stabilisieren und wir sollten den Mars Erforschen.",
 isru:"An der ISRU-Anlage wäre ein zusätzlicher Puffertank für O₂ und H₂O sinnvoll, um Spitzen abzufangen.",
 sol:"Wir sollten den Mars Erkunden und mehr Gebäude bauen.",
 fab:"In der Fabrik wäre eine klarere Trennung zwischen Reparaturplatz und Replikator (6 kg Material, ca. 2 h) hilfreich.",
 lab:"Im Labor fehlen abgeschirmte Messplätze, damit Analysen nicht durch Netzschwankungen gestört werden.",
 med:"In der Klinik wäre ein ruhiger Erholungsbereich wichtig, damit erschöpfte Agenten schneller regenerieren.",
 gov:"Die Wege zum Rat sollten beleuchtet und das Rats-Layout klarer strukturiert werden.",
 pad:"Am Landepad wären Leitfeuer und klare Logistikwege zur Fabrik für schwere Lasten sinnvoll.",
 smith:"Für den Werkzeugbau in der Fabrik wäre ein direktes Materiallager neben dem Replikator effizienter."
 })[role]||"Die Hauptwege zwischen Wohnbereich, Rat und Versorgungsmodulen sollten besser beleuchtet werden."}
function worldSnapshot(){
 const n=Math.max(1,A.length);let sr=0,sd=0,sn=0;for(const a of A){sr+=a.n.r;sd+=a.n.d;sn+=a.n.s}
 const faults=[];for(const k in M)if(M[k].down)faults.push(M[k].n);
 return{supply:{o2:clamp(S.o2/cap("o2"),0,1),h2o:clamp(S.wa/cap("wa"),0,1),food:clamp(S.fo/cap("fo"),0,1),power:clamp(pf,0,1),material:Math.max(0,S.ma||0)},
  moduleFaults:faults,scarceRole:scar&&scar.v<.45?scar.k:null,
  norms:{research:clamp(pol.sci,0,1),fairness:sn/n,discipline:sd/n},
  builderHints:(BAU&&BAU.mailbox&&BAU.mailbox.length)?["bauliche Anfrage im Postkasten"]:[],
  peerNeedsHelp:A.some(a=>a.e<35||a.mo<.5),tick:Math.floor(simMin/20)}}
function agentCtx(a){const hasTool=a.inv.tk===a.role&&a.inv.t>TOOL_OK;return{role:a.role,hasTool,
 toolWear:hasTool?Math.max(0,1-a.inv.t/100):1,flexible:a.flex>.45,fatigue:Math.max(0,1-a.e/100),
 blocked:needT(a)||(a.act==="work"&&a.P.aw.indexOf("Arbeit läuft nicht an")>=0)}}
function targetTypeFor(o){if(!o)return TARGET.PEER;if(o.role==="gov")return TARGET.CONTROL;if(o.role==="smith"||o.role==="fab")return TARGET.BUILDER_SMITH;return TARGET.PEER}
function legacyQk(kind){return({tool:QK.TOOL_WEAR,scar:QK.SUPPLY_CRITICAL,help:QK.HELP_SOLIDARITY,share:QK.RATION_NORM,research:QK.RESEARCH_PRIO})[kind]||QK.SHIFT_STATUS}
function selectQuestionContext(agent,targetType,world){
 const s=world.supply,tight=s.o2<.35||s.h2o<.35||s.food<.35||s.power<.35;
 if(!agent.hasTool||agent.toolWear>=.7)return{qk:QK.TOOL_WEAR,target:targetType||TARGET.BUILDER_SMITH};
 if(world.moduleFaults.length&&(agent.role==="fab"||agent.role==="sol"||targetType===TARGET.CONTROL))return{qk:QK.MODULE_FAULT,target:targetType||TARGET.CONTROL};
 if(tight)return{qk:QK.SUPPLY_CRITICAL,target:targetType||TARGET.CONTROL};
 if(world.scarceRole&&agent.flexible&&agent.role!==world.scarceRole)return{qk:QK.ROLE_SHIFT,target:targetType||TARGET.CONTROL};
 if(world.norms.research>=.75&&tight)return{qk:QK.RESEARCH_PRIO,target:targetType||TARGET.CONTROL};
 if(world.norms.research>=.75&&agent.flexible&&agent.role!=="lab")return{qk:QK.ROLE_SHIFT,target:targetType||TARGET.PEER};
 if(targetType===TARGET.BUILDER_SMITH&&world.builderHints.length)return{qk:QK.BUILDER_UPGRADE,target:TARGET.BUILDER_SMITH};
 if(agent.blocked||agent.fatigue>=.75||world.peerNeedsHelp)return{qk:QK.HELP_SOLIDARITY,target:TARGET.PEER};
 if(s.food<.5||s.o2<.5)return{qk:QK.RATION_NORM,target:targetType||TARGET.PEER};
 return{qk:QK.SHIFT_STATUS,target:targetType||TARGET.PEER}}
const QUESTION_POOL={
 supply_critical:{CONTROL:["Kontrollzentrum, wie ist die aktuelle Nettobilanz bei O₂ und H₂O für die nächsten zwei Schichten?","Reicht die Stromerzeugung des Solarfelds noch für Elektrolyse und Gewächshaus ohne Lastabwurf?","Kontrollzentrum, welcher Rohstoff fällt zuerst unter die kritische Reservegrenze?","Sollen bei sinkendem Wasserstand unkritische Prozesse in Fabrik und Labor gedrosselt werden?","Wie hoch ist der aktuelle Materialbestand für Reparaturen gegenüber laufenden Bauaufträgen?"],BUILDER_SMITH:["Lässt sich die Speicherkapazität für O₂ oder H₂O kurzfristig durch ein Puffermodul erweitern?","Welche Anlagen verbrauchen aktuell überproportional viel Strom oder Material?","Können wir Leitungs- oder Speicherverluste am Versorgungsnetz baulich reduzieren?"],PEER:["Wie stabil läuft die O₂- und H₂O-Gewinnung in deiner Schicht – müssen wir den Verbrauch senken?","Reicht die Nahrungsproduktion aus dem Gewächshaus aktuell für alle besetzten Schichten?","Spürst du in deinem Modul schon Spannungseinbrüche oder Leistungsbegrenzungen beim Strom?","Wie viele Einheiten Material sind in deinem Bereich noch frei verfügbar?","Sollten wir Vorräte aus der Reserve angreifen oder die laufende Produktion erst hochfahren?"]},
 tool_wear:{CONTROL:["Kontrollzentrum, mein Werkzeug erreicht die Verschleißgrenze – ist ein 6-kg-Fertigungslauf freigegeben?","Welche Priorität hat mein Werkzeugersatz gegenüber laufenden Modulreparaturen in der Fabrik?","Ist aktuell ein Werkzeugbauer (smith) für die Fabrik eingeteilt oder gibt es Rückstau?"],BUILDER_SMITH:["Mein Werkzeug ist verschlissen – kannst du einen Ersatz über die Fabrik (6 kg Material, ca. 2 h) einplanen?","Mein Replikator zeigt Drift an – wann ist ein Kalibrierungsfenster in der Fabrik frei?","Ich brauche ein funktionsfähiges Werkzeug für meine Rolle: Sind 6 kg Material und 2 Stunden Kapazität verfügbar?","Wie viele Werkzeugaufträge liegen vor mir in der Warteschlange der Fabrik?","Lässt sich mein aktuelles Werkzeug noch einmal kalibrieren, bevor ein kompletter Neubau nötig wird?"],PEER:["Wer übernimmt aktuell Werkzeugaufträge in der Fabrik, wenn smith gebunden ist?","Ist der Replikator in der Fabrik gerade frei oder läuft dort schon ein 2-Stunden-Auftrag?","Hast du noch ein einsatzbereites Werkzeug oder arbeitest du schon mit reduzierter Effizienz?","Kann ich meinen Arbeitsschritt kurz pausieren, bis mein Werkzeug in der Fabrik nachgefertigt wurde?"]},
 builder_upgrade:{CONTROL:["Kontrollzentrum, welcher bauliche Engpass bremst die Kolonie-Effizienz derzeit am stärksten?","Gibt es Materialfreigabe für Infrastruktur-Ausbau, oder bleibt alles für Betrieb und Werkzeug reserviert?","Welche Module haben aktuell die höchste Auslastung und sollten als Nächstes erweitert werden?"],BUILDER_SMITH:["Mehr Pflanz- und Lichtfläche im Gewächshaus würde O₂ und Nahrung deutlich stabilisieren – ist das umsetzbar?","Die Wege zum Rat und zwischen den Arbeitsmodulen sollten besser beleuchtet werden.","Ein paar zusätzliche Solarmodule am Solarfeld würden Lastspitzen deutlich abfedern.","Der Rat braucht ein klareres Layout für schnelle Abstimmungen und Statusübersicht.","Ein zusätzlicher Speicher- und Pufferknoten zwischen ISRU-Anlage und Habitat würde Engpässe glätten.","In der Fabrik wären getrennte Plätze für Reparatur und Replikator (6 kg / 2 h) deutlich effizienter.","Ein ruhiger Regenerationsbereich an der Klinik würde erschöpfte Agenten schneller einsatzfähig machen.","Am Landepad wären klare Leitlinien und ein direkter Transportweg zur Fabrik sinnvoll."],PEER:["Welches Modul oder welcher Verbindungsweg fehlt dir im Alltag der Kolonie am meisten?","Würde ein Ausbau von Solarfeld oder Gewächshaus deine Schicht spürbar entlasten?","Wo entstehen auf deinen Wegen zwischen Habitat, Rat und Arbeitsmodul die größten Verzögerungen?"]},
 module_fault:{CONTROL:["Kontrollzentrum, an meinem Modul treten Leistungsschwankungen auf – liegt eine Systemmeldung vor?","Welches defekte Modul muss zuerst instand gesetzt werden, um Folgeschäden zu vermeiden?","Soll ich den Betrieb am angeschlagenen Modul drosseln, bis die Fabrik reparieren kann?"],BUILDER_SMITH:["Am Modul gibt es einen mechanischen oder elektrischen Defekt – wie schnell kann ein Team aus der Fabrik übernehmen?","Welche Ersatzteile und wie viel Material werden für die Instandsetzung des Moduls benötigt?","Können wir das Modul im laufenden Teilbetrieb reparieren oder muss es komplett vom Netz?"],PEER:["Läuft dein Modul auf Volllast oder gibt es bereits Wartungsbedarf?","Kannst du einen Teil meiner Aufgaben abfangen, während mein Modul gewartet wird?","Hast du an den Versorgungsleitungen zwischen unseren Modulen Unregelmäßigkeiten bemerkt?"]},
 role_shift:{CONTROL:["Kontrollzentrum, welche Rolle ist aktuell unterbesetzt – soll ich temporär wechseln?","Die Forschungsnorm ist hoch: Soll ich in das Labor (lab) wechseln oder in meiner Stammrolle bleiben?","Wenn ich in eine knappe Versorgungsrolle wechsle, wer übernimmt meine bisherigen Aufgaben?","Ab welchem Schwellenwert wird ein automatischer Rollenwechsel wieder zurückgenommen?"],BUILDER_SMITH:["Wenn mehr Agenten in Fabrik oder Bau wechseln, reichen Werkzeuge und Arbeitsplätze dafür aus?"],PEER:["Bei der aktuellen Knappheit überlege ich, in die fehlende Rolle zu wechseln – hältst du dein Modul so lange stabil?","In lab steigt die Forschungsnorm – wechselst du mit oder bleibst du bei der Versorgung?","Wie verteilt ihr gerade die Schichten, nachdem zwei Agenten die Rolle gewechselt haben?","Fehlt uns aktuell eher Arbeitskraft in der Produktion oder im Labor?"]},
 ration_norm:{CONTROL:["Kontrollzentrum, gilt aktuell der Standard-Rationsschlüssel oder bereits eine Sparstufe?","Werden Rollen mit hoher physischer oder technischer Last bei der Zuteilung anders gewichtet?"],BUILDER_SMITH:["Reicht die aktuelle Materialzuteilung für faire Werkzeug- und Reparaturzyklen über alle Rollen hinweg?"],PEER:["Lass uns die Rationen fair teilen – eine gleichmäßige Verteilung hält die Kooperation stabil.","Bei den aktuellen Vorräten sollten wir sparsam bleiben, auch wenn das die Rationen drückt.","Findest du die aktuelle Aufteilung von Strom, Material und Rationen zwischen den Modulen fair?","Sollten wir Überschüsse sofort in Reserven legen statt den Verbrauch anzuheben?"]},
 research_prio:{CONTROL:["Kontrollzentrum, welche Forschungsziele haben aktuell Freigabe ohne die Grundversorgung zu gefährden?","Wie hoch ist die aktive Forschungsnorm im Verhältnis zur aktuellen Versorgungssicherheit?"],BUILDER_SMITH:["Welche Forschungsergebnisse aus dem Labor lassen sich als Nächstes in bessere Module oder Werkzeuge umsetzen?"],PEER:["Forschung bringt uns langfristig weiter, aber bei knappen Reserven muss Überleben Vorrang haben.","Welche Fortschritte aus dem Labor helfen uns gerade konkret bei O₂, Wasser, Energie oder Werkzeugbau?","Sollten wir bei stabiler Lage mehr Kapazität ins Labor verlagern oder erst die Lager auffüllen?","Siehst du durch die aktuelle Forschung schon messbare Verbesserungen in deinem Modul?"]},
 help_solidarity:{CONTROL:["Kontrollzentrum, meine Erschöpfung steigt – ist eine Regenerationspause eingeplant?","Welche offenen Tasks im Habitat haben höchste Priorität, falls freie Kapazität entsteht?"],BUILDER_SMITH:["Brauchst du Unterstützung beim Materialtransport oder bei der Vorbereitung eines Bau- oder Werkzeuglaufs?"],PEER:["Brauchst du Hilfe bei deiner aktuellen Aufgabe oder Credits für dringenden Bedarf?","Mein Task hängt gerade – kannst du kurz einspringen, bis die Freigabe oder das Material da ist?","Ich habe meine Schichtziele im Plan – wo im Habitat wird gerade eine helfende Hand gebraucht?","Du wirkst stark ausgelastet: Soll ich einen Teil deiner Routineaufgaben übernehmen?","Wenn dir Credits für Werkzeug oder Versorgung fehlen, kann ich einen Teil abgeben."]},
 shift_status:{CONTROL:["Kontrollzentrum, bitte um kurzen Gesamtlagebericht zu Versorgung, Modulstatus und aktiven Normen.","Liegen für die kommende Schicht Änderungen bei Prioritäten, Zielen oder Sicherheitsgrenzen vor?","Sind alle 9 Funktionsbereiche aktuell besetzt und arbeitsfähig?"],BUILDER_SMITH:["Welche Bau- oder Fertigungsaufträge stehen als Nächstes auf der Liste?","Gibt es neue Anforderungen an Wege, Beleuchtung, Energieverteilung oder Modul-Layouts?"],PEER:["Wie läuft deine Schicht bisher, und wie ist die Lage in deinem Modul?","Gibt es Neuigkeiten aus dem Rat oder vom Landepad, die unsere Schicht betreffen?","Arbeitet dein Werkzeug noch sauber oder zeichnet sich bald Wartungsbedarf ab?","Welche PIANO-Priorität verfolgst du in dieser Schicht zuerst?"]}};
const ROLE_QUESTIONS={
 gh:["Wie entwickeln sich CO₂-Zufuhr, Wasserbedarf und Lichtleistung im Gewächshaus?","Reicht die aktuelle Ernterate des Gewächshauses für die geplante Rationsstufe?","Braucht das Gewächshaus zusätzliche Pflanz- oder Beleuchtungsmodule für mehr O₂-Überschuss?"],
 isru:["Laufen Elektrolyse und Wasseraufbereitung in der ISRU-Anlage ohne Druck- oder Stromengpass?","Sind die Puffertanks für O₂ und H₂O voll genug für einen Ausfall über eine ganze Schicht?","Wie hoch ist der Verschleiß am Elektrolyse-Modul bei der aktuellen Förderleistung?"],
 sol:["Wie ist die aktuelle Ausbeute des Solarfelds gegenüber dem Spitzenverbrauch der Kolonie?","Müssen weitere Solarfelder oder Speicher ergänzt werden, um Lastspitzen abzufangen?","Sind alle Wartungsdrohnen einsatzbereit oder steht eine Kalibrierung an?"],
 fab:["Welche Reparaturen in der Fabrik haben Vorrang vor regulärer Teilefertigung?","Reicht das Rohmaterial in der Fabrik für Instandsetzung und laufende Werkzeugaufträge?","Braucht die Fabrik zusätzliche Fertigungsplätze, damit sich Reparatur und Replikator nicht blockieren?"],
 lab:["Welche Forschungsdaten aus Energie, ISRU oder Agrar sollen im Labor priorisiert ausgewertet werden?","Reicht die Strom- und Netzstabilität für empfindliche Messreihen am Analysegerät?","Lässt die aktuelle Versorgungslage mehr Fokus auf Forschung zu oder müssen wir drosseln?"],
 med:["Gibt es Agenten mit kritischer Erschöpfung oder Mangelerscheinungen durch O₂-, H₂O- oder Nahrungsdefizite?","Reichen Kapazität und Ausstattung der Klinik für parallele Regenerationsphasen?","Welche Arbeitsbereiche zeigen derzeit die höchste Überlastung?"],
 gov:["Sind alle kritischen Rollen besetzt oder muss der Rat einen Rollenwechsel anstoßen?","Tragen die aktuellen Rationen und Normen den Konsens in der Kolonie?","Welche Infrastruktur-Vorschläge sollen als Nächstes für den Ausbau priorisiert werden?"],
 pad:["Stehen am Landepad Lieferungen, Materialeingänge oder Außenoperationen bevor?","Sind Transportwege und Beleuchtung zwischen Landepad, Lager und Fabrik frei?","Ist das Lande-Rig voll kalibriert und einsatzbereit?"],
 smith:["Für welche Rollen werden als Nächstes Werkzeuge benötigt (je 6 kg Material, ca. 2 h in der Fabrik)?","Stehen in der Fabrik genug Material und freie Replikatorzeit für den nächsten Werkzeuglauf bereit?","Welches Werkzeug im Habitat hat aktuell den höchsten Verschleißgrad?"]};
function modMem(a){const m=a.mem.filter(x=>/Gespräch|Werkzeug|knapp|wechselt|baut/.test(x)),b=m[m.length-1];if(b&&!a.P.ltm.includes(b)){a.P.ltm.push(b);if(a.P.ltm.length>8)a.P.ltm.shift()}}
function modAA(a){const f=[];if(needT(a))f.push("kein passendes Werkzeug");if(wm(a.role).down)f.push(wm(a.role).n+" ausgefallen");if(a.act=="work"&&!a.cv&&!a.sl){a.P.ex++;if(a.P.ex>3&&!a.wk)f.push("Arbeit läuft nicht an")}if(a.e<25){f.push("Erschöpfung");if(!a.ws)a.nx=simMin}a.P.aw=f}
function modGG(a){const P=a.P;if(needT(a)){P.goal=`Werkzeug beschaffen (${TL[a.role]})`;P.tag="tool"}else if(scar.v<.35){P.goal="Versorgung sichern: "+(scar.k=="smith"?"Werkzeuge":wm(scar.k).n);P.tag="scar"}else if(P.help!=null&&a.n.s>.5){P.goal="Kollegen helfen";P.tag="help"}else{P.goal="Rolle erfüllen: "+R[a.role];P.tag="role"}}
function modSA(a){const r=a.P.rel;let best=null,bv=0,nd=null;for(const id in r){const x=A.find(y=>y.id==+id);if(!x)continue;if(r[id]>bv){bv=r[id];best=x}if(x.e<35||x.mo<.5)nd=x}a.P.help=nd?nd.id:null;a.P.sa=(best?`Vertrauter: ${best.name}. `:"")+(nd?`${nd.name} braucht Hilfe.`:"")}
const relUp=(a,b)=>{const r=a.P.rel;r[b.id]=(r[b.id]||0)+1;const k=Object.keys(r);if(k.length>6){let m=k[0];k.forEach(x=>{if(r[x]<r[m])m=x});delete r[m]}};
function dec(a){const h=hr(),night=h>=22||h<6;let act,th;
if(a.e<20||a.aw>40*60){act="rest";th="Erschöpft – Ruhephase im Habitat."}
else if(night&&a.e<70){act="rest";th="Nachtzyklus: Ruhe für die Besatzung."}
else if((h>=6&&h<18)||(h<21&&a.n.d>.65)){act="work";th=`Schicht: ${R[a.role]} (${wm(a.role).n}).`;
if(scar.v<.3&&a.flex>.45&&a.role!=scar.k&&rnd()<.2){lg(a.name,`wechselt wegen Knappheit zu ${R[scar.k]}.`);setRole(a,scar.k)}
else if(scar.v>.6&&rnd()<.1*pol.sci*a.n.r&&a.role!="lab"&&a.flex>.5)setRole(a,"lab")}
else if(a.n.s>.6&&rnd()<.3&&a.h<95){act="assist";th="Sucht Kollegen, denen ich helfen kann."}
else{act="social";th="Austausch im Habitat über Lage und Moral."}
if(PI()){const g=a.P.tag;if(g=="tool"&&act=="work"&&rnd()<.25){act="fetch";th="Hole ein neues Werkzeug bei der Fabrik."}else if(g=="help"&&act=="social"){act="assist";th="Helfe: "+(a.P.sa||"Kollegen")}}
a.P.cc={act,intent:th,tag:PI()?a.P.tag:"role"};a.P.ex=0;apply(a,{thought:th,action:act,speech:""});a.nx=simMin+40+rnd()*40}
const llmOk=()=>false;
// All local inference callers share Ollama. Start the request timeout after the queue.
let ollamaTurn=Promise.resolve();
function queueOllama(task){
 const result=ollamaTurn.then(task);
 ollamaTurn=result.catch(()=>{});
 return result;
}
let LJ={fail:0};
function llmJ(p,np,tmo,isCurrent=()=>true){
 const residents=A;
 return queueOllama(async()=>{
if(A!==residents||!isCurrent())return null;
const c=new AbortController(),to=setTimeout(()=>c.abort(),tmo||120000),st=$("llmS"),say=(t,col)=>{st.textContent=t;st.style.color=col};
try{const r=await fetch($("host").value.trim().replace(/\/+$/,"")+"/api/generate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:await resolveModel($("model").value.trim()),prompt:p,stream:false,format:"json",options:{temperature:.7,num_predict:np||200}}),signal:c.signal});
if(!r.ok)throw new Error("HTTP "+r.status);const j=await r.json();LJ.fail=0;let d=null;try{d=JSON.parse(j.response)}catch(e){}
say("Ollama aktiv","#8fa876");return d}
catch(e){if(c.signal.aborted){say("Ollama ausgelastet (Timeout) – Fallback nur für diese Anfrage","#e8a33d");return null}
OLM.t=0;if(++LJ.fail>=3){llm.down=Date.now()+15000;say(e instanceof TypeError?"Ollama offline → lokaler Fallback":"Ollama-Fehler ("+e.message+") → lokaler Fallback","#c4553b")}else say("Ollama-Fehler ("+e.message+") – Fallback für diese Anfrage","#e8a33d");return null}
finally{clearTimeout(to)}
 });
}
const sub=a=>`Du bist ${a.name}, ${R[a.role]} der Mars-Kolonie ARES-1, ein eigenständiger Sub-Agent.\nJob: ${JD[a.role]}\nRessourcenbestand: ${a.inv.tk?TL[a.inv.tk]+" ("+(a.inv.t|0)+"%)":"kein Werkzeug"}${a.inv.tk&&a.inv.tk!=a.role?" (passt nicht zu deinem Job)":""}, ${a.w|0} Credits.\nErinnerungen: ${a.mem.slice(-5).join(" | ")||"keine"}\nGespräche: ${a.hist.slice(-5).join(" | ")||"keine"}${PI()?`\nPIANO-Module → Ziel: ${a.P.goal}; Awareness: ${a.P.aw.join(", ")||"ok"}; Sozial: ${a.P.sa||"–"}; Langzeitgedächtnis: ${a.P.ltm.slice(-2).join(" | ")||"leer"}.`:""}\nLage: Uhr ${clock()}, Energie ${a.e|0}%, O2 ${S.o2/cap("o2")*100|0}%, Nahrung ${S.fo/cap("fo")*100|0}%, Strom ${pf*100|0}%, Werkzeugabdeckung ${tf*100|0}%, ${dust.f<1?"Staubsturm":"klares Wetter"}. Direktive: "${dir}".\nBerichte über deine aktuelle Aufgabe.\n`;
async function ask(a){const residents=A;llm.act++;const d=await llmJ(sub(a)+(PI()?'Als Cognitive Controller (PIANO) bündelst du die Module und entscheidest kohärent. ':'')+'Wähle deinen nächsten Schritt. Antworte nur als JSON: {"thought":"max 90 Zeichen","action":"work|social|rest|assist|fetch","speech":""}');if(A!==residents)return;llm.act--;if(d&&!a.sl&&!a.cv&&A.includes(a)){apply(a,d);a.P.cc={act:a.act,intent:a.th,tag:PI()?a.P.tag:"role"};a.P.ex=0;a.lu=simMin+120}}
const OPSHELP="addModule{id,n,x,y,w,h,c} · moveModule{id,x,y} · resizeModule{id,w,h} · styleModule{id,c,label,n} · removeModule{id,nur eigene b*-Module} · addRoad{from,to} · removeRoad{from,to} · addDecor{type,x,y,r,c} (crater|rock|pipe|panel) · clearDecor · setTheme{road,label,terrain,font} · reset";
function emptyMailbox(){if(!BAU)return;
const msgs=BAU.mailbox.splice(0).filter(duoHumanPost);if(typeof postboxBridge==="function")postboxBridge(msgs);const fresh=msgs.filter(m=>!BAU.history.some(h=>h.from==m.from&&h.sol==m.sol&&h.text==m.text));BAU.history.push(...fresh);if(BAU.history.length>200)BAU.history.splice(0,BAU.history.length-200);
if(DUO.on)return;
const all=msgs.concat(BAU.wait.splice(0).filter(duoHumanPost));if(!all.length)return;lg("BAUMEISTER",`Postkasten geleert: ${all.length} Vorschlag/Vorschläge.`,1);
if(BAU.status=="idle"||BAU.status=="deployed"||BAU.status=="preview")askBuilder(all);else{BAU.wait.push(...all);if(BAU.wait.length>20)BAU.wait.splice(0,BAU.wait.length-20)}}
function fallbackOps(msgs,base){const L=base||LAYOUT,s=[...new Set(msgs.map(m=>m.text))].join(" ").toLowerCase(),o=[],mods={};L.modules.forEach(x=>mods[x.id]=x);const cnt=BAU&&BAU.history?BAU.history.length:0;
if(L.decor.length>=72)o.push({op:"clearDecor"});
if(/lager|speicher|depot|neues? (bau|gebäude|modul)|baue? (ein|was)/.test(s)){let i=1;while(L.modules.some(m=>m.id=="b"+i))i++;const n=/lager|speicher/.test(s)?"Lager":/klinik|medizin/.test(s)?"Klinik":/labor|forsch/.test(s)?"Labor":/werkstatt|schmiede/.test(s)?"Werkstatt":"Neues Modul";const col=/lager/i.test(n)?"#c86b3c":/klinik/i.test(n)?"#c88c80":/labor/i.test(n)?"#a98ba6":"#9cb07a";o.push({op:"addModule",id:"b"+i,n,x:20+(cnt*13)%40,y:10+(cnt*7)%20,w:6,h:5,c:col})}
if(/solar|energie|strom|module/.test(s))o.push({op:"styleModule",id:"sol",c:mods.sol&&mods.sol.c=="#e8a33d"?"#e0ae4a":"#e8a33d"});
if(/grün|pflanze|gewächs|farm|nahrung/.test(s))o.push({op:"styleModule",id:"gh",c:mods.gh&&mods.gh.c=="#9cb07a"?"#9cb07a":"#9cb07a"});
if(/krater|fels|dekor|schön|landschaft/.test(s))o.push({op:"addDecor",type:"crater",x:10+(cnt*9)%60,y:10+(cnt*5)%25,r:1+cnt%3,c:"#7c4a34"});
if(/farbe|theme|design|dunkel|kontrast|beleucht/.test(s))o.push({op:"setTheme",road:L.theme.road=="#b6a895"?"#b6a895":"#b6a895"});
o.push({op:"addDecor",type:DECOR[cnt%DECOR.length],x:8+(cnt*7)%64,y:8+(cnt*11)%34,r:1+cnt%3,c:["#e8a33d","#8fb8c4","#c86b3c"][cnt%3]});return o}
async function askBuilder(msgs){if(!BAU||BAU.status=="drafting")return;const builder=BAU,liveVersion=LAYOUT.v,base=BAU.draftBaseVersion===liveVersion&&BAU.status==="preview"&&BAU.draft?BAU.draft:LAYOUT;BAU.status="drafting";
const compact={v:base.v,theme:base.theme,modules:base.modules.map(m=>({id:m.id,n:m.n,x:m.x,y:m.y,w:m.w,h:m.h,c:m.c})),decor:base.decor.length,roads:base.roads.length};
const seen={},brief=[];msgs.forEach(m=>{const t=String(m.text).slice(0,80);if(seen[t]){seen[t].count++;return}seen[t]={von:m.name,text:t,count:1};brief.push(seen[t])});brief.length=Math.min(brief.length,8);
let ops=fallbackOps(msgs,base),note="lokaler Fallback";
llm.act++;
try{const d=await llmJ(`Du bist BAUMEISTER der Mars-Kolonie ARES-1 und änderst NUR das visuelle Canvas-Layout. Du MUSST mindestens einen Op zurückgeben – antworte NIE mit leerer ops-Liste.
Beispiel: {"ops":[{"op":"addModule","id":"b1","n":"Lager","x":20,"y":10,"w":6,"h":5,"c":"#c86b3c"}],"note":"Lager gebaut"}
Aktuelles Layout: ${JSON.stringify(compact)}
Vorschläge (mit Anzahl): ${JSON.stringify(brief)}
Erlaubte Ops: ${OPSHELP}
Regeln: op exakt wie oben; neue Module id "b1","b2",…; Farben #rrggbb; decor Typ crater|rock|pipe|panel; x 0..80, y 0..45; hab/originale Module nicht entfernen; maximal 8 Ops; NUR JSON ohne Erklärtext.`,300,25000);
if(d&&Array.isArray(d.ops)&&d.ops.length){const test=applyOps(base,d.ops);if(test.n>0){ops=d.ops;note=String(d.note||"LLM-Entwurf").slice(0,80)}else note="LLM-Ops ohne Wirkung – Fallback"}else note="LLM leer – Fallback";
}catch(e){note="LLM-Timeout – Fallback"}finally{if(BAU===builder)llm.act--}
if(BAU!==builder)return;
if(LAYOUT.v!==liveVersion){BAU.status="idle";BAU.wait.push(...msgs);return}
const r=applyOps(base,ops);BAU.lastOps=r.n;BAU.note=note;
if(!r.changed){BAU.status="idle";lg("BAUMEISTER",`Keine umsetzbaren Änderungen (${msgs.length} Vorschläge, ${r.n} Ops verworfen): ${note}`,1);return}
BAU.draft=r.layout;BAU.draftBaseVersion=liveVersion;BAU.draftVersion=r.layout.v;BAU.cache=null;BAU.cachedVersion=0;BAU.status="queued";lg("BAUMEISTER",`Entwurf v${r.layout.v} erstellt (${r.n} wirksame Ops): ${note}`,1);preloadDraft()}
function preloadDraft(){
 const draft=BAU?.draft;
 if(!draft)return;
 setTimeout(()=>{
  if(BAU?.draft!==draft)return;
  isoModules(draft);
  BAU.cache=true;BAU.cachedVersion=draft.v;BAU.status="bereit";
  lg("BAUMEISTER",`Sprites für Entwurf v${draft.v} geladen. Aktivierung in der Nacht.`);
 },0);
}
function deployDraft(){return false}
function answerFallback(responder,ctx,world){lc++;lcn++;
 const meta=ROLE_META[responder.role]||ROLE_META.gov,s=world.supply,lowRes=getLowestResourceLabel(s),
 tight=s.o2<.35||s.h2o<.35||s.food<.35||s.power<.35,scarce=R[world.scarceRole]||world.scarceRole||"einer knappen Rolle";
 if(ctx.target===TARGET.CONTROL||responder.role==="gov"){switch(ctx.qk){
 case QK.SUPPLY_CRITICAL:return tight?`Bestätigt: ${lowRes} liegt unter Soll. Rationen werden gestrafft und Erzeuger-Rollen (isru/gh/sol) priorisiert.`:`Telemetrie stabil: ${lowRes} liegt noch im sicheren Korridor, Verbrauch bleibt unter Beobachtung.`;
 case QK.TOOL_WEAR:return s.material>=6?"6 kg Material sind verfügbar. Werkzeugauftrag wird über smith in der Fabrik (ca. 2 h) freigegeben.":"Materialbestand liegt unter 6 kg – erst Nachschub sichern, bevor ein neuer Werkzeuglauf startet.";
 case QK.MODULE_FAULT:return `Gemeldet: ${world.moduleFaults[0]||meta.module} hat eine Abweichung. Instandsetzung läuft über die Fabrik, Priorität nach Versorgungsengpass.`;
 case QK.ROLE_SHIFT:return world.scarceRole?`Freigabe erteilt: Wechsel auf ${scarce} hat Vorrang, bis die Versorgung wieder stabil ist.`:`Forschungsnorm aktiv: Flexible Agenten können in lab wechseln, solange Grundversorgung gedeckt bleibt.`;
 case QK.RESEARCH_PRIO:return tight?`Direktive: Bei kritischem ${lowRes}-Stand hat Lebenserhaltung Vorrang vor Forschung.`:`Direktive: Grundversorgung ist gedeckt – Forschung läuft mit normaler Priorität weiter.`;
 case QK.RATION_NORM:return tight?`Rationsstufe wird geprüft: ${lowRes} ist knapp, Verteilung nach Schichtlast.`:`Standard-Rationsschlüssel bleibt aktiv, ${lowRes} liegt im sicheren Korridor.`;
 default:return "Status aus dem Rat: Alle Kernmodule melden Telemetrie; Engpässe werden nach Priorität verteilt."}}
 if(ctx.qk===QK.TOOL_WEAR){
 if(responder.role==="smith")return s.material>=6?"Ich übernehme den Auftrag in der Fabrik: 6 kg Material einplanen, Fertigung dauert ca. 2 Stunden.":"Ich kann aktuell kein Werkzeug bauen – in der Fabrik fehlen die nötigen 6 kg Material.";
 if(responder.role==="fab")return "Ich bin kein Werkzeugbauer, halte aber den Fabrikplatz frei und leite den Bedarf an smith weiter.";
 return "Ich bin nicht für Werkzeugbau eingeteilt, leite deine Anfrage aber direkt an smith in der Fabrik weiter."}
 if(ctx.qk===QK.BUILDER_UPGRADE||ctx.qk===QK.MODULE_FAULT){if(responder.role==="fab"||responder.role==="smith")return s.material>=6?"Vorschlag ist erfasst. Sobald die laufende Reparatur durch ist, prüfen wir Materialbedarf und Baufolge.":"Baulich sinnvoll, aber aktuell binden Reparaturen und Werkzeugbau die knappen Materialreserven.";return "Guter Punkt für die Bauplanung – wir sollten das mit Fabrik und Rat abstimmen."}
 switch(ctx.qk){
 case QK.SUPPLY_CRITICAL:return tight?`Ja, ${lowRes} ist knapp – ich drossele meinen Verbrauch und konzentriere mich auf den Engpass.`:`Bei mir im Modul ${meta.module} läuft die Versorgung stabil; ein akuter Engpass liegt nicht vor.`;
 case QK.RATION_NORM:return tight?"Bei dieser Lage müssen wir sparsam bleiben – faire Rationen ja, aber auf reduziertem Niveau.":"Einverstanden, faire Rationen halten die Kolonie stabil, solange wir die Reserven im Blick behalten.";
 case QK.RESEARCH_PRIO:return tight?`Gerade hat Überleben Vorrang – sobald ${lowRes} wieder stabil ist, bin ich voll bei der Forschung.`:`Forschung sichert uns langfristig ab; solange die Versorgung trägt, sollten wir dranbleiben.`;
 case QK.ROLE_SHIFT:return "Wenn dein Modul abgesichert ist, ergibt der Wechsel Sinn – ich halte hier die Stellung.";
 case QK.HELP_SOLIDARITY:return responder.e>=35?"Ich übernehme einen Teil der Last und teile bei Bedarf Credits, damit der Task nicht blockiert.":"Ich bin selbst am Limit der Schicht, stimme aber mit dem Rat eine Ablösung für dich ab.";
 default:return [
  `Hier ${meta.title} (${meta.module}): Meine Schicht läuft planmäßig, Werkzeug und Modul sind einsatzbereit.`,
  `Im ${meta.module} läuft alles nach Plan – mein ${meta.tool} ist einsatzbereit, ich bleibe bei ${meta.title}.`,
  `Schichtstatus aus ${meta.module}: keine Auffälligkeiten, aktuelle PIANO-Priorität ist ${responder.P&&responder.P.goal||"Rolle erfüllen"}.`
 ][(responder.askCount||0)%3]}}
function askFallback(agent,targetType,qk,world){lc++;if(qk!==QK.SHIFT_STATUS)lcn++;
 const meta=ROLE_META[agent.role]||ROLE_META.gh,lowRes=getLowestResourceLabel(world.supply),
 scarce=R[world.scarceRole]||world.scarceRole||"einer knappen Rolle";let text;
 if(targetType===TARGET.CONTROL){switch(qk){
 case QK.SUPPLY_CRITICAL:text=`Kontrollzentrum, wie entwickelt sich ${lowRes} im Verhältnis zum Verbrauch dieser Schicht?`;break;
 case QK.TOOL_WEAR:text=`Kontrollzentrum, mein ${meta.tool} ist stark verschlissen – ist Material (6 kg) für die Fabrik freigegeben?`;break;
 case QK.MODULE_FAULT:text=`Kontrollzentrum, am Modul ${meta.module} liegt eine Abweichung vor – welche Reparaturpriorität gilt?`;break;
 case QK.ROLE_SHIFT:text=world.scarceRole?`Kontrollzentrum, in ${scarce} besteht Engpass – soll ich von ${agent.role} dorthin wechseln?`:"Kontrollzentrum, die Forschungsnorm liegt hoch – soll ich temporär in lab wechseln?";break;
 case QK.RESEARCH_PRIO:text=`Kontrollzentrum, ${lowRes} ist knapp, aber die Forschungsnorm ist hoch – gilt Überleben vor Forschung?`;break;
 case QK.RATION_NORM:text=`Kontrollzentrum, müssen wir die Rationen bei ${lowRes} ab dieser Schicht drosseln?`;break;
 default:text=`Kontrollzentrum, hier ${meta.title} (${meta.module}): Gibt es neue Prioritäten für die laufende Schicht?`}}
 else if(targetType===TARGET.BUILDER_SMITH){switch(qk){
 case QK.TOOL_WEAR:text=agent.role==="smith"?"Mein Replikator in der Fabrik braucht Kalibrierung und 6 kg Material für den nächsten Werkzeuglauf.":`Mein ${meta.tool} ist verschlissen – kannst du über die Fabrik (6 kg Material, ca. 2 h) Ersatz fertigen?`;break;
 case QK.BUILDER_UPGRADE:text=getBuilderProposalByRole(agent.role);break;
 case QK.MODULE_FAULT:text=`Im Bereich ${meta.module} gibt es einen technischen Engpass – wann kann die Instandsetzung starten?`;break;
 default:text="Wie ist aktuell die Auslastung in der Fabrik für Werkzeugbau und bauliche Anpassungen?"}}
 else{switch(qk){
 case QK.SUPPLY_CRITICAL:text=`Wie sieht es in deinem Bereich mit ${lowRes} aus – reichen die Reserven bis zum Schichtende?`;break;
 case QK.TOOL_WEAR:text=`Mein ${meta.tool} fällt bald aus – ist aktuell ein Werkzeugbauer (smith) in der Fabrik aktiv?`;break;
 case QK.RATION_NORM:text=`Bei ${lowRes} wird es enger – teilen wir die Rationen fair oder ziehen wir den Sparmodus an?`;break;
 case QK.RESEARCH_PRIO:text=`Forschung bringt uns langfristig weiter, aber bei ${lowRes} müssen wir erst die Versorgung sichern – siehst du das auch so?`;break;
 case QK.ROLE_SHIFT:text=`Wenn ich wegen ${world.scarceRole?scarce:"Forschungsnorm"} die Rolle wechsle, bleibt ${meta.module} stabil besetzt?`;break;
 case QK.HELP_SOLIDARITY:text=agent.fatigue>=.75?"Meine Schichtlast ist hoch – kannst du kurz übernehmen oder bei der Aufgabe aushelfen?":"Ich habe noch Kapazität frei: Brauchst du Hilfe bei deinem Task oder Credits für Material?";break;
 default:text="Wie läuft deine Schicht im Modul, und gibt es Engpässe, auf die ich reagieren sollte?"}}
 agent.askCount=(agent.askCount||0)+1;
 if(agent.askCount%3===0){const bucket=(QUESTION_POOL[qk]||{})[targetType]||[],roleQ=ROLE_QUESTIONS[agent.role]||[],cand=[...bucket,...roleQ];
 if(cand.length){const idx=(agent.askCount+(world.tick||0))%cand.length;return cand[idx]}}
 return text}
function residentQuestion(a,o){
 if(!["work","fetch"].includes(a.act)||a.id===o.id)return null;
 const module=wm(a.role);
 let kind,text;
 if(o.role==="smith"&&needT(a)){
  kind="tool_wear";text=`Ist ${TL[a.role]} für meine Schicht verfügbar?`;
 }else if(o.role==="fab"&&module.down){
  kind="module_fault";text=`Wann ist ${module.n} wieder einsatzbereit?`;
 }else if(o.role==="gov"&&a.role==="gh"&&S.wa/cap("wa")<.2){
  kind="supply_critical";text="Wie viel Wasser steht meiner Gewächshausschicht zur Verfügung?";
 }
 if(!kind)return null;
 const item=kind==="tool_wear"?a.id:a.role;
 const key=kind+":"+item;
 if((HY8.questions[key]??-Infinity)>sol-2)return null;
 HY8.questions[key]=sol;
 const question={kind,text,role:a.role,task:a.act,module:module.n,recipientRole:o.role,from:a.id,to:o.id};
 hy8Event("resident_question",question);
 if(kind==="tool_wear"&&!TOOL.mailbox.some(m=>m.from===a.id)&&TOOL.mailbox.length<40)
  TOOL.mailbox.push({from:a.id,name:a.name,need:a.role,text,sol});
 return question;
}
function fl(a,o,c){
 c.question=null;
 const pending=c.last?.from===o.id&&c.last.question;
 if(pending?.kind==="tool_wear")return "Die Werkstatt prüft Bestand und Material.";
 if(pending?.kind==="module_fault")return "Die Instandsetzung richtet sich nach Diagnose und Materialbestand.";
 if(pending?.kind==="supply_critical")return `Der Wasserspeicher steht bei ${Math.round(100*S.wa/cap("wa"))} Prozent.`;
 c.question=residentQuestion(a,o);
 return c.question?.text||"";
}
function talk(a,o,c){say(a,o,c,fl(a,o,c))}
function say(a,o,c,l,force){
 if(!force&&a.cv!==c)return;
 if(l){
 lg(a.name,`→ ${o.name}: ${l}`,0,o.name);
 bub.push({x:a.x,y:a.y,t:l,l:6});
 for(const resident of [a,o]){resident.hist.push(a.name+": "+l);if(resident.hist.length>6)resident.hist.shift()}
 }
 c.last={from:a.id,text:l,question:c.question,sol};
 c.question=null;c.turn=o.id;c.nx=simMin+7+rnd()*5;c.wait=0;
}
function endC(c){const a=c.a,b=c.b;a.cv=b.cv=null;a.nx=b.nx=simMin+5;if(!c.st)return;ints++;relUp(a,b);relUp(b,a);const k="sdr"[rnd()*3|0];a.n[k]+=(b.n[k]-a.n[k])*.15;b.n[k]+=(a.n[k]-b.n[k])*.15;
for(const[x,y]of[[a,b],[b,a]])if(x.n.s>.5&&x.w>y.w+5&&(y.e<45||y.h<80||y.mo<.6||y.w<x.w*.6)){x.w-=3;y.w+=3;y.mo=Math.min(1,y.mo+.05);x.helps++;coop++;if(rnd()<.2)lg(x.name,`teilt Credits mit ${y.name}.`)}}
function processToolQueue(){
 TOOL.mailbox=TOOL.mailbox.filter(m=>A.some(a=>a.id===m.from&&a.role===m.need&&needT(a)));
}
function craft(a,s){
 if(a.job==null){
  const requested=TOOL.mailbox.map(m=>A.find(x=>x.id===m.from)).find(t=>t&&!t.cl&&needT(t));
  const target=requested||A.find(t=>!t.cl&&needT(t));
  if(!target||S.ma<6)return;
  a.job=target.id;target.cl=1;a.jp=0;
 }
 const target=A.find(x=>x.id===a.job);
 if(!target||!needT(target)){if(target)target.cl=0;a.job=null;return}
 a.jp+=s/120;
 if(a.jp<1||S.ma<6)return;
 flow("fab","ma",-6);
 target.inv={tk:target.role,t:100,name:TL[target.role],wear:.003,eff:1};
 target.cl=0;a.job=null;
 TOOL.mailbox=TOOL.mailbox.filter(m=>m.from!==target.id);
 hy8Event("local_tool",{worker:a.id,workerRole:a.role,target:target.id,role:target.role,materialKg:6});
 lg(a.name,`Werkstatt: ${TL[target.role]} an ${target.name} übergeben.`);
}
function kill(a,why){dead++;lg("MELDUNG",`${a.name} (${R[a.role]}) ist gestorben: ${why}.`,1);A.splice(A.indexOf(a),1);if(sel==a){sel=null;$("insp").textContent="–"}}
function daily(){
if(typeof godRegen==="function")godRegen();
emptyMailbox();processCommissionQueue();processToolQueue();
const n=A.length,mean=f=>A.reduce((s,a)=>s+f(a),0)/n,ws=A.map(a=>a.w).sort((x,y)=>x-y),sw=ws.reduce((s,v)=>s+v,0)||1;
tf=A.filter(x=>x.inv.tk==x.role&&x.inv.t>15).length/n;A.forEach(x=>{x.cl=0;if(x.role!="smith")x.job=null});A.forEach(x=>{if(x.job!=null){const t=A.find(y=>y.id==x.job);t?t.cl=1:x.job=null}});let g=0;ws.forEach((v,i)=>g+=(2*(i+1)-n-1)*v);const cnt={};A.forEach(a=>cnt[a.role]=(cnt[a.role]||0)+1);let en=0;for(const k in cnt){const p=cnt[k]/n;en-=p*Math.log(p)}
series.push({sol,pop:n,o2:S.o2/cap("o2"),wa:S.wa/cap("wa"),fo:S.fo/cap("fo"),ma:S.ma/cap("ma"),power:pf,morale:mean(a=>a.mo),gini:g/(n*sw),spec:en/Math.log(9),norm_share:mean(a=>a.n.s),norm_disc:mean(a=>a.n.d),norm_sci:mean(a=>a.n.r),coop:coop/ints,knowledge:S.kn,duo_bonus:DUO.bonus,duo_deliveries:DUO.deliveryCount,tools:tf,coherence:lc?lcn/lc:1,piano:PI()?1:0,dead,treasury:treas});lc=lcn=0;
if(dust.f<1&&sol>=dust.until){dust.f=1;lg("WETTER","Staubsturm klingt ab.")}else if(dust.f==1&&rnd()<.12){dust={f:.25+rnd()*.2,until:sol+3+(rnd()*5|0)};lg("WETTER",`Globaler Staubsturm: Solarleistung auf ${dust.f*100|0}%.`,1)}
for(const k in M)if(M[k].down){if(S.ma>=30&&sol>=M[k].down){flow(k,"ma",-30);M[k].down=0;hy8Event("repair",{module:k,materialKg:30});lg("TECHNIK",`${M[k].n} repariert (30 kg Material).`)}}
if(rnd()<.1){const k=["gh","isru","sol","fab","lab"][rnd()*5|0];if(!M[k].down){M[k].down=sol+1+(rnd()*2|0);lg("TECHNIK",`Ausfall: ${M[k].n} arbeitet nur mit halber Leistung.`,1)}}
if(sol%5==0){let vt=0,vs=0;A.forEach(a=>{if(scar.v<.4?a.n.d>.4:a.n.d>.8)vt++;if(a.n.r>.5)vs++});pol.ration=vt>n/2?.85:1;pol.sci=vs/n;lg("RAT",`Abstimmung: Rationen ${pol.ration<1?"reduziert":"normal"} (${vt}/${n}), Forschungspriorität ${pol.sci*100|0}%.`,1)}
hy8Logistics();
if(typeof postboxBridge==="function")postboxBridge();if(typeof expansionRefresh==="function")expansionRefresh();if(typeof devNightly==="function")devNightly();if(typeof researchSample==="function"){researchSample();researchEvaluate()}
}
function step(s){
if(!A.length){if(!ext){ext=1;pause=1;$("pz").textContent="Weiter";lg("MISSION",`Kolonie erloschen an Sol ${sol}. Lauf angehalten – bitte JSON/CSV exportieren.`,1)}return}
const portion=hy9Boundary(s);
if(s-portion>1e-8){step(portion);step(s-portion);return}
const remaining=sol*SOL-simMin;
if(remaining>0&&s>remaining){step(remaining);step(s-remaining);return}
if(remaining<=0){Mission.recordDay(HY9,sol,S,A.length);hy8ClosePower();sol++;rollEconomy();duoNewDay();daily();duoPlanDay()}
if(typeof godTickPlaces==="function")godTickPlaces(s);
simMin+=s;econ.minutes+=s;
const n=A.length;if(!n)return;
powerStep(s,n);Mission.tick(HY9,simMin);hy9PumpCargo();const tech=1+Math.min(.25,S.kn/(n*30)),m=scar=minR();let sw=0,mw=0,pw=0;
for(let i=A.length-1;i>=0;i--){const a=A[i];
if(a.role=="sol")sw+=a.mo;else if(a.role=="med")mw++;else if(a.role=="pad")pw++;
const unmet=HY9.last.unmet;
const st=(unmet.o2>1e-8?.05:0)+(unmet.fo>1e-8?.02:0)+(unmet.wa>1e-8?.03:0);
a.h=st?a.h-s*st:Math.min(100,a.h+s*.01*(1+20*medW/n)*(1+inoSum("heal")));
if(a.h<=0){kill(a,unmet.o2>1e-8?"Sauerstoffmangel":unmet.fo>1e-8?"Hunger":"Wassermangel");continue}
if(a.sl){a.e=Math.min(100,a.e+s*.11);a.aw=Math.max(0,a.aw-s*2.2);if(a.e>=95){a.sl=0;a.ws=0;dec(a)}continue}
a.e=Math.max(0,a.e-s*.05*(a.wk?1.3:1));a.aw+=s;
if(a.aw>72*60){kill(a,"72 h ohne Schlaf");continue}
a.mo=clamp(a.mo+(.35+.3*Math.min(1,m.v*3)+.2*pf+.15*a.e/100-(pol.ration<1?.05:0)-a.mo)*.002*s,0,1);
if(PI()){const t=a.P.t;if(simMin>=t.a){t.a=simMin+15;modAA(a)}if(simMin>=t.s){t.s=simMin+60;modSA(a)}if(simMin>=t.g){t.g=simMin+180;modGG(a)}if(simMin>=t.m){t.m=simMin+120;modMem(a)}}
if(simMin>=a.nx&&simMin>=a.lu&&!a.cv)dec(a);
if(a.cv){const c=a.cv,o=c.a===a?c.b:c.a;a.wk=0;
if(!A.includes(o)||o.sl||(!c.st&&simMin>c.dl&&!c.wait))endC(c);
else if(c.st){if(c.a===a&&!c.wait){c.t-=s;if(c.t<=0&&!c.wait){endC(c);continue}}if(c.turn===a.id&&!c.wait&&simMin>=c.nx){c.wait=1;talk(a,o,c)}continue}
else if(c.b===a)continue;
else{a.tx=o.x+.9;a.ty=o.y;if(Math.hypot(a.tx-a.x,a.ty-a.y)<.5){c.st=1;c.t=15+rnd()*25;c.nx=simMin;c.wait=0}}}
const dx=a.tx-a.x,dy=a.ty-a.y,d=Math.hypot(dx,dy);a.wk=0;
if(d>.3){const q=Math.min(d,.5*s);a.x+=dx/d*q;a.y+=dy/d*q}
else if(a.ws&&(a.e<70||hr()>=22||hr()<6))a.sl=1;
else if(a.act=="work"){a.wk=1;const k=a.role,tq=(a.inv.tk==k&&a.inv.t>TOOL_OK?1:.25)*(a.inv.eff||1),q=s/SOL*a.mo*(a.e>20?1:.4)*pf*tech*tq*(wm(k).down?.5:1);a.inv.t=Math.max(0,a.inv.t-s*(a.inv.wear||.003));
industryStep(k,q);if(k=="gov")treas+=10*q;else if(k=="smith")craft(a,s*tq*a.mo*pf*(M.fab.down?.5:1));

a.w+=s/60*(1-pol.tax/100);treas+=s/60*pol.tax/100}}
solW=sw;medW=mw;padW=pw;flow("fab","ma",-n*N.ma*s/SOL);
duoSettle();
intAcc+=s;if(intAcc>=20){intAcc=0;social()}
if(llm.on!==0&&llmOk()){for(let t=0;t<A.length;t++){const a=A[(rr+t)%A.length];if(!a.sl&&!a.cv){rr=(rr+t+1)%A.length;ask(a);break}}}
bub.forEach(b=>{b.l-=s/60;b.y-=.01*s});bub=bub.filter(b=>b.l>0);processToolQueue();
}
function social(){const bk={};A.forEach(a=>{if(!a.sl&&!a.cv){const k=(a.x/4|0)+","+(a.y/4|0);(bk[k]=bk[k]||[]).push(a)}});
for(const k in bk){const g=bk[k];if(g.length<2)continue;for(const a of g){if(a.cv||rnd()>.25||(a.act=="work"&&rnd()>.1))continue;const p=g[rnd()*g.length|0];if(p==a||p.cv)continue;a.cv=p.cv={a,b:p,st:0,t:0,nx:0,turn:a.id,wait:0,last:null,dl:simMin+90}}}}
/* Update #001/#003: keine Sprechblasen auf der Karte — nur kompakte Rollen-Badges.
   Die vollstaendigen Dialoge stehen im Kommunikations-Log am unteren Rand. */
const ROLE_BADGE={gh:"A",isru:"E",sol:"S",fab:"F",lab:"L",med:"M",gov:"R",pad:"P",smith:"W"};
function drawBubbles(g){
  const talking=new Set();
  (A||[]).forEach(a=>{if(a&&a.cv){const p=a.cv.a===a?a.cv.b:a.cv.a;if(p)talking.add(p.id)}});
  const cand=(A||[]).filter(a=>a&&(talking.has(a.id)||a.act==="work")).slice(0,12);
  const placed=[];g.font="bold 9px sans-serif";g.textBaseline="middle";
  cand.forEach(a=>{
    const p=isoProject(a.x,a.y);
    if(p.x<0||p.y<0||p.x>ISO.width||p.y>ISO.height)return;
    const badge=ROLE_BADGE[a.role]||"·",name=String(a.name||"").split(" ")[0].slice(0,9);
    const w=Math.max(20,g.measureText(name).width+17),h=13;
    let put=null;
    for(const dy of [0,-15,-30])for(const dx of [0,-14,14]){
      const x=clamp(p.x-w/2+dx,2,Math.max(2,ISO.width-w-2)),y=clamp(p.y-isoCitizenSize()-8+dy,2,Math.max(2,ISO.height-h-2)),r={x,y,w,h};
      if(placed.some(q=>!(r.x+r.w+2<q.x||q.x+q.w+2<r.x||r.y+r.h+2<q.y||q.y+q.h+2<r.y)))continue;
      put=r;break;
    }
    if(!put)return;placed.push(put);
    g.save();g.globalAlpha=.92;roundRectPath(g,put.x,put.y,w,h,6);
    g.fillStyle="rgba(34,29,24,.88)";g.fill();g.strokeStyle="rgba(201,188,168,.45)";g.lineWidth=1;g.stroke();
    g.fillStyle=TOKENS.accent;roundRectPath(g,put.x+2,put.y+2,11,h-4,4);g.fill();
    g.fillStyle="#1a120a";g.fillText(badge,put.x+7.5,put.y+h/2+.5);
    g.fillStyle=TOKENS.text||"#f2e8dc";g.fillText(name,put.x+15,put.y+h/2+.5);
    if(a.cv){g.fillStyle=TOKENS.exe;g.beginPath();g.arc(put.x+w-3,put.y+3,2.2,0,7);g.fill()}
    g.restore();
  });
  g.textBaseline="alphabetic";
}
function draw(){isoDraw($("c").getContext("2d"))}
function hud(){hy9Hud();economyHud();if(typeof researchHud==="function")researchHud();$("clock").textContent=`SOL ${sol} // ${clock()}`;$("pop").textContent=`${A.length} Kolonisten${dead?` (${dead} †)`:""} · Staatskasse ${treas|0} Cr`;
if(typeof godHud==="function"){const ge=$("godE");if(ge)ge.textContent=godHud();else{const el=$("duoV");if(el)el.textContent=(el.textContent||"")+" · "+godHud()}}
const v={o2:S.o2/cap("o2"),wa:S.wa/cap("wa"),fo:S.fo/cap("fo"),ma:S.ma/cap("ma"),pf};
$("res").innerHTML=Object.keys(v).map(k=>`<div class="row"><span>${RL[k]}</span><span class="mono">${v[k]*100|0}%</span></div><div class="pb"><div style="width:${clamp(v[k],0,1)*100}%;background:${v[k]<.2?"#c4553b":RC[k]}"></div></div>`).join("")+`<div class="row"><span>Wissen (Forschung)</span><span class="mono">${S.kn|0}</span></div><div class="row"><span>DUO-Berichte (separat)</span><span class="mono">${DUO.bonus|0} · ${DUO.bonusSol|0} heute</span></div><div class="row"><span>Werkzeug-Abdeckung</span><span class="mono">${tf*100|0}%</span></div>`;
$("pol").textContent=`Ration ${pol.ration*100|0}% · Forschung ${pol.sci*100|0}% · Steuer ${pol.tax}%`;
if(BAU&&$("bauS")){$("bauS").textContent=`${BAU.status} · v${BAU.activeVersion}`;$("bauV").textContent=`BAU v${BAU.activeVersion}`;
$("bauPost").innerHTML=BAU.mailbox.length?BAU.mailbox.map(m=>`<div>S${m.sol} <b style="color:var(--a)">${esc(m.name)}</b>: ${esc(m.text).slice(0,70)}</div>`).join(""):'<div style="opacity:.6">leer</div>';
$("bauLog").innerHTML=`Entwurf v${BAU.draft?BAU.draft.v:"–"} · Ops ${BAU.lastOps}${BAU.note?" · "+esc(BAU.note):""}${BAU.wait.length?" · "+BAU.wait.length+" gepuffert":""}`;}
if(INO&&$("inbS")){$("inbS").textContent=`${INO.status} · ${INO.registry.length} Bauwerke`;$("inbV").textContent=`INB ${INO.registry.length}`;
$("inbList").innerHTML=INO.registry.length?INO.registry.map(b=>`<div>S${b.openedSol} <b style="color:var(--a)">${esc(b.name)}</b> · ${esc(b.type)}</div>`).join(""):'<div style="opacity:.6">leer</div>'}
duoHud();
if(TOOL&&$("wmS")){$("wmS").textContent=`${TOOL.status} · ${Object.keys(TOOL.registry).length} Tools`;$("wmV").textContent=`WM ${A.filter(a=>a.role==="smith"&&a.job!=null).length}`;
$("wmList").innerHTML=(TOOL.mailbox.slice(-4).map(m=>`<div>${esc(m.name)}: ${esc(m.text).slice(0,40)}</div>`).join("")||'<div style="opacity:.6">leer</div>')+TOOL.jobs.map(j=>`<div style="color:var(--a)">${esc(j.name)} → ${esc(j.target)} (${j.readyAt>simMin?"läuft":"fertig"})</div>`).join("")}
const c=$("ch").getContext("2d");c.clearRect(0,0,800,130);const ks=[["o2","#8fb8c4"],["fo","#9cb07a"],["morale","#e8a33d"],["gini","#c4553b"],["spec","#a98ba6"],["coherence","#7fa6c4"]];
ks.forEach(([k,col])=>{c.strokeStyle=col;c.beginPath();series.forEach((p,i)=>{const x=i/Math.max(1,series.length-1)*790+5,y=125-clamp(p[k],0,1)*118;i?c.lineTo(x,y):c.moveTo(x,y)});c.stroke()});
const q=series[series.length-1];$("leg").innerHTML=q?ks.map(([k,col])=>`<span style="color:${col}">■</span> ${k} ${(q[k]*100|0)}%`).join(" · ")+` · Koop ${(q.coop*100).toFixed(1)}%`:"";
if(sel&&A.includes(sel)){const a=sel;$("insp").innerHTML=`<b style="color:#f2e8dc">${esc(a.name)}</b> · ${R[a.role]}<br>Energie ${a.e|0}% · Gesundheit ${a.h|0}% · Moral ${a.mo*100|0}% · ${a.w|0} Cr · Hilfen ${a.helps}<br>Job: ${JD[a.role]}<br>Ressourcenbestand: ${a.inv.name||TL[a.inv.tk]||"kein Werkzeug"} ${a.inv.tk?Math.round(a.inv.t)+"%":""}${a.cv?" · im Gespräch mit "+esc((a.cv.a===a?a.cv.b:a.cv.a).name):""}<br>Normen: Teilen ${a.n.s*100|0}% · Disziplin ${a.n.d*100|0}% · Forschung ${a.n.r*100|0}%<br><i>${esc(a.th)}</i><br>${a.mem.slice(-4).reverse().map(esc).join("<br>")}<br><b>PIANO</b> ${PI()?`Ziel: ${esc(a.P.goal)} · Awareness: ${esc(a.P.aw.join(", ")||"ok")} · Sozial: ${esc(a.P.sa||"–")} · LTM ${a.P.ltm.length} · Controller: ${a.P.cc.act}`:"aus (Ablation)"}<br><b>Gespräch:</b><br>${a.hist.slice(-3).map(esc).join("<br>")}`}}
function loop(t){const dt=Math.min(.1,(t-last)/1000);last=t;if(run&&!pause){ANDROID.time+=dt;let sm=dt*6*speed;while(sm>0){const s=Math.min(5,sm);step(s);sm-=s}}if(run)draw();requestAnimationFrame(loop)}
function pre(){
 const n=clamp(+$("popN").value||100,6,1000), el=$("pre");
 if(!el)return;
 const scale=n/6, models=duoModels();
 const base=`Startbesatzung ${n} · ${(40*scale).toFixed(1)} kWe nominal · ${(30*scale).toFixed(1)} kWe bei N−1 · 24 min einfache Signallaufzeit`;
 el.textContent=base;
 if(!$("duoOn").checked)return;
 if(models.A===models.B){el.textContent+=" · Zwei unterschiedliche Modelle erforderlich";return}
 const request=new AbortController(),timeout=setTimeout(()=>request.abort(),2500);
 fetch("http://127.0.0.1:11434/api/tags",{signal:request.signal}).then(response=>response.json()).then(data=>{
  if(!$("duoOn").checked)return;
  const names=(data.models||[]).map(model=>duoTag(model.name));
  $("duoModelList").replaceChildren(...names.filter(name=>!name.includes("embed")).map(value=>Object.assign(document.createElement("option"),{value})));
  el.textContent=base+(names.includes(models.A)&&names.includes(models.B)?" · Beide Duo-Modelle verfügbar":" · Lokale Modell-Tags fehlen");
 }).catch(()=>{if($("duoOn").checked)el.textContent=base+" · Lokaler Ollama-Dienst nicht erreichbar"}).finally(()=>clearTimeout(timeout));
}
$("start").onclick=()=>{init(clamp(Math.round(+$("popN").value||100),6,1000),+$("seedN").value||1);$("setup").style.display="none";run=1;pause=1;$("pz").textContent="Weiter";hud();draw();if(typeof labdevInit==="function")labdevInit();worldBooted=true};
$("pz").onclick=e=>{pause=!pause;e.target.textContent=pause?"Weiter":"Pause"};
document.querySelectorAll(".sp").forEach(b=>b.onclick=()=>{speed=+b.dataset.v;document.querySelectorAll(".sp").forEach(x=>x.classList.toggle("on",x==b))});
$("cmd").onkeydown=e=>{if(e.key!="Enter"||!e.target.value.trim())return;dir=e.target.value.trim();e.target.value="";$("dir").textContent="Direktive: "+dir;lg("DIREKTIVE",dir,1);
const t=dir.match(/(\d{1,2})\s*%/);if(t)pol.tax=+t[1];if(/forsch|wissen/i.test(dir))A.forEach(a=>a.n.r=Math.min(1,a.n.r+.15));if(/ration|spar|überleb/i.test(dir))A.forEach(a=>a.n.d=Math.min(1,a.n.d+.15));if(/teil|solidar|gemeinsam/i.test(dir))A.forEach(a=>a.n.s=Math.min(1,a.n.s+.15))};
$("exp").onclick=()=>{if(!series.length)return;const k=Object.keys(series[0]),csv=[k.join(",")].concat(series.map(p=>k.map(q=>+p[q].toFixed(4)).join(","))).join("\n"),a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\uFEFF"+csv],{type:"text/csv;charset=utf-8"}));a.download=`ares1_seed${seed}_sol${sol}.csv`;a.click()};
["popN","host","model","piano","duoOn","duoModelA","duoModelB"].forEach(i=>$(i).onchange=pre);pre();const dl=(txt,type,name)=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([type.indexOf("csv")>=0?"\uFEFF"+txt:txt],{type:type.indexOf("csv")>=0?"text/csv;charset=utf-8":type}));a.download=name;a.click()};
$("expj").onclick=()=>{if(!A)return;dl(JSON.stringify(worldExport(),null,1),"application/json",`ares1_seed${seed}_sol${sol}.json`)};
$("expl").onclick=()=>{if(!evl.length)return;const q=v=>`"${String(v).replace(/"/g,'""')}"`,k=["Zeitstempel","Kategorie","Akteur","Empfaenger","Inhalt"];dl([k.join(",")].concat(evl.map(e=>k.map(x=>q(e[x])).join(","))).join("\n"),"text/csv",`ares1_log_seed${seed}_sol${sol}.csv`)};
/* ===== HY4-DUO: Stage-Machine-Dialog als ARES-1-Spezialagenten ===== */
const OLM={t:0,names:[],warned:{}};
async function ollamaModels(){if(Date.now()-OLM.t<30000)return OLM.names;
try{const r=await fetch($("host").value.trim().replace(/\/+$/,"")+"/api/tags");if(!r.ok)throw 0;OLM.names=((await r.json()).models||[]).map(m=>m.name)}catch(e){OLM.names=[]}OLM.t=Date.now();return OLM.names}
async function resolveModel(want){const n=(await ollamaModels()).filter(x=>!/embed/i.test(x));if(!n.length)return want;const fam=s=>String(s).split(":")[0].toLowerCase();
const pick=n.find(x=>x==want)||n.find(x=>fam(x)==fam(want))||n.find(x=>fam(x)==fam($("model").value))||n.find(x=>/coder|llama|qwen|mistral|gemma|phi/i.test(x))||n[0];
if(pick!=want&&!OLM.warned[want]){OLM.warned[want]=1;lg("SYSTEM",`Ollama-Modell ${want} nicht installiert → nutze ${pick}.`,1)}return pick}



/* ========== Procedural Assets ========== */
const ASSET_CACHE = {}; // id -> HTMLCanvasElement
function procCanvas(w,h){
  const c=document.createElement("canvas");
  c.width=Math.max(8,w|0); c.height=Math.max(8,h|0);
  return c;
}
function procHouse(opt){
  opt=opt||{};
  const w=opt.w||48, h=opt.h||48;
  const c=procCanvas(w,h), g=c.getContext("2d");
  const wall=opt.wall||"#c8a276", roof=opt.roof||"#8a5a2b", door=opt.door||"#5c4030", trim=opt.trim||"#2a1e16";
  // shadow
  g.fillStyle="rgba(0,0,0,.12)";
  g.beginPath(); g.ellipse(w*0.5,h*0.92,w*0.38,h*0.06,0,0,Math.PI*2); g.fill();
  // body
  const bx=w*0.15, by=h*0.38, bw=w*0.7, bh=h*0.48;
  g.fillStyle=wall; g.fillRect(bx,by,bw,bh);
  g.strokeStyle=trim; g.lineWidth=1; g.strokeRect(bx+.5,by+.5,bw-1,bh-1);
  // roof
  g.fillStyle=roof;
  g.beginPath();
  g.moveTo(w*0.08,by+2); g.lineTo(w*0.5,h*0.12); g.lineTo(w*0.92,by+2);
  g.closePath(); g.fill();
  g.strokeStyle=trim; g.stroke();
  // door
  const dw=w*0.14, dh=h*0.22;
  g.fillStyle=door;
  g.fillRect(w*0.5-dw/2, by+bh-dh, dw, dh);
  // windows
  g.fillStyle=opt.window||"#e8c289";
  g.fillRect(bx+bw*0.12, by+bh*0.25, w*0.12, h*0.1);
  g.fillRect(bx+bw*0.7, by+bh*0.25, w*0.12, h*0.1);
  return c;
}
function procTree(opt){
  opt=opt||{};
  const w=opt.w||32, h=opt.h||40;
  const c=procCanvas(w,h), g=c.getContext("2d");
  const leaf=opt.leaf||"#8fa86b", trunk=opt.trunk||"#6b4a32", dark=opt.dark||"#5c6b3a";
  g.fillStyle="rgba(0,0,0,.1)";
  g.beginPath(); g.ellipse(w*0.5,h*0.9,w*0.25,h*0.06,0,0,Math.PI*2); g.fill();
  g.fillStyle=trunk;
  g.fillRect(w*0.42,h*0.55,w*0.16,h*0.35);
  g.fillStyle=leaf;
  g.beginPath(); g.arc(w*0.5,h*0.4,w*0.32,0,Math.PI*2); g.fill();
  g.fillStyle=dark;
  g.beginPath(); g.arc(w*0.38,h*0.42,w*0.14,0,Math.PI*2); g.fill();
  g.fillStyle=leaf;
  g.beginPath(); g.arc(w*0.58,h*0.32,w*0.18,0,Math.PI*2); g.fill();
  return c;
}
function procFence(opt){
  opt=opt||{};
  const w=opt.w||40, h=opt.h||16;
  const c=procCanvas(w,h), g=c.getContext("2d");
  const wood=opt.wood||"#8a6a4a";
  g.strokeStyle=wood; g.lineWidth=2;
  g.beginPath(); g.moveTo(2,h*0.35); g.lineTo(w-2,h*0.35); g.stroke();
  g.beginPath(); g.moveTo(2,h*0.65); g.lineTo(w-2,h*0.65); g.stroke();
  for(let i=0;i<4;i++){
    const x=6+i*(w-12)/3;
    g.fillStyle=wood;
    g.fillRect(x-1.5,h*0.15,3,h*0.7);
  }
  return c;
}
function procCrop(opt){
  opt=opt||{};
  const w=opt.w||40, h=opt.h||40;
  const c=procCanvas(w,h), g=c.getContext("2d");
  const soil=opt.soil||"#6b4430", plant=opt.plant||"#c9a24a", leaf=opt.leaf||"#8fa86b";
  g.fillStyle=soil; g.fillRect(2,2,w-4,h-4);
  g.strokeStyle="#2a1e16"; g.strokeRect(2.5,2.5,w-5,h-5);
  // rows
  for(let row=0;row<3;row++){
    for(let col=0;col<3;col++){
      const x=8+col*(w-16)/2.5, y=8+row*(h-16)/2.5;
      g.fillStyle=leaf;
      g.beginPath(); g.arc(x,y,2.2,0,Math.PI*2); g.fill();
      g.fillStyle=plant;
      g.fillRect(x-0.7,y,1.4,4);
    }
  }
  return c;
}
function procPathTile(opt){
  opt=opt||{};
  const w=opt.w||24, h=opt.h||24;
  const c=procCanvas(w,h), g=c.getContext("2d");
  const base=opt.base||"#a98c6a", edge=opt.edge||"#6b5540";
  g.fillStyle=base; g.fillRect(0,0,w,h);
  g.fillStyle=edge;
  for(let i=0;i<6;i++){
    const x=Math.random()*(w-4)+1, y=Math.random()*(h-4)+1;
    g.fillRect(x,y,2,1.5);
  }
  return c;
}
function procRock(opt){
  opt=opt||{};
  const w=opt.w||20, h=opt.h||16;
  const c=procCanvas(w,h), g=c.getContext("2d");
  g.fillStyle=opt.c||"#7a5a40";
  g.beginPath();
  g.moveTo(w*0.2,h*0.7); g.quadraticCurveTo(w*0.1,h*0.3,w*0.45,h*0.2);
  g.quadraticCurveTo(w*0.85,h*0.25,w*0.9,h*0.75); g.closePath(); g.fill();
  g.fillStyle="rgba(255,255,255,.15)";
  g.beginPath(); g.arc(w*0.4,h*0.4,w*0.12,0,Math.PI*2); g.fill();
  return c;
}
function procBeacon(opt){
  opt=opt||{};
  const w=opt.w||16, h=opt.h||28;
  const c=procCanvas(w,h), g=c.getContext("2d");
  g.fillStyle="#3d2f24"; g.fillRect(w*0.35,h*0.35,w*0.3,h*0.6);
  g.fillStyle=opt.glow||"#e8a33d";
  g.beginPath(); g.arc(w*0.5,h*0.25,w*0.28,0,Math.PI*2); g.fill();
  g.fillStyle="rgba(232,163,61,.28)";
  g.beginPath(); g.arc(w*0.5,h*0.25,w*0.45,0,Math.PI*2); g.fill();
  return c;
}
const PROC_GENERATORS = {
  house: procHouse,
  tree: procTree,
  fence: procFence,
  crop: procCrop,
  path: procPathTile,
  rock: procRock,
  beacon: procBeacon
};
function buildProceduralAsset(spec){
  spec=spec||{};
  const genName=String(spec.proc||spec.generator||spec.template||"").toLowerCase();
  const gen=PROC_GENERATORS[genName];
  const w=+spec.w|| (genName==="house"?48:32);
  const h=+spec.h|| (genName==="house"?48:32);
  let canvas=null;
  if(gen){
    canvas=gen(Object.assign({w,h}, spec.colors||spec, spec));
  }else if(spec.svg&&typeof spec.svg==="string"){
    // minimal SVG → image via data URL (async-ish sync fallback: draw placeholder then try)
    canvas=procCanvas(w,h);
    const g=canvas.getContext("2d");
    g.fillStyle="#b6a895"; g.fillRect(0,0,w,h);
    const url="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(spec.svg);
    const img=new Image();
    img.onload=function(){
      try{
        const ctx=canvas.getContext("2d");
        ctx.clearRect(0,0,w,h);
        ctx.drawImage(img,0,0,w,h);
        if(spec.id) ASSET_CACHE[spec.id]=canvas;
      }catch(e){}
    };
    img.src=url;
  }else{
    // generic soft box
    canvas=procCanvas(w,h);
    const g=canvas.getContext("2d");
    g.fillStyle=spec.c||spec.color||"#b6a895";
    g.fillRect(2,2,w-4,h-4);
    g.strokeStyle="rgba(0,0,0,.3)"; g.strokeRect(2.5,2.5,w-5,h-5);
  }
  return canvas;
}
function ensureAssetCanvas(id, kind){
  if(ASSET_CACHE[id])return ASSET_CACHE[id];
  const pack=WORLD&&WORLD.assets&&WORLD.assets[kind||"props"];
  const rec=pack&&pack[id];
  if(!rec)return null;
  if(rec.canvas){ ASSET_CACHE[id]=rec.canvas; return rec.canvas; }
  const canvas=buildProceduralAsset(rec);
  if(canvas){ rec.canvas=canvas; ASSET_CACHE[id]=canvas; }
  return canvas;
}
function worldRegisterProcedural(spec){
  spec=spec||{};
  const id=String(spec.id||(spec.proc||"asset")+"_"+Math.random().toString(36).slice(2,6)).slice(0,32);
  const kind=String(spec.kind|| (spec.proc==="house"?"buildings":"props"));
  const rec={
    id, kind,
    proc:spec.proc||spec.generator||spec.template||null,
    svg:spec.svg||null,
    data:spec.data||null,
    w:+spec.w||32, h:+spec.h||32,
    colors:spec.colors||null,
    c:spec.c||spec.color,
    wall:spec.wall, roof:spec.roof, leaf:spec.leaf, wood:spec.wood,
    note:String(spec.note||"").slice(0,80),
    sol: typeof sol!=="undefined"?sol:0
  };
  if(!WORLD.assets[kind])WORLD.assets[kind]={};
  const canvas=buildProceduralAsset(Object.assign({},rec,spec,{id}));
  rec.canvas=canvas;
  WORLD.assets[kind][id]=rec;
  if(canvas) ASSET_CACHE[id]=canvas;
  return {ok:true,id,kind,proc:rec.proc};
}
/* seed a few default procedural assets so Duo sees examples */
function seedDefaultAssets(){
  if(!WORLD||!WORLD.assets)return;
  const seeds=[
    {id:"proc_house", kind:"buildings", proc:"house", w:48, h:48, note:"prozedurales Haus"},
    {id:"proc_tree", kind:"props", proc:"tree", w:32, h:40, note:"Baum"},
    {id:"proc_fence", kind:"props", proc:"fence", w:40, h:16, note:"Zaun"},
    {id:"proc_crop", kind:"props", proc:"crop", w:36, h:36, note:"Beet"},
    {id:"proc_rock", kind:"props", proc:"rock", w:20, h:16, note:"Fels"},
    {id:"proc_beacon", kind:"props", proc:"beacon", w:16, h:28, note:"Bake"}
  ];
  seeds.forEach(sp=>{
    if(!WORLD.assets[sp.kind][sp.id]) worldRegisterProcedural(sp);
  });
}
/* ========== END Procedural Assets ========== */

/* ========== WORLD + worldApi (Vorebene A–C) ========== */
const WORLD = {
  map: { w: 80, h: 45, version: 1 },
  theme: { terrain: TOKENS.terrain, road: TOKENS.road, label: TOKENS.label, palette: "warm-colonial" },
  modules: [],
  roads: [],
  networks: [],
  decor: [],
  zones: [],
  terrainPatches: [],
  assets: { tiles: {}, buildings: {}, props: {}, styleGuide: TOKENS },
  meta: { memory: [] }
};
function worldPullFromLayout(){
  if(typeof LAYOUT==="undefined"||!LAYOUT)return;
  WORLD.map.w = W; WORLD.map.h = H;
  WORLD.theme = Object.assign({palette:"warm-colonial",terrain:TOKENS.terrain,road:TOKENS.road,label:TOKENS.label}, LAYOUT.theme||{});
  WORLD.assets.styleGuide = TOKENS;
  WORLD.modules = (LAYOUT.modules||[]).map(m=>Object.assign({},m));
  WORLD.roads = (LAYOUT.roads||[]).map(r=>r.slice?r.slice():r);
  WORLD.networks = (LAYOUT.networks||[]).map(n=>Object.assign({},n));
  WORLD.decor = (LAYOUT.decor||[]).map(d=>Object.assign({},d));
  WORLD.map.version = LAYOUT.v||WORLD.map.version||1;
}
function worldPushToLayout(){
  if(typeof LAYOUT==="undefined"||!LAYOUT)return;
  LAYOUT.theme = Object.assign({}, LAYOUT.theme||{}, WORLD.theme);
  LAYOUT.modules = WORLD.modules.map(m=>Object.assign({},m));
  LAYOUT.roads = WORLD.roads.map(r=>Array.isArray(r)?r.slice():r);
  LAYOUT.networks = (WORLD.networks||[]).map(n=>Object.assign({},n));
  LAYOUT.decor = WORLD.decor.map(d=>Object.assign({},d));
  LAYOUT.zones = (WORLD.zones||[]).map(z=>Object.assign({},z));
  LAYOUT.terrainPatches = (WORLD.terrainPatches||[]).map(p=>Object.assign({},p));
  LAYOUT.v = WORLD.map.version;
  if(typeof W!=="undefined"){ /* W/H already source of truth for size */ }
}
function worldSyncModulesToM(){
  if(typeof M==="undefined"||typeof syncModulesFromLayout==="function"){
    try{ syncModulesFromLayout&&syncModulesFromLayout(); }catch(e){}
  }
}
const worldApi = {
  expand_map(spec){
    spec=spec||{};
    const addW=Math.max(0,Math.min(40,Math.trunc(+spec.addW)||0));
    const addH=Math.max(0,Math.min(30,Math.trunc(+spec.addH)||0));
    if(!addW&&!addH)return {ok:false,err:"addW/addH nötig"};
    if(W+addW>160||H+addH>100)return {ok:false,err:"Map-Maximum 160×100"};
    worldPullFromLayout();
    W+=addW; H+=addH;
    WORLD.map.w=W; WORLD.map.h=H; WORLD.map.version=(WORLD.map.version|0)+1;
    
    worldPushToLayout();
    if(typeof bg==="function")bg();
    return {ok:true,W,H,addW,addH};
  },
  upsert_module(spec){
    spec=spec||{};
    worldPullFromLayout();
    const prior=spec.id&&WORLD.modules.find(x=>x.id===spec.id);
    if(!prior&&WORLD.modules.length>=28)return {ok:false,err:"Modul-Limit"};
    const id=prior?.id||spec.id||("w"+Math.random().toString(36).slice(2,8));
    const m=prior?{...prior}:{id,n:"Modul",x:0,y:0,w:4,h:3,c:"#7fa6c4",label:1,god:1};
    if(spec.n!=null)m.n=String(spec.n).slice(0,18);
    if(spec.x!=null)m.x=+spec.x;
    if(spec.y!=null)m.y=+spec.y;
    if(isHex(spec.c))m.c=spec.c;
    const patch=modulePatch(spec);
    if(!patch.assetId&&(spec.proc==="house"||spec.useSprite))patch.assetId="proc_house";
    applyModulePatch(m,patch);
    const error=!HY7.same(prior,m)&&HY7.issue(m,WORLD,W,H,prior);
    if(error)return {ok:false,err:error};
    if(prior)Object.assign(prior,m);
    else{
      WORLD.modules.push(m);
      if(!WORLD.roads.some(q=>q.includes(id)))WORLD.roads.push(["hab",id]);
    }
    WORLD.map.version=(WORLD.map.version|0)+1;
    worldPushToLayout();
    worldSyncModulesToM();
    bg();
    return {ok:true,id:m.id,n:m.n};
  },
  remove_module(spec){
    spec=spec||{};
    if(!spec.id||spec.id==="hab"||(typeof M!=="undefined"&&M[spec.id]))return {ok:false,err:"geschützt"};
    worldPullFromLayout();
    const before=WORLD.modules.length;
    WORLD.modules=WORLD.modules.filter(m=>m.id!==spec.id);
    WORLD.roads=WORLD.roads.filter(q=>q[0]!==spec.id&&q[1]!==spec.id);
    if(WORLD.modules.length===before)return {ok:false,err:"nicht gefunden"};
    WORLD.map.version=(WORLD.map.version|0)+1;
    worldPushToLayout();
    if(typeof bg==="function")bg();
    return {ok:true};
  },
  set_roads(spec){
    spec=spec||{};
    worldPullFromLayout();
    let n=0;
    (spec.add||[]).forEach(r=>{
      if(!r||!r.from||!r.to||r.from===r.to)return;
      if(WORLD.roads.some(q=>(q[0]===r.from&&q[1]===r.to)||(q[0]===r.to&&q[1]===r.from)))return;
      if(WORLD.roads.length>=60)return;
      WORLD.roads.push([r.from,r.to]); n++;
    });
    (spec.remove||[]).forEach(r=>{
      const b=WORLD.roads.length;
      WORLD.roads=WORLD.roads.filter(q=>!((q[0]===r.from&&q[1]===r.to)||(q[0]===r.to&&q[1]===r.from)));
      n+=b-WORLD.roads.length;
    });
    WORLD.map.version=(WORLD.map.version|0)+1;
    worldPushToLayout();
    if(typeof bg==="function")bg();
    return {ok:true,changed:n};
  },
  set_theme(spec){
    spec=spec||{};
    worldPullFromLayout();
    const hex=c=>typeof isHex==="function"&&isHex(c);
    if(hex(spec.terrain))WORLD.theme.terrain=spec.terrain;
    if(hex(spec.road))WORLD.theme.road=spec.road;
    if(hex(spec.label))WORLD.theme.label=spec.label;
    if(spec.palette)WORLD.theme.palette=String(spec.palette).slice(0,24);
    WORLD.map.version=(WORLD.map.version|0)+1;
    worldPushToLayout();
    if(typeof bg==="function")bg();
    return {ok:true,theme:Object.assign({},WORLD.theme)};
  },
  add_decor(spec){
    spec=spec||{};
    worldPullFromLayout();
    if(WORLD.decor.length>=120)return {ok:false,err:"Dekor-Limit"};
    const type=String(spec.type||"rock").slice(0,16);
    const d={type,x:+spec.x||0,y:+spec.y||0,r:Math.max(.5,Math.min(5,+spec.r||1)),
             c:(typeof isHex==="function"&&isHex(spec.c))?spec.c:"#7c4a34"};
    if(spec.assetId)d.assetId=String(spec.assetId).slice(0,32);
    else{
      const map={rock:"proc_rock",tree:"proc_tree",fence:"proc_fence",crop:"proc_crop",plant:"proc_tree",beacon:"proc_beacon",dust:"proc_rock",crater:"proc_rock",scrap:"proc_rock"};
      if(map[type])d.assetId=map[type];
    }
    WORLD.decor.push(d);
    WORLD.map.version=(WORLD.map.version|0)+1;
    worldPushToLayout();
    if(typeof bg==="function")bg();
    return {ok:true};
  },
  register_asset(spec){
    spec=spec||{};
    // Procedural / SVG assets
    if(spec.proc||spec.generator||spec.template||spec.svg){
      return worldRegisterProcedural(spec);
    }
    const id=String(spec.id||"").slice(0,32);
    const kind=String(spec.kind||"props");
    if(!id)return {ok:false,err:"id nötig"};
    if(!WORLD.assets[kind])WORLD.assets[kind]={};
    const rec={
      id, kind,
      data: spec.data!=null?spec.data:null,
      svg: spec.svg||null,
      proc: spec.proc||null,
      w:+spec.w||32, h:+spec.h||32,
      note:String(spec.note||"").slice(0,80),
      sol: typeof sol!=="undefined"?sol:0
    };
    if(spec.proc||spec.svg){
      rec.canvas=buildProceduralAsset(Object.assign({},rec,spec));
      if(rec.canvas) ASSET_CACHE[id]=rec.canvas;
    }
    WORLD.assets[kind][id]=rec;
    return {ok:true,id,kind};
  },

  continue_build(spec){return worldApi.upsert_module(spec);},
  improve_graphics(spec){const r=worldApi.style_preset({name:(spec&&spec.palette)||"lush"});if(spec&&spec.decor)worldApi.scatter_decor({type:"tree",n:+spec.decor||6,x:5,y:5,w:Math.min(30,W-10),h:Math.min(20,H-10)});return r;},
  scatter_decor(spec){
    spec=spec||{};
    worldPullFromLayout();
    const type=String(spec.type||"tree").slice(0,16);
    const n=Math.max(1,Math.min(40,+spec.n||8));
    const x0=+spec.x||0, y0=+spec.y||0;
    const w=+spec.w||Math.min(20,W), h=+spec.h||Math.min(15,H);
    let added=0;
    for(let i=0;i<n&&WORLD.decor.length<120;i++){
      const d={type, x:x0+Math.random()*w, y:y0+Math.random()*h,
        r:Math.max(.5,Math.min(4,+(spec.r||1)+(Math.random()*1.2-0.6))),
        c:(typeof isHex==="function"&&isHex(spec.c))?spec.c:"#7c4a34"};
      if(spec.assetId)d.assetId=String(spec.assetId);
      else{
        const map={rock:"proc_rock",tree:"proc_tree",fence:"proc_fence",crop:"proc_crop",plant:"proc_tree",beacon:"proc_beacon"};
        if(map[type])d.assetId=map[type];
      }
      WORLD.decor.push(d); added++;
    }
    WORLD.map.version=(WORLD.map.version|0)+1;
    worldPushToLayout(); if(typeof bg==="function")bg();
    return {ok:true,added};
  },
  clear_decor(spec){
    spec=spec||{};
    worldPullFromLayout();
    const before=WORLD.decor.length;
    if(spec.type){
      WORLD.decor=WORLD.decor.filter(d=>d.type!==spec.type);
    }else if(spec.x!=null&&spec.w!=null){
      const x0=+spec.x,y0=+spec.y||0,x1=x0+(+spec.w||10),y1=y0+(+spec.h||10);
      WORLD.decor=WORLD.decor.filter(d=>d.x<x0||d.x>x1||d.y<y0||d.y>y1);
    }else{
      WORLD.decor=[];
    }
    WORLD.map.version=(WORLD.map.version|0)+1;
    worldPushToLayout(); if(typeof bg==="function")bg();
    return {ok:true,removed:before-WORLD.decor.length};
  },
  recolor_module(spec){
    spec=spec||{};
    worldPullFromLayout();
    const m=WORLD.modules.find(x=>x.id===spec.id);
    if(!m)return {ok:false,err:"Modul nicht gefunden"};
    if(typeof isHex==="function"&&isHex(spec.c))m.c=spec.c;
    if(spec.n)m.n=String(spec.n).slice(0,18);
    if(spec.assetId)m.assetId=String(spec.assetId).slice(0,32);
    if(spec.clearAsset)delete m.assetId;
    WORLD.map.version=(WORLD.map.version|0)+1;
    worldPushToLayout(); worldSyncModulesToM(); if(typeof bg==="function")bg();
    return {ok:true,id:m.id};
  },
  move_module(spec){
    spec=spec||{};
    worldPullFromLayout();
    const prior=WORLD.modules.find(x=>x.id===spec.id);
    if(!prior)return {ok:false,err:"Modul nicht gefunden"};
    const m={...prior};
    if(spec.x!=null)m.x=+spec.x; if(spec.y!=null)m.y=+spec.y;
    if(spec.w!=null)m.w=Math.max(2,Math.min(14,+spec.w));
    if(spec.h!=null)m.h=Math.max(2,Math.min(10,+spec.h));
    const error=!HY7.same(prior,m)&&HY7.issue(m,WORLD,W,H,prior);
    if(error)return {ok:false,err:error};
    Object.assign(prior,m);
    WORLD.map.version=(WORLD.map.version|0)+1;
    worldPushToLayout(); worldSyncModulesToM(); if(typeof bg==="function")bg();
    return {ok:true,id:m.id,x:m.x,y:m.y};
  },
  connect_all(spec){
    // roads from hub (default hab) to all modules missing a road
    spec=spec||{};
    worldPullFromLayout();
    const hub=String(spec.hub||"hab");
    let n=0;
    WORLD.modules.forEach(m=>{
      if(m.id===hub)return;
      if(WORLD.roads.some(q=>(q[0]===hub&&q[1]===m.id)||(q[0]===m.id&&q[1]===hub)))return;
      if(WORLD.roads.length>=60)return;
      WORLD.roads.push([hub,m.id]); n++;
    });
    WORLD.map.version=(WORLD.map.version|0)+1;
    worldPushToLayout(); if(typeof bg==="function")bg();
    return {ok:true,added:n};
  },
  paint_terrain(spec){
    // soft region influence stored on WORLD for render
    spec=spec||{};
    if(!WORLD.terrainPatches)WORLD.terrainPatches=[];
    const patch={
      x:+spec.x||0, y:+spec.y||0, w:+spec.w||10, h:+spec.h||8,
      c:(typeof isHex==="function"&&isHex(spec.c))?spec.c:(spec.biome==="water"?"#7fa6c4":spec.biome==="grass"?"#9cb07a":spec.biome==="dust"?"#c9bca8":"#6b4430"),
      biome:String(spec.biome||"custom").slice(0,16)
    };
    if(!HY7.within(patch,W,H))return {ok:false,err:"Terrainfläche liegt außerhalb der Karte"};
    WORLD.terrainPatches.push(patch);
    if(WORLD.terrainPatches.length>30)WORLD.terrainPatches.shift();
    WORLD.map.version=(WORLD.map.version|0)+1;
    worldPushToLayout();
    bg();
    return {ok:true,patches:WORLD.terrainPatches.length};
  },
  define_zone(spec){
    spec=spec||{};
    if(!WORLD.zones)WORLD.zones=[];
    const z={
      id:String(spec.id||("z"+Math.random().toString(36).slice(2,6))).slice(0,12),
      n:String(spec.n||"Zone").slice(0,24),
      x:+spec.x||0, y:+spec.y||0, w:+spec.w||8, h:+spec.h||6,
      kind:String(spec.kind||"generic").slice(0,16) // plaza, farm, industrial, quiet, edge
    };
    const prior=WORLD.zones.find(x=>x.id===z.id);
    const error=HY7.issue(z,WORLD,W,H,prior);
    if(error)return {ok:false,err:error};
    WORLD.zones=WORLD.zones.filter(x=>x.id!==z.id);
    WORLD.zones.push(z);
    if(WORLD.zones.length>20)WORLD.zones.shift();
    WORLD.map.version=(WORLD.map.version|0)+1;
    worldPushToLayout();
    bg();
    return {ok:true,id:z.id,n:z.n};
  },
  clone_module(spec){
    spec=spec||{};
    worldPullFromLayout();
    const src=WORLD.modules.find(x=>x.id===spec.id);
    if(!src)return {ok:false,err:"Quelle fehlt"};
    if(WORLD.modules.length>=28)return {ok:false,err:"Modul-Limit"};
    const id=String(spec.newId||("c"+Math.random().toString(36).slice(2,7))).slice(0,8);
    const m=Object.assign({},src,{
      id,
      n:String(spec.n||src.n||"Kopie").slice(0,18),
      x:spec.x!=null?+spec.x:(src.x+src.w+1),
      y:spec.y!=null?+spec.y:src.y,
      god:1
    });
    if(WORLD.modules.some(q=>q.id===id))return {ok:false,err:"Modul-ID bereits belegt"};
    const error=HY7.issue(m,WORLD,W,H);
    if(error)return {ok:false,err:error};
    WORLD.modules.push(m);
    WORLD.roads.push(["hab",id]);
    WORLD.map.version=(WORLD.map.version|0)+1;
    worldPushToLayout(); worldSyncModulesToM(); if(typeof bg==="function")bg();
    return {ok:true,id,n:m.n};
  },
  style_preset(spec){
    spec=spec||{};
    const presets={
      mars:{terrain:"#6b3f2a",road:"#c4b5a0",label:"#1a120a",palette:"mars"},
      lush:{terrain:"#3d5c34",road:"#a8b89a",label:"#0f1a0c",palette:"lush"},
      cold:{terrain:"#3d4a5c",road:"#b6a895",label:"#f2e8dc",palette:"cold"},
      farm:{terrain:"#5a7a3a",road:"#c4b89a",label:"#1a1508",palette:"farm"},
      night:{terrain:"#2a1e16",road:"#6b5540",label:"#f2e8dc",palette:"night"}
    };
    const p=presets[String(spec.name||spec.palette||"").toLowerCase()];
    if(!p)return {ok:false,err:"Unbekanntes Preset (mars|lush|cold|farm|night)"};
    return worldApi.set_theme(p);
  },
  build_farm_plot(spec){
    spec=spec||{};
    const x=+(spec.x??10), y=+(spec.y??10);
    const bw=Math.max(3,Math.min(10,+spec.w||6)), bh=Math.max(3,Math.min(8,+spec.h||5));
    const up=worldApi.upsert_module({n:spec.n||"Agrarsektor",x,y,w:bw,h:bh,type:"AGR",
      c:spec.c||"#c9a24a",tier:spec.tier,assetId:spec.assetId,generatorType:spec.generatorType||"agri-sector"});
    return up.ok?{ok:true,module:up}:up;
  },
  restyle_all_god(spec){
    // apply assetId to all god-flagged modules
    spec=spec||{};
    worldPullFromLayout();
    const assetId=spec.assetId||"proc_house";
    let n=0;
    WORLD.modules.forEach(m=>{
      if(m.god||spec.force){ m.assetId=assetId; n++; }
    });
    WORLD.map.version=(WORLD.map.version|0)+1;
    worldPushToLayout(); if(typeof bg==="function")bg();
    return {ok:true,updated:n};
  },

  snapshot(){
    worldPullFromLayout();
    return {
      map:Object.assign({},WORLD.map),
      theme:Object.assign({},WORLD.theme),
      modules:WORLD.modules.map(m=>({id:m.id,n:m.n,x:m.x,y:m.y,w:m.w,h:m.h,c:m.c,assetId:m.assetId||null,generatorType:m.generatorType||null,tier:m.tier||null,god:!!m.god,soul:m.soul||null})),
      roads:WORLD.roads.slice(0,40),
      decorCount:WORLD.decor.length,
      assets:{
        tiles:Object.keys(WORLD.assets.tiles||{}),
        buildings:Object.keys(WORLD.assets.buildings||{}),
        props:Object.keys(WORLD.assets.props||{})
      }
    };
  }
};
/** Layer-Render-Skelett: zeichnet WORLD (Fallback auf LAYOUT) in festen Layern */
/* ---- Update #003-#005: deterministischer 2.5D-Modul-Generator + Sprite-Cache ---- */
const MODULE_PALETTES={
  habitat:{wall:"#8a6a4f",dark:"#5b4433",roof:"#b08a60",glass:"#7fa6c4",accent:"#e8a33d",crop:"#8fa876",shadow:"rgba(28,18,12,.34)"},
  industrial:{wall:"#6d6257",dark:"#473f38",roof:"#8c7f70",glass:"#8fb8c4",accent:"#c86b3c",crop:"#8fa876",shadow:"rgba(24,16,11,.40)"},
  agrar:{wall:"#7f6a4c",dark:"#574632",roof:"#a0b184",glass:"#9fbfa8",accent:"#e8a33d",crop:"#8fa876",shadow:"rgba(30,24,12,.34)"},
  sol:{wall:"#5f5b52",dark:"#403d37",roof:"#8a8375",glass:"#7fa6c4",accent:"#e0ae4a",crop:"#8fa876",shadow:"rgba(22,17,12,.38)"},
  isru:{wall:"#8a5f42",dark:"#5d3f2d",roof:"#b07a52",glass:"#8fb8c4",accent:"#c86b3c",crop:"#8fa876",shadow:"rgba(30,16,10,.40)"},
  park:{wall:"#6b5540",dark:"#493b2d",roof:"#8fa876",glass:"#b6d0b8",accent:"#e8a33d",crop:"#8fa876",shadow:"rgba(28,22,14,.28)"}
};
function moduleKind(m){
  const t=String((m&&(m.type||m.t))||(m&&(m.n||m.id))||"").toUpperCase();
  const g=String((m&&(m.generatorType||m.isoType))||"").toLowerCase();
  if(/research|lab/.test(g))return"LAB";
  if(/greenhouse|agri|farm/.test(g))return"AGR";
  if(/isru|ore|regolith|ice|propellant|copper/.test(g))return"ISRU";
  if(/solar|fission|power/.test(g))return"SOL";
  if(/workshop|production|factory|fabrication|logistics/.test(g))return"FAB";
  if(/AGR|GH|GEW|GARTEN|FARM|PLOT/.test(t))return"AGR";
  if(/ISRU|WASSER|SAUER|ELEKTRO|TANK/.test(t))return"ISRU";
  if(/SOL|PV|ENERG|STROM/.test(t))return"SOL";
  if(/FAB|IND|WERK|SCHMIEDE|CNC/.test(t))return"FAB";
  if(/LAB|WISS|FORSCH/.test(t))return"LAB";
  if(/STOR|LAGER|DEPOT/.test(t))return"STOR";
  if(/PARK|GRÜN|GRUEN|PLATZ/.test(t))return"PARK";
  return"HAB";
}
function roundRectPath(g,x,y,w,h,r){g.beginPath();if(g.roundRect)g.roundRect(x,y,Math.max(1,w),Math.max(1,h),r);else g.rect(x,y,Math.max(1,w),Math.max(1,h))}
const ZONE_STYLE={
  habitat:{c:"#7fa6c4",dash:[8,4]},agr:{c:"#8fa876",dash:[5,3]},isru:{c:"#c86b3c",dash:[10,4]},
  sol:{c:"#e0ae4a",dash:[4,3]},road:{c:"#c9bca8",dash:[2,3]},district:{c:"#e8a33d",dash:[7,4]},zone:{c:"#b6a895",dash:[6,4]}
};
function zoneStyleOf(z){const t=String((z&&(z.n||z.id||z.type||z.kind))||"").toUpperCase();
  const k=/AGR|GEW|GARTEN|FARM/.test(t)?"agr":/ISRU|WERK|IND|FAB/.test(t)?"isru":/SOL|ENERG|STROM/.test(t)?"sol":/HAB|WOHN|LAGER/.test(t)?"habitat":/STRASSE|WEG|ROAD/.test(t)?"road":z&&z.kind==="district"?"district":"zone";
  const base=ZONE_STYLE[k]||ZONE_STYLE.zone;return{c:(z&&z.c)||base.c,dash:base.dash,k};}
function idHash(s){let h=2166136261;const t=String(s||"");for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function renderIsoGround(g,L,hints){
  const theme=L.theme||{},mods=L.modules||[],roads=L.roads||[],decor=L.decor||[],networks=L.networks||[];
  const tw=W*T,th=H*T,random=mul((+seed||1)^0x13A6B);
  g.fillStyle=theme.terrain||TOKENS.terrain;g.fillRect(0,0,tw,th);
  for(let i=0;i<(W*H)/16;i++){
    const x=random()*tw,y=random()*th,r=12+random()*62;
    const shade=g.createRadialGradient(x,y,0,x,y,r);
    shade.addColorStop(0,random()<.5?"#c07a4e34":"#2d1a193b");shade.addColorStop(1,"#0000");
    g.fillStyle=shade;g.fillRect(x-r,y-r,r*2,r*2);
  }
  for(let i=0;i<W*H*2;i++){
    const x=random()*tw,y=random()*th,r=1+random()*3.2;
    g.fillStyle=i%2?"#e5a27635":"#2d1a194b";g.fillRect(x,y,r,r*.6);
  }
  if(hints){
    g.save();
    for(const p of L.terrainPatches||[]){
      if(!HY7.valid(p))continue;
      g.fillStyle=(isHex(p.c)?p.c:TOKENS.accent)+"25";
      g.fillRect(p.x*T,p.y*T,p.w*T,p.h*T);
    }
    for(const z of L.zones||[]){
      if(!HY7.valid(z))continue;
      const style=zoneStyleOf(z);
      g.setLineDash(style.dash);g.lineWidth=2;g.strokeStyle=style.c;
      g.strokeRect(z.x*T,z.y*T,z.w*T,z.h*T);
    }
    g.restore();
  }
  // Ein eingezeichneter Weg hat Vorrang vor der Verbindung der Modulmittelpunkte.
  const center=id=>{const m=mods.find(x=>x.id===id);return m?[(+m.x+(+m.w)/2)*T,(+m.y+(+m.h)/2)*T]:null};
  const line=points=>{
    g.beginPath();points.forEach(([x,y],i)=>{i?g.lineTo(x,y):g.moveTo(x,y)});
  };
  const road=points=>{
    line(points);g.strokeStyle="#453026bd";g.lineWidth=13;g.stroke();
    g.strokeStyle=theme.road||TOKENS.road;g.lineWidth=9;g.stroke();
  };
  const isRoad=n=>!["pipe","power"].includes(n.kind);
  const routed=networks.filter(n=>Array.isArray(n.tiles)&&n.tiles.length>=2);
  g.lineCap="round";g.lineJoin="round";
  roads.forEach(([from,to])=>{
    if(routed.some(n=>isRoad(n)&&((n.from===from&&n.to===to)||(n.from===to&&n.to===from))))return;
    const a=center(from),b=center(to);if(a&&b)road([a,b]);
  });
  routed.forEach(n=>{
    const points=n.tiles.map(t=>[(+t[0]+.5)*T,(+t[1]+.5)*T]);
    if(isRoad(n)){road(points);return}
    g.save();line(points);g.strokeStyle=n.kind==="pipe"?TOKENS.arc:TOKENS.warn;g.lineWidth=3;
    g.setLineDash(n.kind==="power"?[5,3]:[2,2]);g.stroke();g.restore();
  });
  // Layer 3: decor (props) — procedural asset or marker
  decor.forEach(d=>{
    const ax=d.x*T, ay=d.y*T, rr=(d.r||1)*T*0.4;
    const canvas=d.assetId?ensureAssetCanvas(d.assetId,"props"):null;
    if(canvas){
      const dw=(d.r||1)*T*1.2, dh=dw*(canvas.height/canvas.width);
      g.drawImage(canvas, ax-dw/2, ay-dh/2, dw, dh);
    }else if(hints){
      g.strokeStyle=d.c||"#c9bca8";
      g.beginPath();g.moveTo(ax,ay-rr);g.lineTo(ax+rr,ay);g.lineTo(ax,ay+rr);g.lineTo(ax-rr,ay);g.closePath();g.stroke();
    }
  });
}
/* ========== END WORLD + worldApi ========== */

/* ========== WORLDBUILDER LAYER ========== */
const GOD={
  energy:100, maxEnergy:100, regenPerSol:12,
  reputation:40,
  library:{buildings:[], tools:[], aesthetics:[]},
  memory:[],          // große Eingriffe
  discoveries:[],     // Kolonisten-Entdeckungen (kurzlebig)
  pending:[],         // wartende Gott-Aktionen
  lastAct:0,
  stability:100,      // Weltstabilität 0-100
};
function godRegen(){
  GOD.energy=Math.min(GOD.maxEnergy,GOD.energy+GOD.regenPerSol);
  GOD.stability=Math.min(100,GOD.stability+3);
  // alte Discoveries verblassen
  GOD.discoveries=GOD.discoveries.filter(d=>sol-d.sol<4);
}
function godCan(cost){return GOD.energy>=cost && GOD.stability>20}
function godSpend(cost,stabilityCost){
  GOD.energy=Math.max(0,GOD.energy-cost);
  GOD.stability=Math.max(0,GOD.stability-(stabilityCost||cost*0.4));
}
function godRemember(kind,title,detail){
  GOD.memory.unshift({sol,kind,title,detail:String(detail||"").slice(0,160)});
  if(GOD.memory.length>24)GOD.memory.pop();
}
function godDiscover(agent,target,kind){
  // verhindere Spam derselben Entdeckung
  if(GOD.discoveries.some(d=>d.agentId===agent.id&&d.target===target&&sol-d.sol<3))return;
  GOD.discoveries.push({sol,agentId:agent.id,name:agent.name,target,kind});
  const lines={
    building:["Das stand hier gestern noch nicht.","Was ist das für ein Bauwerk?","Die beiden haben wieder etwas erschaffen."],
    path:["Dieser Weg fühlt sich neu an.","Seit wann gehen wir hier entlang?","Der Rhythmus der Kolonie hat sich geändert."],
    aesthetic:["Das Licht fühlt sich anders an.","Hier ist plötzlich eine andere Stimmung.","Die Welt sieht anders aus."],
    tool:["Ein neues Werkzeug… wer hat das gemacht?","Das habe ich noch nie benutzt.","Fühlt sich anders an als die alten Geräte."]
  };
  const pool=lines[kind]||lines.building;
  const text=pool[Math.floor(Math.random()*pool.length)];
  // kurze Sprechblase erzwingen
  if(typeof say==="function"){
    try{say(agent,null,null,text,true)}catch(e){}
  }
  lg("ENTDECKUNG",`${agent.name} entdeckt: ${target} — „${text}"`,1);
  // leichter Moral-Impuls
  if(agent.mo!=null)agent.mo=Math.min(100,(agent.mo||50)+2);
}
/* Genesis: neuen Gebäudetyp in die Bibliothek + optional sofort platzieren */
function godGenesisBuilding(spec){
  const cost=28;
  if(!godCan(cost))return{ok:false,err:"Zu wenig Gestaltungsenergie oder Welt zu instabil"};
  const id=("g"+Math.random().toString(36).slice(2,7)).slice(0,8);
  const def={
    id, n:String(spec.n||"Neues Bauwerk").slice(0,18),
    w:clamp(+spec.w||4,2,12), h:clamp(+spec.h||3,2,10),
    c:isHex(spec.c)?spec.c:"#a98ba6",
    effect:String(spec.effect||"none").slice(0,40),
    created:sol, by:"DUO"
  };
  const place=spec.place!==false && LAYOUT && LAYOUT.modules.length<28;
  if(place){
    const x=spec.x==null?clamp(30+Math.floor(Math.random()*20),0,W-def.w):+spec.x;
    const y=spec.y==null?clamp(10+Math.floor(Math.random()*20),0,H-def.h):+spec.y;
    const result=worldApi.upsert_module({...def,x,y,generatorType:spec.generatorType});
    if(!result.ok)return result;
  }
  GOD.library.buildings.push(def);
  if(GOD.library.buildings.length>20)GOD.library.buildings.shift();
  godSpend(cost,12);
  godRemember("genesis",def.n,`Neuer Gebäudetyp · Effekt: ${def.effect}`);
  lg("WORLD","Genesis: "+def.n+" ist in die Welt getreten.",1);
  // nahe Kolonisten entdecken lassen
  setTimeout(()=>{
    if(!A)return;
    A.filter(a=>!a.sl).slice(0,4).forEach(a=>godDiscover(a,def.n,"building"));
  },400);
  return{ok:true,def};
}
/* World-Shape: Wege hinzufügen/entfernen, Zonen andeuten */
function godWorldShape(spec){
  const cost=18;
  if(!godCan(cost))return{ok:false,err:"Zu wenig Gestaltungsenergie"};
  let changed=0;
  if(spec.addRoad && LAYOUT){
    const from=spec.addRoad.from, to=spec.addRoad.to;
    if(from&&to&&from!==to){
      const ids={};LAYOUT.modules.forEach(m=>ids[m.id]=1);
      if(ids[from]&&ids[to] && !LAYOUT.roads.some(q=>(q[0]==from&&q[1]==to)||(q[0]==to&&q[1]==from))){
        LAYOUT.roads.push([from,to]); changed++;
      }
    }
  }
  if(spec.removeRoad && LAYOUT){
    const from=spec.removeRoad.from, to=spec.removeRoad.to;
    const before=LAYOUT.roads.length;
    LAYOUT.roads=LAYOUT.roads.filter(q=>!((q[0]==from&&q[1]==to)||(q[0]==to&&q[1]==from)));
    changed+=before-LAYOUT.roads.length;
  }
  if(spec.theme && LAYOUT){
    if(isHex(spec.theme.road))LAYOUT.theme.road=spec.theme.road;
    if(isHex(spec.theme.terrain))LAYOUT.theme.terrain=spec.theme.terrain;
    if(isHex(spec.theme.label))LAYOUT.theme.label=spec.theme.label;
    changed++;
  }
  if(changed){LAYOUT.v++;bg(); godSpend(cost,8); godRemember("worldshape","Raumordnung",JSON.stringify(spec).slice(0,120));
    lg("WORLD","World-Shape: Die räumliche Ordnung wurde verändert.",1);
    A&&A.filter(a=>!a.sl).slice(0,3).forEach(a=>godDiscover(a,"neue Wegeführung","path"));
  }
  return{ok:!!changed,changed};
}
/* Aesthetic: visuelle Signatur */
function godAesthetic(spec){
  const cost=10;
  if(!godCan(cost))return{ok:false,err:"Zu wenig Gestaltungsenergie"};
  if(!LAYOUT)return{ok:false,err:"Kein Layout"};
  const aest={id:"a"+sol, sol, note:String(spec.note||"").slice(0,80), colors:{}};
  if(isHex(spec.road)){LAYOUT.theme.road=spec.road; aest.colors.road=spec.road}
  if(isHex(spec.terrain)){LAYOUT.theme.terrain=spec.terrain; aest.colors.terrain=spec.terrain}
  if(isHex(spec.label)){LAYOUT.theme.label=spec.label; aest.colors.label=spec.label}
  // einzelne Module umfärben
  if(Array.isArray(spec.recolor)){
    spec.recolor.slice(0,6).forEach(r=>{
      const m=LAYOUT.modules.find(x=>x.id==r.id);
      if(m&&isHex(r.c)){m.c=r.c; aest.colors[r.id]=r.c}
    });
  }
  GOD.library.aesthetics.push(aest);
  if(GOD.library.aesthetics.length>15)GOD.library.aesthetics.shift();
  LAYOUT.v++;bg(); syncModulesFromLayout&&syncModulesFromLayout();
  godSpend(cost,4);
  godRemember("aesthetic","Visuelle Signatur",aest.note||"Palette geändert");
  lg("WORLD","Aesthetic: Die visuelle Sprache der Kolonie hat sich gewandelt.",1);
  A&&A.filter(a=>!a.sl).slice(0,2).forEach(a=>godDiscover(a,"neue Atmosphäre","aesthetic"));
  return{ok:true,aest};
}

/* Räumliche Simulationsdomäne erweitern */
function godExpandMap(spec){
  const cost=35;
  if(!godCan(cost))return{ok:false,err:"Zu wenig Gestaltungsenergie oder Welt zu instabil"};
  const addW=clamp(+spec.addW||(spec.dir==="east"||spec.dir==="west"?12:0),0,40);
  const addH=clamp(+spec.addH||(spec.dir==="south"||spec.dir==="north"?8:0),0,30);
  if(addW===0&&addH===0){
    // default: expand east+south a bit
    return godExpandMap({addW:10,addH:6,note:spec.note});
  }
  if(W+addW>160||H+addH>100)return{ok:false,err:"Map-Maximum erreicht (160×100)"};
  const oldW=W, oldH=H;
  W+=addW; H+=addH;
  // Terrain-Zentrum anpassen
  if(LAYOUT&&LAYOUT.terrain){
    LAYOUT.terrain.cx=(LAYOUT.terrain.cx||oldW*T/2)+addW*T*0.35;
    LAYOUT.terrain.cy=(LAYOUT.terrain.cy||oldH*T/2)+addH*T*0.25;
    LAYOUT.terrain.rx=Math.min(800,(LAYOUT.terrain.rx||380)+addW*T*0.4);
    LAYOUT.terrain.ry=Math.min(600,(LAYOUT.terrain.ry||205)+addH*T*0.35);
  }
  LAYOUT.v++;
  bg();
  godSpend(cost,14);
  const note=String(spec.note||`Map erweitert um +${addW}×+${addH}`).slice(0,100);
  godRemember("expand",note,`Neu: ${W}×${H} (vorher ${oldW}×${oldH})`);
  lg("WORLD",`Map-Erweiterung: Welt ist jetzt ${W}×${H} Felder. ${note}`,1);
  A&&A.filter(a=>!a.sl).slice(0,3).forEach(a=>godDiscover(a,"erweiterte Grenze","path"));
  GOD.reputation=Math.min(100,(GOD.reputation||40)+3);
  return{ok:true,W,H,addW,addH};
}
/* Grafik / visuelle Qualität verbessern */
function godImproveGraphics(spec){
  const cost=14;
  if(!godCan(cost))return{ok:false,err:"Zu wenig Gestaltungsenergie"};
  if(!LAYOUT)return{ok:false,err:"Kein Layout"};
  const level=clamp(+spec.level||1,1,3);
  let changes=[];
  // Theme verfeinern
  if(spec.palette==="warm"){
    LAYOUT.theme.terrain=spec.terrain||"#6b3f2a";
    LAYOUT.theme.road=spec.road||"#c4b5a0";
    LAYOUT.theme.label=spec.label||"#1a120a";
    changes.push("warme Palette");
  }else if(spec.palette==="cold"||spec.palette==="cool"){
    LAYOUT.theme.terrain=spec.terrain||"#3d4a5c";
    LAYOUT.theme.road=spec.road||"#b6a895";
    LAYOUT.theme.label=spec.label||"#f2e8dc";
    changes.push("kühle Palette");
  }else if(spec.palette==="lush"){
    LAYOUT.theme.terrain=spec.terrain||"#3d5c34";
    LAYOUT.theme.road=spec.road||"#a8b89a";
    LAYOUT.theme.label=spec.label||"#0f1a0c";
    changes.push("üppige Palette");
  }
  if(isHex(spec.terrain)){LAYOUT.theme.terrain=spec.terrain;changes.push("Terrain-Farbe")}
  if(isHex(spec.road)){LAYOUT.theme.road=spec.road;changes.push("Weg-Farbe")}
  if(isHex(spec.label)){LAYOUT.theme.label=spec.label;changes.push("Label-Farbe")}
  // Dekor anreichern (visuelle Dichte)
  const decorTypes=["rock","crater","dust","plant","beacon","scrap"];
  // only use types the engine knows
  const known=(typeof DECOR!=="undefined"&&Array.isArray(DECOR))?DECOR:["rock","crater"];
  const addN=clamp(+spec.decor|| (level*4),0,20);
  let added=0;
  for(let i=0;i<addN&&LAYOUT.decor.length<120;i++){
    const type=known[Math.floor(Math.random()*known.length)]||"rock";
    LAYOUT.decor.push({
      type,
      x:Math.random()*W,
      y:Math.random()*H,
      r:0.6+Math.random()*2.2,
      c:isHex(spec.decorColor)?spec.decorColor:"#7c4a34"
    });
    added++;
  }
  if(added)changes.push(`+${added} Dekor`);
  // Module leicht veredeln (göttliche Signatur-Farbe an god-Modulen)
  if(spec.polishModules){
    LAYOUT.modules.filter(m=>m.god).forEach(m=>{
      // leichte Aufhellung bleibt dem Renderer überlassen; hier Flag
      m.polish=level;
    });
    changes.push("Gott-Module veredelt");
  }
  if(!changes.length&&!isHex(spec.terrain)&&!isHex(spec.road)){
    // Minimal-Upgrade: etwas Dekor + Terrain-Feinschliff
    LAYOUT.theme.terrain=LAYOUT.theme.terrain||"#6b4430";
    changes.push("visueller Feinschliff");
  }
  GOD.library.aesthetics.push({id:"gfx"+sol,sol,note:String(spec.note||changes.join(", ")).slice(0,80),level,changes});
  if(GOD.library.aesthetics.length>15)GOD.library.aesthetics.shift();
  bg();
  godSpend(cost,5);
  godRemember("graphics",spec.note||"Grafik verbessert",changes.join(", "));
  lg("WORLD","Grafik-Verbesserung: "+changes.join(", "),1);
  A&&A.filter(a=>!a.sl).slice(0,2).forEach(a=>godDiscover(a,"verfeinerte Welt","aesthetic"));
  return{ok:true,changes,level};
}
/* Weiterbauen: gezielt neue Module an den Rand / in Erweiterungszonen */
function godContinueBuild(spec){
  const cost=22;
  if(!godCan(cost))return{ok:false,err:"Zu wenig Gestaltungsenergie"};
  if(!LAYOUT)return{ok:false,err:"Kein Layout"};
  if(LAYOUT.modules.length>=28)return{ok:false,err:"Modul-Limit (28) erreicht"};
  const id=("x"+Math.random().toString(36).slice(2,7)).slice(0,8);
  const n=String(spec.n||"Erweiterung").slice(0,18);
  const w=clamp(+spec.w||4,2,14), h=clamp(+spec.h||3,2,10);
  // bevorzugt am Rand der aktuellen Bebauung platzieren
  let x,y;
  if(spec.x!=null&&spec.y!=null){x=+spec.x;y=+spec.y}
  else{
    const xs=LAYOUT.modules.map(m=>m.x+m.w);
    const ys=LAYOUT.modules.map(m=>m.y+m.h);
    const maxX=Math.max.apply(null,xs.concat([20]));
    const maxY=Math.max.apply(null,ys.concat([15]));
    x=clamp(maxX+1+(Math.random()*4|0),0,W-w);
    y=clamp(maxY-6+(Math.random()*8|0),0,H-h);
  }
  const c=isHex(spec.c)?spec.c:"#7fa6c4";
  const result=worldApi.upsert_module({id,n,x,y,w,h,c,type:spec.buildingType,generatorType:spec.generatorType});
  if(!result.ok)return result;
  godSpend(cost,9);
  godRemember("build",n,`bei ${x|0},${y|0}`);
  lg("WORLD",`Weiterbau: „${n}“ wurde errichtet.`,1);
  A&&A.filter(a=>!a.sl).slice(0,3).forEach(a=>godDiscover(a,n,"building"));
  GOD.reputation=Math.min(100,(GOD.reputation||40)+2);
  return{ok:true,id,n,x,y};
}

/* Einheitlicher Einstieg für Duo-Gott-Aktionen */
function godApply(actions){
  if(!Array.isArray(actions))actions=[actions];
  const results=[];
  for(const act of actions.slice(0,3)){
    if(!act||!act.type)continue;
    let r;
    if(typeof worldApi!=="undefined"&&worldApi[act.type]){
      r=worldApi[act.type](act);
      if(r&&r.ok){godSpend(act.type==="expand_map"?22:12,6);godRemember(act.type,act.n||act.id||act.type,"");lg("WORLD",act.type+" ok",1);
        if(act.type==="continue_build"||act.type==="upsert_module"||act.type==="clone_module"||act.type==="build_farm_plot")
          A&&A.filter(a=>!a.sl).slice(0,2).forEach(a=>godDiscover(a,act.n||act.type,"building"));
      }
    }
    else if(act.type==="continue_build"&&typeof worldApi!=="undefined"){r=worldApi.upsert_module(act);if(r&&r.ok){godSpend(18,8);godRemember("build",r.n||r.id,"");lg("WORLD","continue_build "+(r.n||r.id),1);A&&A.filter(a=>!a.sl).slice(0,2).forEach(a=>godDiscover(a,r.n||r.id,"building"));}}
    else if(act.type==="register_asset"&&typeof worldApi!=="undefined"){r=worldApi.register_asset(act);if(r&&r.ok)lg("WORLD","Asset registriert: "+r.id,1);}
    else if(act.type==="genesis_building")r=godGenesisBuilding(act);
    else if(act.type==="world_shape")r=godWorldShape(act);
    else if(act.type==="aesthetic")r=godAesthetic(act);
    else if(act.type==="expand_map")r=godExpandMap(act);
    else if(act.type==="improve_graphics")r=godImproveGraphics(act);
    else if(act.type==="continue_build")r=godContinueBuild(act);
    else r={ok:false,err:"Unbekannter Gott-Typ: "+act.type};
    results.push({type:act.type, ...r});
  }
  GOD.lastAct=sol;
  return results;
}
function godHud(){
  return `⚡${GOD.energy|0} · Ruf ${GOD.reputation|0} · Stab ${GOD.stability|0}% · Map ${W}×${H} · Bau ${GOD.pending.length} · Lib ${GOD.library.buildings.length}B`;
}

/* --- Ort-Seele: wie Kolonisten Räume wirklich nutzen --- */
function godEnsureSoul(m){
  if(!m.soul)m.soul={traffic:0,dwell:0,talk:0,sleep:0,last:0,label:""};
  return m.soul;
}
function godTickPlaces(dt){
  if(!LAYOUT||!A)return;
  const mods=LAYOUT.modules||[];
  for(const m of mods){
    const soul=godEnsureSoul(m);
    const cx=m.x+m.w/2, cy=m.y+m.h/2;
    let near=0,dwell=0,talk=0,slp=0;
    for(const a of A){
      const dx=a.x-cx, dy=a.y-cy;
      if(dx*dx+dy*dy > (Math.max(m.w,m.h)*0.7+2)**2)continue;
      near++;
      if(a.cv)talk++;
      if(a.sl)slp++;
      else if(!a.wk)dwell++;
    }
    soul.traffic += near*dt*0.15;
    soul.dwell   += dwell*dt*0.25;
    soul.talk    += talk*dt*0.4;
    soul.sleep   += slp*dt*0.3;
    // decay
    soul.traffic *= (1-0.002*dt);
    soul.dwell   *= (1-0.002*dt);
    soul.talk    *= (1-0.003*dt);
    soul.sleep   *= (1-0.002*dt);
    soul.last = sol;
    // emergent label
    const off = (m.id in (typeof M!=="undefined"?M:{})) || m.official;
    if(!off && soul.sleep>8 && soul.dwell>10 && soul.traffic>5) soul.label="informelle Unterkunft";
    else if(!off && soul.talk>12 && soul.traffic>8) soul.label="Treffpunkt";
    else if(soul.traffic<1 && soul.dwell<1) soul.label="tote Zone";
    else if(off && soul.traffic>15) soul.label="belebter Funktionsort";
    else if(soul.label && soul.traffic<2) soul.label="";
  }
}
/* Kompakter Welt-Snapshot für die LLMs */
function godWorldSnapshot(){
  const mods=(LAYOUT&&LAYOUT.modules||[]).map(m=>{
    const s=godEnsureSoul(m);
    return {
      id:m.id, n:m.n, x:m.x|0, y:m.y|0, w:m.w, h:m.h, c:m.c,
      god:!!m.god,
      soul:{
        traffic:+s.traffic.toFixed(1),
        dwell:+s.dwell.toFixed(1),
        talk:+s.talk.toFixed(1),
        sleep:+s.sleep.toFixed(1),
        label:s.label||""
      }
    };
  });
  const roads=(LAYOUT&&LAYOUT.roads||[]).slice(0,40);
  const theme=LAYOUT&&LAYOUT.theme||{};
  const decorN=(LAYOUT&&LAYOUT.decor&&LAYOUT.decor.length)||0;
  return {
    map:{W,H, modules:mods.length, roads:roads.length, decor:decorN},
    theme:{road:theme.road, terrain:theme.terrain, label:theme.label},
    modules:mods,
    roads,
    library:{
      buildings:(GOD.library.buildings||[]).slice(-8).map(b=>({id:b.id,n:b.n,c:b.c})),
      aesthetics:(GOD.library.aesthetics||[]).slice(-4).map(a=>({note:a.note,sol:a.sol}))
    },
    god:{energy:GOD.energy|0, stability:GOD.stability|0, reputation:GOD.reputation|0},
    recentMemory:(GOD.memory||[]).slice(0,5)
  };
}
/* Kolonisten-Werte kompakt */
function godColonistSnapshot(){
  if(!A||!A.length)return{pop:0};
  const n=A.length;
  const avg=f=>A.reduce((s,a)=>s+(f(a)||0),0)/n;
  const byRole={};
  A.forEach(a=>{byRole[a.role]=(byRole[a.role]||0)+1});
  const lowMo=A.filter(a=>(a.mo||50)<35).length;
  const sleeping=A.filter(a=>a.sl).length;
  const working=A.filter(a=>a.wk||a.cv).length;
  // Cluster: wo halten sich viele auf?
  const cells={};
  A.forEach(a=>{
    const k=(a.x/5|0)+","+(a.y/5|0);
    cells[k]=(cells[k]||0)+1;
  });
  const hot=Object.entries(cells).sort((a,b)=>b[1]-a[1]).slice(0,5)
    .map(([k,v])=>{const [cx,cy]=k.split(",").map(Number);return{x:cx*5+2,y:cy*5+2,n:v}});
  return {
    pop:n,
    dead:dead||0,
    avg:{morale:+avg(a=>a.mo).toFixed(1), energy:+avg(a=>a.e).toFixed(1), health:+avg(a=>a.h).toFixed(1)},
    lowMorale:lowMo,
    sleeping, working,
    roles:byRole,
    resources: typeof S!=="undefined" ? {
      o2:S.o2|0, wa:S.wa|0, fo:S.fo|0, ma:S.ma|0,
      o2pct:typeof cap==="function"?+(100*S.o2/cap("o2")).toFixed(0):null,
      mapct:typeof cap==="function"?+(100*S.ma/cap("ma")).toFixed(0):null
    } : {},
    hotspots:hot
  };
}
/* Werkzeug-Katalog (nur das bekommen die LLMs erklärt) */
function godToolCatalog(){
  return {
    description:"World API: Map, Grafik, Bebauung, Assets. Kolonisten leben bereits hier; Bedeutung entsteht durch ihr Verhalten.",
    tools:[
      {type:"expand_map", params:["addW","addH"], effect:"Map vergrößern"},
      {type:"upsert_module", params:["id","n","x","y","w","h","c","assetId"], effect:"Gebäude setzen/ändern"},
      {type:"continue_build", params:["n","x","y","w","h","c","assetId"], effect:"Alias: neues Gebäude"},
      {type:"clone_module", params:["id","newId","n","x","y"], effect:"Modul klonen"},
      {type:"move_module", params:["id","x","y","w","h"], effect:"Modul verschieben/skalieren"},
      {type:"remove_module", params:["id"], effect:"Modul entfernen"},
      {type:"recolor_module", params:["id","c","n","assetId"], effect:"Farbe/Name/Sprite"},
      {type:"set_roads", params:["add","remove"], effect:"Wege add/remove [{from,to}]"},
      {type:"connect_all", params:["hub"], effect:"Alle Module an Hub anbinden"},
      {type:"set_theme", params:["terrain","road","label","palette"], effect:"Theme-Farben"},
      {type:"style_preset", params:["name"], effect:"Preset mars|lush|cold|farm|night"},
      {type:"add_decor", params:["type","x","y","r","c","assetId"], effect:"Einzel-Prop"},
      {type:"scatter_decor", params:["type","n","x","y","w","h"], effect:"Props verstreuen"},
      {type:"clear_decor", params:["type","x","y","w","h"], effect:"Dekor löschen"},
      {type:"paint_terrain", params:["x","y","w","h","c","biome"], effect:"Terrain-Patch (water|grass|dust)"},
      {type:"define_zone", params:["id","n","x","y","w","h","kind"], effect:"Zone (plaza|farm|edge|…)"},
      {type:"build_farm_plot", params:["x","y","w","h","n","tier"], effect:"Agrarsektor mit Beeten und Wegen"},
      {type:"register_asset", params:["id","kind","proc","w","h","colors"], effect:"proc: house|tree|fence|crop|path|rock|beacon"},
      {type:"restyle_all_god", params:["assetId","force"], effect:"Sprites auf Gott-Module legen"}
    ],
    output:"Am Ende optional ein Block mit Marker worldbuilder und JSON-Aktion(en)"
  };
}
/* Ein Kontext-String für Duo-Prompts */
function godContextForDuo(){
  try{
    const world=typeof worldApi!=="undefined"?worldApi.snapshot():godWorldSnapshot();
    const people=godColonistSnapshot();
    const tools=godToolCatalog();
    return [
      "### Werkzeuge",
      JSON.stringify(tools,null,0),
      "### Aktuelle Welt",
      JSON.stringify(world,null,0),
      "### Kolonisten-Werte",
      JSON.stringify(people,null,0)
    ].join("\\n");
  }catch(e){return "### Gott-Kontext nicht verfügbar: "+e.message}
}

/* ========== END WORLDBUILDER LAYER ========== */

const DUO={
 on:1,models:{},hist:[],log:[],busy:0,next:0,dirty:1,work:null,active:null,
 request:null,error:"",report:null,
 solved:0,bonus:0,bonusSol:0,
 P:{A:{name:"EXECUTOR-01",farbe:"#8FA876"},B:{name:"ARCHITECT-02",farbe:"#7FA6C4"}}
};
const DST=[
 {id:"ACTION",actor:"A",label:"Aktion",prompt:"Wähle einen Auftrag aus dem Rollenplan. Begründe ihn anhand der Lage."},
 {id:"REACTION",actor:"B",label:"Reaktion",prompt:"Beziehe dich auf As Vorschlag. Bestätige oder korrigiere die Wahl anhand der Lage."},
 {id:"IMPLEMENT",actor:"A",label:"Umsetzung",prompt:"Gib die zuletzt freigegebene Wahl zur Ausführung frei oder brich begründet ab."},
 {id:"VERIFY",actor:"B",label:"Prüfen",prompt:"Prüfe den Beleg. Wähle approve, wenn der angegebene Auftrag durch den Beleg gedeckt ist, sonst question. Nenne in einem kurzen Satz einen konkreten Befund."}
];
const duoQuellenregister=[
 {key:"versorgung",pfad:"S.* / cap() / scar",intervall:"jeder Sim-Tick",einheit:"kg bzw. % der Kapazität",modul:"Simulation"},
 {key:"kolonisten",pfad:"A[] (Rolle, e, h, mo, inv)",intervall:"jeder Sim-Tick",einheit:"Personen / %",modul:"Simulation"},
 {key:"module",pfad:"M / LAYOUT.modules / INO.registry",intervall:"bei Bau, Ausfall, Aktivierung",einheit:"Name / Status",modul:"Baumeister · Inbetriebnahme"},
 {key:"wetter",pfad:"dust",intervall:"bei Wetterereignis",einheit:"Solarfaktor",modul:"Wetter"},
 {key:"post",pfad:"BAU.mailbox / BAU.history / TOOL.mailbox",intervall:"bei Posteingang",einheit:"Fachliche Anfragen",modul:"Baumeister · Werkzeugmeister"}];
const duoExcluded=["exakte Koordinaten einzelner Kolonisten","Inhalt privater Kolonisten-Gespräche","Zugangsdaten, Tokens, Secrets","Roh-Ausgaben anderer LLM-Agenten ohne Prüfmarke"];
const duoTagColor={sim:"#8FA876",llm:"#7FA6C4",erfunden:"#c86b3c"};
function duoReport(){
 const pct=k=>S[k]!=null?Math.round(S[k]/cap(k)*100):0,avg=(f,g)=>g.length?g.reduce((s,a)=>s+f(a),0)/g.length:0;
 const byRole={};A.forEach(a=>{(byRole[a.role]||(byRole[a.role]=[])).push(a)});
 const kolonisten=Object.keys(byRole).sort().map(k=>{const g=byRole[k];return{rolle:R[k]||k,typ:k,n:g.length,e:Math.round(avg(a=>a.e,g)),h:Math.round(avg(a=>a.h,g)),mo:Math.round(avg(a=>a.mo,g)*100),erschopft:g.filter(a=>a.e<25).length,krank:g.filter(a=>a.h<40).length,werkzeug:g.filter(a=>a.inv.tk==a.role&&a.inv.t>15).length}});
 const module=Object.keys(M).map(k=>({name:M[k].n,typ:k,ausfall:!!M[k].down,neu:false}));
 const extra=(typeof LAYOUT!="undefined"&&LAYOUT&&LAYOUT.modules||[]).filter(m=>!M[m.id]).map(m=>({name:m.n,typ:"bau",ausfall:false,neu:!!BAU&&BAU.deployedSol===sol}));
 const moduleAll=module.concat(extra);
 const bauten=(INO&&INO.registry||[]).map(b=>({name:b.name||(BT[b.type]||{}).n||b.id,typ:b.type,neu:!!BAU&&BAU.deployedSol===sol}));
 const bau=BAU?BAU.mailbox.filter(duoHumanPost).length:0;
 const tool=TOOL?TOOL.mailbox.length:0;
 const engpass=scar?wm(scar.k).n+" ("+Math.round(scar.v*100)+"%)":"–";
 const kategorien=[
  {key:"versorgung",name:"Versorgung",items:[["O₂",pct("o2")+"%","sim"],["Wasser",pct("wa")+"%","sim"],["Nahrung",pct("fo")+"%","sim"],["Material",pct("ma")+"%","sim"],["Engpass",engpass,"sim"]]},
  {key:"energie",name:"Energie & Thermik",items:[["Strom",Math.round(pf*100)+"%","sim"],["Solarfaktor",Math.round(dust.f*100)+"%","sim"],["Wetter",dust.f<1?"Staubsturm":"klar","sim"],["Module ausgefallen",String(moduleAll.filter(m=>m.ausfall).length),"sim"]]},
  {key:"betrieb",name:"Betrieb & Logistik",items:[["Kolonisten",String(A.length),"sim"],["Werkzeugabdeckung",Math.round(tf*100)+"%","sim"],["Post Baumeister",String(bau),"sim"],["Post Werkzeugmeister",String(tool),"sim"]]},
  {key:"daten",name:"Daten & Signal",items:[["Wissen (Forschung)",String(S.kn|0),"sim"],["DUO-Berichte",String(DUO.bonus|0),"sim"],["Berichte heute",String(DUO.bonusSol),"sim"]]},
  {key:"sicherheit",name:"Sicherheit",items:[["Ausfälle",moduleAll.filter(m=>m.ausfall).map(m=>m.name).join(", ")||"keine","sim"]]}];
 return{sol,zeit:clock(),kategorien,kolonisten,module:moduleAll,bauten,wetter:{staubsturm:dust.f<1,faktor:dust.f},post:{bau,werk:tool},ereignisse:[],ausgeschlossen:duoExcluded,quellen:duoQuellenregister};
}
function duoTag(value){
 const tag=String(value||"").trim().toLowerCase();
 return tag&&tag.lastIndexOf(":")<=tag.lastIndexOf("/")?tag+":latest":tag;
}
function duoModels(){
 return {A:duoTag($("duoModelA").value),B:duoTag($("duoModelB").value)};
}
function duoReset(){
 DUO.request?.abort();
 Object.assign(DUO,{on:Number($("duoOn").checked),models:duoModels(),hist:[],log:[],busy:0,next:0,dirty:1,request:null,error:"",report:null,active:null,
  repAt:0,solved:0,bonus:0,bonusSol:0,deliveryCount:0,work:{jobs:[],serial:0,assignedSol:0}});
}
function duoHumanPost(m){
 return m&&m.origin!=="duo"&&m.from!==-91&&m.from!==-92&&m.name!=="EXECUTOR-01"&&m.name!=="ARCHITECT-02";
}
function duoObservation(rep){
 const mail=(items)=>items.filter(m=>duoHumanPost(m)&&(m.text||m.need)).slice(-2).map(m=>({
  sol:m.sol,inhalt:String(m.text||m.need).slice(0,240)
 }));
 return {
  sol:rep.sol,zeit:rep.zeit,
  messwerte:Object.fromEntries(rep.kategorien.flatMap(g=>g.items.map(([label,value])=>[label,value]))),
  rollen:rep.kolonisten.map(({rolle,n,erschopft,krank})=>({rolle,n,erschoepft:erschopft,krank})),
  post:{baumeister:mail([...(BAU?.history||[]),...(BAU?.mailbox||[])]),werkzeugmeister:mail(TOOL?.mailbox||[])},
 };
}
const dJ=body=>({method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
async function duoPost(){return {ok:false,reason:"HY9 speichert Missionsdaten lokal im Export"}}
function duoBlocks(ans){const lines=String(ans).split("\n"),out=[],bad=[],FR=/^\s*(?:#|--|\/\/)?\s*\**\s*FILE\s*:\s*`?([A-Za-z0-9][A-Za-z0-9._-]{0,63})`?\s*\**\s*$/i;let i=0,prev="";
while(i<lines.length){const L=lines[i];
if(/^\s*```/.test(L)){const info=L.replace(/^\s*```/,"").trim(),body=[];let j=i+1;while(j<lines.length&&!/^\s*```\s*$/.test(lines[j])){body.push(lines[j]);j++}
const closed=j<lines.length;let name=null;const h=body[0]&&body[0].match(FR);
if(h){name=h[1];body.shift()}else{const p=prev.match(FR);if(p)name=p[1];else{const q=info.match(/([A-Za-z0-9][A-Za-z0-9._-]*\.[A-Za-z]{1,4})\s*$/);if(q)name=q[1]}}
if(name){if(closed)out.push({name,content:body.join("\n").replace(/\s+$/,"")+"\n"});else bad.push(name+" (Codeblock nicht geschlossen – Ausgabe abgeschnitten)")}
i=j+1;prev="";continue}
if(L.trim())prev=L;i++}
return{out,bad}}


/* --- Asynchrone Gott-Arbeit: Duo kann bauen wann er will, ohne den Dialog zu blockieren --- */
GOD.asyncBusy=false;
GOD.nextAsync=0;
function godQueue(actions,source){
  if(!Array.isArray(actions))actions=[actions];
  for(const a of actions.slice(0,4)){
    if(a&&a.type)GOD.pending.push({act:a,source:source||"duo",queuedSol:sol,ts:Date.now()});
  }
  if(GOD.pending.length>12)GOD.pending.splice(0,GOD.pending.length-12);
  lg("WORLD",`In Warteschlange: ${actions.length} Eingriff(e) — werden asynchron gebaut.`,1);
}
async function godDrainQueue(){
  if(GOD.asyncBusy||!GOD.pending.length||!run)return;
  if(Date.now()<GOD.nextAsync)return;
  GOD.asyncBusy=true;
  try{
    const item=GOD.pending.shift();
    if(!item||!item.act)return;
    // kleine Pause damit es sich nach „im Hintergrund bauen“ anfühlt
    await new Promise(r=>setTimeout(r,120));
    const res=godApply([item.act]);
    const ok=res.filter(x=>x.ok).length;
    if(ok){
      lg("WORLD",`Asynchron fertig: ${item.act.type}${item.act.n?(" · "+item.act.n):""}`,1);
    }else{
      const err=(res[0]&&res[0].err)||"unbekannt";
      lg("WORLD",`Asynchron gescheitert (${item.act.type}): ${err}`,1);
      // bei Energiemangel später erneut versuchen
      if(/Energie|instabil/i.test(err)&&GOD.pending.length<10){
        GOD.pending.push(item);
      }
    }
    GOD.nextAsync=Date.now()+800; // nicht alles in einer Sekunde
  }finally{
    GOD.asyncBusy=false;
  }
}

function duoMeasure(topic){
 const stocks=Object.fromEntries(Object.keys(N).map(k=>[k,{kg:Math.round(S[k]*100)/100,capacity:cap(k)}]));
 if(topic==="layout")return {sol,modules:LAYOUT.modules.length,...HY7.audit(WORLD,W,H)};
 if(topic==="tools")return {sol,residents:A.length,covered:A.filter(a=>a.inv.tk===a.role&&a.inv.t>TOOL_OK).length,pending:TOOL.mailbox.length};
 if(topic==="power")return {sol,dustFactor:dust.f,coverage:Math.round(pf*100),modulesDown:Object.keys(M).filter(k=>M[k].down)};
 if(topic==="crops")return {sol,water:stocks.wa,food:stocks.fo,coverage:Math.round(pf*100)};
 return {sol,stocks,coverage:Math.round(pf*100)};
}
function duoTask(job){
 return job.kind==="free"?job.options.find(o=>o.id===job.choice)?.task||"free":job.kind;
}
function duoOptions(kind){
 if(kind==="free"){
  const active=new Set(DUO.work.jobs.filter(j=>j.stage<4).map(duoTask));
  return ["audit","research"].filter(task=>!active.has(task))
   .flatMap(task=>duoOptions(task).slice(0,3).map(option=>({...option,task})));
 }
 if(kind==="audit")return [{id:"stocks",label:"Versorgung prüfen"},{id:"layout",label:"Überlagerungen und Kartengrenzen prüfen"}];
 if(kind==="research")return [{id:"power",label:"Solarfaktor und Stromdeckung über einen Sol beobachten"},{id:"crops",label:"Wasser und Nahrung über einen Sol beobachten"}];
 if(kind==="resident")return duoOptions("audit");
 const mail=[...BAU.mailbox,...BAU.history.slice(-12)].filter(m=>duoHumanPost(m)&&!m.duoCompleted);
 return Object.entries(COL.builds).map(([id,[label,,w,h,cost,load,storage]])=>({id,label,w,h,cost,load,storage,
  requests:mail.filter(m=>BT[id].kw.test(m.text||"")).length,
  match:({solar:1-pf,gewaechshaus:1-S.fo/cap("fo"),wassertank:1-S.wa/cap("wa"),o2tank:1-S.o2/cap("o2"),lager:S.ma/cap("ma")})[id]||0
 })).filter(option=>!hy8BuildBlock(option.id)).sort((a,b)=>b.requests-a.requests||b.match-a.match);
}
function duoPlanDay(){
 if(!DUO.on||DUO.work.assignedSol===sol)return;
 DUO.work.assignedSol=sol;
 const active=DUO.work.jobs.filter(j=>j.stage<4);
 let [kind]=COL.day(sol);
 if(kind==="resident"||kind==="build"&&!duoOptions("build").length)kind="audit";
 if(active.some(j=>j.kind===kind||duoTask(j)===kind))return;
 const job={id:"duo-"+(++DUO.work.serial),kind,createdSol:sol,stage:0,options:[],dialog:[]};
 DUO.work.jobs=active.concat(DUO.work.jobs.filter(j=>j.stage===4).slice(-14),job);
 hy8Event("duo_assignment",{id:job.id,kind,needs:expansionColonyState().needs});
 DUO.dirty=1;
}
function duoPickJob(){
 const [scheduled]=COL.day(sol);
 const next=DUO.work.jobs.filter(j=>j.stage<4&&(!j.retryAt||Date.now()>=j.retryAt)&&(j.stage!==3||j.result));
 return next.find(j=>j.stage===3)||next.find(j=>j.kind===scheduled)||next[0];
}
function duoStartWork(job){
 const id=job.choice,kind=duoTask(job);
 if(kind==="build"){
  const reason=hy8BuildBlock(id);
  if(reason)return {type:"build",readyAt:simMin,result:{ok:false,reason}};
  const [name,,,,cost]=COL.builds[id];
  return {type:"build",id:job.id+"-bau",name,cost,readyAt:simMin+SOL};
 }

 const before=duoMeasure(id);
 return {type:kind==="research"?"research":"measure",before,readyAt:simMin+(kind==="research"?SOL:0)};
}
function hy8DuoFailure(job,reason){
 job.result={ok:false,reason};DUO.dirty=1;
 hy8Event("duo_execution",{id:job.id,choice:job.choice,result:job.result});
}
function duoSettle(){
 if(!DUO.on)return;
 for(const job of DUO.work.jobs){
  const r=job.receipt;
  if(job.stage!==3||job.result||!r||simMin<r.readyAt)continue;
  if(r.result){hy8DuoFailure(job,r.result.reason);continue}
  if(r.type==="build"){
   const [name,sprite,w,h,cost]=COL.builds[job.choice],m=LAYOUT.modules.find(m=>m.id===r.id);
   if(m){hy8DuoFailure(job,"Bau-ID bereits belegt");continue}
   const reason=hy8BuildBlock(job.choice);
   if(reason){hy8DuoFailure(job,reason);continue}
   const obstacles=HY7.occupied(WORLD);
   const hub=LAYOUT.modules.find(m=>m.id==="hab");
   const site=hub&&COL.findSite(w,h,W,H,obstacles,hub);
   if(!site){HY8.blocked[job.choice]=hy8SiteFingerprint();hy8DuoFailure(job,"Kein kollisionsfreier, anschließbarer Bauplatz");continue}
   const built=worldApi.upsert_module({id:r.id,n:name,...site,c:BT[job.choice].c,generatorType:sprite,tier:1});
   if(!built.ok){HY8.blocked[job.choice]=hy8SiteFingerprint();hy8DuoFailure(job,built.err);continue}
   INO.registry.push({id:r.id,type:job.choice,name,openedSol:sol,source:"duo"});
   INO.known.add(r.id);
   BAU.activeVersion++;BAU.deployedSol=sol;BAU.note=name+" durch Duo in Betrieb";
   for(const msg of [...BAU.mailbox,...BAU.history])if(duoHumanPost(msg)&&BT[job.choice].kw.test(msg.text||""))msg.duoCompleted=r.id;
   BAU.mailbox=BAU.mailbox.filter(m=>{
    if(m.duoCompleted!==r.id)return true;
    if(!BAU.history.includes(m))BAU.history.push(m);
    return false;
   });
   const paid=-flow(r.id,"ma",-cost);
   HY8.lastBuild[job.choice]=sol;
   refreshEconomy();
   job.result={ok:paid===cost,sol,id:r.id,site,materialKg:paid,connected:LAYOUT.roads.some(v=>v.includes(r.id)&&v.includes("hab"))};
   if(job.result.ok)DUO.deliveryCount++;
   lg("BAUMEISTER",name+" in Betrieb · "+paid+" kg gebucht.",1);

  }else{
   job.result={ok:true,before:r.before,after:duoMeasure(job.choice)};
  }
  hy8Event("duo_execution",{id:job.id,choice:job.choice,result:job.result});
  DUO.dirty=1;
 }
}
function duoEvidence(job){
 const result=job.result,r=job.receipt;
 if(r.type!=="build"||!result.ok)return result;
 const module=LAYOUT.modules.find(m=>m.id===r.id);
 const placed=WORLD.modules.find(m=>m.id===r.id);
 const within=HY7.within(module,W,H);
 const clear=!!placed&&!HY7.issue(placed,WORLD,W,H,placed);
 const connected=LAYOUT.roads.some(v=>v.includes(r.id)&&v.includes("hab"));
 const commissioned=INO.registry.some(b=>b.id===r.id&&b.type===job.choice);
 return {...result,clear,within,connected,commissioned,ok:clear&&within&&connected&&commissioned&&result.materialKg===r.cost};
}
async function duoAnswer(job,stage,signal){
 const phase=DST[stage],model=DUO.models[phase.actor];
 const input=stage===3
  ? {auftrag:job.id,aufgabe:duoTask(job),phase:phase.label,wahl:job.options.find(o=>o.id===job.choice)?.label,pruefbeleg:duoEvidence(job)}
  : {auftrag:job.id,rollenSol:job.createdSol,aufgabe:job.kind,phase:phase.label,
     optionen:job.options,letzteWahl:job.choice||null,dialog:job.dialog,lage:duoObservation(duoReport()),direktive:dir};
 const choices=stage===3?["approve","question"]:stage===2?[job.choice,"stop"]:job.options.map(o=>o.id).concat("stop");
 const schema={type:"object",properties:{choice:{type:"string",enum:choices},text:{type:"string",minLength:1,maxLength:380}},required:["choice","text"],additionalProperties:false};
 const system="Du bist Duo-Rolle "+phase.actor+" im Kontrollzentrum ARES-1. "+phase.prompt+
  " Wähle ausschließlich eine angebotene ID und begründe mit höchstens zwei kurzen deutschen Sätzen im JSON-Feld text. "+
  (stage===3?"Verwende nur die Felder choice und text. ":"stop beendet den Auftrag begründet. ")+
  "Technische Veränderungen führt ausschließlich die Simulation aus. Erfinde keine Ergebnisse.";
 const r=await fetch($("host").value.trim().replace(/\/+$/,"")+"/api/chat",{
  ...dJ({model,messages:[{role:"system",content:system},{role:"user",content:JSON.stringify(input)}],
   format:schema,stream:false,keep_alive:"20m",options:{temperature:.1,num_ctx:4096,num_predict:240}}),
  signal:AbortSignal.any([signal,AbortSignal.timeout(180000)])
 });
 if(!r.ok)throw new Error("Ollama HTTP "+r.status+" ("+model+")");
 const result=await r.json();
 if(!result.done||result.done_reason==="length")throw new Error("Ollama-Antwort unvollständig");
 if(duoTag(result.model)!==model)throw new Error("Ollama antwortete mit einem anderen Modell");
 let answer;try{answer=JSON.parse(result.message?.content)}catch{throw new Error("Ollama lieferte kein lesbares JSON")}
 if(!choices.includes(answer?.choice)||typeof answer.text!=="string"||!answer.text.trim())throw new Error("Ungültige Phasenantwort");
 return {choice:answer.choice,text:answer.text.trim().slice(0,380)};
}
function duoNewDay(){DUO.bonusSol=0;DUO.dirty=1}
async function duoTick(){
 if(!run||pause||!DUO.on||DUO.request||Date.now()<DUO.next||!A.length)return;
 DUO.report=duoReport();
 const {A:a,B:b}=DUO.models;
 if(!a||!b||a===b){DUO.error="Zwei unterschiedliche installierte Ollama-Modelle erforderlich";return}
 duoPlanDay();
 const job=duoPickJob();
 if(!job)return;
 if(!job.options.length)job.options=duoOptions(job.kind);
 if(stageNeedsOptions(job)&&!job.options.length){job.stage=4;job.result={ok:false,reason:"Keine zulässige Option"};DUO.dirty=1;hy8Event("duo_closed",{id:job.id,result:job.result});return}
 const stage=job.stage,phase=DST[stage],controller=new AbortController(),started=sol;
 DUO.request=controller;DUO.busy=1;DUO.active=job;
 try{
  const answer=await duoAnswer(job,stage,controller.signal);
  if(DUO.request!==controller||pause||!DUO.on||!A.length)return;
  const m={k:phase.actor,st:phase.id,t:answer.text,model:DUO.models[phase.actor],job:job.id,sol:started};
  job.dialog.push({phase:phase.label,wahl:answer.choice,beitrag:answer.text});
  DUO.hist=DUO.hist.concat(m).slice(-60);DUO.log=DUO.hist.slice(-8).reverse();DUO.dirty=1;
  if(answer.choice==="stop"){
   job.result={ok:false,reason:answer.text};job.outcome="abgebrochen";job.stage=4;
  }else if(stage<2){
   job.choice=answer.choice;job.stage++;
  }else if(stage===2){
   job.receipt=duoStartWork(job);job.stage++;duoSettle();
  }else{
   job.result=duoEvidence(job);job.stage=4;
   job.review={choice:answer.choice,text:answer.text};
   job.outcome=!job.result.ok?"fehlgeschlagen":answer.choice==="approve"?"geprüft":"ausgeführt · Rückfrage";
   if(job.outcome==="geprüft"){
    DUO.bonus++;DUO.bonusSol++;DUO.solved=DUO.bonus;
   }
   
   const subject=job.options.find(o=>o.id===job.choice)?.label||job.kind;
   lg("DUO",subject+" · "+job.outcome+".",1);
  }
  hy8Event("duo_phase",{id:job.id,stage,model:m.model,choice:answer.choice,text:answer.text,result:job.result||null});
  DUO.error="";job.retries=0;job.retryAt=0;
 }catch(e){
  if(DUO.request!==controller)return;
  DUO.error=String(e?.message||e);
  job.retryAt=Date.now()+Math.min(30000,2500*(job.retries=(job.retries||0)+1));
 }finally{
  if(DUO.request===controller){DUO.request=null;DUO.busy=0;DUO.active=null}
 }
}
function duoRepHtml(rep){
 const tag=t=>`<span style="color:${duoTagColor[t]||"#b6a895"};font-weight:700">[${t}]</span>`,o=[];
 o.push(`<div class="mono" style="font-size:10.5px;line-height:1.45;color:var(--m)">S${rep.sol} ${rep.zeit} · <span style="color:${duoTagColor.sim}">sim</span> echte Simulation · <span style="color:${duoTagColor.llm}">llm</span> Modellbeitrag · <span style="color:${duoTagColor.erfunden}">erfunden</span> ungeprüft</div>`);
 rep.kategorien.forEach(s=>o.push(`<div class="mono" style="font-size:10.5px;margin-top:3px"><b style="color:var(--t)">${esc(s.name)}</b><br>`+s.items.map(i=>`${tag(i[2])} ${esc(i[0])} ${esc(i[1])}`).join(" · ")+`</div>`));
 const kol=rep.kolonisten.map(c=>`${tag("sim")} ${esc(c.rolle)} ${c.n}× (Ø E${c.e}/G${c.h}/M${c.mo}, ${c.erschopft} erschöpft, ${c.krank} krank, ${c.werkzeug}/${c.n} Werkzeug)`).join("<br>");
 o.push(`<div class="mono" style="font-size:10.5px;margin-top:3px"><b style="color:var(--t)">Kolonisten je Rolle</b><br>${kol||"keine"}</div>`);
 const mod=rep.module.filter(m=>m.ausfall||m.neu).map(m=>`${tag("sim")} ${esc(m.name)}${m.ausfall?" AUSFALL":""}${m.neu?" NEU":""}`).join(" · ")||`${tag("sim")} alle Module ok`;
 const bauten=rep.bauten.length?rep.bauten.map(b=>b.name+(b.neu?" NEU":"")).join(", "):"keine";
 o.push(`<div class="mono" style="font-size:10.5px;margin-top:3px"><b style="color:var(--t)">Module &amp; Bauwerke</b><br>${mod}<br>${tag("sim")} ${esc(bauten)}</div>`);
 o.push(`<div class="mono" style="font-size:10.5px;margin-top:3px"><b style="color:var(--t)">Ereignisse</b><br>`+(rep.ereignisse.map(e=>`${tag("sim")} ${esc(e.z)} ${esc(e.k)}: ${esc(e.t)}`).join("<br>")||"keine")+`</div>`);
 o.push(`<div class="mono" style="font-size:10px;margin-top:4px;opacity:.7">Ausgeschlossen: ${esc(rep.ausgeschlossen.join(", "))}</div>`);
 return o.join("");
}
function duoHud(){
 const jobs=DUO.work.jobs;
 const active=DUO.active||jobs.find(j=>j.stage<4&&j.kind===COL.day(sol)[0])||jobs.find(j=>j.stage<4);
 const status=job=>{
  if(job.stage===4)return job.outcome;
  if(job.stage!==3||job.result)return DST[job.stage].label;
  const r=job.receipt;
  return r?.type==="build"&&simMin>=r.readyAt&&S.ma<r.cost?"Wartet auf Baumaterial":"Umsetzung läuft";
 };
 $("duoS").textContent=DUO.on?COL.day(sol)[1]+(active?" · "+status(active):"")+(DUO.busy?" · wartet auf Antwort":""):"aus";
 $("duoV").textContent=DUO.on?"DUO "+DUO.bonus+" geprüft":"";
 $("duoW").textContent=DUO.on?[
  "A "+(DUO.models.A||"–")+" · B "+(DUO.models.B||"–"),
  DUO.error&&DUO.error+" · Phase bleibt erhalten"
 ].filter(Boolean).join(" · "):"";
 if(DUO.weekSol!==sol){
  DUO.weekSol=sol;
  $("duoWeek").innerHTML=COL.week.map(([,name],i)=>'<li'+(i===(sol-1)%7?' aria-current="step"':'')+'>Sol '+(i+1)+' · '+name+'</li>').join("");
 }
 if(DUO.report&&Date.now()>(DUO.repAt||0)){
  DUO.repAt=Date.now()+1000;
  $("duoRep").innerHTML=duoRepHtml(DUO.report);
 }
 if(DUO.dirty){
  DUO.dirty=0;
  const target=$("duoJobs"),opened=new Set([...target.querySelectorAll("details[open]")].map(e=>e.dataset.job));
  const sorted=jobs.filter(j=>j.stage<4).concat(jobs.filter(j=>j.stage===4).reverse()).slice(0,8);
  target.innerHTML=sorted.map(job=>{
   const name=job.options.find(o=>o.id===job.choice)?.label||COL.week.find(([id])=>id===job.kind)?.[1]||job.kind;
   const lines=job.dialog.map(d=>'<li><b>'+esc(d.phase)+'</b> · '+esc(d.beitrag)+'</li>').join("");
   const data=job.evidence||job.result;
   return '<details data-job="'+esc(job.id)+'"'+(opened.has(job.id)?' open':'')+'><summary>Sol '+job.createdSol+' · '+esc(name)+' · '+esc(status(job))+'</summary>'+
    (lines?'<ul>'+lines+'</ul>':'')+(data?'<pre>'+esc(JSON.stringify(data,null,2))+'</pre>':'')+'</details>';
  }).join("");
  $("duoList").innerHTML=DUO.log.slice(0,6).map(m=>{
   const p=DUO.P[m.k];
   return '<div style="margin:4px 0;border-left:3px solid '+p.farbe+';padding-left:6px"><b style="color:'+p.farbe+'">'+p.name+
    '</b> <span class="mono" style="opacity:.6">'+esc(m.st)+' · '+esc(m.model)+' · S'+esc(m.sol)+'</span><br>'+esc(m.t)+'</div>';
  }).join("");
 }
}
$("buildingValues").addEventListener("toggle",()=>{ecoHudAt=0;economyHud()});
$("buildingChoice").addEventListener("change",()=>{ecoHudAt=0;economyHud()});
setInterval(duoTick,700);
setInterval(()=>{if(run)hud()},300);
/* ===== Update #004/#005: Duo-Bau-Tools (Sol-Bedarf, Patch, Routing, Commit) ===== */
const EXPANSION={needs:null,lastAt:0,busy:false,submitting:false,log:[],lastError:"",pending:[]};
function expansionColonyState(){
  const v=k=>clamp((S[k]||0)/cap(k),0,1),tool=clamp(tf,0,1);
  const occ=clamp(A.length/Math.max(1,80+WORLD.modules.length*12),0,1);
  return{needs:{housing:occ,oxygen:1-v("o2"),food:1-v("fo"),water:1-v("wa"),power:1-clamp(pf,0,1),tools:1-tool,
    maintenance:clamp(Object.values(M||{}).filter(m=>m.down).length/Math.max(1,Object.keys(M||{}).length),0,1),
    social_space:1-clamp(coop/Math.max(1,ints),0,1)},sectors:WORLD.zones.slice(-6).map(z=>({id:z.id,name:z.n,kind:z.kind}))};
}
async function expansionCall(){throw new Error("Externe Erweiterungen sind im HY9-Missionsmodus gesperrt")}
async function expansionRefresh(){return false}
function expansionWorld(){
  return {modules:WORLD.modules.map(m=>({...m.spec,id:m.id,x:m.x,y:m.y,width:m.w,height:m.h,
    tier:m.tier??m.spec?.tier,type:modulePatch({type:m.type??m.spec?.type}).type??moduleKind(m),asset_id:m.assetId??m.spec?.asset_id,
    generator_type:m.generatorType??m.spec?.generator_type})),
    roads:WORLD.networks.filter(n=>n.kind==="road").flatMap(n=>n.tiles)};
}
async function expansionSubmit(kind,payload){
  if(EXPANSION.submitting)throw new Error("Ein Bauauftrag wird bereits geprüft.");
  const operations=EXPANSION.pending, grid={w:W,h:H}, world=expansionWorld(), version=LAYOUT.v;
  if(kind!=="commit"&&operations.length>=12)throw new Error("Vor weiteren Vorschlägen den Bauauftrag abschließen.");
  const signature=JSON.stringify({grid,world});
  EXPANSION.submitting=true;
  try{
    const result=await expansionCall("/duo/expansion/"+kind,{sol,grid,world,operations,...payload});
    if(operations!==EXPANSION.pending||version!==LAYOUT.v||
       signature!==JSON.stringify({grid:{w:W,h:H},world:expansionWorld()}))
      throw new Error("Die Karte hat sich während der Prüfung geändert. Bauauftrag erneut ausführen.");
    if(kind!=="commit"){
      operations.push({kind,payload});
      return result;
    }
    const dirty=new Set(result.dirty_module_ids);
    const next={modules:WORLD.modules.slice(),zones:WORLD.zones};
    const updates=[];
    for(const spec of result.modules){
      if(!dirty.has(spec.id))continue;
      const index=next.modules.findIndex(m=>m.id===spec.id);
      const prior=WORLD.modules.find(m=>m.id===spec.id);
      const create=operations.find(o=>o.kind==="patch"&&o.payload.action==="create"&&o.payload.module_spec.id===spec.id);
      const m=prior?{...prior}:{id:spec.id,n:create?.payload.module_spec.n||spec.id,label:1,c:TOKENS.accent};
      Object.assign(m,{x:spec.x,y:spec.y});
      for(const o of operations){
        if(o.kind!=="patch"||o.payload.module_spec.id!==spec.id)continue;
        const {seed,palette}=o.payload.module_spec;
        applyModulePatch(m,modulePatch({seed,palette}));
      }
      applyModulePatch(m,modulePatch(spec));
      if(index<0)next.modules.push(m);
      else next.modules[index]=m;
      updates.push({prior,m});
    }
    if(next.modules.length>WORLD.modules.length&&next.modules.length>28)throw new Error("Modul-Limit (28) erreicht.");
    for(const {prior,m} of updates){
      const issue=!HY7.same(prior,m)&&HY7.issue(m,next,W,H,m);
      if(issue)throw new Error(m.n+": "+issue);
    }
    WORLD.modules=next.modules;
    WORLD.map.version=(WORLD.map.version|0)+1;
    for(const route of result.routes){
      devApplyOp(WORLD,{op:"routeNetwork",from:route.from_id,to:route.to_id,kind:route.kind,tiles:route.tiles.map(p=>[p.x,p.y])});
    }
    WORLD.lastCommit={sol,summary:result.summary};
    worldPushToLayout();worldSyncModulesToM();bg();
    EXPANSION.pending=[];
    EXPANSION.log.unshift({sol,t:"Bauauftrag übernommen: "+result.summary});
    EXPANSION.log.length=Math.min(EXPANSION.log.length,12);
    return result;
  }finally{EXPANSION.submitting=false}
}
function expansionPropose(action,moduleSpec,rationale){
  const source=moduleSpec||{},spec={...source,...modulePatch(source)};
  if(!spec.type||globalThis.MarsAssetGenerator?.types.includes(spec.type))
    spec.type=action==="create"&&spec.generatorType?moduleKind(spec):undefined;
  if(spec.w!=null)spec.width=spec.w;
  if(spec.h!=null)spec.height=spec.h;
  if(spec.generatorType)spec.generator_type=spec.generatorType;
  if(spec.n!=null)spec.n=String(spec.n).slice(0,18);
  return expansionSubmit("patch",{action,module_spec:JSON.parse(JSON.stringify(spec)),rationale:rationale||""});
}
function expansionRoute(from,to,kind){return expansionSubmit("route",{from_id:from,to_id:to,kind:kind||"road"})}
function expansionCommit(summary){return expansionSubmit("commit",{summary:summary||""})}
function expansionToolsText(){
  const need=EXPANSION.needs&&EXPANSION.needs.top_priorities?EXPANSION.needs.top_priorities.map(p=>`${p.category}=${p.deficit}`).join(", "):"noch kein Bedarfsbericht";
  const gen=(globalThis.MarsAssetGenerator&&Array.isArray(MarsAssetGenerator.types))?MarsAssetGenerator.types:[];
  return `\nBAU-TOOLS (Update #004/#005 + Generator): Aktueller Bedarf ${need}. Module tragen Spec-Felder: {id,type,x,y,width,height,tier,elevation,hull_style,roof_detail,palette_id,ports,build_progress,wear,status_flag,assetId,generatorType}. Der Iso-Renderer nutzt generatorType (oder assetId) als Generator-Archetyp; verfuegbare Typen (${gen.length}): ${gen.join(", ")}. Im Worker stehen die Typen in ctx.generatorTypes. Für Neubauten addModule{id,n,type,x,y,width,height,tier,generatorType} verwenden (neue id mit b beginnen), für bestehende Gebäude applyModuleSpec{id,tier,generatorType}. Beispiel: type:'IND', generatorType:'copper-production', tier:3. type ist die Simulationskategorie. Danach bei Bedarf routeNetwork{from,to,kind:'road'|'pipe'|'power'} und commitSolExpansion{summary} als Ops zurückgeben. Nutze ctx.needs und nenne in notes eine messbare Erwartung.`;
}
window.__expansion={state:EXPANSION,refresh:expansionRefresh,propose:expansionPropose,route:expansionRoute,commit:expansionCommit};
/* ================= LABDEV · Experimentelle-Forschungsumgebung²: das Labor entwickelt die Experimentelle-Forschungsumgebung selbst ================= */
const LABDEV={on:false,loaded:false,drafts:[],modules:[],active:[],history:[],preview:false,layerDirty:true,layer:null,
  busy:false,lastNightSol:0,lastDeploy:0,hash:"",log:[],lessons:[],digest:null,stagnant:0,error:""};
const LD_LIMITS={ops:12,draw:80,modules:28,zones:12,patches:40,decor:120,ms:1200,msg:60};
const LD_OPS=["addModule","moveModule","resizeModule","styleModule","removeModule","addRoad","removeRoad","addDecor","clearDecor","setTheme","paintTerrain","defineZone","createDistrict","removeZone","setNightMood","registerAsset","setModuleAsset","applyModuleSpec","routeNetwork","commitSolExpansion"];
const LD_DRAW=["rect","circle","line","poly","text","gradient","glow"];
/* Der Worker kennt nur PostMessage, eval und reine Daten. Kein DOM, kein Netz, kein Import. */

function labdevLog(m){LABDEV.log.unshift({sol,t:m});if(LABDEV.log.length>30)LABDEV.log.pop()}
function labdevToast(t){let el=$("ldToast");if(!el){el=document.createElement("div");el.id="ldToast";document.body.appendChild(el)}el.textContent=t;el.classList.add("show");clearTimeout(labdevToast.t);labdevToast.t=setTimeout(()=>el.classList.remove("show"),5200)}
function devColor(c){const s=String(c||"");if(TOKENS[s])return TOKENS[s];return Object.keys(TOKENS).map(k=>TOKENS[k]).indexOf(s)>=0?s:TOKENS.accent}
function labdevSnapshot(){
 const cp=o=>JSON.parse(JSON.stringify(o||[]));
 const assets={buildings:{},props:{},tiles:{},styleGuide:TOKENS};
 ["buildings","props","tiles"].forEach(k=>{const pack=(WORLD.assets||{})[k]||{};Object.keys(pack).forEach(id=>{const r=pack[id]||{},rec={};Object.keys(r).forEach(key=>{if(key!=="canvas"&&key!=="data")rec[key]=r[key]});assets[k][id]=rec})});
 return{map:{w:W,h:H},theme:Object.assign({},WORLD.theme),modules:cp(WORLD.modules),roads:cp(WORLD.roads),networks:cp(WORLD.networks),decor:cp(WORLD.decor),zones:cp(WORLD.zones),terrainPatches:cp(WORLD.terrainPatches),assets,version:LAYOUT?LAYOUT.v:1};
}
function labdevCtx(extra){return Object.assign({sol,seed,tokens:TOKENS,world:labdevSnapshot(),resources:{o2:S.o2/cap("o2"),wa:S.wa/cap("wa"),fo:S.fo/cap("fo"),ma:S.ma/cap("ma"),power:pf},population:A.length,lessons:LABDEV.lessons,needs:EXPANSION.needs,generatorTypes:[...(globalThis.MarsAssetGenerator?.types||[])]},extra||{})}
const MODULE_SPEC_FIELDS=["type","tier","elevation","hull_style","roof_detail","palette_id","build_progress","wear","status_flag","ports","seed","palette"];
function assetRecipe(id,assets=WORLD.assets){
 const types=globalThis.MarsAssetGenerator?.types||[];
 if(types.includes(id))return id;
 const proc=assets?.buildings?.[id]?.proc??assets?.props?.[id]?.proc;
 return ({house:"habitat",crop:"agri-sector",path:"regolith-track"})[proc];
}
function modulePatch(o){
 const q={};
 const width=o.w??o.width,height=o.h??o.height;
 if(width!=null&&Number.isFinite(+width))q.w=clamp(Math.round(+width),1,24);
 if(height!=null&&Number.isFinite(+height))q.h=clamp(Math.round(+height),1,24);
 const asset=o.assetId??o.asset_id,recipe=o.generatorType??o.generator_type??o.isoType;
 if(/^[a-z][a-z0-9_-]{0,31}$/i.test(asset||""))q.assetId=asset;
 if(/^[a-z][a-z0-9_-]{0,31}$/i.test(recipe||""))q.generatorType=recipe;
 if(/^(HAB|AGR|ISRU|SOL|FAB|IND|LAB|STOR|PARK)$/.test(o.type||""))q.type=o.type;
 else if(!q.generatorType&&globalThis.MarsAssetGenerator?.types.includes(o.type))q.generatorType=o.type;
 if(!q.generatorType&&q.assetId){
  const type=assetRecipe(q.assetId);
  if(type)q.generatorType=type;
 }
 for(const [key,min,max] of [["tier",1,3],["elevation",.4,3],["wear",0,1],["build_progress",0,1]]){
  if(o[key]!=null&&Number.isFinite(+o[key]))q[key]=clamp(key==="tier"?Math.round(+o[key]):+o[key],min,max);
 }
 for(const [key,alias] of [["hull_style","hullStyle"],["roof_detail","roofDetail"]]){
  const value=o[key]??o[alias];if(typeof value==="string")q[key]=value.slice(0,24);
 }
 if(Object.hasOwn(MODULE_PALETTES,o.palette_id))q.palette_id=o.palette_id;
 if(/^(normal|upgrading|maintenance|alert)$/.test(o.status_flag||""))q.status_flag=o.status_flag;
 if(typeof o.seed==="string"||typeof o.seed==="number")q.seed=String(o.seed).slice(0,120);
 if(o.palette&&typeof o.palette==="object"&&!Array.isArray(o.palette)){
  q.palette={};
  for(const key of ["hull","trim","metal","dark","accent","glass","solar","plant","soil"])
   if(isHex(o.palette[key]))q.palette[key]=o.palette[key];
 }
 if(Array.isArray(o.ports)){
  const ports=new Map();
  for(const p of o.ports.slice(0,8)){
   const type=p?.type==="road"?"path":p?.type;
   if(["north","east","south","west"].includes(p?.side)&&["airlock","pipe","path"].includes(type))ports.set(p.side,{side:p.side,type});
  }
  q.ports=[...ports.values()];
 }
 return q;
}
function applyModulePatch(m,q){
 for(const k of ["w","h","assetId","generatorType","type","tier"])if(Object.hasOwn(q,k))m[k]=q[k];
 const fields=MODULE_SPEC_FIELDS.filter(k=>Object.hasOwn(q,k));
 if(fields.length){
  m.spec={...m.spec};
  for(const k of fields)m.spec[k]=q[k];
 }
 if(q.palette_id)m.c=MODULE_PALETTES[q.palette_id].roof;
}
function devSanitizeOp(o){
 if(!o||typeof o!="object"||LD_OPS.indexOf(o.op)<0)return null;
 const q={op:o.op},id=()=>String(o.id||"").slice(0,12);
 switch(o.op){
  case "addModule":
    if(!/^b[A-Za-z0-9_]{0,10}$/.test(String(o.id||"")))return null;
    Object.assign(q,{id:o.id,n:String(o.n||"Modul").slice(0,18),x:clamp(+o.x||0,0,158),y:clamp(+o.y||0,0,98),
     w:4,h:3,c:devColor(o.c),tier:2},modulePatch(o));break;
  case "moveModule":q.id=id();q.x=clamp(+o.x||0,0,158);q.y=clamp(+o.y||0,0,98);break;
  case "resizeModule":{const {w=4,h=3}=modulePatch(o);Object.assign(q,{id:id(),w,h});break}
  case "styleModule":q.id=id();q.c=devColor(o.c);if(o.n)q.n=String(o.n).slice(0,18);break;
  case "removeModule":q.id=id();if(Object.prototype.hasOwnProperty.call(M,q.id)||q.id=="hab")return null;break;
  case "addRoad":case "removeRoad":q.from=String(o.from||"").slice(0,12);q.to=String(o.to||"").slice(0,12);break;
  case "addDecor":q.type=DECOR.indexOf(o.type)>=0?o.type:"rock";q.x=clamp(+o.x||0,0,158);q.y=clamp(+o.y||0,0,98);q.r=clamp(+o.r||1,.5,5);q.c=devColor(o.c);break;
  case "clearDecor":break;
  case "setTheme":["terrain","road","label"].forEach(k=>{if(o[k])q[k]=devColor(o[k])});break;
  case "paintTerrain":q.x=clamp(+o.x||0,0,158);q.y=clamp(+o.y||0,0,98);q.w=clamp(+o.w||5,1,20);q.h=clamp(+o.h||4,1,14);q.c=devColor(o.c);break;
  case "defineZone":q.id=id()||"Z";q.n=String(o.n||"Areal").slice(0,20);q.x=clamp(+o.x||0,0,157);q.y=clamp(+o.y||0,0,97);q.w=clamp(+o.w||8,3,30);q.h=clamp(+o.h||6,3,20);q.c=devColor(o.c);break;
  case "createDistrict":q.id=id()||"D";q.n=String(o.n||"Bezirk").slice(0,20);q.x=clamp(+o.x||0,0,157);q.y=clamp(+o.y||0,0,97);q.w=clamp(+o.w||12,4,32);q.h=clamp(+o.h||9,4,22);q.c=devColor(o.c);q.modules=(Array.isArray(o.modules)?o.modules.slice(0,6):[]).map(x=>devSanitizeOp(x)).filter(x=>x&&x.op==="addModule");q.roads=(Array.isArray(o.roads)?o.roads.slice(0,8):[]).map(r=>Array.isArray(r)?[String(r[0]||"").slice(0,12),String(r[1]||"").slice(0,12)]:null).filter(Boolean);break;
  case "removeZone":q.id=id();break;
  case "setNightMood":q.mood=/^(warm|soft|bright|dark)$/.test(o.mood)?o.mood:"warm";break;
  case "registerAsset":
    q.id=/^[a-z][a-zA-Z0-9_-]{1,23}$/.test(o.id||"")?o.id:("a"+String(o.id||"asset").replace(/[^a-zA-Z0-9_-]/g,"").slice(0,22)||"asset");
    q.proc=Object.prototype.hasOwnProperty.call(PROC_GENERATORS,String(o.proc||""))?String(o.proc):"house";
    q.kind=o.kind==="props"?"props":"buildings";q.w=clamp(+o.w||32,8,96);q.h=clamp(+o.h||32,8,96);
    q.colors={};["wall","roof","wood","leaf","c"].forEach(k=>{if(o.colors&&o.colors[k])q.colors[k]=devColor(o.colors[k])});
    q.note=String(o.note||"").slice(0,60);break;
   case "setModuleAsset":q.id=id();q.assetId=modulePatch(o).assetId||"";break;
   case "applyModuleSpec":Object.assign(q,{id:id()},modulePatch(o));break;
   case "routeNetwork":q.from=String(o.from??o.from_id??"").slice(0,12);q.to=String(o.to??o.to_id??"").slice(0,12);q.kind=/^(road|pipe|power)$/.test(String(o.kind||""))?String(o.kind):"road";
     if(Array.isArray(o.tiles))q.tiles=o.tiles.slice(0,W*H).filter(t=>Array.isArray(t)&&t.length>=2&&t.every(Number.isFinite))
       .map(([x,y])=>[clamp(Math.round(x),0,W-1),clamp(Math.round(y),0,H-1)]);
     break;
   case "commitSolExpansion":q.summary=String(o.summary||"").slice(0,160);break;
  }
  return q;
}
function devApplyOp(w,o){
 if(!o)return 0;let n=0;w.modules=w.modules||[];w.roads=w.roads||[];w.networks=w.networks||[];w.decor=w.decor||[];w.zones=w.zones||[];w.terrainPatches=w.terrainPatches||[];w.theme=w.theme||{};
 const change=(m,next)=>{
  if(!m||(!HY7.same(m,next)&&HY7.issue(next,w,W,H,m)))return 0;
  Object.assign(m,next);
  return 1;
 };
 switch(o.op){
  case "addModule":if(w.modules.length<LD_LIMITS.modules&&!w.modules.some(m=>m.id===o.id)){
   const m={id:o.id,n:o.n,x:o.x,y:o.y,c:o.c,label:1};
   applyModulePatch(m,o);if(!HY7.issue(m,w,W,H)){w.modules.push(m);n++}
  }break;
  case "moveModule":{const m=w.modules.find(x=>x.id===o.id);n+=change(m,{...m,x:o.x,y:o.y});break}
  case "resizeModule":{const m=w.modules.find(x=>x.id===o.id);n+=change(m,{...m,w:o.w,h:o.h});break}
  case "styleModule":{const m=w.modules.find(x=>x.id===o.id);if(m){m.c=o.c||m.c;m.n=o.n||m.n;n++}break}
  case "removeModule":{const k=w.modules.length;w.modules=w.modules.filter(m=>m.id!==o.id);w.roads=w.roads.filter(q=>q[0]!==o.id&&q[1]!==o.id);if(w.modules.length<k)n++;break}
  case "addRoad":if(!w.roads.some(q=>(q[0]==o.from&&q[1]==o.to)||(q[0]==o.to&&q[1]==o.from))&&w.modules.some(m=>m.id==o.from)&&w.modules.some(m=>m.id==o.to)){w.roads.push([o.from,o.to]);n++}break;
  case "removeRoad":{const k=w.roads.length;w.roads=w.roads.filter(q=>!(q[0]==o.from&&q[1]==o.to));if(w.roads.length<k)n++;break}
  case "addDecor":if(w.decor.length<LD_LIMITS.decor){w.decor.push({type:o.type,x:o.x,y:o.y,r:o.r,c:o.c});n++}break;
  case "clearDecor":if(w.decor.length){w.decor=[];n++}break;
  case "setTheme":["terrain","road","label"].forEach(k=>{if(o[k])w.theme[k]=o[k]});n++;break;
  case "paintTerrain":if(w.terrainPatches.length<LD_LIMITS.patches&&HY7.within(o,W,H)){w.terrainPatches.push({x:o.x,y:o.y,w:o.w,h:o.h,c:o.c});n++}break;
  case "defineZone":if(w.zones.length<LD_LIMITS.zones&&!w.zones.some(z=>z.id===o.id)&&!HY7.issue({...o,kind:"zone"},w,W,H)){w.zones.push({id:o.id,n:o.n,x:o.x,y:o.y,w:o.w,h:o.h,c:o.c,kind:"zone"});n++}break;
  case "createDistrict":if(w.zones.length<LD_LIMITS.zones&&!w.zones.some(z=>z.id===o.id)&&HY7.within(o,W,H)){
    w.zones.push({id:o.id,n:o.n,x:o.x,y:o.y,w:o.w,h:o.h,c:o.c,kind:"district"});n++;
    (o.modules||[]).forEach(m=>{n+=devApplyOp(w,m)});
    const ids=w.modules.map(m=>m.id);(o.roads||[]).forEach(r=>{if(ids.indexOf(r[0])>=0&&ids.indexOf(r[1])>=0&&!w.roads.some(q=>(q[0]==r[0]&&q[1]==r[1])||(q[0]==r[1]&&q[1]==r[0]))){w.roads.push(r);n++}});
   }break;
  case "removeZone":{const k=w.zones.length;w.zones=w.zones.filter(z=>z.id!==o.id);if(w.zones.length<k)n++;break}
  case "setNightMood":if(w.nightMood!==o.mood){w.nightMood=o.mood;n++}break;
  case "registerAsset":
    w.assets=w.assets||{buildings:{},props:{},tiles:{},styleGuide:TOKENS};w.assets[o.kind]=w.assets[o.kind]||{};
    if(!w.assets[o.kind][o.id]){const rec={id:o.id,kind:o.kind,proc:o.proc,w:o.w,h:o.h,colors:o.colors,note:o.note,sol:typeof sol!=="undefined"?sol:0};
     w.assets[o.kind][o.id]=rec;if(w===WORLD&&typeof worldRegisterProcedural==="function")worldRegisterProcedural(rec);n++}
    break;
  case "setModuleAsset":{
   const m=w.modules.find(x=>x.id===o.id),assets=w.assets||{},id=o.assetId;
   const recipe=assetRecipe(id,assets);
   if(m&&(recipe||Object.hasOwn(assets.buildings||{},id)||Object.hasOwn(assets.props||{},id))){
    m.assetId=id;
    if(recipe)m.generatorType=recipe;
    n++;
   }
  }break;
  case "applyModuleSpec":{
   const m=w.modules.find(x=>x.id===o.id);
       if(m){const next={...m};applyModulePatch(next,o);n+=change(m,next)}
  }break;
  case "routeNetwork":{const a=w.modules.find(x=>x.id===o.from),b=w.modules.find(x=>x.id===o.to);if(a&&b&&a!==b){
    if(o.kind==="road"&&!w.roads.some(q=>(q[0]===o.from&&q[1]===o.to)||(q[0]===o.to&&q[1]===o.from))){w.roads.push([o.from,o.to]);n++}
    const tiles=o.tiles?.length>=2?o.tiles:[[Math.floor(a.x+a.w/2),Math.floor(a.y+a.h/2)],[Math.floor(b.x+b.w/2),Math.floor(b.y+b.h/2)]];
    const route={kind:o.kind,from:o.from,to:o.to,tiles,sol:typeof sol!=="undefined"?sol:0};
    const index=w.networks.findIndex(x=>x.kind===o.kind&&((x.from===o.from&&x.to===o.to)||(x.from===o.to&&x.to===o.from)));
    if(index>=0){w.networks[index]=route;n++}
    else if(w.networks.length<40){w.networks.push(route);n++}
  }break}
  case "commitSolExpansion":{w.lastCommit={sol:typeof sol!=="undefined"?sol:0,summary:o.summary||""};n++;break}
 }
 return n;
}
function devWorldHash(w){const s=JSON.stringify({m:w.modules,r:w.roads,net:w.networks,d:w.decor,z:w.zones,p:w.terrainPatches,t:w.theme});let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0).toString(16).padStart(8,"0")}
function devDryRun(out){const w=JSON.parse(JSON.stringify(labdevSnapshot()));let n=0;(out&&Array.isArray(out.ops)?out.ops:[]).forEach(o=>{n+=devApplyOp(w,devSanitizeOp(o))||0});return{world:w,changed:n,hash:devWorldHash(w)}}
function devProbe(g,w){const sx=400/Math.max(1,W),sy=225/Math.max(1,H);g.fillStyle=(w.theme&&w.theme.terrain)||TOKENS.terrain;g.fillRect(0,0,400,225);
 (w.zones||[]).forEach(z=>{g.fillStyle=devColor(z.c);g.globalAlpha=.25;g.fillRect(z.x*sx,z.y*sy,z.w*sx,z.h*sy);g.globalAlpha=1});
 (w.terrainPatches||[]).forEach(p=>{g.fillStyle=devColor(p.c);g.globalAlpha=.2;g.fillRect(p.x*sx,p.y*sy,p.w*sx,p.h*sy);g.globalAlpha=1});
 g.strokeStyle=TOKENS.road;g.lineWidth=1;(w.roads||[]).forEach(q=>{const a=w.modules.find(m=>m.id==q[0]),b=w.modules.find(m=>m.id==q[1]);if(!a||!b)return;g.beginPath();g.moveTo((a.x+a.w/2)*sx,(a.y+a.h/2)*sy);g.lineTo((b.x+b.w/2)*sx,(b.y+b.h/2)*sy);g.stroke()});
 (w.decor||[]).forEach(d=>{g.fillStyle=devColor(d.c);g.beginPath();g.arc(d.x*sx,d.y*sy,2,0,7);g.fill()});
 (w.modules||[]).forEach(m=>{g.fillStyle=devColor(m.c);g.fillRect(m.x*sx,m.y*sy,m.w*sx,m.h*sy)});
}
function devVisualCheck(w){const c=document.createElement("canvas");c.width=400;c.height=225;const g=c.getContext("2d");devProbe(g,w);const d=g.getImageData(0,0,400,225).data,seen=new Set();let sum=0,k=0;for(let i=0;i<d.length;i+=148){seen.add((d[i]>>4)+","+(d[i+1]>>4)+","+(d[i+2]>>4));sum+=d[i]+d[i+1]+d[i+2];k++}const variety=seen.size,avg=sum/(k*3);return{ok:variety>=6&&avg>25&&avg<235,variety,avg:Math.round(avg)}}
function labdevContract(reg,out){const e=[],o=out&&typeof out==="object"?out:{};
 if(!reg||!/^[A-Za-z][A-Za-z0-9_-]{1,31}$/.test(reg.id||""))e.push("id ungueltig");
 if(!reg||!Array.isArray(reg.hooks)||reg.hooks.indexOf("nightly")<0)e.push("hook nightly fehlt");
 const ops=Array.isArray(o.ops)?o.ops:[];if(ops.length>LD_LIMITS.ops)e.push("zu viele Ops");ops.forEach(x=>{if(!x||LD_OPS.indexOf(x.op)<0)e.push("Op nicht erlaubt: "+(x&&x.op))});
 const draw=Array.isArray(o.draw)?o.draw:[];if(draw.length>LD_LIMITS.draw)e.push("zu viele Draw-Kommandos");draw.forEach(x=>{if(!x||LD_DRAW.indexOf(x.t)<0)e.push("Draw nicht erlaubt: "+(x&&x.t))});
 ["directives","notes"].forEach(k=>{const a=Array.isArray(o[k])?o[k]:[];if(a.length>12)e.push("zu viele "+k);a.forEach(v=>{if(String(v).length>160)e.push(k+" zu lang")})});
 return e;
}
async function labdevRunModule(){return {ok:false,error:"Dynamischer Code ist im HY9-Missionsmodus gesperrt"}}
function devProgress(w,base){
 const c=k=>((w[k]||[]).length-(base[k]||[]).length);
 const originals=new Map(base.modules.map(m=>[m.id,m]));
 const spriteUpgrades=w.modules.filter(m=>{
  const original=originals.get(m.id);
  return original&&JSON.stringify(isoSpriteSpec(m))!==JSON.stringify(isoSpriteSpec(original));
 }).length;
 return Math.max(0,c("zones")*4+c("modules")*2+c("roads")+c("networks")*2+c("terrainPatches")+spriteUpgrades*2);
}
async function devNightly(force){
 if(!LABDEV.on||!LABDEV.loaded||LABDEV.busy||!run||(!force&&DUO.on))return;
 if(!force&&LABDEV.lastNightSol===sol)return;LABDEV.lastNightSol=sol;LABDEV.busy=true;
 try{
  const ready=LABDEV.drafts.filter(d=>d.status==="draft"&&(!DUO.on||!/^(postbox|sol-expansion)/i.test(d.id)));
  if(!ready.length){LABDEV.stagnant++;labdevLog(`Nacht S${sol}: keine reifen Entwürfe (${LABDEV.stagnant})`);return}
  const baseline=labdevSnapshot(),base=devWorldHash(baseline);let passed=0;
  for(const d of ready){
   const r=await labdevRunModule(d,"nightly",labdevCtx(),LD_LIMITS.ms);
   if(!r.ok){d.status="failed";d.error=r.error;labdevLog(`${d.id}: FEHLER ${String(r.error).slice(0,50)}`);continue}
   const errs=labdevContract(r.reg,r.result);
   if(errs.length){d.status="rejected";d.error=errs.slice(0,2).join("; ");labdevLog(`${d.id}: VERTRAG ${d.error}`);continue}
   const allowedOps=new Set(["addDecor","clearDecor","setTheme","paintTerrain","defineZone","removeZone","setNightMood","registerAsset","setModuleAsset"]);
   const output={...r.result,ops:(r.result.ops||[]).filter(o=>allowedOps.has(o.op))};
   const dry=devDryRun(output),vis=devVisualCheck(dry.world);
   const score=devProgress(dry.world,baseline);if(!dry.changed||dry.hash===base||score<2){d.status="stagnant";labdevLog(`${d.id}: kein substanzieller Fortschritt (Score ${score})`);continue}
   if(!vis.ok){d.status="rejected";d.error=`Grafik-Check variety=${vis.variety} avg=${vis.avg}`;labdevLog(`${d.id}: GRAFIK abgelehnt`);continue}
   d.status="ready";d.out=output;d.dry=dry;passed++;
  }
  const best=ready.filter(d=>d.status==="ready").sort((a,b)=>b.dry.changed-a.dry.changed)[0];
  if(best){await devActivate(best);LABDEV.stagnant=0}
  else{LABDEV.stagnant++;labdevLog(`Nacht S${sol}: 0/${ready.length} Entwürfe bestanden (${passed} geprüft)`);}
 }catch(e){LABDEV.error=String(e&&e.message||e);labdevLog("Nachtfehler: "+LABDEV.error)}
 finally{LABDEV.busy=false;labdevHud()}
}
async function devActivate(d){
 const snapshot=JSON.parse(JSON.stringify(labdevSnapshot())),before=devWorldHash(WORLD);
 (d.out.ops||[]).forEach(o=>devApplyOp(WORLD,devSanitizeOp(o)));
 worldPushToLayout();worldSyncModulesToM();
 syncTokens();bg();
 LABDEV.active.push({id:d.id,version:d.version,content:d.content,activatedSol:sol,hash:before,snapshot,draw:Array.isArray(d.out.draw)?d.out.draw:[]});
 LABDEV.history.unshift({sol,type:"deploy",id:d.id,version:d.version,diff:d.dry.changed,hash:d.dry.hash,visual:d.dry.world&&Object.keys(d.dry.world.zones||{}).length});
 LABDEV.drafts=LABDEV.drafts.filter(x=>x!==d);LABDEV.lastDeploy=sol;LABDEV.hash=d.dry.hash;LABDEV.layerDirty=true;
 (d.out.directives||[]).slice(0,3).forEach(t=>lg("LABOR",String(t).slice(0,140),1));
 (d.out.notes||[]).slice(0,3).forEach(t=>labdevLog(String(t).slice(0,90)));
 labdevDiff(`+${d.dry.changed} Ops · Areale ${WORLD.zones.length} · Dekor ${WORLD.decor.length}`);
 labdevToast(`Nacht-Deploy ${d.id} v${d.version} · +${d.dry.changed} · Hash ${d.dry.hash}`);
 labdevLog(`AKTIVIERT ${d.id} v${d.version} (${before} → ${d.dry.hash})`);
 await labdevPersist();await labdevReport(d);
}
function labdevDiff(t){const el=$("ldDiff");if(el)el.textContent=t}
async function labdevPersist(){
 if(location.protocol==="file:")return;
 const state={v:2,sol,seed,tokenVersion:"warm-colonial-1",worldHash:devWorldHash(WORLD),map:{w:W,h:H},active:LABDEV.active.map(a=>({id:a.id,version:a.version,activatedSol:a.activatedSol,hash:a.hash,draw:Array.isArray(a.draw)?a.draw.slice(0,LD_LIMITS.draw):[],snapshot:a.snapshot||null})),history:LABDEV.history.slice(0,40),lessons:LABDEV.lessons};
 try{await duoPost({name:"labdev_hy8_state.json",content:JSON.stringify(state,null,1),author:"LABDEV",task:"Experimentelle-Forschungsumgebung² Zustand",sol})}catch(e){labdevLog("Persistenz: "+e.message)}
}
async function labdevReport(d){
 if(location.protocol==="file:")return;
 const txt=`# Labdev-Report S${sol}\n\nModul: ${d.id} v${d.version}\nOps: ${d.dry.changed}\nWorld-Hash: ${before_hash(d)}\nGrafik: ${d.dry.world.zones.length} Areale, ${d.dry.world.modules.length} Module, ${d.dry.world.decor.length} Dekor\nEntwürfe heute: ${LABDEV.drafts.length}\n\n${(d.out.notes||[]).join("\n")}\n`;
 try{await duoPost({name:`labdev_hy8_report_S${sol}.md`,content:txt,author:"LABDEV",task:"Nacht-Report",sol})}catch(e){labdevLog("Report: "+e.message)}
}
function before_hash(d){return d&&d.dry&&d.dry.hash||"–"}
async function labdevRollback(){
 const last=LABDEV.active.pop();if(!last){labdevLog("Kein aktives Modul für Rollback");labdevToast("Rollback: nichts aktiv");return}
 if(last.snapshot){const w=last.snapshot;WORLD.modules=w.modules;WORLD.roads=w.roads;WORLD.networks=w.networks||[];WORLD.decor=w.decor;WORLD.zones=w.zones;WORLD.terrainPatches=w.terrainPatches;WORLD.theme=w.theme;
   if(w.assets){["buildings","props","tiles"].forEach(k=>{WORLD.assets[k]={};if(typeof worldRegisterProcedural==="function")Object.keys(w.assets[k]||{}).forEach(id=>{const r=w.assets[k][id];if(r)worldRegisterProcedural(Object.assign({},r,{kind:k}))})});WORLD.assets.styleGuide=w.assets.styleGuide||TOKENS;Object.keys(ASSET_CACHE).forEach(k=>delete ASSET_CACHE[k])}
  if(w.map){W=clamp(+w.map.w||80,80,160);H=clamp(+w.map.h||45,45,100);if(WORLD.map){WORLD.map.w=W;WORLD.map.h=H;WORLD.map.version=(WORLD.map.version|0)+1}if(LAYOUT&&LAYOUT.map){LAYOUT.map.w=W;LAYOUT.map.h=H}}
 }
 worldPushToLayout();worldSyncModulesToM();
 syncTokens();bg();LABDEV.layerDirty=true;LABDEV.hash=devWorldHash(WORLD);
 LABDEV.history.unshift({sol,type:"rollback",id:last.id,version:last.version,hash:LABDEV.hash});
 labdevToast(`Rollback ${last.id} v${last.version}`);labdevLog(`ROLLBACK ${last.id}`);await labdevPersist();
}
const PB_BRIDGED=new Set();
function postboxBridge(msgs){
 if(DUO.on||!LABDEV.on||!BAU)return 0;
 const src=Array.isArray(msgs)?msgs:(BAU.mailbox||[]);
 if(!src.length)return 0;
 if(LABDEV.drafts.some(d=>String(d.id).indexOf("postbox")===0))return 0;
 const items=src.filter(m=>!PB_BRIDGED.has(m.sol+"|"+m.text));
 if(!items.length)return 0;
 const m=items[items.length-1],t=String(m.text||"");
 let zone="Postkasten-Bezirk",mod="Neues Modul",col=TOKENS.accent,x=W-8,y=H-8,extra=[];
 if(/solar|energie|strom|photovoltaik/i.test(t)){zone="Solarbezirk";mod="Solaranlage";col="#e0ae4a";x=W-8;y=8}
 else if(/grün|pflanze|gewächs|farm|garten/i.test(t)){zone="Grünbezirk";mod="Gewächshaus";col="#8fa86b";x=W-8;y=Math.max(4,H-10)}
 else if(/beleucht|licht|wege|lamp/i.test(t)){zone="Lichtbezirk";mod="Laternenplatz";col=TOKENS.accent;x=W-8;y=Math.max(4,H-8);extra=[{op:"addDecor",type:"beacon",x:W-7,y:H-7,r:1,c:TOKENS.accent},{op:"addDecor",type:"beacon",x:W-5,y:H-7,r:1,c:TOKENS.accent}]}
 const n=LABDEV.history.filter(h=>String(h.id).indexOf("postbox")===0).length+1;
 const id="postbox"+n,zid="PB"+n,mid="pb"+n;
 const ops=[{op:"createDistrict",id:zid,n:zone,x:x,y:y,w:10,h:8,c:col,modules:[{op:"addModule",id:mid,n:mod,x:x+2,y:y+2,w:5,h:4,c:col}],roads:[]}].concat(extra);
 const code="register({id:"+JSON.stringify(id)+",version:\"1\",hooks:{nightly:nightly},panels:[]});\nfunction nightly(){return{ops:"+JSON.stringify(ops)+",notes:[\"RQ2/3: Postkasten-Anfrage aus S"+m.sol+" umgesetzt: "+t.slice(0,70)+"\"]}}";
 LABDEV.drafts.push({id:id,version:1,content:code,status:"draft",createdSol:sol});
 PB_BRIDGED.add(m.sol+"|"+m.text);
 labdevLog("Postkasten→LABDEV: Entwurf "+id+" aus Anfrage "+m.sol);
 labdevToast("Postkasten-Brücke: "+id+" bereit");
 return 1;
}
function labdevIngest(ans){
 if(!LABDEV.on||!ans)return;const {out=[]}=duoBlocks(ans)||{};
 const mods=out.filter(f=>/^labmod_[A-Za-z0-9_-]+\.js$/.test(f.name));mods.forEach(f=>{
  if(LABDEV.drafts.some(d=>d.content===f.content))return;
  LABDEV.drafts.push({id:f.name.replace(/^labmod_/,"").replace(/\.js$/,""),version:1,content:f.content,status:"draft",createdSol:sol});
  labdevLog(`Entwurf ${f.name} eingegangen (${f.content.length} Zeichen)`);
 });
 LABDEV.layerDirty=true;
}
async function labdevLoadDigest(){
 if(location.protocol==="file:")return;
 try{const r=await fetch(location.origin+"/duo_context_digest.json");if(r.ok){LABDEV.digest=await r.json();if(Array.isArray(LABDEV.digest.lessons))LABDEV.lessons=LABDEV.digest.lessons.slice(0,8)}}catch(e){labdevLog("Digest nicht geladen: "+e.message)}
}
async function labdevLoad(){
 if(location.protocol==="file:"){LABDEV.loaded=true;labdevLog("file:// – keine Persistenz; Modul-Evolution lokal");return}
 try{
  const r=await fetch(location.origin+"/duo/list"),j=await r.json(),all=j.files||[],names=all.filter(n=>/^labmod_[A-Za-z0-9_-]+(?:_v\d+)?\.js$/.test(n)),groups={};
  names.forEach(n=>{const m=n.match(/^(labmod_[A-Za-z0-9_-]+?)(?:_v(\d+))?\.js$/);if(!m)return;const id=m[1];(groups[id]||(groups[id]=[])).push({name:n,v:+(m[2]||1)})});
  for(const id in groups){
   const list=groups[id].sort((a,b)=>a.v-b.v),latest=list[list.length-1];
   const rr=await fetch(location.origin+"/duo_data/"+encodeURIComponent(latest.name));if(!rr.ok)continue;
   LABDEV.modules.push({id,version:latest.v,name:latest.name,content:await rr.text()});
  }
  if(all.indexOf("labdev_hy8_state.json")>=0){
   const states=all.filter(n=>/^labdev_hy8_state(?:_v(\d+))?\.json$/.test(n)).sort((a,b)=>{const av=+(a.match(/_v(\d+)/)||[0,0])[1],bv=+(b.match(/_v(\d+)/)||[0,0])[1];return av-bv});
   const sr=await fetch(location.origin+"/duo_data/"+encodeURIComponent(states[states.length-1]));
   if(sr.ok){const txt=await sr.text();if(txt.trim()){try{const st=JSON.parse(txt);LABDEV.history=Array.isArray(st.history)?st.history.slice(0,40):[];LABDEV.lessons=Array.isArray(st.lessons)?st.lessons:LABDEV.lessons;LABDEV.hash=st.worldHash||"";
      if(st.assets&&typeof worldRegisterProcedural==="function"){["buildings","props","tiles"].forEach(k=>{Object.keys(st.assets[k]||{}).forEach(id=>{const r=st.assets[k][id];if(r&&!WORLD.assets[k][id])worldRegisterProcedural(r)})});Object.keys(ASSET_CACHE).forEach(k=>delete ASSET_CACHE[k])}
      if(st.map&&st.map.w>W&&st.map.w<=160)W=st.map.w;if(st.map&&st.map.h>H&&st.map.h<=100)H=st.map.h;
     
    (Array.isArray(st.active)?st.active:[]).forEach(a=>{const m=LABDEV.modules.find(x=>x.id===a.id);if(m)LABDEV.active.push({id:a.id,version:a.version||m.version,content:m.content,activatedSol:a.activatedSol,hash:a.hash,snapshot:a.snapshot||null,draw:Array.isArray(a.draw)?a.draw:[]})});
   }catch(e){}}}
  }
  LABDEV.loaded=true;labdevLog(`Persistenz geladen: ${LABDEV.modules.length} Modul(e), ${LABDEV.active.length} aktiv, ${LABDEV.history.length} Einträge`);labdevHud();
 }catch(e){LABDEV.loaded=true;labdevLog("Laden fehlgeschlagen: "+e.message)}
}
function labdevContext(){
 if(!LABDEV.on)return"";
 const d=LABDEV.digest||{},heritage=(Array.isArray(d.lessons)&&d.lessons.length?d.lessons.slice(0,4):["Forschungserbe leer"]).join("; ");
 return `\n\nLABOR-DEV / SANDBOX²: Du MUSST in jedem EXECUTE-Durchgang ein Labormodul als Codeblock mit '# FILE: labmod_xyz.js' erzeugen; ohne Modul wird der Beitrag für die Experimentelle-Forschungsumgebung² verworfen. Vertrag: register({id,version,hooks:{nightly(ctx),daily(ctx)},panels:[]}); der Hook liefert {ops,directives,notes,draw}. Erlaubte Ops: ${LD_OPS.join(",")}. Neu: registerAsset{id,proc,kind,w,h,colors} erzeugt prozedurale Sprites (house|tree|fence|crop|path|rock|beacon) für Dekor und Welt-Assets. setModuleAsset{id,assetId} wählt für Gebäude einen registrierten Generator-Archetyp. Draw: ${LD_DRAW.join(",")}. Farben nur aus TOKENS (accent #e8a33d, warn #c86b3c, exe #8fa876, arc #7fa6c4, draft #c9bca8). Kein DOM/fetch/importScripts/WebSocket/DB. Stil: warme Kolonial-Sim, handwerklich, Fokus auf Bewohner und Alltag. FORSCHUNGSZWECK: Das Labor untersucht autonome Intelligenzen auf Mars – RQ1 Umweltbedingungen, RQ2 Ressourcenbeschaffung und Bauen, RQ3 Infrastrukturverwaltung, RQ4 Normen/Arbeitsteilung, RQ5 Selbstentwicklung. Jedes Modul muss eine dieser Fragen adressieren und in notes eine messbare Erwartung nennen. Das Modul wird tagsüber geprüft und nachts aktiviert.${typeof expansionToolsText==="function"?expansionToolsText():""}\nFORSCHUNGSERBE (Hypothesen, keine Fakten – prüfe am Weltzustand): ${heritage}`;
}
function labdevExport(){return{on:LABDEV.on,seed,tokenVersion:"warm-colonial-1",worldHash:devWorldHash(WORLD),assets:{buildings:Object.keys((WORLD.assets||{}).buildings||{}),props:Object.keys((WORLD.assets||{}).props||{})},drafts:LABDEV.drafts.map(d=>({id:d.id,version:d.version,status:d.status,createdSol:d.createdSol})),active:LABDEV.active.map(a=>({id:a.id,version:a.version,activatedSol:a.activatedSol,hash:a.hash})),history:LABDEV.history,lessons:LABDEV.lessons,digest:LABDEV.digest,hash:LABDEV.hash,log:LABDEV.log,stagnant:LABDEV.stagnant,draftsFull:LABDEV.drafts.map(d=>({...d})),modulesFull:(LABDEV.modules||[]).map(m=>({...m})),activeFull:LABDEV.active.map(a=>({...a}))}}
async function labdevPreview(){
 LABDEV.preview=!LABDEV.preview;LABDEV.layerDirty=true;
 if(LABDEV.preview)for(const d of LABDEV.drafts.filter(x=>x.status==="draft")){
  const r=await labdevRunModule(d,"daily",labdevCtx(),700);if(r.ok&&!labdevContract(r.reg,r.result).length)d.out=r.result;
 }
 labdevToast(LABDEV.preview?"Preview: Entwürfe als Geist":"Preview aus");labdevHud();
}
function devDraw(g,c){
 try{g.save();if(c.a!=null)g.globalAlpha=clamp(+c.a,0,1);
  switch(c.t){
   case "rect":g.fillStyle=devColor(c.c);g.fillRect((+c.x||0)*T,(+c.y||0)*T,clamp(+c.w||1,.2,40)*T,clamp(+c.h||1,.2,30)*T);break;
   case "circle":g.fillStyle=devColor(c.c);g.beginPath();g.arc((+c.x||0)*T,(+c.y||0)*T,clamp(+c.r||1,.2,12)*T,0,7);g.fill();break;
   case "line":g.strokeStyle=devColor(c.c);g.lineWidth=clamp(+c.w||1,1,6);g.beginPath();g.moveTo((+c.x1||0)*T,(+c.y1||0)*T);g.lineTo((+c.x2||0)*T,(+c.y2||0)*T);g.stroke();break;
   case "poly":{const p=Array.isArray(c.p)?c.p.slice(0,12):[];if(p.length>1){g.fillStyle=devColor(c.c);g.beginPath();p.forEach((v,i)=>{const x=(+v[0]||0)*T,y=(+v[1]||0)*T;i?g.lineTo(x,y):g.moveTo(x,y)});g.closePath();g.fill()}break}
   case "text":g.fillStyle=devColor(c.c);g.font="bold 12px sans-serif";g.fillText(String(c.s||"").slice(0,24),(+c.x||0)*T,(+c.y||0)*T);break;
   case "gradient":{const x=(+c.x||0)*T,y=(+c.y||0)*T,r=clamp(+c.r||3,.5,14)*T,gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,devColor(c.c1)+"bb");gr.addColorStop(1,devColor(c.c2)+"00");g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill();break}
   case "glow":{const x=(+c.x||0)*T,y=(+c.y||0)*T,r=clamp(+c.r||2,.5,10)*T,gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,"rgba(255,208,130,.45)");gr.addColorStop(1,"rgba(232,163,61,0)");g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill();break}
  }
  g.restore();
 }catch(e){}
}
function devBuildLayer(){
 LABDEV.layerDirty=false;const c=document.createElement("canvas");c.width=W*T;c.height=H*T;const g=c.getContext("2d");
 LABDEV.active.forEach(a=>(Array.isArray(a.draw)?a.draw:[]).slice(0,LD_LIMITS.draw).forEach(cmd=>devDraw(g,cmd)));
 if(LABDEV.preview){
  g.save();g.setLineDash([6,5]);g.globalAlpha=.45;g.strokeStyle=TOKENS.accent;g.fillStyle=TOKENS.draft;
  LABDEV.drafts.filter(d=>d.status==="draft").forEach(d=>{
   (Array.isArray(d.out&&d.out.ops)?d.out.ops:[]).forEach(o=>{const q=devSanitizeOp(o);if(!q||["addModule","defineZone","createDistrict","paintTerrain"].indexOf(q.op)<0)return;
    g.fillRect(q.x*T,q.y*T,(q.w||4)*T,(q.h||3)*T);g.strokeRect(q.x*T,q.y*T,(q.w||4)*T,(q.h||3)*T)});
  });
  g.restore();g.save();g.globalAlpha=.14;g.fillStyle=TOKENS.draft;g.font="bold 64px sans-serif";g.translate(W*T/2,H*T/2);g.rotate(-.18);g.fillText("ENTWURF",-165,0);g.restore();
 }
 LABDEV.layer=c;
}
function devLayer(g){
 if(!ISO.hints&&!LABDEV.preview)return;
 if(LABDEV.layerDirty||!LABDEV.layer||LABDEV.layer.width!==W*T||LABDEV.layer.height!==H*T)devBuildLayer();
 g.drawImage(LABDEV.layer,0,0);
}
function devNightLight(g){
 const h=hr();if(h<22&&h>=6)return;
 const mood=WORLD.nightMood||"warm";g.save();
 const gr=g.createLinearGradient(0,0,0,450);gr.addColorStop(0,"rgba(28,32,51,.50)");gr.addColorStop(1,"rgba(20,16,14,.46)");g.fillStyle=gr;g.fillRect(0,0,800,450);
 const lamps=[];Object.keys(M).forEach(k=>{const m=M[k];lamps.push([m.x+m.w/2,m.y+m.h*.75,22])});
 (WORLD.decor||[]).forEach(d=>{if(d.type==="panel"||d.assetId==="proc_beacon")lamps.push([d.x,d.y,13])});
 lamps.forEach((p,i)=>{const f=1+Math.sin(ANDROID.time*3+i)*.05,r=p[2]*f*(mood==="bright"?1.35:mood==="dark"?.7:1),x=p[0]*T,y=p[1]*T,rr=r*T/2;
  const rg=g.createRadialGradient(x,y,0,x,y,rr);rg.addColorStop(0,"rgba(255,208,130,.50)");rg.addColorStop(.45,"rgba(232,163,61,.17)");rg.addColorStop(1,"rgba(232,163,61,0)");
  g.fillStyle=rg;g.beginPath();g.arc(x,y,rr,0,7);g.fill();g.fillStyle="rgba(255,226,166,.85)";g.beginPath();g.arc(x,y,1.6,0,7);g.fill()});
 g.restore();
}
function labdevHud(){
 if(!$("ldOn"))return;
 $("ldOn").textContent=LABDEV.on?(location.protocol==="file:"?"an (lokal)":"an"):"aus";
 const h=hr(),phase=h>=22||h<6?"NACHT":h>=18?"DÄMMERUNG":"TAG";
 $("ldPhase").textContent=LABDEV.busy?"TEST / DEPLOY":phase;
 const drafts=LABDEV.drafts.filter(d=>d.status==="draft").length;
 $("ldCount").textContent=`${drafts} / ${LABDEV.active.length}`;
 $("ldLast").textContent=LABDEV.lastDeploy?`S${LABDEV.lastDeploy}`:"–";
 $("ldHash").textContent=LABDEV.hash||devWorldHash(WORLD);
 const map={tag:0,duemmerung:1,nacht:2,deploy:3},cur=h>=22||h<6?2:h>=18?1:0;
 document.querySelectorAll("#ldCycle i").forEach(el=>{const k=el.dataset.k;el.className=(k==="nacht"?"night":k==="deploy"?"deploy":"")+((map[k]===cur||LABDEV.busy&&k==="deploy")?" on":"")});
 $("ldV").textContent=LABDEV.on?`LAB ${LABDEV.active.length} · ${drafts} Draft`:"";
 $("ldDrafts").innerHTML=LABDEV.drafts.slice(0,4).map(d=>`<div>${esc(d.id)} v${d.version} · <b style="color:${d.status==="ready"?"var(--exe)":d.status==="draft"?"var(--a)":"var(--danger)"}">${esc(d.status)}</b>${d.error?" · "+esc(String(d.error).slice(0,34)):""}</div>`).join("")||'<div style="opacity:.6">keine LabDev-Entwürfe</div>';
 $("ldLog").innerHTML=LABDEV.log.slice(0,5).map(x=>`<div>S${x.sol} · ${esc(x.t.slice(0,90))}</div>`).join("")||'<div style="opacity:.6">–</div>';
}
function labdevInit(){LABDEV.on=false;LABDEV.loaded=true;syncTokens()}
/* MARs-Forschung: autonome Intelligenzen in der Marsumgebung messbar machen */
const RESEARCH={samples:[],findings:[],experiment:null,rq:"rq1"};
const RQ={rq1:{q:"Wie gehen Autonome mit Umweltbedingungen um?",m:["Staub","Moral","Gesundheit","Kolonisten"]},rq2:{q:"Wie beschaffen sie Ressourcen zum Bauen?",m:["O2","Wasser","Nahrung","Material","Module"]},rq3:{q:"Wie verwalten sie ihre Infrastruktur?",m:["Module","Straßen","Areale","Werkzeug"]},rq4:{q:"Wie entstehen Normen und Arbeitsteilung?",m:["Spezialisierung","Hilfen","Moral","Ungleichheit"]},rq5:{q:"Wie entwickelt sich die Experimentelle-Forschungsumgebung selbst?",m:["aktive Module","Areale","Welt-Hash","Entwürfe"]}};
function researchSample(){
 const ag=A||[],avg=k=>ag.length?ag.reduce((s,a)=>s+(+a[k]||0),0)/ag.length:0;
 const s={sol,exp:RESEARCH.experiment?RESEARCH.experiment.kind:null,env:{dust:dust?dust.f:0,power:pf||0},res:{o2:S.o2,wa:S.wa,fo:S.fo,ma:S.ma},agents:{n:ag.length,e:avg("e"),h:avg("h"),mo:avg("mo"),helps:ag.reduce((v,a)=>v+(+a.helps||0),0),spec:tf||0},infra:{modules:(WORLD.modules||[]).length,zones:(WORLD.zones||[]).length,roads:(WORLD.roads||[]).length,decor:(WORLD.decor||[]).length,tool:tf||0},labdev:{active:LABDEV.active.length,drafts:LABDEV.drafts.length,hash:LABDEV.hash}};
 RESEARCH.samples.push(s);if(RESEARCH.samples.length>400)RESEARCH.samples.shift();return s;
}
function researchEvaluate(){
 const s=RESEARCH.samples[RESEARCH.samples.length-1];if(!s)return;
 const f=RESEARCH.samples.find(x=>RESEARCH.experiment&&x.exp===RESEARCH.experiment.kind)||RESEARCH.samples[0]||s;
 const d=(a,b)=>((a-b)||0).toFixed(2),lines=[];
 if(RESEARCH.rq==="rq1")lines.push(`Staub ${s.env.dust.toFixed(2)} · Moral ${(s.agents.mo*100)|0}% · Gesundheit ${s.agents.h|0}% · ${s.agents.n} Kolonisten`,`Delta Moral ${d(s.agents.mo,f.agents.mo)} · Delta Gesundheit ${d(s.agents.h,f.agents.h)}`);
 if(RESEARCH.rq==="rq2")lines.push(`O2 ${(s.res.o2*100)|0}% · Wasser ${(s.res.wa*100)|0}% · Nahrung ${(s.res.fo*100)|0}% · Material ${(s.res.ma*100)|0}%`,`Module ${s.infra.modules} (Δ ${s.infra.modules-f.infra.modules}) · Strom ${s.env.power.toFixed(2)}`);
 if(RESEARCH.rq==="rq3")lines.push(`Module ${s.infra.modules} · Straßen ${s.infra.roads} · Areale ${s.infra.zones} · Dekor ${s.infra.decor}`,`Werkzeug-Abdeckung ${(s.infra.tool*100)|0}% · Labormodule aktiv ${s.labdev.active}`);
 if(RESEARCH.rq==="rq4")lines.push(`Spezialisierung ${(s.agents.spec*100)|0}% · Hilfen ${s.agents.helps} · Moral ${(s.agents.mo*100)|0}%`,`Arbeitsteilung ${s.agents.spec>f.agents.spec?"steigt":"fällt"} · Hilfe-Delta ${s.agents.helps-f.agents.helps}`);
 if(RESEARCH.rq==="rq5")lines.push(`Aktive Labormodule ${s.labdev.active} · Entwürfe ${s.labdev.drafts} · Areale ${s.infra.zones}`,`Welt-Hash ${s.labdev.hash} · Fläche ${W}×${H} Felder`);
 RESEARCH.findings.unshift({sol,baseSol:f.sol,q:RESEARCH.rq,exp:RESEARCH.experiment&&RESEARCH.experiment.kind,lines});RESEARCH.findings=RESEARCH.findings.slice(0,12);
}
const fullMeasuredSol=day=>day?.hours>=SOL/60-1e-6;
function researchScenario(k){
 if(!run||!HY9)return;
 if(k==="dust"&&!HY9.days.some(day=>day.sol===sol-1&&fullMeasuredSol(day))){
  lg("FORSCHUNG","Vor der Staubprobe einen vollständigen Referenz-Sol messen",1);return;
 }
 RESEARCH.experiment=k==="dust"
  ?{kind:k,sol,referenceSol:sol-1,trialSol:sol+1,recoverySol:sol+2}
  :{kind:k,sol,baseline:{power:pf,dust:dust.f}};
 if(k==="scarce"){S.o2*=.55;S.wa*=.6;S.fo*=.5;S.ma*=.6}
 if(k==="fail")Mission.applyFault(HY9,simMin,"process",1,3);
 lg("FORSCHUNG",`Experiment ${k} ab S${sol} gestartet`,1);researchSample();researchEvaluate();researchHud();
}
function researchHud(){
 const q=$("rqQ"),m=$("rqMetrics"),f=$("rqFind");if(!q||!m||!f)return;
 q.textContent=RQ[RESEARCH.rq].q;const s=RESEARCH.samples[RESEARCH.samples.length-1];
 m.innerHTML=s?`S${s.sol} · Staub ${s.env.dust.toFixed(2)} · Moral ${(s.agents.mo*100)|0}% · Module ${s.infra.modules} · Areale ${s.infra.zones} · Samples ${RESEARCH.samples.length}`:"noch keine Samples";
 f.innerHTML=RESEARCH.findings.slice(0,3).map(x=>`<div style="color:var(--a)">S${x.sol} ${x.exp||("vs S"+x.baseSol)}</div>${x.lines.map(esc).join("<br>")}`).join("")||"Szenario wählen und messen";
 const status=$("hy8Flight");
 status.textContent=HY8.flight?`Erdflug ${HY8.flight.id} · ${HY8.flight.reason==="emergency"?"Notfall":"Forschung"} · Ankunft S${HY8.flight.arrivalSol}`:Object.values(HY8.modules).some(m=>m.status==="arrived")?"Forschungsmodul wartet am Landepad":"Kein offener Erdflug";
  const raw=$("rqRaw");if(raw)raw.innerHTML=((EXPANSION.log||[]).slice(0,4).map(x=>`S${x.sol} ${esc(x.t)}`).join("<br>")||"–")+(EXPANSION.lastError?`<br><span style="color:var(--danger)">${esc(EXPANSION.lastError)}</span>`:"");
}
function researchExport(){
 const blob=new Blob([JSON.stringify({questions:RQ,samples:RESEARCH.samples,findings:RESEARCH.findings,digest:LABDEV.digest,seed,tokens:TOKENS},null,1)],{type:"application/json"});
 const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=`ares1_forschung_S${sol}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
$("rqSel").onchange=e=>{RESEARCH.rq=e.target.value;researchEvaluate();researchHud()};
$("rqDust").onclick=()=>researchScenario("dust");
$("rqScarce").onclick=()=>researchScenario("scarce");
$("rqFail").onclick=()=>researchScenario("fail");
$("rqExport").onclick=researchExport;
/* ===== Welt-Persistenz: Export/Import + Snapshot beim Schliessen der HTML =====
   Ziel: eine laufende Kolonie ueber das Schliessen des Tabs hinaus fortfuehren.
   Format "ares1-world" v2 ist vollstaendig; aeltere JSON-Exporte (v1) bleiben lesbar. */
const HY8_LOGISTICS={flightSols:205,confirmationSols:3,arrivalReserveSols:10};
const PROTOTYPE_ASSEMBLY_KG=20;
let hy8RunSerial=0;
function freshHY8(){
 return {runId:"hy10-"+Date.now().toString(36)+"-"+(++hy8RunSerial),events:[],questions:{},
  powerDemand:0,unserved:0,powerMinutes:0,powerDisrupted:false,powerDeficit:0,clearPowerSols:0,
  stock:null,trend:{},decline:{},blocked:{},lastBuild:{},ration:1,flight:null,cargoCandidate:null,serial:0,modules:{}};
}
let HY8=freshHY8();
function hy8Event(type,data){
 HY8.events.push({sol,simMin,type,...data});
}
function hy8ClosePower(){
 const deficit=HY8.powerDemand?HY8.unserved/HY8.powerDemand:0;
 const valid=HY8.powerMinutes>=SOL*.9&&!HY8.powerDisrupted;
 HY8.clearPowerSols=valid&&deficit>=.10?HY8.clearPowerSols+1:0;
 HY8.powerDeficit=deficit;
 hy8Event("power_day",{demand:HY8.powerDemand/60,unserved:HY8.unserved/60,valid,deficit});
 HY8.powerMinutes=HY8.powerDemand=HY8.unserved=0;HY8.powerDisrupted=false;
}
function hy8SiteFingerprint(){
 return JSON.stringify([W,H,HY7.occupied(WORLD),LAYOUT.modules.find(m=>m.id==="hab")?.id]);
}
function hy8BuildBlock(id){
 if(id!=="solar")return "Diesen Modultyp muss ein eigener Forschungsnachweis freigeben";
 if(INO.registry.filter(item=>item.type==="solar"&&item.source==="duo").length>=3)return "Kontingent von drei lokalen Solarprojekten ausgeschöpft";
 if((HY8.lastBuild[id]??-Infinity)>sol-4)return "Wirkung des letzten Ausbaus wird gemessen";
 if(HY8.blocked[id]===hy8SiteFingerprint())return "Baufläche und Anschluss seit Ablehnung unverändert";
 if(S.ma<COL.builds[id][4]+30)return "Baukosten plus 30 kg Wartungsreserve fehlen";
 if(HY9.isolation)return "Segment ist isoliert";
 if(HY8.clearPowerSols<3||dust.f<1||M.sol.down||Object.values(HY9.faults).some(Boolean))return "Drei vollständige, störungsfreie Sols mit mindestens 10 % Stromdefizit erforderlich";
 if(!LAYOUT.modules.some(m=>m.id==="hab"))return "Habitatanschluss fehlt";
 return "";
}
function stageNeedsOptions(job){return job.stage===0}
function hy8Dispatch(reason,cargo,evidence){
 if(HY8.flight)return {ok:false,reason:"Landepad hat bereits einen Flug eingeplant"};
 const flight={id:"earth-"+(++HY8.serial),reason,cargo,evidence,launchSol:sol,arrivalSol:sol+HY8_LOGISTICS.flightSols};
 HY8.flight=flight;
 Mission.event(HY9,simMin,"shuttle_launch",flight);
 hy8Event("shuttle_launch",{...flight});
 lg("SHUTTLE",`Erdflug ${flight.id} gestartet · ${reason} · Ankunft S${flight.arrivalSol}.`,1);
 return {ok:true,flight};
}
function hy8Logistics(){
 const keys=["o2","wa","fo"],cfg=HY8_LOGISTICS;
 const deficits=[];
 for(const resource of keys){
  const level=S[resource]/cap(resource);
  const previousLoss=HY8.trend[resource]||0;
  const observed=HY8.stock?HY8.stock[resource]-S[resource]:0;
  const loss=S[resource]<=0&&previousLoss>0?Math.max(observed,previousLoss):observed;
  HY8.decline[resource]=loss>cap(resource)*.002?1+(HY8.decline[resource]||0):0;
  HY8.trend[resource]=loss;
  const days=loss>0?S[resource]/loss:null;
  if(days!==null&&days<=cfg.flightSols+cfg.arrivalReserveSols&&
     HY8.decline[resource]>=cfg.confirmationSols&&level<=.35){
   deficits.push({resource,level,netLoss:loss,days,localMeasure:resource==="o2"?"ISRU und Reparatur":"Rationierung und lokale Produktion"});
  }
 }
 hy8Event("supply_day",{stock:Object.fromEntries(keys.map(k=>[k,S[k]])),netLoss:{...HY8.trend},deficits});
 const ration=keys.slice(1).some(k=>S[k]/cap(k)<=.2&&(HY8.trend[k]>0||S[k]<=0))?.8:1;
 if(ration!==HY8.ration){HY8.ration=ration;hy8Event("emergency_ration",{ration});lg("RAT",`Notration für Wasser und Nahrung: ${ration*100}%.`,1)}
 const flight=HY8.flight;
 if(flight&&sol>=flight.arrivalSol){
  const delivered={};
  if(flight.reason==="emergency")for(const [k,v] of Object.entries(flight.cargo))delivered[k]=flow("pad",k,v);
  else {
   const module=HY8.modules[flight.cargo.module];
   module.status="arrived";module.assemblyKitKg=flight.cargo.assemblyKitKg;
   delivered.module=flight.cargo.module;delivered.assemblyKitKg=module.assemblyKitKg;
  }
  Mission.event(HY9,simMin,"shuttle_arrival",{id:flight.id,reason:flight.reason,delivered});
  hy8Event("shuttle_arrival",{id:flight.id,reason:flight.reason,delivered});
  lg("SHUTTLE",`Erdflug ${flight.id} gelandet · ${flight.reason}.`,1);
  HY8.flight=null;
 }
 if(HY9.cargo?.reason==="emergency"&&!deficits.length){
  Mission.cancelCargo(HY9,simMin,"supply_recovered");HY8.cargoCandidate=null;
 }
 if(!HY8.flight&&!HY9.cargo&&!HY9.earthCargoUsed&&deficits.length){
  const cargo=Object.fromEntries(deficits.map(d=>[d.resource,Math.min(cap(d.resource),Math.max(cap(d.resource)*.25,d.netLoss*10))]));
  hy9RequestCargo("emergency",cargo,deficits);
  for(const d of deficits)if(d.days<cfg.flightSols)lg("VERSORGUNG",`${RL[d.resource]} voraussichtlich vor Ankunft erschöpft.`,1);
 }
 HY8.stock=Object.fromEntries(keys.map(k=>[k,S[k]]));
}
function hy9RequestCargo(reason,cargo,evidence){
 if(HY8.flight)return {ok:false,reason:"Landepad ist bereits reserviert"};
 const key=reason==="research"?cargo.module:"supplies-"+(HY8.serial+1);
 if(!Mission.cargoAuthorized(HY9,simMin,reason,key,HY9.seq+1))return {ok:false,reason:"Offene oder ausgeschöpfte Frachtfreigabe"};
 HY8.cargoCandidate={key,reason,cargo,evidence};
 return {ok:true};
}
function hy9PumpCargo(){
 const candidate=HY8.cargoCandidate,approval=HY9.cargo;
 if(!candidate||!approval)return;
 const eligible=candidate.key===approval.key&&candidate.reason===approval.reason&&!HY8.flight&&(candidate.reason==="research"?
    HY8.modules[candidate.cargo.module]?.status==="awaiting_earth":
    Object.keys(candidate.cargo).some(k=>S[k]/cap(k)<=.35&&(HY8.decline[k]||0)>=HY8_LOGISTICS.confirmationSols));
 if(Mission.dispatchCargo(HY9,simMin,eligible)){
  hy8Dispatch(candidate.reason,candidate.cargo,candidate.evidence);
  if(candidate.reason==="research")HY8.modules[candidate.cargo.module].status="in_transit";
 }
 if(!HY9.cargo){
  if(candidate.reason==="research"&&!eligible)delete HY8.modules[candidate.cargo.module];
  HY8.cargoCandidate=null;
 }
}
function hy8ApproveModule(){
 const id="dust-solar-prototype-v1",experiment=RESEARCH.experiment;
 if(HY8.modules[id])return {ok:false,reason:"Diese Modulversion ist bereits registriert"};
 if(experiment?.kind!=="dust")return {ok:false,reason:"Zuerst ein Staubexperiment durchführen"};
 const {sol:start,referenceSol,trialSol,recoverySol}=experiment;
 const reference=HY9.days.find(d=>d.sol===referenceSol);
 const trial=HY9.days.find(d=>d.sol===trialSol);
 const recovery=HY9.days.find(d=>d.sol===recoverySol);
 if(![reference,trial,recovery].every(fullMeasuredSol)||reference.elapsedKWh.solar<=0||
    trial.elapsedKWh.solar>.7*reference.elapsedKWh.solar||recovery.elapsedKWh.solar<.8*reference.elapsedKWh.solar){
  return {ok:false,reason:"Ein Referenz-Sol, ein vollständiger Staub-Sol und ein Erholungs-Sol mit gemessener PV-Energie sind erforderlich"};
 }
 const ratio=trial.elapsedKWh.solar/reference.elapsedKWh.solar;
 const configuredDust=.35;
 if(Math.abs(ratio-configuredDust)>.1)return {ok:false,reason:"Staubprobe enthält weitere Solarstörungen"};
 const test={baseline:reference.elapsedKWh.solar,trial:trial.elapsedKWh.solar,recovery:recovery.elapsedKWh.solar,
    modeledPeakKwAtTrial:15*configuredDust,criterionKw:5,passed:true};
 const evidence={experiment:start,hypothesis:"Solarprototyp liefert in der simulierten Staubprobe mindestens 5 kW Spitze",test,factory:"Erde"};
 const result=hy9RequestCargo("research",{module:id,assemblyKitKg:PROTOTYPE_ASSEMBLY_KG},evidence);
 if(result.ok){HY8.modules[id]={status:"awaiting_earth",evidence};hy8Event("research_approved",{id,evidence})}
 return result;
}
function hy8InstallModule(){
 const id="dust-solar-prototype-v1",item=HY8.modules[id];
 if(item?.status!=="arrived")return {ok:false,reason:"Kein gelandetes Forschungsmodul vorhanden"};
 if(item.assemblyKitKg!==PROTOTYPE_ASSEMBLY_KG)return {ok:false,reason:"Montagesatz fehlt in der Fracht"};
 if(HY9.isolation)return {ok:false,reason:"Segment ist isoliert"};
 const [,sprite,w,h]=COL.builds.solar,hub=LAYOUT.modules.find(m=>m.id==="hab");
 const site=hub&&COL.findSite(w,h,W,H,HY7.occupied(WORLD),hub);
 if(!site)return {ok:false,reason:"Kein anschließbarer Bauplatz"};
 const built=worldApi.upsert_module({id,n:"Solarprototyp",...site,c:BT.solar.c,generatorType:sprite,tier:1});
 if(!built.ok)return {ok:false,reason:built.err};
 INO.registry.push({id,type:"solar",name:"Solarprototyp",openedSol:sol,source:"research"});
 INO.known.add(id);refreshEconomy();item.status="installed";item.assemblyKitKg=0;
 HY8.lastBuild.solar=sol;
 hy8Event("research_installed",{id,site,assemblyKitKg:PROTOTYPE_ASSEMBLY_KG});
 return {ok:true};
}

$("hy8Approve").onclick=()=>{const r=hy8ApproveModule();researchHud();$("hy8Result").textContent=r.ok?"Frachtantrag unterwegs":r.reason};
$("hy8Install").onclick=()=>{const r=hy8InstallModule();researchHud();$("hy8Result").textContent=r.ok?"Prototyp in Betrieb":r.reason};
const WORLD_KEY="ares1.world.hy10",LEGACY_WORLD_KEY=["ares1.world.hy9","ares1.world.hy8","ares1.world.hy7","ares1.world.v2"].find(key=>localStorage.getItem(key))||"ares1.world.hy9";
let worldBooted=false;
function worldExport(){
 const pair=c=>c?{a:c.a&&c.a.id,b:c.b&&c.b.id,st:+(c.st)||0,t:+(c.t)||0,nx:+(c.nx)||0,turn:c.turn,wait:+(c.wait)||0,last:c.last||null,dl:+(c.dl)||0,n:+(c.n)||0}:null;
 const bau=BAU?Object.assign({},BAU):null;if(bau){delete bau.cache;delete bau.cachedVersion}
 return{
  format:"ares1-world",version:3,app:"ares1_labor_hy10",exportedAt:new Date().toISOString(),
  seed,sol,simMin,clock:clock(),directive:dir,policy:pol,resources:S,treasury:treas,deceased:dead,extinct:!!ext,
  layout:LAYOUT,power:pf,dust,scar,rr,intAcc,coherence:lc?lcn/lc:1,
  counters:{tf,coop,ints,evs,solW,medW,padW,lc,lcn},ids,
  moduleOutages:Object.fromEntries(Object.keys(M).filter(k=>M[k].down).map(k=>[k,M[k].down])),
  builder:bau,commissioner:INO?{known:[...(INO.known||[])],registry:INO.registry,queue:INO.queue,status:INO.status}:null,
  toolmaster:TOOL?{status:TOOL.status,mailbox:TOOL.mailbox,jobs:TOOL.jobs,registry:TOOL.registry,logs:TOOL.logs,lastReq:TOOL.lastReq}:null,
  economy:econ,hy8:HY8,mission:HY9,rng:rnd.state(),duo:{dialogVersion:2,on:DUO.on,models:DUO.models,work:DUO.work,history:DUO.hist,bonus:DUO.bonus,bonusSol:DUO.bonusSol,deliveryCount:DUO.deliveryCount},
  god:{energy:GOD.energy,stability:GOD.stability,discoveries:GOD.discoveries,pending:GOD.pending},
  android:{time:ANDROID.time},iso:{version:2,viewTileWidth:ISO.viewTileWidth,centerX:ISO.centerX,centerY:ISO.centerY,fit:ISO.fit},
  agents:A.map(a=>Object.assign({},a,{cv:pair(a.cv)})),
  events:evl,series,tokens:TOKENS,
  world:{zones:WORLD.zones,terrainPatches:WORLD.terrainPatches,styleGuide:WORLD.assets.styleGuide,map:{...WORLD.map,w:W,h:H}},
  labdev:labdevExport(),
  research:{samples:RESEARCH.samples,findings:RESEARCH.findings,experiment:RESEARCH.experiment,rq:RESEARCH.rq},
  expansion:{needs:EXPANSION.needs,log:EXPANSION.log,lastError:EXPANSION.lastError,pending:EXPANSION.pending},
  pbBridged:[...PB_BRIDGED]
 }
}
function worldValidate(d){
 if(!d||typeof d!=="object")throw new Error("keine JSON-Welt");
 if(d.format&&d.format!=="ares1-world")throw new Error("falsches Format: "+d.format);
 const v=+(d.version||1);if(!(Number.isInteger(v)&&v>=1&&v<=3))throw new Error("Version "+v+" nicht unterstuetzt");
 if(!Array.isArray(d.agents)||(!d.agents.length&&!d.extinct)||d.agents.length>2000)throw new Error("Agenten fehlen oder unplausibel");
 if(!d.resources||!["o2","wa","fo","ma"].every(k=>Number.isFinite(+d.resources[k])))throw new Error("Ressourcen unvollstaendig");
 if(!Number.isFinite(+d.seed))throw new Error("Seed fehlt");
 return Object.assign({},d,{version:v});
}
function worldTimeFromExport(d){
 if(Number.isFinite(+d.simMin))return d.version===3?+d.simMin:(+d.simMin)*SOL/1477;
 const m=String(d.clock||d.simClock||"00:00").split(":").map(Number),h=m[0]||0,mi=m[1]||0;
 return (Math.max(1,+d.sol||1)-1)*SOL+(h+mi/60)/24*SOL;
}
function worldRenderLogs(){
 const raw=$("log"),comm=$("comm"),ev=$("evlog");
 [raw,comm,ev].forEach(el=>{if(el)el.innerHTML=""});
 evl.forEach(e=>{
  const h=`<span class="mono">${esc(e.Zeitstempel||"")}</span> ${e.Kategorie==="Ereignis"?"<b>":""}${esc(e.Akteur||"")}${e.Kategorie==="Ereignis"?"</b>":""}: ${esc(e.Inhalt||"")}`;
  const add=(el,n)=>{if(!el)return;const p=document.createElement("p");p.innerHTML=h;el.prepend(p);while(el.children.length>n)el.lastChild.remove()};
  add(raw,40);add(e.Kategorie==="Ereignis"?ev:comm,120);
 });
}
function duoRestore(q){
 DUO.on=Number(!!q.on);
 $("duoOn").checked=!!DUO.on;
 const models=duoModels();
 DUO.models={A:duoTag(q.models?.A)||models.A,B:duoTag(q.models?.B)||models.B};
 $("duoModelA").value=DUO.models.A;
 $("duoModelB").value=DUO.models.B;
 const valid=m=>m&&["A","B"].includes(m.k)&&typeof m.t==="string";
 DUO.hist=Array.isArray(q.history)?q.history.filter(valid).slice(-60):[];
 DUO.log=DUO.hist.slice(-8).reverse();
 if(q.dialogVersion!==2)return;
 const choices={audit:["layout","stocks"],resident:["tools"],research:["power","crops"],build:Object.keys(COL.builds)};
 const validOption=(o,task)=>o&&Object.hasOwn(choices,task)&&typeof o.label==="string"&&
  (choices[task].includes(o.id)||(task==="resident"&&o.id==="tool-"+o.target&&Number.isInteger(o.target)));
 const validJob=j=>j&&/^duo-\d+$/.test(j.id)&&Number.isInteger(j.createdSol)&&Number.isInteger(j.stage)&&j.stage>=0&&j.stage<=4&&
  (j.kind==="free"||Object.hasOwn(choices,j.kind))&&Array.isArray(j.dialog)&&Array.isArray(j.options)&&
  j.options.every(o=>validOption(o,j.kind==="free"?o?.task:j.kind))&&
  (j.stage===0||j.outcome==="abgebrochen"||j.options.some(o=>o.id===j.choice))&&
  (j.stage!==3||j.receipt&&(duoTask(j)==="build"?j.receipt.type==="build"&&j.receipt.id===j.id+"-bau":
   ["tool","research","measure"].includes(j.receipt.type)));
 const jobs=Array.isArray(q.work?.jobs)?q.work.jobs.filter(validJob).slice(-40).map(j=>({...j,retryAt:0,retries:0})):[];
 DUO.work={jobs,serial:Math.max(0,+q.work?.serial||0,...jobs.map(j=>+j.id.slice(4))),assignedSol:+q.work?.assignedSol||0};
 DUO.bonus=Math.max(0,+q.bonus||0);
 DUO.bonusSol=Math.max(0,+q.bonusSol||0);
 DUO.deliveryCount=Math.max(0,+q.deliveryCount||0);
}
function worldImport(input){
 const d=worldValidate(input), minute=worldTimeFromExport(d),shift=d.version<3&&Number.isFinite(+d.simMin)?minute-d.simMin:0;
 if(d.version===3&&!d.mission)throw new Error("HY9-Missionsprotokoll fehlt");
 const designCrew=Math.max(d.agents.length,Math.floor(+d.economy?.startCrew||0),6);
 const mission=Mission.restore(d.mission||null,+d.seed,designCrew,minute);
 if(d.version===3){
  const candidate=d.hy8?.cargoCandidate;
  if(Boolean(candidate)!==Boolean(mission.cargo)||candidate&&(candidate.key!==mission.cargo.key||candidate.reason!==mission.cargo.reason))throw new Error("Frachtantrag stimmt nicht mit der Freigabe überein");
  if(d.hy8?.flight&&!["research","emergency"].includes(d.hy8.flight.reason))throw new Error("Fluggrund ungültig");
 }
 pause=1;resetGlobals();pause=1;
 if(typeof duoReset==="function")duoReset();
 seed=+d.seed;rnd=mul(seed);ids=Number.isFinite(+d.ids)?+d.ids:d.agents.length;
 evl=Array.isArray(d.events)?d.events.slice(-5000):[];ext=!!d.extinct;dead=+d.deceased||0;
 A=d.agents.map(src=>{
  const a=Object.assign({},src,{cv:null});
  if(shift){a.nx=(+a.nx||0)+shift;a.lu=(+a.lu||0)+shift;if(a.P?.t)a.P={...a.P,t:Object.fromEntries(Object.entries(a.P.t).map(([k,v])=>[k,(+v||0)+shift]))}}
  return a;
 });
 const byId=new Map(A.map(a=>[a.id,a])),pairs=new Map();
 A.forEach((a,i)=>{const c=d.agents[i].cv;if(!c||c.a==null||c.b==null)return;
  const key=[c.a,c.b].sort((x,y)=>x-y).join(":");let s=pairs.get(key);
  if(!s){const p=byId.get(c.a),q=byId.get(c.b);if(!p||!q)return;
   s={a:p,b:q,st:+(c.st)||0,t:+(c.t)||0,nx:(+c.nx||0)+shift,turn:c.turn,wait:0,last:c.last||null,dl:(+c.dl||0)+shift,n:+(c.n)||0};pairs.set(key,s)}
  a.cv=s;
 });
 S={};for(const k in N)S[k]=+d.resources[k];S.kn=+(d.resources.kn)||0;
 pol=Object.assign({ration:1,sci:.3,tax:15},d.policy||{});
 dust=Object.assign({f:1,until:0},d.dust||{});scar=Object.assign({k:"smith",v:0},d.scar||{});
 HY9=mission;simMin=minute;sol=Math.max(1,+d.sol||1);pf=clamp(+d.power||0,0,2);hy10Reset("Weltimport");
 dir=String(d.directive||"");treas=+d.treasury||0;rr=+d.rr||0;intAcc=+d.intAcc||0;
 series=Array.isArray(d.series)?d.series.slice(-800):[];bub=[];sel=null;last=0;
 const c=d.counters||{};tf=Number.isFinite(+c.tf)?+c.tf:A.filter(a=>a.inv&&a.inv.tk===a.role&&a.inv.t>15).length/A.length;
 coop=+c.coop||0;ints=+c.ints||0;evs=+c.evs||0;solW=Number.isFinite(+c.solW)?+c.solW:A.length*.09;medW=Number.isFinite(+c.medW)?+c.medW:1;padW=+c.padW||0;lc=+c.lc||0;lcn=+c.lcn||0;
 Object.keys(M).forEach(k=>M[k].down=0);(d.modulesDown||[]).forEach(k=>{if(M[k])M[k].down=1});
 for(const [k,until] of Object.entries(d.moduleOutages||{}))if(M[k]&&Number.isInteger(until)&&until>=sol)M[k].down=until;
 LAYOUT=d.layout&&Array.isArray(d.layout.modules)?JSON.parse(JSON.stringify(d.layout)):defaultLayout();
 W=clamp(Math.ceil(+d.world?.map?.w||BASE_W),BASE_W,160);
 H=clamp(Math.ceil(+d.world?.map?.h||BASE_H),BASE_H,100);
 WORLD.zones=structuredClone(d.world?.zones||LAYOUT.zones||[]);
 WORLD.terrainPatches=structuredClone(d.world?.terrainPatches||LAYOUT.terrainPatches||[]);
 LAYOUT.zones=structuredClone(WORLD.zones);
 LAYOUT.terrainPatches=structuredClone(WORLD.terrainPatches);
 worldPullFromLayout();
 if(d.tokens)Object.assign(TOKENS,d.tokens);
 syncTokens();
 BAU=Object.assign({status:"idle",mailbox:[],wait:[],history:[],draft:null,draftVersion:0,cachedVersion:0,activeVersion:1,deployedSol:0,lastPost:{},lastOps:0,note:""},d.builder||{},{cache:null});
 BAU.draft=null;BAU.status="idle";
 INO=Object.assign({known:new Set(Object.keys(M)),registry:[],queue:[],status:"idle"},d.commissioner||{});
 INO.known=new Set([...Object.keys(M),...(Array.isArray(d.commissioner&&d.commissioner.known)?d.commissioner.known:[])]);
 TOOL=Object.assign({status:"idle",mailbox:[],jobs:[],registry:{},logs:[],lastReq:{}},d.toolmaster||{});
 BAU.mailbox=BAU.mailbox.filter(duoHumanPost);
 BAU.history=BAU.history.filter(duoHumanPost);
 TOOL.mailbox=TOOL.mailbox.filter(duoHumanPost);
 if(d.duo)duoRestore(d.duo);
 HY8={...freshHY8(),...d.hy8};
 if(d.version<3){
  HY8.flight=null;HY8.cargoCandidate=null;
  HY8.modules=Object.fromEntries(Object.entries(HY8.modules).filter(([,item])=>["arrived","installed"].includes(item?.status)));
  for(const job of DUO.work.jobs)if(job.stage<4&&!job.result){job.stage=4;job.result={ok:false,reason:"Auftrag endete beim Wechsel zu HY9"}}
  Mission.event(HY9,minute,"snapshot_migrated",{version:d.version,stagedStocks:"HY9 scenario initial inventory",physicalHistory:"unavailable"});
 }
 if(Number.isInteger(d.rng))rnd=mul(d.rng);
 TOOL.jobs=[];TOOL.status="idle";
 if(d.hy8)TOOL.mailbox=d.toolmaster?.mailbox||[];
 if(!d.hy8){BAU.wait=(BAU.wait||[]).filter(duoHumanPost);for(const j of DUO.work.jobs){if(j.stage<4){j.stage=4;j.result={ok:false,reason:"HY7-Auftrag endet beim Versionswechsel"};hy8Event("duo_closed",{id:j.id,result:j.result})}}DUO.deliveryCount=0}
 freshEconomy(d.economy);
 if(d.god){GOD.energy=Number.isFinite(+d.god.energy)?+d.god.energy:GOD.maxEnergy;GOD.stability=Number.isFinite(+d.god.stability)?+d.god.stability:100;
  GOD.discoveries=Array.isArray(d.god.discoveries)?d.god.discoveries:[];GOD.pending=[]}
 if(d.android)ANDROID.time=+d.android.time||0;
 const camera=d.iso;
 ISO.fit=true;ISO.drag=null;ISO.motion=new WeakMap();
 if(camera?.version===2&&camera.fit===false&&
    [camera.centerX,camera.centerY,camera.viewTileWidth].every(Number.isFinite)){
  ISO.fit=false;ISO.centerX=camera.centerX;ISO.centerY=camera.centerY;
  ISO.viewTileWidth=clamp(camera.viewTileWidth,1,224);
 }
 PB_BRIDGED.clear();(d.pbBridged||[]).forEach(id=>PB_BRIDGED.add(id));
 RESEARCH.samples=Array.isArray(d.research&&d.research.samples)?d.research.samples.slice(-400):[];
 RESEARCH.findings=Array.isArray(d.research&&d.research.findings)?d.research.findings:[];
 RESEARCH.experiment=(d.research&&d.research.experiment)||null;RESEARCH.rq=(d.research&&d.research.rq)||"rq1";
 if(d.expansion){EXPANSION.needs=d.expansion.needs||null;EXPANSION.log=Array.isArray(d.expansion.log)?d.expansion.log.slice(-40):[];EXPANSION.lastError=d.expansion.lastError||""}
 EXPANSION.pending=[];labdevInit();
 LABDEV.layerDirty=true;
 if(!worldBooted){labdevInit(true);worldBooted=true}
 worldSyncModulesToM();bg();makeSpecialistSprites();
 $("dir").textContent="Direktive: "+dir;$("setup").style.display="none";
 worldRenderLogs();hud();draw();if(typeof researchHud==="function")researchHud();
 if(typeof expansionRefresh==="function")expansionRefresh(true);
 lg("IMPORT",`Welt S${sol} (Seed ${seed}, ${A.length} Kolonisten) geladen – pausiert.`,1);
 run=1;pause=1;$("pz").textContent="Weiter";
 return{ok:true,sol,agents:A.length,events:evl.length};
}
function worldSaveLocal(quiet){
 if(!A||!A.length)return false;
 try{const d=worldExport();d.events=d.events.slice(-600);d.series=d.series.slice(-600);
  d.research=Object.assign({},d.research,{samples:(d.research.samples||[]).slice(-120)});
  localStorage.setItem(WORLD_KEY,JSON.stringify(d));worldSaveLocal.at=Date.now();return true}
 catch(e){if(!quiet)labdevToast("Snapshot fehlgeschlagen: "+(e&&e.message||e));return false}
}
function worldLocalInfo(key=WORLD_KEY){try{const raw=localStorage.getItem(key);if(!raw)return null;const d=JSON.parse(raw);
 return{sol:d.sol,seed:d.seed,agents:(d.agents||[]).length,exportedAt:d.exportedAt,bytes:raw.length}}catch(e){return null}}
function worldLoadLocal(key=WORLD_KEY){try{const raw=localStorage.getItem(key);if(!raw)return{ok:false,error:"kein Snapshot vorhanden"};return worldImport(JSON.parse(raw))}catch(e){return{ok:false,error:String(e&&e.message||e)}}}
function worldClearLocal(){try{localStorage.removeItem(WORLD_KEY);return true}catch(e){return false}}
function worldSetupRestore(){
 const current=worldLocalInfo(),legacy=worldLocalInfo(LEGACY_WORLD_KEY);
 $("restore").hidden=!current&&!legacy;
 $("restoreLoad").hidden=$("restoreDrop").hidden=!current;
 $("restoreLegacy").hidden=!legacy;
 const legacyLabel=LEGACY_WORLD_KEY.split(".").at(-1).replace("v2","hy6").toUpperCase();
 const lines=[["HY10",current],[legacyLabel,legacy]].filter(([,i])=>i).map(([generation,i])=>
  generation+" · Sol "+(i.sol||1)+" · Seed "+i.seed+" · "+i.agents+" Bewohner");
 $("restoreInfo").textContent=lines.join(" / ");
}
$("restoreLoad").onclick=()=>{
 const r=worldLoadLocal();
 if(!r.ok)$("restoreInfo").textContent="Laden fehlgeschlagen: "+r.error;
};
$("restoreLegacy").onclick=()=>{
 const r=worldLoadLocal(LEGACY_WORLD_KEY);
 if(!r.ok){$("restoreInfo").textContent="Übernahme fehlgeschlagen: "+r.error;return}
 labdevToast(worldSaveLocal()?"Älterer Simulationszustand nach HY10 übernommen":"Älterer Simulationszustand geladen. Speichern in HY10 fehlgeschlagen.");
};
$("restoreDrop").onclick=()=>{worldClearLocal();worldSetupRestore()};
if($("snapBtn"))$("snapBtn").onclick=()=>labdevToast(worldSaveLocal()?"Browser-Snapshot gespeichert":"Snapshot fehlgeschlagen");
if($("impBtn")&&$("impFile")){
 $("impBtn").onclick=()=>$("impFile").click();
 $("impFile").onchange=e=>{const f=e.target.files&&e.target.files[0];if(!f)return;const rd=new FileReader();
  rd.onload=()=>{try{const r=worldImport(JSON.parse(String(rd.result)));labdevToast(r.ok?`Welt S${r.sol} geladen – pausiert`:"Import fehlgeschlagen")}
   catch(err){labdevToast("Import fehlgeschlagen: "+(err&&err.message||err))}e.target.value=""};
  rd.onerror=()=>{labdevToast("Datei konnte nicht gelesen werden");e.target.value=""};rd.readAsText(f)};
}
window.addEventListener("beforeunload",()=>worldSaveLocal(true));
document.addEventListener("visibilitychange",()=>{if(document.hidden)worldSaveLocal(true)});
setInterval(()=>{if(run&&!pause&&A&&A.length)worldSaveLocal(true)},60000);
worldSetupRestore();
window.__world={export:worldExport,import:worldImport,save:worldSaveLocal,load:worldLoadLocal,clear:worldClearLocal,info:worldLocalInfo,api:worldApi};
window.__research={state:RESEARCH,sample:researchSample,evaluate:researchEvaluate,scenario:researchScenario};
/* Die Hauptkarte und die Bauvorschau verwenden dieselbe 2:1-Projektion. */
const ISO={width:0,height:0,dpr:1,viewTileWidth:56,fit:true,centerX:0,centerY:0,
 ground:null,modules:null,audit:null,hints:false,drag:null,atlas:{img:null,cfg:null},motion:new WeakMap()};
const ISO_TILE_PIXELS=64;
const ISO_SPRITE_TYPES={hab:"habitat",gh:"greenhouse",isru:"isru",sol:"solar",fab:"workshop",lab:"research-lab",gov:"command",pad:"landing-pad",med:"research-lab"};
const ISO_KIND_TYPES={AGR:"greenhouse",ISRU:"isru",SOL:"solar",FAB:"workshop",IND:"production",LAB:"research-lab",STOR:"logistics-hub",PARK:"agri-sector",HAB:"habitat"};
function isoSpriteTypeFor(m){
 const types=globalThis.MarsAssetGenerator?.types||[];
 const s=m.spec||{};
 return [m.generatorType,m.generator_type,m.isoType,s.generatorType,s.generator_type,s.isoType,
  assetRecipe(m.assetId??m.asset_id??s.assetId??s.asset_id),s.type,m.type,ISO_SPRITE_TYPES[m.id],ISO_KIND_TYPES[moduleKind(m)]]
  .find(t=>types.includes(t))||"habitat";
}
function isoProject(x,y,z=0,v=ISO){
 const u=v.viewTileWidth/2,dx=x-v.centerX,dy=y-v.centerY;
 return {x:v.width/2+(dx-dy)*u,y:v.height/2+((dx+dy)/2-z)*u};
}
function isoUnproject(x,y){
 const u=ISO.viewTileWidth/2,dx=(x-ISO.width/2)/u,dy=(y-ISO.height/2)/u;
 return {x:ISO.centerX+dy+dx/2,y:ISO.centerY+dy-dx/2};
}
function isoPick(x,y){const p=isoUnproject(x,y);return{x:Math.floor(p.x),y:Math.floor(p.y)}}
function isoFit(v){
 v.viewTileWidth=Math.max(1,Math.min(2*(v.width-24)/(W+H),4*(v.height-44)/(W+H)));
 v.centerX=W/2;v.centerY=H/2;
}
function isoResize(){
 const cv=$("c");
 ISO.width=cv.clientWidth;ISO.height=cv.clientHeight;ISO.dpr=Math.min(window.devicePixelRatio||1,2);
 const w=Math.max(1,Math.round(ISO.width*ISO.dpr)),h=Math.max(1,Math.round(ISO.height*ISO.dpr));
 if(cv.width!==w)cv.width=w;
 if(cv.height!==h)cv.height=h;
 if(ISO.fit)isoFit(ISO);
 $("camLbl").textContent=Math.round(ISO.viewTileWidth/56*100)+"%";
}
function isoCenter(){ISO.fit=true;isoResize();draw()}
function isoZoom(value,x=ISO.width/2,y=ISO.height/2){
 const p=isoUnproject(x,y);
 ISO.fit=false;ISO.viewTileWidth=clamp(value,Math.min(5,ISO.viewTileWidth),224);
 const q=isoUnproject(x,y);
 ISO.centerX+=p.x-q.x;ISO.centerY+=p.y-q.y;
 isoResize();draw();
}
function isoRegisterBlueprint(){
 const api=globalThis.MarsAssetGenerator;if(!api||typeof api.registerBlueprint!=="function")return;
 api.registerBlueprint({id:"copper-production",label:"Kupferaufbereitung · Mars",version:1,foundation:"regolith",
  palette:{hull:"#c7b8a2",trim:"#79614e",metal:"#afafaa",dark:"#37332d",accent:"#bf744b",glass:"#72b4a8",solar:"#263c5b",plant:"#729453",soil:"#96573e"},
  lighting:{sun:[-0.58,0.35,0.74],ambient:.61,direct:.43,shadow:.29},ports:[],
  parts:[
   {id:"crusher",kind:"hall",box:[.035,.055,.45,.59],height:[.38,.49,.62],material:"metal",color:"hull",minTier:1,variance:.03},
   {id:"screening",kind:"radiator",box:[.04,.18,.92,.66],height:[.12,.16,.21],on:"crusher",minTier:2,variance:.06},
   {id:"feed-belt",kind:"conveyor",box:[.29,.57,.56,.19],height:[.19,.26,.33],axis:"x",color:"trim",minTier:1},
   {id:"ore-inlet",kind:"hopper",box:[.69,.28,.29,.44],height:[.42,.57,.73],color:"trim",minTier:1},
   {id:"stockpile",kind:"hopper",box:[.4,.8,.43,.18],height:[.17,.21,.26],color:"metal",minTier:3}
  ]});
}
function isoSpriteSpec(m){
 const s=m.spec||{},palette=MODULE_PALETTES[s.palette_id??m.palette_id];
 return {type:isoSpriteTypeFor(m),seed:[seed,m.id,s.seed??m.seed??""].join(":"),
  width:clamp(Math.round(m.w)||1,1,24),height:clamp(Math.round(m.h)||1,1,24),
  tier:clamp(Math.round(m.tier??s.tier??2)||2,1,3),pixelsPerTile:ISO_TILE_PIXELS,
  hull_style:s.hull_style??s.hullStyle??m.hull_style,roof_detail:s.roof_detail??s.roofDetail??m.roof_detail,
  palette:s.palette??m.palette??(palette?{hull:palette.roof,trim:palette.wall,dark:palette.dark,accent:palette.accent,glass:palette.glass,plant:palette.crop}:m.id==="med"?{accent:"#db837e"}:undefined),
  ports:modulePatch({ports:s.ports??m.ports}).ports};
}
function isoSprite(m){
 const api=globalThis.MarsAssetGenerator;
 if(!api)return null;
 const spec=isoSpriteSpec(m),{type}=spec;
 let sprite;
 try{sprite=api.generateModuleSprite(spec)}catch(err){
  console.warn("ARES-1: Ungültige Sprite-Spezifikation",m.id,err);
  try{sprite=api.generateModuleSprite({type,width:spec.width,height:spec.height,tier:spec.tier,seed:spec.seed,pixelsPerTile:ISO_TILE_PIXELS})}
  catch{return null}
 }
 return sprite;
}
function isoGround(layout,hints=false){
 const c=document.createElement("canvas");
 c.width=W*T;c.height=H*T;
 renderIsoGround(c.getContext("2d"),layout,hints);
 return c;
}
function isoGroundTransform(g,v){
 const u=v.viewTileWidth/(2*T),p=isoProject(0,0,0,v);
 g.transform(u,u/2,-u,u/2,p.x,p.y);
}
function isoDrawGround(g,v,ground){
 g.fillStyle="#211714";g.fillRect(0,0,v.width,v.height);
 g.save();isoGroundTransform(g,v);g.drawImage(ground,0,0);g.restore();
}
function isoModules(layout){
 return HY7.sortModules((layout.modules||[]).filter(HY7.valid))
  .map(m=>({m,x:m.x+m.w/2,y:m.y+m.h/2,sprite:isoSprite(m)}));
}
function isoModuleRect(b,v){
 const p=isoProject(b.x,b.y,0,v),scale=v.viewTileWidth/ISO_TILE_PIXELS;
 const {sprite}=b;
 return {x:p.x-sprite.anchorX*scale,y:p.y-sprite.anchorY*scale,scale,
  w:sprite.canvas.width*scale,h:sprite.canvas.height*scale};
}
function isoDrawModule(g,b,v){
 const {m,sprite}=b;
 if(sprite){
  const {x,y,w,h}=isoModuleRect(b,v);
  if(x+w<0||y+h<0||x>v.width||y>v.height)return;
  g.drawImage(sprite.canvas,x,y,w,h);
 }else{
  const x=+m.x,y=+m.y,w=+m.w,h=+m.h,z=Math.min(w,h)*.42;
  const face=(points,color)=>{
   g.beginPath();points.forEach(([xx,yy,zz],i)=>{const q=isoProject(xx,yy,zz,v);i?g.lineTo(q.x,q.y):g.moveTo(q.x,q.y)});
   g.closePath();g.fillStyle=color;g.fill();
  };
  face([[x+w,y,0],[x+w,y+h,0],[x+w,y+h,z],[x+w,y,z]],"#584136");
  face([[x,y+h,0],[x+w,y+h,0],[x+w,y+h,z],[x,y+h,z]],"#8b6650");
  face([[x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z]],m.c||"#b98a62");
 }
}
function isoCitizenSize(){return clamp(8+ISO.viewTileWidth*.62,16,55)}
function isoDrawCitizen(g,a){
 const p=isoProject(a.x,a.y),size=isoCitizenSize();
 if(p.x<-size||p.y<-size||p.x>ISO.width+size||p.y>ISO.height+size)return;
 const {img,cfg}=ISO.atlas,prev=ISO.motion.get(a);
 const dx=prev?a.x-prev.x:0,dy=prev?a.y-prev.y:0;
 const changed=Math.abs(dx)+Math.abs(dy)>.00001;
 const dir=changed?(Math.abs(dx)>=Math.abs(dy)?(dx>0?"SE":"NW"):(dy>0?"SW":"NE")):prev?.dir||"SE";
 const movedAt=changed?ANDROID.time:prev?.movedAt??-1;
 ISO.motion.set(a,{x:a.x,y:a.y,dir,movedAt});
 const moving=ANDROID.time-movedAt<.12,anims=cfg?.directions?.[dir],frame=cfg?.frame;
 const anim=anims?.[moving?(a.act==="fetch"?"boost":"roll"):"idle"]||anims?.idle;
 const index=anim?.frames.length?Math.floor(ANDROID.time*1000/(anim.frameMs||1000))%anim.frames.length:0;
 const f=anim?.frames[index];
 if(a===sel){
  g.beginPath();g.ellipse(p.x,p.y,size*.31,size*.15,0,0,Math.PI*2);g.strokeStyle="#f5c46e";g.lineWidth=1.5;g.stroke();
 }
 if(img&&frame&&f){
  const s=size/frame.width;
  // Atlas-Koordinaten sind Pixelpositionen, keine Zellindizes.
  g.drawImage(img,f.x,f.y,frame.width,frame.height,p.x-frame.anchorX*s,p.y-frame.anchorY*s,frame.width*s,frame.height*s);
 }else{
  g.fillStyle="#242b2c";g.beginPath();g.ellipse(p.x,p.y-4,4,5,0,0,Math.PI*2);g.fill();
  g.fillStyle="#84d9d6";g.fillRect(p.x-3,p.y-9,6,2);
 }
 if(a.h<40){
  g.fillStyle="#301d18";g.fillRect(p.x-5,p.y+1,10,2);
  g.fillStyle="#dd8969";g.fillRect(p.x-5,p.y+1,clamp(a.h/40,0,1)*10,2);
 }
}
function isoDrawHints(g){
 g.save();
 isoGroundTransform(g,ISO);
 g.beginPath();g.rect(0,0,W*T,H*T);g.clip();
 devLayer(g);
 const {overlaps,zoneOverlaps,zonePairs,outside}=ISO.audit;
 const ids=new Set([...overlaps.flat(),...zoneOverlaps.flat(),...zonePairs.flat(),...outside]);
 g.strokeStyle="#ffd184";g.lineWidth=3;g.setLineDash([5,3]);
 for(const m of LAYOUT.modules.concat(WORLD.zones)){
  if(ids.has(m.id)&&HY7.valid(m))g.strokeRect(m.x*T,m.y*T,m.w*T,m.h*T);
 }
 g.restore();
}
function isoDraw(g){
 if(!LAYOUT||!A)return;
 if(!ISO.ground)ISO.ground=isoGround(LAYOUT,ISO.hints);
 if(!ISO.modules)ISO.modules=isoModules(LAYOUT);
 if(!ISO.audit){
  ISO.audit=HY7.audit(WORLD,W,H);
  const {overlaps,zoneOverlaps,zonePairs,outside}=ISO.audit;
  const count=overlaps.length+zoneOverlaps.length+zonePairs.length+outside.length;
  $("mapAudit").textContent=W+" × "+H+" Felder · "+(count?count+(count===1?" Konflikt":" Konflikte"):"keine Flächenkonflikte");
 }
 g.setTransform(ISO.dpr,0,0,ISO.dpr,0,0);
 isoDrawGround(g,ISO,ISO.ground);
 if(ISO.hints)isoDrawHints(g);
 const people=A.map(a=>({a,x:a.x,y:a.y}));
 [["inb","isru"],["wm","fab"],["bau","gov"],["exe","lab","A"],["arc","lab","B"]].forEach(([id,k,actor],i)=>{
  const img=ANDROID.spec[id],m=wm(k);
  if(img&&m&&(i<3||DUO.on))people.push({img,actor,x:m.x+m.w-(id==="exe"?2.1:.6),y:m.y+m.h+.28});
 });
 people.sort((a,b)=>(a.x+a.y)-(b.x+b.y));
 const slots=Array.from({length:ISO.modules.length+1},()=>[]);
 for(const person of people)slots[HY7.personSlot(person,ISO.modules)].push(person);
 ISO.modules.forEach((b,i)=>{
  slots[i].forEach(p=>isoDrawPerson(g,p));
  isoDrawModule(g,b,ISO);
 });
 slots.at(-1).forEach(p=>isoDrawPerson(g,p));
 const h=hr();
 if(h>=22||h<6){g.fillStyle="#1c203363";g.fillRect(0,0,ISO.width,ISO.height)}
 if(dust.f<1){g.fillStyle="rgba(200,107,60,"+((1-dust.f)*.4)+")";g.fillRect(0,0,ISO.width,ISO.height)}
 if(ISO.hints){
  g.textAlign="center";g.textBaseline="middle";g.font="600 10px system-ui";
  for(const {m} of ISO.modules){
   if(m.label===0)continue;
   const p=isoProject(m.x+m.w,m.y+m.h,0),name=String(m.n||m.id);
   const w=g.measureText(name).width+12,down=M[m.id]?.down;
   g.fillStyle=down?"#7e3229":"#271b16e8";roundRectPath(g,p.x-w/2,p.y-3,w,15,4);g.fill();
   g.fillStyle=down?"#fff0df":"#f2e8dc";g.fillText(name,p.x,p.y+4.5);
  }
  g.textAlign="start";
 }
 drawBubbles(g);
}
function isoDrawPerson(g,p){
 if(p.a){isoDrawCitizen(g,p.a);return}
 const q=isoProject(p.x,p.y),s=isoCitizenSize();
 g.drawImage(p.img,q.x-s/2,q.y-s*1.5,s,s*1.5);
 if(p.actor&&DUO.busy&&DST[DUO.active?.stage]?.actor===p.actor){
  g.beginPath();g.ellipse(q.x,q.y,s*.35,s*.16,0,0,Math.PI*2);g.strokeStyle=DUO.P[p.actor].farbe;g.lineWidth=1.5;g.stroke();
 }
}
function isoHitModule(p){
 const point=isoUnproject(p.x,p.y);
 const modules=ISO.modules||[];
 for(let i=modules.length-1;i>=0;i--){
  const b=modules[i];
  if(!b.sprite){
   if(HY7.contains(b.m,point))return i;
   continue;
  }
  const {x,y,w,h,scale}=isoModuleRect(b,ISO);
  if(p.x<x||p.x>=x+w||p.y<y||p.y>=y+h)continue;
  const sx=Math.floor((p.x-x)/scale),sy=Math.floor((p.y-y)/scale);
  if(b.sprite.canvas.getContext("2d").getImageData(sx,sy,1,1).data[3]>=170)return i;
 }
 return modules.findLastIndex(b=>HY7.contains(b.m,point));
}
function isoBind(){
 const cv=$("c");
 function point(e){const b=cv.getBoundingClientRect();return{x:e.clientX-b.left,y:e.clientY-b.top}}
 cv.addEventListener("pointerdown",e=>{
  if(!e.isPrimary||e.button!==0)return;
  const p=point(e);
  ISO.drag={...p,id:e.pointerId,x0:ISO.centerX,y0:ISO.centerY,moved:false};
  cv.setPointerCapture(e.pointerId);
 });
 cv.addEventListener("pointermove",e=>{
  const d=ISO.drag;
  if(!d||e.pointerId!==d.id)return;
  const p=point(e),dx=p.x-d.x,dy=p.y-d.y,u=ISO.viewTileWidth/2;
  if(!d.moved&&Math.hypot(dx,dy)<4)return;
  d.moved=true;ISO.fit=false;cv.classList.add("panning");
  ISO.centerX=d.x0-(dy+dx/2)/u;ISO.centerY=d.y0-(dy-dx/2)/u;
  draw();
 });
 function clearDrag(){ISO.drag=null;cv.classList.remove("panning")}
 cv.addEventListener("lostpointercapture",clearDrag);
 cv.addEventListener("pointerup",e=>{
  const d=ISO.drag;
  if(!d||e.pointerId!==d.id)return;
  clearDrag();
  if(d.moved||!run)return;
  const p=point(e);
  const moduleIndex=isoHitModule(p);
  let nearest=null,best=Math.max(11,isoCitizenSize()*.45);
  for(const a of A){
   if(moduleIndex>=0&&HY7.personSlot(a,ISO.modules)<=moduleIndex)continue;
   const q=isoProject(a.x,a.y),distance=Math.hypot(p.x-q.x,p.y-q.y+isoCitizenSize()*.42);
   if(distance<best){nearest=a;best=distance}
  }
  sel=nearest;
  if(!nearest&&moduleIndex>=0){
   const id=ISO.modules[moduleIndex].m.id;
   $("buildingValues").open=true;
   ecoHudAt=0;economyHud();
   $("buildingChoice").value=id;
   ecoHudAt=0;
  }
  hud();draw();
 });
 cv.addEventListener("wheel",e=>{
  e.preventDefault();const p=point(e);isoZoom(ISO.viewTileWidth*(e.deltaY>0?.85:1.18),p.x,p.y);
 },{passive:false});
 $("camIn").onclick=()=>isoZoom(ISO.viewTileWidth*1.25);
 $("camOut").onclick=()=>isoZoom(ISO.viewTileWidth*.8);
 $("camFit").onclick=isoCenter;
 $("camOne").onclick=()=>isoZoom(56);
 $("mapHints").onclick=()=>{
  ISO.hints=!ISO.hints;
  $("mapHints").setAttribute("aria-pressed",String(ISO.hints));
  ISO.ground=null;
  if(run)draw();
 };
 new ResizeObserver(()=>{isoResize();if(run)draw()}).observe(cv);
}
function isoInit(){
 isoRegisterBlueprint();isoBind();isoResize();
 const img=new Image();
 const loadImage=new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=reject;img.src="mars_citizen_sprites.png"});
 Promise.all([loadImage,fetch("mars_citizen_sprites.json").then(r=>{
  if(!r.ok)throw new Error("HTTP "+r.status);
  return r.json();
 })]).then(([,cfg])=>{
  ISO.atlas={img,cfg};if(run)draw();
 }).catch(()=>console.warn("ARES-1: Bewohner-Atlas konnte nicht geladen werden."));
}
isoInit();
window.__iso={state:ISO,project:isoProject,pick:isoPick,sprite:isoSprite,draw,center:isoCenter};
window.__sim={step,daily,advance(n){for(let i=0;i<(+n||1);i++)for(let sm=SOL;sm>0;sm-=5)step(Math.min(5,sm))},stop(){pause=1;$("pz").textContent="Weiter"}};
window.__comm={TARGET,QK,ROLE_META,QUESTION_POOL,ROLE_QUESTIONS,world:worldSnapshot,ctx:agentCtx,target:targetTypeFor,select:selectQuestionContext,ask:askFallback,answer:answerFallback};

const HY9_EVENT_LABELS={
 mission_opened:"Mission gestartet",segment_isolated:"Deimos hat das Segment isoliert",
 phobos_verified:"Phobos hat geprüft und die Erde informiert",earth_reply_sent:"Erde hat die Reparaturfreigabe gesendet",
 earth_reply_rejected:"Freigabe zurückgewiesen",repair_authorized:"Reparaturfreigabe auf dem Mars empfangen",
 section_reopened:"Drucktest und Inspektion bestanden",fault_injected:"Systemtest gestartet",fault_cleared:"Systemtest beendet",
 scenario_tanks_limited:"Test begrenzt Wasser, O₂ und Nahrung auf vier Sols",
 grid_state:"Versorgungszustand geändert",access_allowed:"Zugriff erlaubt",access_denied:"Zugriff gesperrt",
 bio_trial_started:"Eingeschlossener Kulturtest gestartet",bio_drift_detected:"Phobos hat sinkende Kulturleistung erkannt",
 bio_isolated:"Bio-Controller hat den Reaktor isoliert",bio_write_denied:"Schreibversuch am Bio-Controller gesperrt",
 earth_cargo_requested:"Frachtantrag an die Erde gesendet",earth_cargo_reply_sent:"Erde hat die Frachtfreigabe gesendet",
 earth_cargo_closed:"Frachtverfahren abgeschlossen"
};
const HY9_CRACK_LABELS={
 isolated:"Deimos hat das Segment isoliert · Phobos prüft",
 await_earth:"Phobos hat bestätigt · Erd-Freigabe steht aus",
 returning:"Freigabe auf dem Weg zum Mars",
 repair_authorized:"Reparatur zulässig · Segment bleibt bis zur Prüfung isoliert",
 resolved:"Segment nach Drucktest und Inspektion geöffnet"
};
let hy9RenderedSeq=0, hy9Advancing=false;
function hy9Hud(){
 if(!HY9)return;
 const set=(id,value)=>{const el=$(id);if(el.textContent!==value)el.textContent=value};
 const format=n=>new Intl.NumberFormat("de-DE",{maximumFractionDigits:1}).format(n);
 const last=HY9.last,crack=HY9.crack,cargo=HY9.cargo,bio=HY9.bio;
 const blocks=HY9.faults.power?.value??4;
 const mode={normal:"Normalbetrieb",restricted:"Lastabwurf",critical:"Versorgungslücke"}[HY9.gridState];
 set("hy9Grid",format(blocks*HY9.scale*10)+" kWe Reaktorleistung");
 $("hy9Grid").dataset.mode=HY9.gridState;
 set("hy9GridDetail",blocks+" von 4 Blöcken · "+mode);
 const slopes=["o2","wa","fo"].map(key=>format(S[key])+" kg");
 set("hy9Life",last&&!last.critical?"Unterversorgt":HY9.gridState==="critical"?"Reserven unter Bedarf":"Lokale Versorgung");
 set("hy9LifeDetail",slopes[0]+" O₂ · "+slopes[1]+" H₂O · "+slopes[2]+" Nahrung");
 set("hy9Delay",format(HY9.delayMin)+" min");
 set("hy9EarthStatus",cargo?"Fracht · "+(cargo.returnAt!==null?"Antwort unterwegs":"Freigabe ausstehend"):
   HY9.delayMin+" min je Weg · "+2*HY9.delayMin+" min hin und zurück");
 const until=crack?.phase==="returning"?crack.returnAt:crack?.phase==="await_earth"&&simMin<crack.earthAt?crack.earthAt:null;
 set("hy9CrackState",crack?HY9_CRACK_LABELS[crack.phase]+" · "+Math.floor(simMin-crack.openedAt)+" min seit Meldung"+(until!==null?" · "+Math.ceil(Math.max(0,until-simMin))+" min bis Empfang":""):"Kein offener Vorfall");
 $("hy9Crack").disabled=HY9.isolation;
 $("hy9EarthReply").disabled=crack?.phase!=="await_earth"||simMin<crack.earthAt;
 $("hy9EarthCargo").disabled=!cargo||cargo.issuedAt!==null||simMin<cargo.earthAt;
 $("hy9Reopen").disabled=crack?.phase!=="repair_authorized";
 $("hy9Bio").disabled=bio.lastSample!==null;
 $("hy9BioStop").disabled=!bio.running||bio.alertAt===null;
 set("hy9BioStatus",bio.lastSample!==null?
   (bio.running?"Kulturtest":"Kultur isoliert")+" · "+format(100*bio.production)+" % Ertrag"+(bio.alertAt!==null?" · Driftalarm":"")+" · O₂-Gutschrift 0":
   "Bioreaktor ohne Anrechnung auf den O₂-Bedarf");
 if(hy9RenderedSeq!==HY9.seq||!$("hy9Events").children.length){
  hy9RenderedSeq=HY9.seq;
  $("hy9Events").replaceChildren(...HY9.events.slice(-5).reverse().map(entry=>{
   const el=document.createElement("li"),label=HY9_EVENT_LABELS[entry.type]||entry.type;
   el.textContent="S"+(Math.floor(entry.minute/SOL)+1)+" · "+label+(entry.actor?" · "+entry.actor:"");
   return el;
  }));
 }
}
function hy9Use(operation){
 if(!run||!HY9||hy9Advancing)return;
 $("hy9Notice").textContent=operation()||"";
 hy9Hud();
}
function hy9StartReactorTest(){
 Mission.applyFault(HY9,simMin,"power",3,25);
 Mission.applyFault(HY9,simMin,"dust",0.08,25);
 return "Drei Blöcke verfügbar · PV bei 8 % · jetzt Zeit vorspulen";
}
async function hy9Advance(minutes){
 if(!run||!HY9||hy9Advancing)return;
 hy9Advancing=true;
 pause=1;$("pz").textContent="Weiter";$("pz").disabled=true;
 const target=simMin+minutes;
 try{
  while(A.length&&simMin<target-1e-8){
   for(let i=0;i<180&&A.length&&simMin<target-1e-8;i++)step(Math.min(5,target-simMin));
   if(simMin<target-1e-8)$("hy9Notice").textContent="Berechnet bis Sol "+sol;
   if(simMin<target-1e-8)await new Promise(resolve=>setTimeout(resolve,0));
  }
  $("hy9Notice").textContent=A.length?"Zeitfortschritt abgeschlossen":"Kolonie erloschen · Lauf angehalten";
 }finally{hy9Advancing=false;$("pz").disabled=false;hud();draw()}
}
$("referenceCrew").onclick=()=>{$("popN").value=6;pre()};
$("hy9Minute24").onclick=()=>hy9Advance(24);
$("hy9Sol").onclick=()=>hy9Advance(SOL);
$("hy9Sols25").onclick=()=>hy9Advance(25*SOL);
$("hy9Crack").onclick=()=>hy9Use(()=>{
 $("hy9Pressure").checked=false;$("hy9Inspection").checked=false;
 return Mission.startCrack(HY9,simMin)?"Rover gestoppt · Wege umgeleitet · Segment isoliert":null;
});
$("hy9EarthReply").onclick=()=>hy9Use(()=>{
 const c=HY9.crack;
 return c&&Mission.approveRepair(HY9,simMin,c.id,c.revision)?"Erd-Freigabe gesendet":null;
});
$("hy9EarthCargo").onclick=()=>hy9Use(()=>{
 const c=HY9.cargo;
 return c&&Mission.approveCargo(HY9,simMin,c.key,c.revision)?"Frachtfreigabe gesendet":null;
});
$("hy9Reopen").onclick=()=>hy9Use(()=>{
 const id=HY9.crack?.id;
 if(S.ma<30)return "30 kg Reparaturmaterial erforderlich";
 if(!Mission.verifyRepair(HY9,simMin,id,$("hy9Pressure").checked,$("hy9Inspection").checked,30))return "Beide Prüfungen müssen bestanden sein";
 flow("hab","ma",-30);
 return "Segment wieder geöffnet";
});
$("hy9Storm").onclick=()=>hy9Use(hy9StartReactorTest);
$("hy9Trains").onclick=()=>hy9Use(()=>{
 const tankSols=4,withdrawnKg={};
 for(const [key,perPerson] of Object.entries(Mission.NEED)){
  const excess=Math.max(0,S[key]-perPerson*A.length*tankSols);
  withdrawnKg[key]=-flow("scenario",key,-excess);
 }
 Mission.event(HY9,simMin,"scenario_tanks_limited",{tankSols,withdrawnKg});
 Mission.applyFault(HY9,simMin,"process",0,10);
 return "Vorrat höchstens 4 Sols · beide Prozesszüge für 10 Sols abgeschaltet";
});
$("hy9Zone").onclick=()=>hy9Use(()=>{
 const call=(actor,zone,task,segregated=false,verified=false)=>Mission.visit(HY9,simMin,{actor,zone,task,segregated,verified});
 call("Regolith-Bagger","ice_analog","regolith_move");
 call("Eisbohrer","special_region","ice_contact",true,true);
 const clean=call("Eisbohrer","ice_analog","ice_contact",true,true);
 return clean?"Bagger und Special Region gesperrt · isoliertes Eisanalog einmal freigegeben":"Keine frische, getrennte Route zum Eisanalog verfügbar";
});
$("hy9Bio").onclick=()=>hy9Use(()=>Mission.startBio(HY9,simMin)?"Langsamer Leistungsabfall aktiviert · Alarm nach etwa 54 Sols":null);
$("hy9BioStop").onclick=()=>hy9Use(()=>Mission.bioAction(HY9,simMin,"Bio-Controller","hold_isolate")?"Kultur isoliert":null);
function hy10Reset(origin){
 hy10Origin=origin;
 hy10Trace=Questions.powerTrace(simMin);
 hy10Report=null;
 $("hy10Questions").hidden=true;
 $("hy10Questions").open=false;
}
function hy10Capture(){
 return Questions.check({
  runId:HY8.runId,seed,sol,minute:simMin,solMinutes:SOL,capturedAt:new Date().toISOString(),origin:hy10Origin,
  stocks:{o2:S.o2,wa:S.wa,fo:S.fo,ma:S.ma},remainingCrew:A.length,deaths:dead,
  mission:HY9,power:hy10Trace,logistics:HY8.events,flight:HY8.flight,
  radiation:Mission.GEOMETRY.map(g=>Mission.radiationGate(g.id)),
  inputs:{need:Mission.NEED,energy:Mission.ENERGY},solarExtraKW:installedSolarKW(),
  policy:{solarBlock:hy8BuildBlock("solar"),solarDuoCount:INO.registry.filter(item=>item.type==="solar"&&item.source==="duo").length},
  layout:LAYOUT.modules.map(({id,x,y,w,h})=>({id,x,y,w,h}))
 });
}
$("hy10Check").onclick=()=>{
 if(!HY9||!run||hy9Advancing)return;
 hy10Report=hy10Capture();
 const {counts}=hy10Report;
 $("hy10Summary").textContent="Antworten · Sol "+sol+" · "+counts.laufbelegt+" laufbelegt · "+
  counts.teilbelegt+" teilbelegt · "+counts.nachweis_erforderlich+" mit Nachweisbedarf";
 $("hy10Preview").textContent=Questions.markdown(hy10Report);
 $("hy10Questions").hidden=false;
 $("hy10Questions").open=true;
};
function hy10Download(extension,type,render){
 if(!hy10Report)return;
 const {seed,sol,minute}=hy10Report.evidence;
 dl(render(hy10Report),type,"ares1_hy10_fragen_seed"+seed+"_sol"+sol+"_min"+minute+"."+extension);
}
$("hy10Json").onclick=()=>hy10Download("json","application/json",report=>JSON.stringify(report,null,2));
$("hy10Markdown").onclick=()=>hy10Download("md","text/markdown;charset=utf-8",Questions.markdown);
$("hy9Export").onclick=()=>{
 if(!HY9||!run)return;
 const evidence={product:"ARES-1 HY10",sol,minute:simMin,mission:HY9,remainingCrew:A.length,deaths:dead,
  stocks:{o2:S.o2,wa:S.wa,fo:S.fo,ma:S.ma},radiation:Mission.GEOMETRY.map(g=>Mission.radiationGate(g.id)),
  logisticEvents:HY8.events,flight:HY8.flight,earthCargoUsed:HY9.earthCargoUsed};
 dl(JSON.stringify(evidence,null,2),"application/json","ares1_hy10_evidence_seed"+seed+"_sol"+sol+".json");
};

requestAnimationFrame(loop);
})();
