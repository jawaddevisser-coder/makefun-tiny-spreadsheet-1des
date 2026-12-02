import fs from"node:fs";
const{MAKEFUN_INPUT_DIR:I="/input",MAKEFUN_OUTPUT_DIR:U="/output"}=process.env;
const[v0,v1,v2,v3,v4,v5]=["#VALUE!","#DIV/0!","#REF!","#NAME?","#N/A","#NUM!"].map(c=>({e:c}));
const e=v=>v&&v.e;
const F=x=>isFinite(x)?x:v5;
function N(v){if(typeof v!="string")return typeof v=="number"?v:v===null?0:e(v)?v:+v;const m=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);return m?m[2]?+m[1]/100:+m[1]:v0}
function T(v){return typeof v=="string"?v:v===null?"":e(v)?v:typeof v=="boolean"?v?"TRUE":"FALSE":""+(+v.toPrecision(15))}
function Y(v){return typeof v=="boolean"?v:e(v)?v:v===null?false:typeof v=="number"?v!==0:/^(true|false)$/i.test(v)?v.toUpperCase()=="TRUE":v0}
const R=v=>typeof v=="number"?0:typeof v=="string"?1:2;
const B=v=>typeof v=="number"?0:typeof v=="string"?"":false;
function O(a,b){if(a===null)a=B(b);if(b===null)b=B(a);const x=R(a),y=R(b);if(x!==y)return x-y;if(x==1){const l=a.toLowerCase(),m=b.toLowerCase();return(l>m)-(l<m)}return a-b}
function V(s){return s[0]=="'"?s.slice(1):s=="TRUE"?true:s=="FALSE"?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s}
function f(v){return e(v)?v.e:typeof v=="boolean"?v?"TRUE":"FALSE":typeof v=="string"?JSON.stringify(v):v===null?"0":""+(v||0)}
const TR=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|([<>=]+|[-+*/^&%(),]))/y;
const K=[v=>[0,+v],v=>[0,v.slice(1,-1).replaceAll('""','"')],v=>[1,v.replaceAll("$","")],v=>[2,v.toUpperCase()],v=>[3,v]];
function W(s){return[s.charCodeAt(0)-64,+s.slice(1)]}
function G(s,R){const T=[];let x;TR.lastIndex=0;while(x=TR.exec(s)){let k=1;while(x[k]===void 0)k++;T.push(K[k-1](x[k]))}let i=0;const q=v=>T[i]?.[0]==3&&T[i][1]==v;const B=(n,o)=>()=>{let a=n();while(T[i]?.[0]==3&&o.includes(T[i][1])){const x=T[i++][1];a=[4,x,a,n()]}return a};const k=()=>{const t=T[i++];if(t[0]==0)return[5,t[1]];if(t[0]==1){const q=t[1].split(":");const a=W(q[0]);if(!q[1]){const n=[6,...a,...a];R.push(n);return n}const b=W(q[1]);const n=[6,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];R.push(n);return n}if(t[0]==2){if(q("(")){i++;const g=[];if(!q(")"))do{g.push(z())}while(q(",")&&i++);if(!q(")"))throw 0;i++;return[7,t[1],g]}return t[1]=="TRUE"?[5,true]:t[1]=="FALSE"?[5,false]:[8,t[1]]}const a=z();i++;return a};const u=()=>{if(q("-")||q("+")){const o=T[i++][1];return[9,o,u()]}return k()};const t=()=>{let a=u();while(q("%")){i++;a=[10,a]}return a};const w=B(t,"^"),m=B(w,"*/"),d=B(m,"+-"),g=B(d,"&"),z=B(g,"=<> <><=>=");return z()}
function Q(t){const d={},m=[];
for(const s of t.split("\n")){if(!s)continue;const[g,h]=s.split("\t"),[c,r]=W(g),x={ref:g,c,r,f:h[0]=="="};if(x.f){x.R=[];x.ast=G(h.slice(1),x.R);m.push(x)}else x.v=V(h);d[r*32+c]=x}
const p=new Map();for(const x of m){const o=new Set();for(const q of x.R)for(const g of m)if(g.c>=q[1]&&g.c<=q[3]&&g.r>=q[2]&&g.r<=q[4])o.add(g);p.set(x,o)}
const Z=new Set();let j=0;const D=new Map(),k=[],U=new Set();
const v=a=>{D.set(a,[j,j++]);k.push(a);U.add(a);let w=j-1;for(const b of p.get(a)){if(!D.has(b)){v(b);w=Math.min(w,D.get(b)[1])}else if(U.has(b))w=Math.min(w,D.get(b)[0])}D.get(a)[1]=w;if(w==D.get(a)[0]){const c=[];let x;do{x=k.pop();U.delete(x);c.push(x)}while(x!==a);if(c.length>1||p.get(a).has(a))for(const y of c)Z.add(y)}};
for(const a of m)if(!D.has(a))v(a);
function y(c,r){const x=d[r*32+c];if(x===void 0)return null;if(!x.f)return x.v;if(Z.has(x))return{e:"#CIRC!"};if(x.v===void 0)x.v=(v=>v===null?0:v===void 0?v0:v)(u(x.ast));return x.v}
function h(q){const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(y(c,r));return o}
function n(a){const o=[];for(const x of a){const v=x[0]==6?h(x):[N(u(x))];for(const w of v){if(e(w))return w;if(typeof w=="number")o.push(w)}}return o}
function I(v,a,s){let f=-1;for(let k=0;k<a.length;k++){const x=a[k];if(x===null||e(x)||R(x)!=R(v))continue;const o=O(x,v);if(!s){if(!o)return k;continue}if(s==1?o<=0:o>=0)f=k;else break}return f}
const w=v=>(x=>e(x)?x:Math.trunc(x))(N(v));
const o=(a,b,c)=>a.length>=b&&a.length<=c;
function z(a,b){if(!o(a,1,2))return v0;const s=T(u(a[0]));if(e(s))return s;const n=a.length==2?w(u(a[1])):1;if(e(n))return n;if(n<0)return v0;return b?s.slice(0,n):s.slice(-n||1/0)}
function J(a,b){if(!o(a,1,1))return v0;let n=N(u(a[0]));if(e(n))return n;if((n=Math.floor(n))<61||n>2958465)return v5;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][b]}
const $={
SUM(a){const x=n(a);return e(x)?x:F(x.reduce((s,v)=>s+v,0))},
AVERAGE(a){const x=n(a);return e(x)?x:x.length?F(x.reduce((s,v)=>s+v,0)/x.length):v1},
MIN(a){const x=n(a);return e(x)?x:x.length?Math.min(...x):0},
MAX(a){const x=n(a);return e(x)?x:x.length?Math.max(...x):0},
COUNT(a){let s=0;for(const x of a){if(x[0]==6){for(const v of h(x))if(typeof v=="number")s++}else{const v=u(x);s+=+(typeof v=="number"||typeof v=="boolean"||(typeof v=="string"&&!e(N(v))))}}return s},
IF(a){if(!o(a,2,3))return v0;const c=Y(u(a[0]));if(e(c))return c;return c?u(a[1]):a.length==3?u(a[2]):false},
VLOOKUP(a){if(!o(a,3,4))return v0;const v=u(a[0]);if(e(v))return v;if(v===null)return v4;const q=a[1];if(q[0]!=6)return v0;const c=w(u(a[2]));if(e(c))return c;const s=a.length==4?Y(u(a[3])):true;if(e(s))return s;if(c<1)return v0;if(c>q[3]-q[1]+1)return v2;const k=I(v,h([6,q[1],q[2],q[1],q[4]]),s?1:0);if(k<0)return v4;return y(q[1]+c-1,q[2]+k)},
INDEX(a){if(!o(a,2,3))return v0;const q=a[0];if(q[0]!=6)return v0;let r=w(u(a[1]));if(e(r))return r;let c=1;if(a.length==3){c=w(u(a[2]));if(e(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return v0;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return v2;return y(q[1]+c-1,q[2]+r-1)},
MATCH(a){if(!o(a,2,3))return v0;const v=u(a[0]);if(e(v))return v;if(v===null)return v4;const q=a[1];if(q[0]!=6)return v0;let s=a.length==3?w(u(a[2])):1;if(e(s))return s;s=Math.sign(s);if(q[2]!=q[4]&&q[1]!=q[3])return v4;const k=I(v,h(q),s);return k<0?v4:k+1},
CONCAT(a){let s="",z;for(const x of a)for(const w of x[0]==6?h(x):[u(x)]){if(e(z=T(w)))return z;s+=z}return s},
LEFT:a=>z(a,1),RIGHT:a=>z(a,0),
LEN(a){if(!o(a,1,1))return v0;const s=T(u(a[0]));return e(s)?s:s.length},
DATE(a){if(!o(a,3,3))return v0;const s=a.map(x=>w(u(x))),z=s.find(e);if(z)return z;const[y,m,d]=s;if(y<1900||y>9999)return v5;const q=Date.UTC(y,m-1,d)/864e5+25569;if(q<61||q>2958465)return v5;return q},
YEAR:a=>J(a,0),MONTH:a=>J(a,1),DAY:a=>J(a,2)};
function u(n){const k=n[0];
if(k==5)return n[1];
if(k==6)return n[1]==n[3]&&n[2]==n[4]?y(n[1],n[2]):v0;
if(k==8)return v3;
if(k==9){const x=u(n[2]);if(n[1]=="+")return x;const z=N(x);return e(z)?z:-z||0}
if(k==10){const x=N(u(n[1]));return e(x)?x:x/100}
if(k==7)return($[n[1]]||(()=>v3))(n[2]);
const o=n[1],a=u(n[2]),c=u(n[3]);
if(o=="&"){const s=T(a);if(e(s))return s;const x=T(c);return e(x)?x:s+x}
if(o[0]=="="||o[0]=="<"||o[0]==">"){if(e(a))return a;if(e(c))return c;const x=O(a,c);return{"=":x==0,"<>":x!=0,"<":x<0,">":x>0,"<=":x<=0,">=":x>=0}[o]}
const x=N(a);if(e(x))return x;const z=N(c);if(e(z))return z;
if(o=="+")return F(x+z);if(o=="-")return F(x-z);if(o=="*")return F(x*z);
if(o=="/")return z==0?v1:F(x/z);
if(!x){if(!z)return v5;if(z<0)return v1}
const p=x**z;return p!=p?v5:F(p)}
const x=[];for(const q of Object.values(d))if(q.f)x.push(q.ref+"\t"+f(y(q.c,q.r)));return x.length?x.join("\n")+"\n":""}
for(const i of fs.readdirSync(I).sort()){fs.mkdirSync(U+"/"+i,{recursive:true});fs.writeFileSync(U+"/"+i+"/values.txt",Q(fs.readFileSync(I+"/"+i+"/workbook.txt","utf8")))}
