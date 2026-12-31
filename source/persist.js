const saveKey='blind.port.career.v5'
function valid(d){
if(!d||![2,3,4].includes(d.v)||!Number.isSafeInteger(d.cash)||!Number.isSafeInteger(d.day)||d.day<1||!Number.isSafeInteger(d.key)||!Array.isArray(d.lots)||![6,10].includes(d.lots.length)||!d.lots[d.chosen]||!['stock','book','stats','gear','msg'].every(k=>Array.isArray(d[k]))||!d.found||/[<>]/.test(JSON.stringify(d)))return false
const check=(it,lev=1)=>lev<=5&&Number.isInteger(it.kind)&&goods[it.kind]&&Number.isFinite(it.hp)&&Number.isInteger(it.qty)&&Number.isInteger(it.q)&&it.q>=0&&it.q<=4&&(!it.child||check(it.child,lev+1))
if(d.v===4&&(!d.archive||!d.owners||!Array.isArray(d.exhibits)||!Array.isArray(d.estates)||!Array.isArray(d.unlock)||d.order&&!goods[d.order.kind]))return false
return validate10(d)&&d.stock.every(x=>check(x))&&d.lots.every((l,i)=>l.i===i&&ports[l.port]&&l.rivals.every(a=>agents[a.j])&&l.pack.length<=80&&l.pack.every(b=>b.items.every(a=>check(a))&&[b.x,b.y,b.z,b.w,b.h,b.d].every(Number.isFinite)))&&(!d.haul||d.lots[d.haul.index])&&(!d.bid||d.lots[d.bid.index])}
function upgrade(d){migrate11(d);
if(d.v===4){initPort(d);return d}
let state=Object.assign(fresh(d.key),d,{v:4,mode:d.endless?2:1,initial:10000})
state.lots.forEach(l=>Object.assign(l,{myth:-1,vip:false,story:[0,5,8,40,48,32][l.event]||0,host:0,H:2.34,L:5.89,size:0,slip:7,insured:0,trust:61,origin:0,policy:-1,premium:0,paid:0,buyback:0}, {rivals:l.rivals.map(a=>({...a,budget:Math.max(3600,a.limit||0),temper:.5}))}))
if(state.bid)Object.assign(state.bid,{state:state.bid.leader===-1?'hammer':'ready',part:0,clues:[],leadLine:''})
for(let it of state.stock)state.archive[it.kind]??=it
initPort(state);return state}
function loadCareer(){for(let k of [saveKey,saveKey+'.backup','blind.port.career.v4','blind.port.career.v4.backup','blind.port.career.v3'])try{let d=JSON.parse(localStorage.getItem(k));if(valid(d))return upgrade(d)}catch{}let d=fresh();populate(d);return d}
let G=loadCareer(),saved=true;initPort(G);G.revision11=1
function save(){try{stamp11();let json=JSON.stringify(G);localStorage.setItem(saveKey,json);localStorage.setItem(saveKey+'.backup',json);saved=true}catch{saved=false;document.body?.classList.add('nosave11')}}
function advance(){for(let l of G.lots)if(!l.status){l.final=l.start;trace(l,l.rivals[0].j);if(l.link)traderBuys(l.rivals[0].j,l,l.start)}
advanceTrade();dayEnd()
if(G.mode===0&&!G.end&&G.cash>=1000000&&!G.million){G.million=true;entry('生涯里程碑 · 百万美元商会')}}
function career(){return G.rep>=20||G.million?'港口大亨':G.rep>=8?'远洋经纪人':G.rep>=3?'职业买家':'码头新人'}
function milestone(){return G.rep>=20?'百万目标 '+money(G.cash)+' / $1M':career()+' · '+G.rep+' / '+(G.rep>=8?20:G.rep>=3?8:3)+' 柜'}

