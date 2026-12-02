const fs=require('fs'),E2=process.env,ID=E2.MAKEFUN_INPUT_DIR||'/input',OD=E2.MAKEFUN_OUTPUT_DIR||'/output';
const M=(t,v)=>({t,v}),NM=/^-?\d+(\.\d+)?$/,NV=x=>M(0,x),SV=x=>M(1,x),BV=x=>M(2,x),TM={TRUE:1,FALSE:0},BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5},EV='#VALUE!',EN='#NUM!',ED='#DIV/0!',EA='#N/A',EM='#NAME?',U0=-25569,TR=/"([^"]|"")*"|\d+\.?\d*|[$A-Za-z][\w$]*|<=|>=|<>|\S/g;
let cells,circ,deps,cur,order,T;
const TH=c=>{throw M(3,c)},AC=(a,lo,hi=lo)=>{if(!a[lo-1]|a[hi])TH(EV)},IA=(a,i)=>N(E(a[i])).v|0,SE=d=>{try{return E(d)}catch(e){return e}},RD=d=>d.k=='c'?[d.c,d.r,d.c,d.r]:d.k=='r'?d.d:TH(EV),LK=a=>{let v=Q(E(a[0]));return v.t==4?TH(EA):[v,RD(a[1])]},Q=v=>v.t==3?TH(v.v):v,BD=t=>t==0?NV(0):t==1?SV(''):BV(false),SB=x=>x<61||x>2958465?TH(EN):x,pk=()=>T[0],nx=()=>T.shift(),TC=(x,y)=>(x>y)-(x<y),S2=(x,y)=>x-y,RC=(k,t,s={})=>{for(let y of deps[k]||[])if(y==t||!s[y]&&(s[y]=1,RC(y,t,s)))return 1};
const R=s=>{let m=/^\$?([A-Za-z])\$?(\d+)$/.exec(s);return m?[m[1].toUpperCase().charCodeAt(0)-65,+m[2]]:null},ex=m=>{let s=0;while('+-'.includes(pk())){if(nx()=='-')s^=1}
let t=nx(),l;
if(t[0]=='"')l=SV(t.slice(1,-1).replace(/""/g,'"'));
else if(+t[0]>=0)l=NV(+t);
else if(t=='('){l=ex(0);nx()}
else{let u=t.toUpperCase();
if(pk()=='('){nx();let a=[];while(pk()!=')'){a.push(ex(0));if(pk()==',')nx()}nx();l={k:'f',n:u,a}}
else{let f=R(t);
if(f){cur.push(f[0]*1000+f[1]);
if(pk()==':'){nx();let q=R(nx()),[c1,c2]=[f[0],q[0]].sort(S2),[r1,r2]=[f[1],q[1]].sort(S2);for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)cur.push(c*1000+r);l={k:'r',d:[c1,r1,c2,r2]}}
else l={k:'c',c:f[0],r:f[1]}}
else l=TM[u]==null?M(3,EM):BV(TM[u])}}
while(pk()=='%'){nx();l={k:'%',x:l}}if(s)l={k:'g',x:l};
while(BP[pk()]>=m){let o=nx();l={k:'b',o,l,r:ex(BP[o]+1)}}return l};
const V=(c,r)=>{let k=c*1000+r,l=cells[k];if(!l||!l.k)return l||M(4);if(circ[k])return M(3,'#CIRC!');return cells[k]=SE(l)},N=v=>{Q(v);if(v.t==0)return v;let m=v.t==1?/^ *([+-]?(\d+(\.\d+)?|\.\d+)([eE][+-]?\d+)?)(%)? *$/.exec(v.v):null;return NV(v.t==2?(v.v?1:0):v.t==4?0:m?+m[1]/(m[5]?100:1):TH(EV))},X=v=>{Q(v);return SV(v.t==1?v.v:v.t==4?'':v.t==2?(v.v?'TRUE':'FALSE'):''+ +v.v.toPrecision(15))},B=v=>{Q(v);return BV(v.t==2?v.v:v.t==0?v.v!==0:v.t==4?false:TM[v.v.toUpperCase()]??TH(EV))},CMP=(a,b,o)=>{if(a.t==4)a=b.t==4?NV(0):BD(b.t);if(b.t==4)b=BD(a.t);let c=a.t!=b.t?a.t-b.t:a.t==0?TC(a.v,b.v):a.t==1?TC(a.v.toLowerCase(),b.v.toLowerCase()):a.v-b.v;return o?BV({'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]):c},L=(v,a,ty)=>{let last=-1;for(let i in a){let c=a[i];if(c.t==4|c.t==3|c.t!=v.t)continue;let d=CMP(c,v);if(ty==0){if(d==0)return+i}else{if(ty*d>0)break;last=+i}}return last},RL=d=>{if(d.k=='c')return[V(d.c,d.r)];if(d.k=='r'){let[c1,r1,c2,r2]=d.d,w=c2-c1+1;return Array.from({length:w*(r2-r1+1)},(_,i)=>V(c1+i%w,r1+(i/w|0)))}return null},F=(n,a)=>{let z=a.length;
if(['SUM','AVERAGE','MIN','MAX','COUNT','CONCAT'].includes(n)){AC(a,1,9);let sum=0,cnt=0,mn=1/0,mx=-1/0,s='',eat=x=>{sum+=x;cnt++;if(x<mn)mn=x;if(x>mx)mx=x},cb=(v,r)=>{if(n=='CONCAT')s+=X(v).v;else if(n=='COUNT'){if(v.t==0|!r&v.t!=4)try{N(v);cnt++}catch(e){}}else if(r){Q(v);if(v.t==0)eat(v.v)}else eat(N(v).v)};
a.forEach(g=>{let l=RL(g);if(l)l.forEach(v=>cb(v,1));else cb(SE(g),0)});
if(n=='CONCAT')return SV(s);if(n=='COUNT')return NV(cnt);if(n=='MIN'|n=='MAX')return NV(cnt?(n=='MIN'?mn:mx):0);if(!isFinite(sum))TH(EN);return NV(n=='SUM'?sum:cnt?sum/cnt:TH(ED))}
if(n=='IF'){AC(a,2,3);if(B(E(a[0])).v)return E(a[1]);return z==3?E(a[2]):BV(false)}
if(n=='VLOOKUP'){AC(a,3,4);let[v,[c1,r1,c2,r2]]=LK(a);let ci=IA(a,2);let ap=z==4?B(E(a[3])).v:true;if(ci<1|ci>c2-c1+1)TH(ci<1?EV:'#REF!');let ix=L(v,RL({k:'r',d:[c1,r1,c1,r2]}),ap?1:0);return ix<0?TH(EA):V(c1+ci-1,r1+ix)}
if(n=='INDEX'){AC(a,2,3);let[c1,r1,c2,r2]=RD(a[0]),w=c2-c1+1,h=r2-r1+1,row=IA(a,1),col=1;if(z==3)col=IA(a,2);else if(h==1&w>1){col=row;row=1}if(row<1|col<1)TH(EV);if(row>h|col>w)TH('#REF!');return V(c1+col-1,r1+row-1)}
if(n=='MATCH'){AC(a,2,3);let[v,[c1,r1,c2,r2]]=LK(a);let ty=z==3?Math.sign(N(E(a[2])).v):1;if(r2>r1&c2>c1)TH(EA);let ix=L(v,RL(a[1]),ty);return ix<0?TH(EA):NV(ix+1)}
if(n=='LEFT'|n=='RIGHT'){AC(a,1,2);let s=X(E(a[0])).v,ct=z==2?IA(a,1):1;if(ct<0)TH(EV);return SV(n=='LEFT'?s.slice(0,ct):ct?s.slice(-ct):'')}
if(n=='LEN'){AC(a,1);return NV(X(E(a[0])).v.length)}
if(n=='DATE'|n=='YEAR'|n=='MONTH'|n=='DAY'){if(n=='DATE'){AC(a,3);let Y=IA(a,0);if(Y<1900|Y>9999)TH(EN);return NV(SB(Date.UTC(Y,IA(a,1)-1,IA(a,2))/864e5-U0))}AC(a,1);let f=SB(N(E(a[0])).v|0);let s=new Date((U0+f)*864e5).toISOString().split(/[-T]/);return NV(+s[n=='YEAR'?0:n=='MONTH'?1:2])}
TH(EM)},E=d=>{if(!d.k)return d;
if(d.k=='c')return V(d.c,d.r);if(d.k=='r')TH(EV);
if(d.k=='f')return F(d.n,d.a);
if(d.k=='b'){let a=Q(E(d.l)),b=Q(E(d.r)),o=d.o;
if(o=='&')return SV(X(a).v+X(b).v);
if(BP[o]==1)return CMP(a,b,o);
let x=N(a).v,y=N(b).v,res=o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:o=='/'?(y==0?TH(ED):x/y):(x==0&&y==0||x<0&&y%1!=0?TH(EN):x==0&&y<0?TH(ED):x**y);
return NV(isFinite(res)?res:TH(EN))}
let w=N(E(d.x)).v;return NV(d.k=='%'?w/100:-w)};
for(let id of fs.readdirSync(ID)){
cells={};deps={};order=[];
for(let line of fs.readFileSync(ID+'/'+id+'/workbook.txt','utf8').split(/\r?\n/)){
let sp=line.split('\t'),rs=sp[0],rf=R(rs);if(sp[1]==null|!rf)continue;
let ct=sp.slice(1).join('\t'),k=rf[0]*1000+rf[1];
cells[k]=ct[0]=='='?(cur=[],deps[k]=cur,order.push([rs,rf]),T=ct.slice(1).match(TR),ex(0)):ct[0]=="'"?SV(ct.slice(1)):Object.hasOwn(TM,ct)?BV(TM[ct]):NM.test(ct)?NV(+ct):SV(ct)}
circ={};for(let k in deps)if(RC(k,k))circ[k]=1;
let out='';
for(let[rs,[c,r]]of order){let v=V(c,r);out+=rs+'\t'+[''+v.v,JSON.stringify(v.v),v.v?'TRUE':'FALSE',v.v,0][v.t]+'\n'}
fs.mkdirSync(OD+'/'+id,{recursive:true});fs.writeFileSync(OD+'/'+id+'/values.txt',out)}
