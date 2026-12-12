// Generates the original SVG illustrations in public/images.
// Replace any of them with real project photos (same file name, or update data files).
import { writeFileSync, mkdirSync } from "node:fs";
mkdirSync("public/images", { recursive: true });
const W = 1200, H = 800;
const fan = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#041f22" stroke="#1d5a60" stroke-width="4"/>` +
  [0,60,120,180,240,300].map(a => `<ellipse cx="${cx}" cy="${cy - r*0.45}" rx="${r*0.16}" ry="${r*0.42}" fill="#14B8A6" opacity=".85" transform="rotate(${a} ${cx} ${cy})"/>`).join("") +
  `<circle cx="${cx}" cy="${cy}" r="${r*0.12}" fill="#EAF7FD"/>`;
const snow = (x, y, s, o = .5) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="#c8f7ef" stroke-width="3" stroke-linecap="round" opacity="${o}">${[0,60,120].map(a=>`<line x1="-30" y1="0" x2="30" y2="0" transform="rotate(${a})"/>`).join("")}</g>`;
const scenes = {
  warehouse: () => `<rect x="80" y="260" width="1040" height="400" fill="#0e3a40"/><rect x="60" y="230" width="1080" height="44" fill="#12494f"/>
    ${[0,1,2,3,4].map(i=>`<rect x="${130+i*200}" y="380" width="150" height="280" fill="#0f1a2e" stroke="#14B8A6" stroke-width="3"/>${[0,1,2,3,4,5].map(j=>`<line x1="${130+i*200}" y1="${400+j*40}" x2="${280+i*200}" y2="${400+j*40}" stroke="#1d5a60" stroke-width="3"/>`).join("")}`).join("")}
    ${[0,1,2].map(i=>fan(260+i*340,320,34)).join("")}<rect x="0" y="660" width="1200" height="140" fill="#041f22"/>${snow(1050,150,1.6,.6)}`,
  coldroom: () => `<rect x="150" y="140" width="900" height="520" fill="#e8f1f8"/>${[0,1,2,3,4,5].map(i=>`<line x1="${300+i*125}" y1="140" x2="${300+i*125}" y2="660" stroke="#b9cbdc" stroke-width="3"/>`).join("")}
    <rect x="470" y="290" width="260" height="370" fill="#cfdde9" stroke="#14B8A6" stroke-width="6"/><rect x="690" y="450" width="18" height="70" rx="6" fill="#0B3E44"/>
    <rect x="240" y="170" width="200" height="80" fill="#0B3E44" rx="8"/>${fan(290,210,26)}${fan(390,210,26)}<rect x="0" y="660" width="1200" height="140" fill="#041f22"/>${snow(900,300,1.4,.5)}`,
  chiller: () => `<rect x="0" y="600" width="1200" height="200" fill="#041f22"/><rect x="120" y="340" width="960" height="260" rx="14" fill="#cbd8e6"/><rect x="120" y="340" width="960" height="40" rx="14" fill="#9fb4c9"/>
    ${[0,1,2,3].map(i=>fan(250+i*233,470,80)).join("")}<rect x="120" y="580" width="960" height="30" fill="#0B3E44"/>
    <path d="M100 300 H1100" stroke="#14B8A6" stroke-width="14"/><path d="M100 270 H1100" stroke="#5eead4" stroke-width="10"/>`,
  hvac: () => `<rect x="0" y="560" width="1200" height="240" fill="#041f22"/><rect x="180" y="330" width="420" height="230" rx="10" fill="#d4dfeb"/>${fan(390,440,70)}
    <rect x="680" y="380" width="340" height="180" rx="10" fill="#bccbdb"/>${fan(850,470,56)}<path d="M600 440 H680" stroke="#14B8A6" stroke-width="22"/><path d="M180 400 H60 V230 H400" stroke="#5eead4" stroke-width="24" fill="none"/>
    <path d="M1020 470 H1130 V230 H820" stroke="#5eead4" stroke-width="24" fill="none"/>`,
  ac: () => `<rect x="0" y="0" width="1200" height="800" fill="#0B3E44" opacity=".35"/><rect x="200" y="220" width="800" height="190" rx="34" fill="#f1f6fb"/><rect x="230" y="360" width="740" height="26" rx="13" fill="#c9d7e5"/><circle cx="900" cy="290" r="9" fill="#14B8A6"/>
    ${[0,1,2,3,4].map(i=>`<path d="M${300+i*150} 440 q-30 70 0 140 t0 140" stroke="#c8f7ef" stroke-width="5" fill="none" opacity=".6"/>`).join("")}${snow(1000,560,1.4,.5)}`,
  rack: () => `<rect x="0" y="620" width="1200" height="180" fill="#041f22"/><rect x="140" y="300" width="920" height="320" rx="12" fill="#0e3a40" stroke="#1d5a60" stroke-width="4"/>
    ${[0,1,2].map(i=>`<rect x="${190+i*290}" y="340" width="240" height="240" rx="10" fill="#d4dfeb"/><circle cx="${310+i*290}" cy="460" r="70" fill="#0B3E44"/><circle cx="${310+i*290}" cy="460" r="30" fill="#14B8A6"/>`).join("")}
    <path d="M140 260 H1060 M140 230 H1060" stroke="#14B8A6" stroke-width="12"/><path d="M200 260 V340 M490 260 V340 M780 260 V340" stroke="#5eead4" stroke-width="10"/>`,
  truck: () => `<rect x="0" y="600" width="1200" height="200" fill="#041f22"/><rect x="120" y="250" width="640" height="320" rx="12" fill="#eaf2f9"/><path d="M780 330 H950 L1060 440 V570 H780Z" fill="#14B8A6"/><path d="M820 360 H930 L1000 440 H820Z" fill="#041f22" opacity=".6"/>
    <rect x="160" y="290" width="200" height="60" rx="8" fill="#0B3E44"/>${fan(210,320,20)}<circle cx="260" cy="580" r="52" fill="#111" stroke="#1d5a60" stroke-width="10"/><circle cx="640" cy="580" r="52" fill="#111" stroke="#1d5a60" stroke-width="10"/><circle cx="930" cy="580" r="52" fill="#111" stroke="#1d5a60" stroke-width="10"/>${snow(450,410,2,.6)}`,
  shelves: () => `<rect x="0" y="640" width="1200" height="160" fill="#041f22"/>${[0,1,2].map(i=>`<rect x="${120+i*340}" y="180" width="300" height="460" rx="10" fill="#e8f1f8" stroke="#14B8A6" stroke-width="4"/>${[0,1,2,3].map(j=>`<line x1="${120+i*340}" y1="${290+j*85}" x2="${420+i*340}" y2="${290+j*85}" stroke="#9fb4c9" stroke-width="4"/>${[0,1,2,3].map(k=>`<rect x="${140+i*340+k*68}" y="${232+j*85}" width="52" height="52" rx="6" fill="${["#5eead4","#14B8A6","#0B3E44","#c8f7ef"][(j+k+i)%4]}"/>`).join("")}`).join("")}`).join("")}`,
};
const palettes = [["#062C30","#0B3E44"],["#07383d","#14B8A6"],["#0B3E44","#0f4c53"]];
const make = (name, scene, p) => {
  const [a, b] = palettes[p % palettes.length];
  writeFileSync(`public/images/${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#g)"/>${[...Array(18)].map((_,i)=>`<circle cx="${(i*197)%W}" cy="${(i*131)%450}" r="${2+(i%3)}" fill="#fff" opacity=".18"/>`).join("")}${scenes[scene]()}</svg>`);
};
const list = [
  ["hero","warehouse",0],["about","coldroom",1],
  ["cold-storage","warehouse",1],["cold-room","coldroom",0],["commercial","shelves",2],["industrial","rack",0],
  ["hvac","hvac",1],["ac-install","ac",0],["ac-repair","ac",2],["equipment","rack",1],
  ["maintenance","chiller",2],["amc","hvac",2],["chillers","chiller",0],["custom","coldroom",2],
  ["warehouse-cooling","warehouse",2],["logistics","truck",0],["systems","chiller",1],["shelves","shelves",0],
];
for (const [n, s, p] of list) make(n, s, p);
console.log("generated", list.length);
