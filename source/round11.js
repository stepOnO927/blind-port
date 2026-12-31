// A match is one lot. Trading staff, inventory and contracts live across matches.
const difficulties11=['简单','中等','苦难','竞争']
// 0.7 and 1.0 share v4. Only 1.0 predates revision11 AND has a trade office.
function fromPort10(d){return !d.revision11&&!!d.port10}
function sourceEdition11(d){
 return d.revision11?'1.1 系列':fromPort10(d)?'1.0':d.v===4?'0.7 及早期兼容版':'早期版本'
}
function migrate11(d){
 const shift=fromPort10(d)
 // Before 1.1.1 a numeric link was a certificate UID. Story links are objects.
 // Visit unopened boxes, loose items, archives, exhibits and transaction details.
 function visit(o){
  if(!o||typeof o!=='object')return
  if(Number.isSafeInteger(o.kind)&&Number.isSafeInteger(o.link)){
   o.certificateUid=o.link
   delete o.link
  }
  for(let [k,v] of Object.entries(o)){
   if(shift&&v===350&&['kind','k','sample','target'].includes(k))o[k]=600
   else if(v&&typeof v==='object')visit(v)
  }
 }
 if(d.revision11!==2)visit(d)
 if(shift)for(let p of ['archive','found','owners'])if(d[p]?.[350]!=null){
  d[p][600]=d[p][350];delete d[p][350]
 }
 d.revision11=2
 if(d.bid){d.bid.level??=2;d.lots[d.bid.index].difficulty??=d.bid.level}
}
function stamp11(){
 G.revision11=2;G.savedAt=Date.now()
 if(G.bid?.state==='view10')G.bid.remaining11=pause11??Math.max(0,G.bid.until-Date.now())
}
function level11(l){return [1,2,3,4].includes(l.difficulty)?l.difficulty:2}
function rivals11(l,level){
 let n=([0,2,3,4,5][level]+(l.vip?2:0)),pool=l.rivals.filter(a=>!trader(a.j).owned)
 let r=rng(l.id*179^G.key)
 for(let j of profiles.map((_,j)=>j).filter(j=>!trader(j).owned&&!pool.some(a=>a.j===j)).sort((a,b)=>trader(b).heat-trader(a).heat||Number(profiles[b][1]===l.origin)-Number(profiles[a][1]===l.origin))){
 pool.push({j,rank:r(),temper:r(),budget:trader(j).cash})
 }
 return pool.slice(0,n).map(a=>({...a,budget:trader(a.j).cash}))
}
function startRound11(){
 let l=current();if(l.status||G.bid||G.haul)return
 beginBid();if(!G.bid)return
 let d=selected11
 l.difficulty=d;l.rivals=rivals11(l,d);G.lastLevel11=d
 l.matchNo=G.roundCount11=(G.roundCount11||0)+1
 G.bid.level=d;G.bid.startedAt=Date.now()
}
function record11(l,b,won){
 l.play11={rounds:b.round,bids:l.myBids||0,won,level:level11(l)}
 if(won&&G.book[0]){G.book[0].buyback=l.buyback;G.book[0].level11=level11(l)}
 let history=G.history11??=[]
 history.unshift({id:l.id,day:G.day,no:l.matchNo,price:l.final,winner:l.winner,...l.play11});history.length=Math.min(40,history.length)
}
// Only facts published in the room and notes a trader bought may alter their estimate.
function caps10(l,b,a){
 let j=a.j,t=trader(j),n=l.anchor||l.start,match=profiles[j][1]===l.origin
 let v,clues=b.clues||[],lvl=level11(l)
 if(t.owned)return 0
 if(l.link||['bulk','blind'].includes(l.rule)){
  v=n*(1.18+a.temper*.76)*profiles[j][2]
  if(l.rule==='bulk'&&j===1)v*=1.29
  if(clues.some(q=>q.key==='wet'&&/水印|水渍/.test(q.info)))v*=j===8?.54:.76
  if(l.link?.slot===1){
   let file=fileFor(l)
   if(file?.owners[0]===j)v*=file.split?.52:1.55
  }
  if(l.link&&match)v*=1.13
  if(l.rule==='blind')v*=l.weight>700?1.22:l.weight<60?.82:1
  if(clues.some(q=>q.key==='stand11'))v+=profiles[j][1]===2?50:25
 }else{
  v=publicLimit07({start:n,size:l.size,trust:l.trust,vip:l.vip,origin:l.origin},b,a)
  if(v<=0)return 0
  if(l.rule==='sea')v*=.84
  if(l.rule==='club')v*=1.06
  if(clues.some(q=>q.sample===dealers[j][3]))v*=j===4?1.45:1.19
  if(j===6&&clues.some(q=>q.sample!=null))v*=1.11
 }
 if(j===7)v*=1.18
 if(j===4&&!match)v*=.89
 if(j===5&&match||j===3&&l.link?.route===2||j===10&&l.link?.route===1||j===9&&l.origin===7||j===11&&match)v*=1.15
 if(t.heat&&b.leader===-1)v*=1+t.heat*(j===5?.126:.082)
 let hard=clues.some(x=>x.key==='total')||clues.some(x=>x.key==='mean')&&clues.some(x=>x.key==='load')
 v*=[0,.71,.93,1.04,1.15][lvl]
 if(hard)v=Math.min(v,publicLimit07({start:n,size:l.size,trust:l.trust,vip:l.vip,origin:l.origin},b,a)*1.05)
 let cap=Math.min(t.cash-freightFee(l),a.budget)
 return Math.max(0,Math.min(cap,Math.floor(v/25)*25))
}
function appraisal(l,b,a){return caps10(l,b,a)}
