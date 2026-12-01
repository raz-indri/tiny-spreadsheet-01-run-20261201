import fs from'node:fs';
const VL={e:'#VALUE!'},NA={e:'#N/A'},RF={e:'#REF!'},DV={e:'#DIV/0!'},NM={e:'#NUM!'},NP={e:'#NAME?'},CC={e:'#CIRC!'},isE=v=>v&&v.e;
function chk(v){if(isE(v))throw v;return v}
function num(v){if(v===null)return 0;if(typeof v!='string')return isE(v)?v:typeof v=='number'?v:v?1:0;let s=v.trim(),m=/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?%?$/i.exec(s);if(!m)return VL;let p=s.endsWith('%'),n=Number(p?s.slice(0,-1):s);return p?n/100:n}
function txt(v){if(typeof v=='number')return String(+v.toPrecision(15));return v===null?'':typeof v=='string'?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):v}
function boo(v){if(typeof v=='boolean')return v;if(v===null)return false;if(typeof v=='number')return v!==0;if(isE(v))return v;return{true:true,false:false}[v.toLowerCase()]??VL}
function ni(v){v=num(v);return isE(v)?v:Math.trunc(v)}
function tk(s){J=0;return[...s.matchAll(/\s+|"((?:[^"]|"")*)"|(\d+\.?\d*)|(\$?[A-Z]\$?\d+)|([A-Z]+)|(<>|<=|>=|.)/gi)].map(m=>m[1]!=null?['s',m[1].replace(/""/g,'"')]:m[2]?['n',+m[2]]:m[3]?['r',m[3].replace(/\$/g,'').toUpperCase()]:m[4]?['w',m[4].toUpperCase()]:m[5]?['o',m[5]]:0).filter(x=>x)}
let K,J;
const Q=['<=>','&','+-','*/','^'];
function px(l){if(l==5){let t=K[J];if(t&&t[0]=='o'&&'+-'.includes(t[1])){J++;let x=px(5);return t[1]=='-'?['u','-',x]:x}let x=pp();while(K[J]&&K[J][1]=='%'){J++;x=['p',x]}return x}let x=px(l+1);while(K[J]&&Q[l].includes(K[J][1][0])){let o=K[J++][1];let y=px(l+1);x=['o',o,x,y]}return x}
function pp(){let t=K[J++];if(t[0]=='o'&&t[1]=='('){let e=px(0);J++;return e}if(t[0]=='w'){if(t[1]=='TRUE'||t[1]=='FALSE')return['b',t[1]=='TRUE'];if(K[J]&&K[J][1]=='('){J++;let a=[];while(K[J][1]!=')'){a.push(px(0));if(K[J][1]==',')J++}J++;return['f',t[1],a]}return['e']}if(t[0]=='r'){let c=t[1].charCodeAt(0)-65,r=+t[1].slice(1);if(K[J]&&K[J][1]==':'){J++;let u=K[J++],c2=u[1].charCodeAt(0)-65,r2=+u[1].slice(1);return['g',c<c2?c:c2,r<r2?r:r2,Math.abs(c-c2)+1,Math.abs(r-r2)+1]}return['r',c,r,1,1]}return t[0]=='n'||t[0]=='s'?t:['e']}
let cells;
function cellVal(c,r){let i=(r-1)*26+c,cl=cells[i];if(!cl)return null;if(cl.m!==undefined)return cl.m;let v=cl.k=='f'?(cl.c?CC:ev(cl.a)):cl.v;return cl.m=v}
function cellsOf(a){let o=[];for(let r=a[2];r<a[2]+a[4];r++)for(let c=a[1];c<a[1]+a[3];c++)o.push(cellVal(c,r));return o}
function refs(n,s){if(!Array.isArray(n))return;if(n[0]=='r'||n[0]=='g'){for(let r=n[2],i=(n[2]-1)*26+n[1];r<n[2]+n[4];r++,i+=26-n[3])for(let e=0;e<n[3];e++,i++)if(cells[i]&&cells[i].k=='f')s.add(i)}else for(let k of n)if(Array.isArray(k))refs(k,s)}
function onCyc(x){let s=new Set(),q=[x];while(q.length){let c=q.pop(),t=new Set();refs(cells[c].a,t);for(let d of t)if(d==x)return true;else if(!s.has(d))s.add(d),q.push(d)}return false}
function cmpv(a,b){if(typeof a=='string'){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
function bl(v,o){return v===null?(o===null?0:typeof o=='number'?0:typeof o=='string'?'':false):v}
function cmp(o,a,b){a=bl(a,b);b=bl(b,a);let r=typeof a==typeof b?cmpv(a,b):'nsb'.indexOf((typeof a)[0])-'nsb'.indexOf((typeof b)[0]);return{'=':r==0,'<>':r!=0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o]}
function pw(a,b){let r=a?Math.pow(a,b):b?b<0?DV:0:NM;return r!==r?NM:r}
function ar(o,a,b){a=num(a);if(isE(a))return a;b=num(b);if(isE(b))return b;let r=o=='+'?a+b:o=='-'?a-b:o=='*'?a*b:o=='/'?b==0?DV:a/b:pw(a,b);return isE(r)?r:!isFinite(r)?NM:r}
function lk(v,L,t){let ty=typeof v,last=-1;for(let i=0;i<L.length;i++){let c=L[i];if(c===null||isE(c)||typeof c!=ty)continue;let r=cmpv(c,v);if(!t){if(!r)return i}else{if(r*t>0)break;last=i}}return t?last:-1}
function ev(n){let k=n[0];return k=='n'||k=='s'||k=='b'?n[1]:k=='e'?NP:k=='r'?cellVal(n[1],n[2]):k=='g'?VL:k=='p'?((v)=>isE(v)?v:v/100)(num(ev(n[1]))):k=='u'?((v)=>isE(v)?v:-v)(num(ev(n[2]))):k=='o'?bin(n):fn(n)}
function bin(n){let a=ev(n[2]);if(isE(a))return a;let b=ev(n[3]);if(isE(b))return b;let o=n[1];return o=='&'?txt(a)+txt(b):'<=>'.includes(o[0])?cmp(o,a,b):ar(o,a,b)}
function agg(nm,A){if(!A.length)return VL;let L=[];for(let a of A){if('rg'.includes(a[0]))for(let v of cellsOf(a)){chk(v);if(typeof v=='number')L.push(v)}else L.push(chk(num(ev(a))))}let s=0;for(let v of L)s+=v;if(!isFinite(s))return NM;return{SUM:s,AVERAGE:L.length?s/L.length:DV,MIN:L.length?Math.min(...L):0,MAX:L.length?Math.max(...L):0}[nm]}
function cnt(A){if(!A.length)return VL;let c=0;for(let a of A){if('rg'.includes(a[0])){for(let v of cellsOf(a))if(typeof v=='number')c++}else{let v=ev(a);c+=typeof v=='number'||typeof v=='boolean'?1:typeof v=='string'&&!isE(num(v))?1:0}}return c}
function fn(n){let nm=n[1],A=n[2];try{
if(/^(SUM|AVERAGE|MIN|MAX)$/.test(nm))return agg(nm,A);
if(nm=='COUNT')return cnt(A);
if(nm=='IF'){if(A.length<2||A.length>3)return VL;let c=chk(boo(ev(A[0])));if(c)return ev(A[1]);return A[2]?ev(A[2]):false}
if(nm=='CONCAT'){if(!A.length)return VL;let o='';for(let a of A){if('rg'.includes(a[0])){for(let v of cellsOf(a)){chk(v);o+=txt(v)}}else o+=txt(chk(ev(a)))}return o}
if(/^(LEFT|RIGHT)$/.test(nm)){if(!A.length||A.length>2)return VL;let s=chk(txt(ev(A[0])));let q=1;if(A[1])q=chk(ni(ev(A[1])));if(q<0)return VL;return nm=='LEFT'?s.slice(0,q):q>=s.length?s:s.slice(s.length-q)}
if(nm=='LEN'){if(A.length!=1)return VL;let s=chk(txt(ev(A[0])));return s.length}
if(nm=='DATE'){if(A.length!=3)return VL;let[y,m,d]=A.map(x=>chk(ni(ev(x))));if(y<1900||y>9999)return NM;let s=Date.UTC(y,m-1,d)/864e5+25569;if(!(s>=61&&s<=2958465))return NM;return s}
if(/^(YEAR|MONTH|DAY)$/.test(nm)){if(A.length!=1)return VL;let s=chk(num(ev(A[0])));s=Math.floor(s);if(!(s>=61&&s<=2958465))return NM;let dt=new Date((s-25569)*864e5);return nm=='YEAR'?dt.getUTCFullYear():nm=='MONTH'?dt.getUTCMonth()+1:dt.getUTCDate()}
if(nm=='VLOOKUP'){if(A.length<3||A.length>4)return VL;let v=chk(ev(A[0]));if(v===null)return NA;let g=A[1];if(!'rg'.includes(g[0]))return VL;let col=chk(ni(ev(A[2])));let ap=true;if(A[3])ap=chk(boo(ev(A[3])));if(col<1)return VL;if(col>g[3])return RF;let p=lk(v,cellsOf(['g',g[1],g[2],1,g[4]]),ap?1:0);if(p<0)return NA;return cellVal(g[1]+col-1,g[2]+p)}
if(nm=='INDEX'){if(A.length<2||A.length>3)return VL;let g=A[0];if(!'rg'.includes(g[0]))return VL;let r,c;if(A.length==2){let q=chk(ni(ev(A[1])));if(g[4]==1&&g[3]>1){r=1;c=q}else{r=q;c=1}}else{r=chk(ni(ev(A[1])));c=chk(ni(ev(A[2])))}if(r<1||c<1)return VL;if(r>g[4]||c>g[3])return RF;return cellVal(g[1]+c-1,g[2]+r-1)}
if(nm=='MATCH'){if(A.length<2||A.length>3)return VL;let v=chk(ev(A[0]));if(v===null)return NA;let g=A[1];if(!'rg'.includes(g[0]))return VL;let t=1;if(A[2]){t=chk(ni(ev(A[2])));t=t>0?1:t<0?-1:0}if(g[3]>1&&g[4]>1)return NA;let p=lk(v,cellsOf(g),t);return p<0?NA:p+1}
return NP}catch(e){return e}}
function fmt(v){if(v===null)return'0';if(isE(v))return v.e;return typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):''+v}
for(let id of fs.readdirSync('/input/')){
cells={};
for(let ln of fs.readFileSync('/input/'+id+'/workbook.txt','utf8').split('\n')){
if(!ln)continue;
let t=ln.indexOf('\t'),ct=ln.slice(t+1),c=ln.charCodeAt(0)-65,r=+ln.slice(1,t),i=(r-1)*26+c;
if(ct[0]=='='){K=tk(ct.slice(1));cells[i]={k:'f',a:px(0)}}
else cells[i]={v:ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct};
}
for(let i in cells)if(cells[i].k=='f'&&onCyc(i))cells[i].c=1;
let out='';
for(let i in cells)if(cells[i].k=='f'){let c=i%26,r=i/26+1|0;out+=String.fromCharCode(65+c)+r+'\t'+fmt(cellVal(c,r))+'\n'}
fs.mkdirSync('/output/'+id,{recursive:true});
fs.writeFileSync('/output/'+id+'/values.txt',out);
}
