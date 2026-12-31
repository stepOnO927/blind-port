const shades=[0xb33e21,0x1f6768,0x385372,0xba7833,0x69443b,0x355d4b,0x102942,0x4c142c,0x064439,0x251f39],days=30,goal=95000,quality=['仿制','普通','原装','珍藏','博物馆级']
const money=n=>(n<0?'−':'')+'$'+Math.abs(Math.round(n)).toLocaleString('en-US'),pad=(n,k=2)=>String(n).padStart(k,'0'),pct=n=>(n>=0?'+':'')+Math.round(n*100)+'%'
function rng(s){let n=s>>>0;return ()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296}}
const one=(r,a)=>a[Math.floor(r()*a.length)],sum=(a,fn)=>a.reduce((n,x)=>n+fn(x),0),allIDs=goods.map((g,i)=>i),groupsByTier=grades.map((_,k)=>allIDs.filter(i=>goods[i][8]===k)),modeNames=['生涯','30 天挑战','自由经营']
function fresh(k=Date.now()>>>0,mode=0){return {v:4,mode,key:k,day:1,cash:[17500,10000,500000][mode],rep:0,chosen:0,lots:[],stock:[],book:[],bid:null,haul:null,gear:[0,0,0],stats:[0,0,0],found:{},archive:{},owners:{},exhibits:[],estates:[0],lights:{},msg:[],end:'',endless:mode!==1,spent:0,voice:false,sub:true,shards:0,unlock:[],watched:[],auto:false}}
function intrinsic(it){if(it.document)return 0;return Math.max(1,Math.round((it.base10??goods[it.kind][3])*hiddenRate(it)*it.qty*[.045,.86,1,1.17,1.39][it.q]*(.22+.78*it.hp/100)*(it.q?1+kitRate(it):1)*(it.sign==='印刷签名'?.058:it.sign==='附证书真签'?1.35:1)))}
function kitRate(it){let n=it.kit||0;return [0,.1,.2,.3,.35,.45,.55,.6][n]}
function inside(it){let q=[];while(it&&q.length<5){q.push(it);it=it.child}return q}
const content=l=>l.pack.flatMap(b=>b.items.flatMap(inside)),ratesOf=l=>l.vip?vaultRates:baseRates
const insurance=['基础不空','高级不空','运输损坏','真伪保障','综合保险'],insuranceRate=[.08,.15,.12,.20,.35]
const covered=(l,i)=>l.policy===4||l.policy===i||i===0&&l.policy===1
function payCover(l,k){
if(!l||l.rule==='blind'||l.status||l.policy>=0||l.surveyed||l.checks.length||G.bid||G.haul||!insurance[k])return false
let n=Math.ceil((l.anchor||l.start)*insuranceRate[k]);if(G.cash<n)return false
l.policy=k;l.premium=n;G.cash-=n;l.intel+=n;entry(insurance[k]+' −'+money(n))
if(covered(l,0)&&!content(l).length){l.status=-2;l.winner='EMPTY · 已排除';l.final=0}
return true}
function claim(l,arr){
let cap=Math.max(0,l.final-l.paid),amt=0
for(let it of arr){if(it.claimed)continue;it.claimed=true
if(!it.q&&covered(l,3))amt+=(it.base10??goods[it.kind][3])*.52
else if(it.q&&covered(l,2)&&it.hp<52)amt+=(it.base10??goods[it.kind][3])*(52-it.hp)*.006}
let refund=Math.min(cap,Math.floor(amt));l.paid+=refund;G.cash+=refund
if(refund){G.book[0].gross+=refund;entry('保险赔付 +'+money(refund));G.book[0].insurance=(G.book[0].insurance||0)+refund}}
function drawRank(r,vip){let n=r()*100;for(let [k,v] of (vip?vaultRates:baseRates).entries())if((n-=v)<0)return k;return 7}
const special={37:24,52:32,81:0,119:40,166:72},homePort={0:5,24:8,32:0,40:9}
function makeLot(D,i,used,limited){
let id=27+10*(D.day-1)+i,vip=i>=6,r=rng(D.key^Math.imul(id,1597334677)),debut=D.day===1
let story=special[id]??(debut?[0,5,8,40,32,72,24,48,27,38][i]:Math.floor(r()*histories.length))
let myth=vip&&(i===9||i===8&&r()<.28&&!debut)||!vip&&i===4&&r()<.057&&!debut?one(r,[0,1,2,4,5,...D.unlock]):-1
let cat=myth>=0?myths[myth][2]:Math.floor(story/8),port=homePort[story]??Math.floor(r()*12)
let wet=[6,15,75].includes(story)||r()<.08,age=story===24?327:story===72?3285:22+Math.floor(r()*560)
let empty=myth<0&&(!debut&&r()<(vip?.018:.064)),junk=!empty&&myth<0&&id>32&&r()<(vip?.034:.105)
let size=id===27?0:vip?i===6||i===8?2:1:r()<.17?1:0,L=size?11.94:5.89,H=size===2?2.63:2.34
let l={id,i,vip,story,host:(id+port)%4,event:cat,port,wet,age,myth,policy:-1,premium:0,paid:0,trust:story===72?21:story===24?85:56+Math.floor(r()*44),insured:story===24?180000:Math.round((vip?150000:2800)*(.5+r()*3)),size,L,H,pack:[],color:i,weight:0,status:0,checks:[],intel:0,noise:.84+r()*.32,slip:Math.floor(r()*99),origin:cat,rich:vip?5:cat===3?4:cat===9?1:2+Math.floor(r()*3)}
let apex=false,depth=.14,row=0,uid=id*1000,seen=new Set(),pack=l.pack
function valid(k){return k!=null&&(!debut&&!apex||goods[k][8]<5)&&!seen.has(k)&&!(goods[k][8]===7&&limited.has(k))}
function choose(pool,pred=()=>true){let xs=pool.filter(k=>valid(k)&&pred(k));let left=xs.filter(k=>!used.has(k));return one(r,left.length?left:xs)}
function item(k){if(!valid(k))throw Error('duplicate '+k)
let a=goods[k],value=a[3],rank=a[8],v=r(),q=(v<(cat===9?.19:.065)&&rank>=2&&rank<7&&k!==19)?0:v<.48?1:v<.86?2:v<.98?3:4
let hp=Math.max(7,Math.min(100,Math.floor(43+r()*60+(vip?6:0)-(wet?28:0)-(category(k)===2?Math.min(27,age/38):0))))
if(k===118)hp=12
if(rank>=5)apex=true
if(rank===7){limited.add(k);q=4}
seen.add(k);used.add(k);l.weight+=a[9]
return {uid:uid++,lot:id,kind:k,hp,q,qty:1,seen:false,cert:false,fixed:false,kit:rank&&q?one(r,[0,0,0,1,2,3,4,7]):0,year:datesOf(k)||2026-Math.floor(r()*(category(k)===4?137:32)),sign:k===281?(!q?'仿签':one(r,['印刷签名','亲笔签名','附证书真签'])):null}}
function put(k,x,y,w,h,d,col,level,kind,z=-depth-d/2){
let b={row,col,level,kind,x,y,z,w,h,d,front:depth,num:pack.length+1,tone:Math.floor(r()*5),items:k==null?[]:[item(k)]}
pack.push(b);return b}
function treasure(parent,force=false){
let room=[19,110,111,112,113,114,115,116,119,120,122].includes(parent.kind),caseK=[18,29,102,206,316,150].includes(parent.kind)
if(!force&&(!room&&!caseK||r()>.47))return
let next=parent
let jewelRank=Math.min(debut?3:6,drawRank(r,vip))
let pool=[71,198,192,193,199,200,202,210,224,222,525,526,528,530,540,549].filter(k=>valid(k)&&goods[k][8]<=jewelRank)
let jewel=one(r,pool.length?pool:[192,193,525,529])
let pieces=[...(room||force?[18]:[]),219,jewel,282]
if(!pieces.every(valid))return
for(let k of pieces){let t=item(k);next.child=t;if(k===282){t.document=true;t.kit=0;t.q=2;next.certificateUid=t.uid;next.kit=3;t.certifies=next.uid;t.target=next.kind}next=t}
}
function parcel(x,maxW,col,lower=false,secret=false,forceK=null){
let top=!!lower,space=Math.min(L-depth-.076,top?lower.d-.018:.87)
let w=Math.min(maxW,top?lower.w-.028:.95),slotEmpty=!secret&&forceK==null&&r()<.087
let fits=k=>{let [a,b,c]=dimensions[k];return a<w-.083&&b<(top?.513:.657)&&c<space-.122}
let rank=drawRank(r,vip);if(secret&&rank<2)rank=r()<.28?2:1
let s=groupsByTier[rank]
let k=forceK??(slotEmpty?null:(junk?choose(sections[9],fits):undefined)??(r()<.71?choose(s,a=>category(a)===cat&&fits(a)):undefined)??choose(s,fits)??choose(allIDs,k=>goods[k][8]<4&&fits(k)))
if(k===undefined||space<.304||w<.258)return
let [a,b,c]=k==null?[.17,.114,.191]:dimensions[k]
w=Math.min(w,Math.max(top?.263:.53,a+.124+r()*.113));let d=Math.min(space,Math.max(top?.346:.545,c+.152+r()*.09)),h=Math.max(top?.186:.34,(b+.071)/.754+(secret?.058:0))
let kind=secret||k!=null&&goods[k][8]>=3?'case':one(r,['paper','wood','case','paper'])
let o=put(k,x,top?lower.y+lower.h+.009:.116,w,h,d,col,top?1:0,kind,top?lower.z:undefined);o.secret=!!secret;o.empty=k==null;if(!o.empty)treasure(o.items[0]);return o}
function crates(first=false){
let n=first?3:r()<.46?2:3,W=2.23/n,max=0
for(let c=0;c<n;c++){let x=(c-(n-1)/2)*W,b=parcel(x,W-.042,c);if(!b)continue
max=Math.max(max,b.d)
if(c===0||r()<.19)parcel(x,W-.045,c,b,first&&c===0||c===0&&r()<(vip?.25:.12))}
if(max>0){depth+=max+.096;row++}}
let fits=k=>{let [w,h,d]=dimensions[k];return w<=2.289&&h<H-.145&&depth+d<L-.097}
if(!empty){
let spec=debut?[one(r,[119,111,120,112]),21,23,258,164,0,one(r,[110,116,19]),267,one(r,[70,194,71,200]),undefined][i]:undefined
let specialK=myth>=0?myths[myth][3]:null
if(specialK!=null&&r()<(goods[specialK][8]>=5?(goods[specialK][8]===7?(vip?.987:.999):vip?.931:.99):.14))specialK=null
let pool=sections[junk?9:cat],pickRank=drawRank(r,vip)
let oversize=pickRank===7?choose(groupsByTier[7],k=>goods[k][2]>1&&fits(k)&&(size!==2||dimensions[k][1]>2.19)):null
let hero=[spec,specialK,oversize].find(k=>valid(k)&&fits(k))??choose(groupsByTier[pickRank],k=>category(k)===(junk?9:cat)&&fits(k))??choose(pool,k=>fits(k)&&goods[k][8]<=(vip?4:3)&&goods[k][2]>.56)??choose(pool,k=>fits(k)&&goods[k][8]<5)??choose(allIDs,k=>fits(k)&&goods[k][8]<3)
function rowOf(k,first){
let [w,h,d]=dimensions[k],wide=w<1.48
if(goods[k][2]<.584){let b=parcel(-.48,1.02,0,false,goods[k][8]>3,k);let c=parcel(.532,.913,1);depth+=Math.max(b.d,c?.d||0)+.112;row++;return}
let x=wide?-1.11+w/2:0,b=put(k,x,.116,w,h,d,0,0,'loose')
b.cover=(id===27&&first||k===19||k===115||w>1.06&&r()<.4)&&w<2.253
treasure(b.items[0])
let dz=d
if(wide&&L-depth>.938){let c=parcel(w*.5+.058,2.14-w,1);if(c){dz=Math.max(dz,c.d);if(r()<.39)parcel(c.x,c.w,1,c)}}
depth+=dz+.123;row++}
rowOf(hero,true)
if(size&&depth<7.68||!size&&depth<2.268&&r()<.486){let k=choose(pool,a=>fits(a)&&goods[a][2]>.64&&goods[a][8]<=(vip?4:3));if(k!=null)rowOf(k,false)}
let count=size?2+Math.floor(r()*2):1+Math.floor(r()*2)
for(let j=0;j<count&&depth<L-.721&&pack.length<11;j++)crates(id===27&&!j)
}
l.rows=row;l.weight=Math.ceil(l.weight)
let items=content(l),basis=sum(items,it=>Math.min(goods[it.kind][3],vip?52000:4500)),app=Math.max(vip?13000:680,basis*(.65+r()*.582))
l.est=app;l.cat=items.length?goods[items[0].kind][4]:1
l.fee=Math.round(105+port*23+.19*l.weight+(size?230:0))
l.start=({27:1400,28:850,29:520,32:100,33:6100,34:8200,35:9600,37:3500,52:800,81:4000,166:100})[id]||Math.max(vip?3500:100,Math.round(app*(vip?.207:.161)/25)*25)
l.rivals=profiles.map((a,j)=>({j,rank:r(),temper:r(),budget:Math.round((vip?195000:24000)*(.34+r()*1.24)/50)*50})).sort((a,b)=>b.rank-a.rank+((profiles[b.j][1]===cat)-(profiles[a.j][1]===cat))*.34).slice(0,vip?5:3)
return l}
function populate(D){let used=new Set(),limited=new Set([...Object.keys(D.owners).map(Number),...D.stock.filter(it=>tierOf(it)===7).map(it=>it.kind)])
D.lots=Array.from({length:10},(_,i)=>makeLot(D,i,used,limited));D.chosen=0;refresh10(D)}

