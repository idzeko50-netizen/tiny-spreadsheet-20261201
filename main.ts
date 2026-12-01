import{mkdirSync as k,readdirSync as d,readFileSync as r,writeFileSync as w}from'node:fs';
const P=process.env,I=P.MAKEFUN_INPUT_DIR??'/input',O=P.MAKEFUN_OUTPUT_DIR??'/output';
const isN=v=>typeof v=='number',isS=v=>typeof v=='string',isB=v=>typeof v=='boolean',eD={e:'#DIV/0!'},eV={e:'#VALUE!'},eR={e:'#REF!'},eN={e:'#NAME?'},eA={e:'#N/A'},eU={e:'#NUM!'},eC={e:'#CIRC!'},isE=v=>v&&v.e,fl=Math.floor;
const D=(y,m,d)=>{y-=m<=2?1:0;const e=fl(y/400),o=y-e*400;return e*146097+o*365+(o/4|0)-(o/100|0)+((153*(m+(m>2?-3:9))+2)/5|0)+d-1-719468};
const C=z=>{z+=719468;const e=(z/146097)|0,d=z-e*146097,o=((d-(d/1460|0)+(d/36524|0)-(d/146096|0))/365)|0,y=d-(365*o+(o/4|0)-(o/100|0)),p=((5*y+2)/153)|0,m=p+(p<10?3:-9);return[o+e*400+(m<=2?1:0),m,y-((153*p+2)/5|0)+1]};
const EP=D(1899,12,30),fin=x=>Number.isFinite(x)?x:eU;
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function ps(s){const t=[];let i=0,m,e;TK.lastIndex=0;while(TK.lastIndex<s.length&&(m=TK.exec(s)))t.push(m);
const op=v=>t[i]?.[5]===v;
const bin=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
function pr(){const x=t[i++];
if(x[1])return['l',+x[1]];
if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const r=x[3].replaceAll('$','').split(':'),p=at(r[0]),q=at(r[1]||r[0]);
return['g',Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1]),r[1]?0:1]}
if(x[4]){const w=x[4].toUpperCase();
if(op('(')){i++;const a=[];for(;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a]}
return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['n',w]}
return(e=cmp(),i++,e)}
const un=()=>op('-')||op('+')?['u',t[i++][5],un()]:pr();
const pc=()=>{let a=un();while(op('%')){i++;a=['p',a]}return a};
const cmp=bin(bin(bin(bin(bin(pc,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return cmp()}
function wb(text){
const M={},ord=[];
for(const line of text.split('\n')){if(!line)continue;
const[ref,s]=line.split('\t'),[c,r]=at(ref),x={c,r};
if(s[0]=='='){x.a=ps(s.slice(1));ord.push([ref,c,r])}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M[r*32+c]=x}
const circ=new Set(),stk=[];
const get=(c,r)=>{const x=M[r*32+c];if(!x)return null;if(!x.a)return x.v;
if(circ.has(x))return eC;if(x.v!==undefined)return x.v;
const i=stk.indexOf(x);if(i>=0){for(let j=i;j<stk.length;j++)circ.add(stk[j]);return eC}
stk.push(x);x.v=ev(x.a)??0;stk.pop();return x.v};
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=v=>{if(isN(v))return v;if(v===null)return 0;if(isE(v))return v;
if(isB(v))return+v;const m=NR.exec(v);return m?m[2]=='%'?+m[1]/100:+m[1]:eV};
const tt=v=>isS(v)?v:v===null?'':isE(v)?v:isB(v)?(v?'TRUE':'FALSE'):v===0?'0':''+ +v.toPrecision(15);
const tb=v=>{if(isB(v)||isE(v))return v;if(v===null)return false;
if(isN(v))return v!==0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:eV};
const rk=v=>isN(v)?0:isS(v)?1:2;
const df=v=>isN(v)?0:isS(v)?'':false;
const od=(a,b)=>{if(a===b)return 0;if(a===null)a=df(b);else if(b===null)b=df(a);
const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;
if(x==1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;
return a<b?-1:a>b?1:0};
const rc=x=>x[0]=='g'?x:null;
const all=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(get(c,r));return o};
const nums=a=>{const o=[];for(const n of a){const q=rc(n);
if(q){for(const v of all(q)){if(isE(v))return v;if(isN(v))o.push(v)}}
else{const v=tn(ev(n));if(isE(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];
if(x===null||isE(x)||rk(x)!=rk(v))continue;const o=od(x,v);
if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const wi=a=>{const v=tn(ev(a));return isE(v)?v:Math.trunc(v)},ck=(a,l,h)=>a.length<l||a.length>h;
const sd=(a,l)=>{if(ck(a,1,2))return eV;
const t=tt(ev(a[0]));if(isE(t))return t;
const n=a.length==2?wi(a[1]):1;if(isE(n))return n;
if(n<0)return eV;return l?t.slice(0,n):n==0?'':t.slice(-n)};
const pt=(a,k)=>{if(ck(a,1,1))return eV;let n=tn(ev(a[0]));
if(isE(n))return n;return(n=fl(n))<61||n>2958465?eU:C(n+EP)[k]};
const ag=(a,m)=>{const x=nums(a);if(isE(x))return x;
if(m<2){const s=x.reduce((s,y)=>s+y,0);return m?x.length?fin(s/x.length):eD:fin(s)}
return x.reduce((p,y)=>m==2?y<p?y:p:y>p?y:p,x.length?x[0]:0)};
const F={
SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);
if(q){for(const v of all(q))if(isN(v))n++}
else{const v=ev(x);if(isN(v))n++;else if(isB(v)||(isS(v)&&!isE(tn(v))))n++}}return n},
IF:a=>{if(ck(a,2,3))return eV;const c=tb(ev(a[0]));
if(isE(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(ck(a,3,4))return eV;const v=ev(a[0]);
if(isE(v))return v;if(v===null)return eA;const q=rc(a[1]);if(!q)return eV;
const col=wi(a[2]);if(isE(col))return col;
const ap=a.length==4?tb(ev(a[3])):true;if(isE(ap))return ap;
if(col<1)return eV;if(col>q[3]-q[1]+1)return eR;
const k=lk(v,all({...q,3:q[1]}),ap?1:0);return k<0?eA:get(q[1]+col-1,q[2]+k)},
INDEX:a=>{if(ck(a,2,3))return eV;const q=rc(a[0]);if(!q)return eV;
let r=wi(a[1]);if(isE(r))return r;let c=1;
if(a.length==3){c=wi(a[2]);if(isE(c))return c}
else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}
if(r<1||c<1)return eV;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return eR;
return get(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(ck(a,2,3))return eV;const v=ev(a[0]);
if(isE(v))return v;if(v===null)return eA;const q=rc(a[1]);if(!q)return eV;
let t=1;if(a.length==3){t=wi(a[2]);if(isE(t))return t;t=Math.sign(t)}
if(q[2]!=q[4]&&q[1]!=q[3])return eA;
const k=lk(v,all(q),t);return k<0?eA:k+1},
CONCAT:a=>{let s='';for(const n of a){const q=rc(n);
for(const v of q?all(q):[ev(n)]){const t=tt(v);if(isE(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(ck(a,1,1))return eV;const t=tt(ev(a[0]));return isE(t)?t:t.length},
DATE:a=>{if(ck(a,3,3))return eV;const p=a.map(wi);
for(const x of p)if(isE(x))return x;
if(p[0]<1900||p[0]>9999)return eU;
const mo=p[0]*12+p[1]-1,yy=fl(mo/12),s=D(yy,mo-yy*12+1,1)+p[2]-1-EP;
return s<61||s>2958465?eU:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){const k=n[0];
if(k=='l')return n[1];
if(k=='g')return n[5]?get(n[1],n[2]):eV;
if(k=='n')return eN;
if(k=='u'){const v=ev(n[2]);if(n[1]=='+')return v;const x=tn(v);return isE(x)?x:-x||0}
if(k=='p'){const x=tn(ev(n[1]));return isE(x)?x:x/100}
if(k=='f'){const f=F[n[1]];return f?f(n[2]):eN}
return bn(n[1],ev(n[2]),ev(n[3]))}
function bn(op,a,b){
if(op=='&'){const s=tt(a);if(isE(s))return s;const t=tt(b);return isE(t)?t:s+t}
if('<=>'.includes(op[0])){if(isE(a))return a;if(isE(b))return b;
const o=od(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0}
const x=tn(a);if(isE(x))return x;const y=tn(b);if(isE(y))return y;
if(op=='/')return y==0?eD:fin(x/y);
if(op!='^')return fin(op=='+'?x+y:op=='-'?x-y:x*y);
if(x==0&&y==0)return eU;if(x==0&&y<0)return eD;
const p=x**y;return p!=p?eU:fin(p)}
return ord.map(a=>{const v=get(a[1],a[2]);return a[0]+'\t'+(isE(v)?v.e:isB(v)?v?'TRUE':'FALSE':isS(v)?JSON.stringify(v):v===null?'0':''+(v||0))+'\n'}).join('')}
for(const id of d(I).sort()){
k(O+'/'+id,{recursive:true});
w(O+'/'+id+'/values.txt',wb(r(I+'/'+id+'/workbook.txt','utf8')))}
