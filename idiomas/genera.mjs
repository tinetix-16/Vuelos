// Genera en.html y nombres-en.js a partir de index.html y ciudades.js. Uso: node idiomas/genera.mjs
// Avisa de los textos que siguen en español para que no se quede ninguno sin traducir
import fs from 'node:fs';import {createRequire} from 'node:module';
const req=createRequire(process.env.ACORN||import.meta.url),acorn=req('acorn'),walk=req('acorn-walk');
const R=new URL('../',import.meta.url).pathname,s=fs.readFileSync(R+'index.html','utf8');
const DIC=fs.readFileSync(R+'idiomas/en.txt','utf8').split('\n').filter(l=>l&&l[0]!=='#').map(l=>{const i=l.indexOf(' => ');let a=l.slice(0,i),b=l.slice(i+4);const ex=a[0]==='=';if(ex)a=a.slice(1);b=b.replace(/(\p{L})'(?=\p{L})/gu,'$1’');return {a,b,ex,n:0}});
const ex=new Map(DIC.filter(x=>x.ex).map(x=>[x.a,x])),fr=DIC.filter(x=>!x.ex).sort((x,y)=>y.a.length-x.a.length);
const L=/[\p{L}]/u;
const pon=t=>{const e=ex.get(t);if(e){e.n++;return e.b}
  const M=[];let u=t; // las traducciones se guardan aparte para no traducir dos veces
  for(const x of fr){let i=0;while((i=u.indexOf(x.a,i))>=0){const p=u[i-1]||'',q=u[i+x.a.length]||'';if((L.test(x.a[0])&&L.test(p))||(L.test(x.a.at(-1))&&L.test(q))){i++;continue}x.n++;M.push(x.b);const k=String.fromCharCode(0xE000+M.length-1);u=u.slice(0,i)+k+u.slice(i+x.a.length);i++}}
  return u.replace(/[\uE000-\uF8FF]/g,c=>M[c.charCodeAt(0)-0xE000])};
let h=s;const T=[];const re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m;const Z=[];
while(m=re.exec(s)){const a=m.index+m[0].indexOf('>')+1;Z.push([a,a+m[1].length]);walk.full(acorn.parse(m[1],{ecmaVersion:2024}),n=>{if(n.type==='Literal'&&typeof n.value==='string')T.push([a+n.start+1,a+n.end-1]);if(n.type==='TemplateElement')T.push([a+n.start,a+n.end])})}
const st=[/<style[\s\S]*?<\/style>/.exec(s)].map(x=>[x.index,x.index+x[0].length]),no=[...Z,...st].sort((a,b)=>a[0]-b[0]);let p=0;for(const [a,b] of [...no,[s.length,s.length]]){T.push([p,a]);p=b}
const fuera=[];T.sort((a,b)=>b[0]-a[0]);for(const [a,b] of T){const x=h.slice(a,b),y=pon(x);if(y!==x)h=h.slice(0,a)+y+h.slice(b);
  const v=y.replace(/<[^>]*>/g,' ');if(/[¿¡ñ]|(?<!\p{L})(el|la|los|las|de|del|que|con|sin|para|más|tu|tus|una?|días?|vuelos?|precios?|ya|has|esta?|búsqueda|desde|hasta)(?!\p{L})/iu.test(v)&&!/^[\w-]+$/.test(v))fuera.push(s.slice(0,a).split('\n').length+': '+v.trim().slice(0,120))}
const cam=(a,b)=>{if(h.split(a).length!==2)throw Error('No encaja: '+a.slice(0,80));h=h.replace(a,()=>b)};
cam('<html lang="es">','<html lang="en">');cam("IDI='es'","IDI='en'");cam("new Intl.DisplayNames('es',{type:'region'})","new Intl.DisplayNames('en',{type:'region'})");
cam('<script src="ciudades.js','<script src="nombres-en.js?1"></script>\n<script src="ciudades.js');
cam("return [c,{c,city,cc,tz:ZONAS[z],alt}]","return [c,{c,city:NOMBRES[c]||city,cc,tz:ZONAS[z],alt:alt+' '+city}]");
cam("const horTxt=([a,b],i)=>{","const horTxt=([a,b],i)=>{const H=v=>String(v%24).padStart(2,'0')+':00';if(1)return a>LIM(i)[0]?b<LIM(i)[1]?`${H(a)} to ${H(b)}`:'after '+H(a):b<LIM(i)[1]?'before '+H(b):'any time';");
cam("const esc=(n,w)=>","const esc=(n,w)=>n?n+(n===1?' stop':' stops')+(w==null?'':w>LARGA?', long wait':', short wait'):'Direct';const escES=(n,w)=>");
cam("/[<>]/.test(e.message)||!/^[A-ZÁÉÍÓÚ]/.test(e.message)?'The price","1?'The price");cam("falla=m=>","falla=m=>1?'Could not connect. Try again later.':");
cam("nombres=(L,y='y')","nombres=(L,y='and')");h=h.replaceAll(",'o')}",",'or')}");
cam("f.web&&'In '+f.web","f.web&&'On '+f.web");
for(const x of h.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g))acorn.parse(x[1],{ecmaVersion:2024}); // si algo se ha roto, no se escribe
fs.writeFileSync(R+'en.html',h);
const g={window:{}};new Function('window',fs.readFileSync(R+'ciudades.js','utf8'))(g.window);const AP=JSON.parse(fs.readFileSync(R+'idiomas/ciudades-en.json','utf8')),N={};
for(const l of g.window.CIUDADES.split('\n')){const [c,n]=l.split('|');if(AP[c]&&AP[c]!==n)N[c]=AP[c]}
fs.writeFileSync(R+'nombres-en.js','/* Nombres de ciudades en inglés, cuando cambian. Lo genera idiomas/genera.mjs */\nwindow.NOMBRES='+JSON.stringify(N)+';\n');
console.log('en.html',h.length,'nombres',Object.keys(N).length);console.log('SIN USAR:',DIC.filter(x=>!x.n).map(x=>x.a).join(' | '));console.log('POR REVISAR:\n'+fuera.join('\n'));
