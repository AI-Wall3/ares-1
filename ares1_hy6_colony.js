/* HY6: nominal calibration data and collision-free building sites. */
(function(root){
"use strict";
const week=[
 ["audit","Überprüfen"],["resident","Für Bewohner arbeiten"],["build","Bauen"],
 ["research","Zukunftshypothesen"],["free","Frei wählbar"],["free","Frei wählbar"],["free","Frei wählbar"]
];
const homes={
 hab:["Lebenserhaltung",40,{o2:2400,wa:1400,fo:7200}],
 gh:["Hydroponik",20,{fo:300}],
 isru:["Wassergewinnung und Elektrolyse",25,{o2:120,wa:350}],
 sol:["Stromerzeugung",0,{}],
 fab:["Fertigung und Reparatur",15,{ma:900}],
 lab:["Forschung",5,{}],
 med:["Gesundheitsversorgung",5,{}],
 gov:["Verwaltung",3,{}],
 pad:["Anlieferung und Umschlag",5,{}]
};
// [Name, Sprite, Breite, Tiefe, Material in kg, Last in kW, Lagerkapazität in kg]
const builds={
 lager:["Materiallager","logistics-hub",6,4,90,2,{ma:650}],
 gewaechshaus:["Gewächshaus","greenhouse",8,5,135,9,{fo:220}],
 wassertank:["Wassertank","isru",5,4,70,1,{wa:600}],
 o2tank:["Sauerstofftank","isru",5,4,85,1,{o2:280}],
 solar:["Solarpark","solar",8,5,110,0,{}],
 labor:["Forschungslabor","research-lab",6,5,155,6,{}],
 klinik:["Klinik","habitat",6,5,145,6,{}],
 werkstatt:["Werkstatt","workshop",7,5,125,8,{ma:180}]
};
const day=sol=>week[(sol-1)%week.length];
function findSite(w,h,mapW,mapH,obstacles,hub){
 let best=null,dist=Infinity;
 for(let y=2;y+h+2<=mapH;y++)for(let x=2;x+w+2<=mapW;x++){
  const d=Math.abs(x+w/2-hub.x-hub.w/2)+Math.abs(y+h/2-hub.y-hub.h/2);
  if(d>=dist||obstacles.some(o=>overlap({x,y,w,h},o)))continue;
  best={x,y,w,h};dist=d;
 }
 return best;
}
function overlap(a,b,pad=2){
 return a.x<b.x+b.w+pad&&a.x+a.w+pad>b.x&&a.y<b.y+b.h+pad&&a.y+a.h+pad>b.y;
}
function record(book,id,key,amount){
 if(!amount)return;
 const row=book[id]??={in:{},out:{}};
 const values=amount<0?row.in:row.out;
 values[key]=(values[key]||0)+Math.abs(amount);
}
function move(bank,key,amount,capacity){
 const stock=bank[key]||0;
 const actual=amount<0?-Math.min(stock,-amount):Math.min(amount,Math.max(0,capacity-stock));
 bank[key]=stock+actual;
 return actual;
}
root.AresHy6Colony={week,day,homes,builds,findSite,overlap,record,move};
})(globalThis);

