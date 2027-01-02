'use strict';
// Bouwt robots en personen op de achtergrond, zodat de pagina intussen gewoon werkt.
self.document={getElementById:()=>({getContext:()=>null}),createElement:()=>({getContext:()=>null})};self.devicePixelRatio=1;
const q=self.location.search;importScripts(...['motor.js','vormen.js','robots.js','wereld.js','mensen.js'].map(f=>f+q));
self.onmessage=e=>{const{n,taak,fijn}=e.data;FIJN=fijn;const r=voerUit(taak),weg=[];const zoek=o=>{for(const v of Object.values(o))if(v instanceof Float32Array||v instanceof Uint32Array)weg.push(v.buffer);else if(v&&typeof v==='object')zoek(v)};zoek(r);self.postMessage({n,r},weg)};
