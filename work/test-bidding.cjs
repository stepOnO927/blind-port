const fs=require('fs'),src=fs.readFileSync(__dirname+'/qa04.cjs','utf8').split('console.log(goods.length')[0]
const extra=`
G=fresh(215,0);populate(G)
let auction=current(),list=Array.from({length:12},(_,j)=>({j,budget:180000,temper:.64}))
let pub={id:27,start:1400,vip:false,size:0,origin:0,trust:80,get pack(){throw Error('Hidden inspection')}} 
const q=(key,info)=>({key,info})
let strong=q('total','$18,000 – $22,000'),weak=q('total','$180 – $220')
for(let a of list){
let bid=(...clues)=>appraisal(pub,{clues},a),normal=bid()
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
assert.equal(appraisal(pub,{clues:[strong]},{...a,budget:500}),500)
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
let over=0,finals=[]
for(let k=0;k<300;k++){
 G=fresh(Math.imul(k,331999)>>>0,0);populate(G);let l=current(),cash=G.cash
 beginBid();stepBid('skipIntro');stepBid('pass')
 assert(!G.bid && !G.haul);assert.equal(G.cash,cash);assert.equal(l.status,-1)
 let history=[]
 for(let row of l.hints){
 let rival=l.rivals.find(r=>r.j===row.by)
 assert(rival && row.bid<=rival.budget)
 assert(row.bid<=appraisal(l,{clues:history},rival))
 assert(!history.length || row.bid>history.at(-1).bid)
 assert(!history.some(h=>h.key===row.key))
 history.push(row)
 }
 assert.equal(history.at(-1).bid,l.final)
 finals.push(l.final)
 if(l.final>4650)over++
}
assert(over>0);console.log({over,median:finals.sort((a,b)=>a-b)[150]})
let hit=[0,0,0,0],op=0,day=0,dayVip=0,relic=0
for(let k=0;k<1000;k++){G=fresh(Math.imul(k,331999)>>>0);populate(G);let yes=l=>content(l).some(t=>tierOf(t)>=5)
if(yes(current()))op++;if(G.lots.some(yes))day++;if(G.lots.slice(6).some(yes))dayVip++
G.day=8;populate(G)
for(let l of G.lots){assert(content(l).filter(t=>tierOf(t)>=5).length<=1);hit[l.vip?1:0]+=yes(l);hit[l.vip?3:2]+=content(l).some(t=>tierOf(t)>=6)}}
assert.equal(day,0);assert(hit[0]>0&&hit[1]>hit[0]);console.log({op,day,dayVip,hit})
`
new Function('require','__dirname',src+extra+'\n'+String.fromCharCode(96)+",require('node:assert/strict'))")(require,__dirname)
