'use strict';
// Iedereen praat met een gepubliceerd profiel uit sprAAk: sAArtje, AAdje en de herbruikbare gastsprekers (gast-vrouw, gast-man).
// Wie welk profiel heeft, staat bij WIE in hoofd.js. Klank en snelheid regel je centraal in sprAAk, niet hier.
// Dit bestand is in alle cursuswerelden hetzelfde. De woorden van Green Pi Machine staan voorlopig alleen hier.
const profielVan=wie=>WIE[wie]?.stem;
// Telefoon, databesparing of weinig geheugen: niets vooraf ophalen en één stem tegelijk in het geheugen (een stem is ruim 60 MB).
const zuinig=matchMedia('(pointer:coarse)').matches||!!navigator.connection?.saveData||navigator.deviceMemory<=4;

// ---------- van schermtekst naar spreektaal ----------
// Woorden die de stem anders verkeerd leest. Links wat er staat, rechts hoe het klinkt.
const UITSPRAAK={'as a Service':'es uh survis','sAArtje':'Saartje','AAdje':'Aadje','RAM':'rem','LibreOffice':'libre offis','update':'updeet','updates':'updeets','updaten':'updeeten','Windows-updates':'Windows updeets','laptop':'leptop','laptops':'leptops','laptopscherm':'leptop scherm','reservelaptop':'reserve leptop','tablet':'teblet','software':'softwer','hardware':'hardwer','servicedesk':'survis desk','servicebon':'survis bon','browser':'brauser','back-up':'bek up','dualboot':'doewel boet','games':'geems','gigabyte':'gigabajt','terabyte':'terabajt','screenshots':'skrienshots','dockingstation':'dokking stasjon','beamer':'biemer','virusscanner':'virus skenner','open source':'oopen sors','tape':'teep','minuut':'mi nuut','minuten':'mi nuten','koffie':'koffi','kabelgoot':'kabel goot','netwerkkabel':'netwerk kabel','deurbel':'deur bel','spelcomputer':'spel computer','wachtwoordmanager':'wachtwoord mennezjer','usb-stick':'uu es bee stik','iOS':'ai oo es','game':'geem','stylist':'stailist','styling':'stailing','stylingstudio':'stailing studio','eén':'één','usb':'uu es bee','usb-poort':'uu es bee poort','usb-poorten':'uu es bee poorten','usb-sticks':'uu es bee stiks','browserextensie':'brauser extensie','e-mailadres':'iemeel adres','jpeg':'jeepek','jpeg’s':'jeepeks','facebook':'fees boek','whatsapp':'wots ep','websitemeldingen':'website meldingen','webwinkels':'web winkels','realtime-beveiliging':'riel taim beveiliging','serverpark':'server park','outlook':'autloek','paperclip':'peeperklip','provider':'provaider','firmware':'firm wer','download':'daunloot','downloaden':'daunlooden','gedownload':'gedaunloot','heic-bestanden':'haa ee ie see bestanden','exe':'ee iks ee','xyz':'iks ij zet','WPA2':'wee pee aa 2','WPA3':'wee pee aa 3','T568B':'tee 5 6 8 bee','AD DS':'aa dee, dee es','File and Storage Services':'fajl ent storiets survissus','spanned':'spent','Spanned':'spent','striped':'strajpt','Striped':'strajpt','mirrored':'mirrurt','Mirrored':'mirrurt','New Striped Volume':'njoe strajpt volume','Add':'et','Word werkt':'wurt werkt','Word doet':'wurt doet','en Word':'en wurt','image':'immits','images':'immitsen','Image':'immits','majormelding':'meetsjor melding','senrtrucks':'es en èr truks','server':'survur','servers':'survurs','serverhok':'survur hok','serverrol':'survur rol','servernaam':'survur naam','serverkast':'survur kast','Windows Server':'Windows survur','Datacenter':'deeta senter','Standard':'stenderd','Desktop Experience':'desktop ekspierie ens','scope':'skoop','truck':'truk','trucks':'truks','trailer':'treeler','trailers':'treelers','Rufus':'roefus','bootmenu':'boet menu','Custom':'kustum','Upgrade':'upgreed','lease':'lies','gateway':'geetwee','Administrator':'administreetor','ipconfig':'ie pee konfig','conflict':'kon flikt','S&R':'es en èr','switch':'swits','productsleutel':'product sleutel','TOPdesk':'top desk','planner':'plenner','Raspberry Pi':'rasberrie pai','Raspberry':'rasberrie','Green Pi Machine':'grien pai mesjien','Green Pi':'grien pai','Pi':'pai','Pi-werkplek':'pai werkplek','Nextcloud':'nekst klaut','cloud':'klaut','clouddienst':'klaut dienst','Azure':'ezjur','Google Workspace':'goegel wurk spees','Microsoft':'maikro soft','micro:bit':'maikro bit','microSD-kaart':'maikro es dee kaart','microSD':'maikro es dee','Imager':'immidzjur','hostnaam':'hoost naam','sudo':'soedoe','apt update':'aa pee tee updeet','apt':'aa pee tee','Linux':'lienuks','Secure Erase':'sikjoer iereez','access point':'ekses point','router':'roeter','ping':'ping','Python':'paiton','led':'let','ledje':'letje','accu':'akku','tablets':'teblets','open-source':'oopen sors','e-waste':'ie weest','streamen':'striemen','back-ups':'bek ups','laptopaccu':'leptop akku'};
// afkortingen letter voor letter, ook in ICT’er, AI-lab en HDMI-kabel
const LETTERS={AI:'aa ie',ICT:'I C T',SLB:'SLB',CPU:'see pee uu',HDMI:'haa dee em ie',USB:'uu es bee',ESD:'ee es dee',AVG:'aa vee gee',DHCP:'dee haa see pee',IP:'ie pee',UEFI:'uu ee ef ie',GPT:'gee pee tee',MBR:'em bee èr',ISO:'ie so',DNS:'dee en es',SSD:'es es dee',HDD:'haa dee dee',SSH:'es es haa',GPIO:'gee pee ie oo',GND:'gee en dee',LAN:'len',IoT:'ie oo tee',GPM:'gee pee em',SaaS:'sas',PaaS:'pas',IaaS:'ie aa as'};
const uitspraakRe=new RegExp('(?<![\\p{L}\\p{N}])('+Object.keys(UITSPRAAK).sort((a,b)=>b.length-a.length).map(w=>w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')(?![\\p{L}\\p{N}])','giu');
const uitspraakKlein=Object.fromEntries(Object.entries(UITSPRAAK).map(([k,v])=>[k.toLowerCase(),v]));
function spreek(t){return t.replace(/(\p{L})"(?=\p{L})/gu,'$1 aanhalingsteken ').replace(/[“”"]/g,'').replace(/\s+/g,' ').trim()
 // IP-adres, tijd, webadres en bestandsnaam: daar hoor je de punt (of 'uur')
 .replace(/(?<![\d.])\d{1,3}(?:\.\d{1,3}){3}(?![\d])/g,m=>m.split('.').join(' punt ')).replace(/\b(\d{1,2})\.(\d\d) uur\b/g,(m,u,n)=>u+' uur'+(n==='00'?'':' '+ +n))
 .replace(/(?<=[\p{L}\d])\.(?=\p{L}{2})/gu,' punt ').replace(/(?<![^\s(])\.(?=\p{L}{2})/gu,'punt ')
 .replace(/^(\d+)\. /,'$1, ').replace(/(\d)\.(?=\d{3}(?!\d))/g,'$1')
 .replace(/€ ?(\d+),00/g,'$1 euro').replace(/€ ?(\d+),(\d\d)/g,'$1 euro $2').replace(/€ ?(\d+)/g,'$1 euro')
 .replace(/ t\/m /g,' tot en met ').replace(/(?<=[\p{L}\d])\/(?=\p{L})/gu,' ').replace(/\bP(\d)\.(\d\d)\b/g,'P $1 punt $2').replace(/@home/g,' at home')
 .replace(/(\d) ?GB\b/g,'$1 gigabyte').replace(/(\d) ?TB\b/g,'$1 terabyte').replace(/(\d) ?%/g,'$1 procent')
 .replace(/ × /g,' keer ').replace(/ = /g,' is ').replace(/(^|[ (])\+ /g,'$1plus ').replace(/@/g,' apenstaartje ').replace(/…/g,', ')
 .replace(/\s*\(([^)]*)\)/g,', $1,').replace(/,\s*([.,:?!])/g,'$1').replace(/\s+/g,' ').trim()}
// alleen voor sprAAk: woorden en afkortingen schrijven zoals ze klinken
const klank=t=>t.replace(/(?<![\p{L}\p{N}])(AI|ICT|SLB|CPU|HDMI|USB|ESD|AVG|DHCP|IP|UEFI|GPT|MBR|ISO|DNS|SSD|HDD|SSH|GPIO|GND|IoT|GPM|SaaS|PaaS|IaaS)(?![\p{L}\p{N}])[-’]?/gu,(m,l)=>LETTERS[l]+(m===l?'':' ')).replace(uitspraakRe,w=>uitspraakKlein[w.toLowerCase()]);
// alles wat in het paneel te lezen is, in de volgorde van het scherm (zonder knoppen als Verder)
// kort: zonder de kaart, het kompas en de werkbon; wat de student zelf invulde, klinkt pas na een klik op Luister
function paneelTekst(pan,kort){return[...pan.querySelectorAll('.tekst p:not(.naamregel),.tekst li,.tekst label,.tekst legend,.notitie>b,.vak>b,.bonvak>b,.regel>b,.taak>b,.meter,.bontabel tr,.regels button,.bron button,.knoppen .optie')]
 .filter(e=>!e.hidden&&!e.closest('[hidden]')&&!(kort&&e.closest('.kaartje,.kompas,.zinnen'))).map(e=>[...e.childNodes].map(n=>n.textContent.trim()).filter(Boolean).join(e.matches('tr')?': ':' ')).filter(Boolean).map(t=>/[.!?:]”?$/.test(t)?t:t+'.')}
// eerste zin apart (dan begint de stem snel), daarna langere stukken: dat klinkt vloeiender
function stukken(regels){const uit=[];for(const r of regels)for(const z of klank(spreek(r)).split(/(?<=[.!?])\s+/))if(/[\p{L}\p{N}]/u.test(z)){if(uit.length>1&&(uit.at(-1)+z).length<75)uit[uit.length-1]+=' '+z;else uit.push(z)}return uit}

// ---------- sprAAk ----------
const spraakScript=new Promise(ok=>{const s=document.querySelector('script[src*="sprAAk.js"]');if(window.SprAAk||!s||document.readyState==='complete')return ok();s.addEventListener('load',ok);s.addEventListener('error',ok);addEventListener('load',ok)});
const sprekers={},gemaakt=new Map(),stemKlaar=new Set();let profielen;
const optiesVoor=id=>({profile:id,published:true});
// profielen met dezelfde basisstem delen één spreker, dan hoeft die stem maar één keer in het geheugen
async function sprekerVan(id){profielen??=SprAAk.getPublishedProfiles().catch(e=>{profielen=null;throw e});const p=(await profielen)[id];if(!p)throw Error('Profiel staat niet in sprAAk: '+id);return sprekers[zuinig?'samen':p.voice]??=SprAAk.create()}
function maakZin(id,zin){const k=id+'|'+zin;if(!gemaakt.has(k)){if(gemaakt.size>40)gemaakt.delete(gemaakt.keys().next().value);const p=sprekerVan(id).then(s=>s.generate(zin,optiesVoor(id)));gemaakt.set(k,p);p.then(()=>stemKlaar.add(id),()=>gemaakt.delete(k))}return gemaakt.get(k)}
// Iedereen praat vanzelf zodra de tekst in beeld komt. Met de knop Geluid uit is het stil.
// Op een telefoon of met databesparing begint dat pas na de eerste klik op Luister, want de stemmen zijn samen zo'n 250 MB.
let vanzelf=!(matchMedia('(pointer:coarse)').matches||navigator.connection?.saveData);
const audioAan=()=>{luisterAc??=new(window.AudioContext||window.webkitAudioContext)();return luisterAc.resume()};
// na de klik op Begin: geluid toestaan en de stemmen alvast ophalen, de robots eerst
async function laadStemmen(){try{audioAan().catch(()=>{})}catch(e){}if(zuinig)return;await spraakScript;if(!window.SprAAk)return;for(const id of new Set(['saartje','aadje',...Object.values(WIE).map(w=>w.stem).filter(Boolean)]))try{await(await sprekerVan(id)).preload(optiesVoor(id));stemKlaar.add(id)}catch(e){console.warn('Stem laden mislukt:',id,e)}}
let beginKlok;
// even wachten, zodat snel doorklikken geen zinnen laat maken die niemand hoort
function praatVanzelf(){clearTimeout(beginKlok);beginKlok=setTimeout(()=>{const p=document.getElementById('paneel'),b=p.querySelector('.lees'),wie=p.dataset.wie;if(vanzelf&&geluid&&!p.hidden&&b&&!luisterKnop&&profielVan(wie))leesVoor(b,wie,p,true)},250)}

// ---------- afspelen ----------
let beurt=0,bronnen=[],luisterAc=null,luisterKnop=null;
function knopStand(b,stand,tekst){b.classList.toggle('bezig',stand==='praat');b.classList.toggle('laadt',stand==='laadt');b.querySelector('span').textContent=tekst;b.setAttribute('aria-label',tekst);b.title=tekst}
function zwijg(){beurt++;for(const b of bronnen){b.onended=null;try{b.stop()}catch(e){}}bronnen=[];if(window.speechSynthesis)speechSynthesis.cancel();if(luisterKnop){knopStand(luisterKnop,'',luisterKnop.dataset.rust);luisterKnop=null}opSpraak(false)}
// de mond van de robot beweegt mee; hoofd.js vult dit in
let opSpraak=()=>{};
async function leesVoor(b,wie,pan,auto){
 clearTimeout(beginKlok);const id=profielVan(wie);
 if(luisterKnop){zwijg();return}
 zwijg();const ik=beurt,regels=paneelTekst(pan,auto);if(!regels.length)return;luisterKnop=b;
 if(!id){apparaatStem(b,regels,ik);return}
 vanzelf=true;knopStand(b,'laadt',stemKlaar.has(id)?'Even denken':'Stem laden');
 try{
  await audioAan();
  await spraakScript;if(ik!==beurt)return;if(!window.SprAAk)throw Error('sprAAk is niet geladen');
  let straks=0,laatste;
  for(const zin of stukken(regels)){const g=await maakZin(id,zin);if(ik!==beurt)return;
   const buf=luisterAc.createBuffer(1,g.samples.length,g.sampleRate);buf.copyToChannel(g.samples,0);
   const s=luisterAc.createBufferSource();s.buffer=buf;s.connect(luisterAc.destination);straks=Math.max(straks,luisterAc.currentTime+.03);s.start(straks);straks+=buf.duration+.15;
   laatste=new Promise(ok=>s.onended=ok);bronnen.push(s);knopStand(b,'praat','Stop');opSpraak(true)}
  await laatste;if(ik===beurt)zwijg()
 }catch(e){if(ik!==beurt)return;console.error('sprAAk:',e);apparaatStem(b,regels,ik,true)}}
// iemand zonder profiel, of sprAAk is niet bereikbaar: dan de stem van het apparaat
window.speechSynthesis?.getVoices(); // de browser haalt zijn stemmenlijst pas op na de eerste vraag
function apparaatStem(b,regels,ik,reserve){
 const nl=window.speechSynthesis?speechSynthesis.getVoices().filter(v=>v.lang.toLowerCase().startsWith('nl')):[],s=nl.find(v=>v.localService)||nl[0];
 if(!s){zwijg();knopStand(b,'','Geen Nederlandse stem op dit apparaat');return}
 const u=new SpeechSynthesisUtterance(regels.map(spreek).join(' ').replace(/sAArtje/g,'Saartje').replace(/AAdje/g,'Aadje'));u.voice=s;u.lang=s.lang;u.rate=.95;u.onstart=()=>{if(ik===beurt)opSpraak(true)};u.onend=u.onerror=()=>{if(ik===beurt)zwijg()};knopStand(b,'praat',reserve?'Stop (reservestem)':'Stop');speechSynthesis.speak(u)}
