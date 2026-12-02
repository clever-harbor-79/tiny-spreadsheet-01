const fs=require('fs');
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const D='#DIV/0!',V='#VALUE!',R='#REF!',G='#NAME?',A='#N/A',U='#NUM!';
const e=v=>({t:'e',v}),n=v=>({t:'n',v}),s=v=>({t:'s',v}),b=v=>({t:'b',v}),Z={t:'z'};
const NR=/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/;
function T(v){let t=v.t;return t=='n'?''+(+v.v.toPrecision(15)):t=='b'?v.v?'TRUE':'FALSE':t=='s'?v.v:''}
function N(v){let t=v.t;return t=='n'?v.v:t=='z'?0:t=='b'?+v.v:t=='s'&&NR.test(v.v)?isFinite(+v.v)?+v.v:X(U):X(V)}
function L(v){let t=v.t;return t=='b'?v.v:t=='n'?!!v.v:t=='z'?!1:t=='s'?/^true$/i.test(v.v)?!0:/^false$/i.test(v.v)?!1:X(V):X(V)}
function pr(w){w=w.split('!').pop();let m=/^\$?([a-z]+)\$?(\d+)$/i.exec(w);if(!m||m[2]<1)return m?R:null;let u=m[1].toUpperCase(),c=0;for(let ch of u)c=c*26+ch.charCodeAt()-64;return[c,+m[2],u+m[2]]}
const bz=t=>t=='n'?n(0):t=='s'?s(''):b(!1);
const AR=(a,n,m)=>{if(a.length<n||a.length>m)X(V)};
const RG=x=>{if(x<0||x>2958465)X(U);return x};
const X=c=>{throw c};
function C2(a,b){if(a.t=='R'||b.t=='R')X(V);a.t=='z'&&(a=bz(b.t));b.t=='z'&&(b=bz(a.t));if(a.t!=b.t)return null;if(a.t=='n')return Math.sign(a.v-b.v);if(a.t=='s'){let x=a.v.toLowerCase(),y=b.v.toLowerCase();return(x>y)-(x<y)}return a.v-b.v}
function sc(l,k,t,cs){let h=-1;for(let i=0,y,d;i<l.length/cs;i++){y=l[i*cs];if(y.t=='e')X(y);d=C2(y,k);if(d==null)continue;if(t==0){if(d==0)return i}else if(t*d<=0)h=i;else break}return h}
function pf(o){let s=o,i=0;
const w=()=>{while(s[i]<'!')i++},k=()=>{w();return s[i]},j=c=>{w();if(s.startsWith(c,i)){i+=c.length;return!0}return!1};
function wd(){w();let m=/^[$\w][\w$!]*/.exec(s.slice(i));if(!m)X(V);i+=m[0].length;return m[0]}
function pm(){let c=k(),q=s.slice(i);if(c=='('){i++;let x=lv(0);if(!j(')'))X(V);return x}if(c=='"'){let m=/^"((?:[^"]|"")*)"/.exec(q);if(!m)X(V);i+=m[0].length;return{t:'s',v:m[1].replace(/""/g,'"')}}let m=/^(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?/.exec(q);if(m){i+=m[0].length;let x=+m[0];if(!isFinite(x))X(U);return n(x)}let f=wd(),u=f.toUpperCase();if(k()=='('){i++;let a=[];for(;;){if(j(')'))break;if(k()==',')a.push(Z);else a.push(lv(0));if(j(','))continue;if(j(')'))break;X(V)}return['f',u,a]}if(u=='TRUE'||u=='FALSE')return b(u=='TRUE');let r=pr(f);if(r==R)return e(R);if(!r)X(G);if(k()==':'){i++;let g=wd(),y=pr(g);if(y==R)return e(R);if(!y)X(V);return['r',r,y]}return['c',r[0],r[1]]}
function bi(f,o){let l=f();for(;;){let p=o.find(j);if(!p)break;let r=f();l=['o',p,l,r]}return l}
const LV=[['<>','<=','>=','=','<','>'],['&'],['+','-'],['*','/']];
function lv(i){return i==4?pw():bi(()=>lv(i+1),LV[i])}
function pw(){let l=un();if(j('^')){let r=pw();return['o','^',l,r]}return l}
function un(){if(j('-'))return['u',un()];return j('+')?un():ps()}
function ps(){let x=pm();while(j('%'))x=['p',x];return x}
let a=lv(0);w();if(s[i])X(V);return a}
let cl={},me={};
function ec(k){let v=me[k];if(v!==undefined)return v==1?e('#CIRC!'):v;let c=cl[k];if(!c)return Z;me[k]=1;try{if(!c[0])v=c[1];else{v=ev(pf(c[1].slice(1)));if(v.t=='R')X(V)}}catch(x){v=x?.t=='e'?x:e(x[0]=='#'?x:V)}me[k]=v;return v}
function rv(a,b){let c1=Math.min(a[0],b[0]),c2=Math.max(a[0],b[0]),r1=Math.min(a[1],b[1]),r2=Math.max(a[1],b[1]),y=[];for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)y.push(ec(c+','+r));return{t:'R',rs:r2-r1+1,cs:c2-c1+1,vs:y}}
function ev(x){
if(x.t=='e')X(x);
if('nsbz'.includes(x.t))return x;
if(x[0]=='c'){let v=ec(x[1]+','+x[2]);if(v.t=='e')X(v);return v}
if(x[0]=='r')return rv(x[1],x[2]);
if(x[0]=='u')return n(-N(ev(x[1])));
if(x[0]=='p')return n(N(ev(x[1]))/100);
if(x[0]=='o'){let l=ev(x[2]),r=ev(x[3]),o=x[1];if(o=='&')return s(T(l)+T(r));if('+-*/^'.includes(o)){let a=N(l),d=N(r),z=[a+d,a-d,a*d]['+-*'.indexOf(o)];if(z==null){if(o=='/'){if(d==0)X(D);z=a/d}else{if(a==0&&d<0)X(D);z=Math.pow(a,d)}}if(!isFinite(z))X(U);return n(z)}let c=C2(l,r);c=c??'nsb'.indexOf(l.t)-'nsb'.indexOf(r.t);return b({'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o])}
let r=cf(x[1],x[2]);if(r.t=='e')X(r);return r}
function cf(f,a){
if(f=='IF'){AR(a,1,3);let y=L(ev(a[0]));if(a.length<2)return b(y);let r=y?a[1]:a[2];return!r||r==Z?b(!1):ev(r)}
let V=a.map(ev);
if(',SUM,AVERAGE,MIN,MAX,COUNT,'.includes(','+f+',')){AR(a,1,999);let q=0,w=0,mn=1/0,mx=-1/0,ct=0;for(let v of V){if(v.t=='R'){for(let y of v.vs){if(y.t=='e')X(y);if(y.t=='n'){q++;w+=y.v;if(y.v<mn)mn=y.v;if(y.v>mx)mx=y.v;if(f=='COUNT')ct++}}}else if(v.t=='z')continue;else if(f=='COUNT'){if(v.t=='n'||v.t=='b'||v.t=='s'&&NR.test(v.v))ct++}else{let x=N(v);q++;w+=x;if(x<mn)mn=x;if(x>mx)mx=x}}return f=='COUNT'?n(ct):f=='SUM'?isFinite(w)?n(w):e(U):f=='AVERAGE'?q?isFinite(w)?n(w/q):e(U):e(D):n(q?(f=='MIN'?mn:mx):0)}
if(f=='VLOOKUP'){AR(a,3,4);let k=V[0],g=V[1];let c=N(V[2])|0;if(c<1)X(V);if(c>g.cs)X(R);let p=a.length<4||L(V[3]);let h=sc(g.vs,k,p?1:0,g.cs);if(h<0)X(A);return g.vs[h*g.cs+c-1]}
if(f=='MATCH'){AR(a,2,3);let k=V[0],g=V[1];if(g.t!='R')X(A);if(g.rs>1&&g.cs>1)X(A);let t=a.length<3?1:N(V[2])|0;if(t!=0&&t!=1&&t!=-1)X(A);let h=sc(g.vs,k,t,1);if(h<0)X(A);return n(h+1)}
if(f=='INDEX'){AR(a,2,3);let g=V[0];let r=N(V[1])|0,c=1;if(a.length==3)c=N(V[2])|0;else if(g.rs==1){c=r;r=1}if(r<1||c<1)X(V);if(r>g.rs||c>g.cs)X(R);return g.vs[(r-1)*g.cs+c-1]}
if(f=='CONCAT'){AR(a,1,999);let o='';for(let v of V){if(v.t=='R'){for(let y of v.vs){if(y.t=='e')X(y);o+=T(y)}}else o+=T(v)}return s(o)}
if(f=='LEFT'||f=='RIGHT'){AR(a,1,2);let t=T(V[0]),y=a.length==2?N(V[1])|0:1;if(y<0)X(V);if(y==0)return s('');return s(f=='LEFT'?t.slice(0,y):t.slice(-y))}
if(f=='LEN'){AR(a,1,1);return n(T(V[0]).length)}
if(f=='DATE'){AR(a,3,3);let p=N(V[0])|0,m=N(V[1])-1|0,q,d=N(V[2])|0;if(p>=0&&p<=1899)p+=1900;p+=Math.floor(m/12);m=(m%12+12)%12;let x=RG(p==1900?d+[0,31,60,91,121,152,182,213,244,274,305,335][m]:(q=Math.round((Date.UTC(p,m,d)+2209075200000)/864e5),q+(q>=60)));return n(x)}
if(f=='YEAR'||f=='MONTH'||f=='DAY'){AR(a,1,1);let x=RG(N(V[0])|0);let p=x==60?[1900,2,29]:new Date((x-(x>60))*864e5-2209075200000).toISOString().slice(0,10).split('-').map(Number);return n(f=='YEAR'?p[0]:f=='MONTH'?p[1]:p[2])}
X(G)}
function lt(c){if(!c)return Z;if(NR.test(c))return isFinite(+c)?n(+c):e(U);return/^true$/i.test(c)?b(!0):/^false$/i.test(c)?b(!1):s(c)}
function lw(t){cl={};me={};for(let ln of t.split(/\r?\n/)){if(!ln)continue;let[f,w='']=ln.split('\t'),r=pr(f);if(!r||r==R)continue;let k=r[0]+','+r[1],c=w[0]=='='?[!0,w,r[2]]:[!1,lt(w),r[2]];cl[k]=c}}
function fm(v){return v.t=='n'?''+v.v:v.t=='s'?JSON.stringify(v.v):v.t=='b'?v.v?'TRUE':'FALSE':v.v||''}
for(let i=0;++i<11;){let id='i'+('00'+i).slice(-3),p=I+'/'+id+'/workbook.txt',d=O+'/'+id;try{lw(fs.readFileSync(p)+'')}catch{continue}let o='';for(let k in cl){let c=cl[k];if(c[0])o+=c[2]+'\t'+fm(ec(k))+'\n'}fs.mkdirSync(d,{recursive:!0});fs.writeFileSync(d+'/values.txt',o)}
