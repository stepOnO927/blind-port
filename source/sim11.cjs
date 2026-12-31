const fs=require('fs'),r=n=>fs.readFileSync(__dirname+'/'+n,'utf8')
const prep="const fs=require('fs'),read=n=>fs.readFileSync(__dirname+'/'+n,'utf8'),g=read('goods.js'),objs=read('objects.js')\nlet table=g.slice(g.indexOf('const goods='),g.indexOf('function compact(')).replaceAll(/,([^,]+),'([^']+)','([^']+)'\\]/g,',null,\\'$2\\',\\'$3\\']')\nlet setup=objs.slice(objs.indexOf('function addSet')).replaceAll(/addSet\\((cabinet|furniture|appliance|deck|communication|analog|heirloom|sports|utility|maritime),/g,'addSet(null,')\n"
new Function('require','__dirname',prep+"return (code,assert)=>new Function('assert',\"'use strict';const localStorage=null,lerp=(a,b,s)=>a+(b-a)*s,clamp=(a,b,c)=>Math.max(b,Math.min(c,a));\"+table+setup+code)(assert)")(require,__dirname)(
['types','cargo-list','dims','testCargo','trade','stories','market','economy','bidder07','hammer','world10','dealers10','garage10','round11','persist'].map(n=>n==='testCargo'?r('cargo10.js').slice(r('cargo10.js').indexOf('goods.push(')).replace('porcelain10','null').replace('itemModel(600).userData.dim','[.4,.755,.66]'):r(n+'.js')).join('\n')+`
${r("port10.js").split("function prepare10")[1]?("function prepare10"+r("port10.js").split("function prepare10")[1].split("function slitHUD")[0]):""}
const specOf=l=>['20 FT','40 FT','40 HC'][l.size]
let selected11=2

G=fresh(215,0);populate(G)
G.chosen=5;let auction=current();auction.start=auction.anchor=1400;let list=Array.from({length:12},(_,j)=>({j,budget:180000,temper:.64}))
let pub={id:27,fee:230,start:1400,vip:false,size:0,origin:0,trust:80,get pack(){throw Error('Hidden inspection')}} 
const q=(key,info)=>({key,info})
let strong=q('total','$18,000 – $22,000'),weak=q('total','$180 – $220')
for(let a of list){
let bid=(...clues)=>publicLimit07(pub,{clues},a),normal=bid()
assert(bid(strong)>4650 && bid(strong)>normal && bid(weak)<normal)
assert.equal(bid(q('load','0 件')),0)
assert.equal(bid({key:'both',vacant:true,info:'确认空柜'}),0)
assert(bid(q('damage','4 件'))<normal)
assert(bid(q('wet','底板有水渍'))<normal)
assert(bid(q('risk','鉴定结果为仿制品'))<normal)
assert(bid(q('peak','Mythic'))>normal)
assert(bid(q('largest','0.5 kg'))>0)
assert(bid(q('cheap','$5'))<bid(q('cheap','$900')))
assert.equal(bid(q('load','10 件'),q('mean','$2,000')),bid(strong))
assert.equal(bid({...strong,estimate:1}),bid({...strong,estimate:1e9}))
assert.equal(publicLimit07(pub,{clues:[strong]},{...a,budget:500}),500)
}
auction.rivals=list.slice(0,3)
for(let test of [weak,strong,q('load','0 件'),q('risk','鉴定结果为仿制品')]){
let b={leader:-1,price:5000,round:3,clues:[test],log:[]}
actorBid(auction,b)
if(test===strong){assert(b.price>5000);assert(b.leader>=0)}else assert.equal(b.state,'hammer')
}
console.log('Public appraisal and hammer checks passed for 12 bidder profiles')
for(let probe=0;probe<3;probe++){
let b={leader:-1,clues:[],round:2,probe}
let picked=clue(auction,b)
assert(picked.ordered && b.spentProbe)
assert.equal(picked.key,['max','risk','both'][probe])
b.clues.push(picked);b.round++;assert(!clue(auction,b).ordered)
}

// Regression: either outcome is legal immediately after the first offer.
// Keep both branches covered even though the browser uses a fresh career.
const firstOutcomes=new Set()
for(let seed=1;seed<=50&&firstOutcomes.size<2;seed++){
 G=fresh(seed,0);populate(G);G.revision11=2;selected11=1;startRound11();stepBid('skipIntro');stepBid('raise')
 const initial=G.cash,price=G.bid.price,round=G.bid.round
 stepBid('next')
 const saved=JSON.parse(JSON.stringify(G))
 assert(valid(saved))
 G=upgrade(saved)
 firstOutcomes.add(G.bid.state)
 if(G.bid.state==='hammer'){
  finishBid(true)
  assert.equal(G.bid,null);assert.equal(G.haul.index,0);assert.equal(G.book.length,1)
  assert.equal(G.book[0].deal,price);assert.equal(G.cash,initial-G.book[0].cost)
 }else{
  assert.equal(G.bid.state,'clue')
  assert(G.bid.round>round&&G.bid.leader>=0);assert.equal(G.cash,initial)
  assert.equal(G.haul,null);assert.equal(G.book.length,0)
 }
 assert(valid(JSON.parse(JSON.stringify(G))))
}
assert.deepEqual(firstOutcomes,new Set(['clue','hammer']))
console.log('PASS both first-bid outcomes across save and reload')

let kinds=new Set,done=0,totalBids=0
for(let j=0;j<500;j++){
 G=fresh(j*5794373,2);G.day=j%31+1;populate(G)
 assert(valid(G));assert.equal(goods.length,601)
 for(let l of G.lots){
 let apex=0
 for(let it of content(l)){if(!it.document)kinds.add(it.kind);if(tierOf(it)>=5)apex++}
 if(G.day===1)assert.equal(apex,0)
 if(l.rule!=='bulk')assert(apex<=1)
 if(l.rule==='bulk')assert(l.pack.every(b=>b.items[0].kind===l.pack[0].items[0].kind))
 if(l.rule==='bulk'||l.link||['sealed','peek','dutch'].includes(l.rule))continue
 G.chosen=l.i;selected11=(j%4)+1;startRound11();stepBid('skipIntro')
 let cash=G.cash;stepBid('pass')
 assert(!G.bid);assert.equal(cash,G.cash);assert.equal(l.status,-1);done++
 let price=0
 for(let q of l.hints){assert(q.bid>price);price=q.bid;totalBids++;assert(q.by>=0)}
 }
 assert(valid(JSON.parse(JSON.stringify(G))))
}
console.log('PASS',done,'matches',totalBids,'raises',kinds.size,'item types in 5000 lots')
const expansion=Array.from({length:250},(_,n)=>n+350)
let generated=500
while(generated<5000&&expansion.some(i=>!kinds.has(i))){
 let j=generated++
 G=fresh(j*5794373,2);G.day=j%31+1;populate(G)
 for(const l of G.lots)for(const t of content(l))if(!t.document)kinds.add(t.kind)
}
assert.deepEqual(expansion.filter(i=>!kinds.has(i)),[])
console.log('PASS all 250 additional items generated in',generated*10,'lots')
`,require('assert'))
