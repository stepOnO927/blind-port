// Matched engine and chassis. Moving a part always transfers value, never duplicates it.
function matchingPart10(it){return G.stock.find(x=>x.matchUid===it.uid)}
function bench10(it){
 if(!cars.has(it.kind)||it.link||tierOf(it)===7||!it.q)return ''
 let loose=it.cut10,part=matchingPart10(it),cost=loose?190:95
 return '<div class="note">'+(loose?part?'已拆车 · 原机在库，重装可恢复整车价值。':'缺少原机。原机已转出，无法重装。':'拆下动力总成后，车体按原基价的 62% 计。配件可单独卖出。')+'</div>'+btn('cut10:'+it.uid,(loose?'装回原机':'拆出发动机')+'　'+money(cost),'wide',G.cash<cost||!freeSlot10(it)||(loose?!freeSlot10(part):G.stock.length>=capacity()))
}
function cut10(it){
 if(!freeSlot10(it)||!cars.has(it.kind)||it.link||tierOf(it)===7||!it.q)return
 let d=office(),p=matchingPart10(it)
 if(it.cut10){
 if(G.cash<190||!freeSlot10(p))return
 charge(it,190);it.base10=it.cut10;delete it.cut10;delete it.missing
 G.stock.splice(G.stock.indexOf(p),1);notice10('原机复位，车架号核对通过。')
 }else{
 if(G.cash<95||G.stock.length>=capacity())return
 charge(it,95);it.cut10=it.base10??goods[it.kind][3];it.base10=Math.floor(it.cut10*.62);it.missing=true
 let part={uid:-10000-(d.parts=(d.parts||0)+1),lot:it.lot,kind:266,year:it.year,matchUid:it.uid,hp:it.hp,q:it.q,qty:1,seen:true,cert:it.cert,kit:0,fixed:false,base10:Math.round(it.cut10*.21),from:it.from,partName:goods[it.kind][0]+' · 原机'}
 G.stock.push(part);G.found[266]=1;G.archive[266]??={...part};notice10('拆出一具原机，已经按车架号登记。')
 }
 save();drawHUD();lab10(it)
}
function validate10(d){
 let x=d.port10
 if(!x)return !d.lots.some(a=>a.link||a.rule)
 if(!Array.isArray(x.roster)||x.roster.length!==12||!x.roster.every(t=>Number.isSafeInteger(t.cash)&&t.cash>=0&&Number.isInteger(t.heat)&&t.heat>=0&&t.heat<=6&&Array.isArray(t.memory)&&Array.isArray(t.stock)))return false
 if(!['files','news','sets','sellOrder'].every(k=>Array.isArray(x[k]))||!x.files.every(f=>routes[f.route]&&Array.isArray(f.owners)&&f.owners.length===3&&f.owners.every(v=>Number.isInteger(v)&&v>=-3&&v<12)))return false
 if(!d.lots.every(l=>(!l.rule||Object.hasOwn(contests,l.rule))&&(!l.link||x.files.some(a=>a.id===l.link.id&&a.route===l.link.route))&&l.rivals.length))return false
 if(d.bid?.state==='sealed10'&&!Array.isArray(d.bid.envelopes))return false
 if(x.auction&&(!Array.isArray(x.auction.log)||!Array.isArray(x.auction.offers)||x.sellOrder.some(id=>!d.stock.some(it=>it.uid===id))))return false
 return d.stock.every(it=>(it.link==null||Number.isSafeInteger(it.link)&&d.revision11!==2||Number.isInteger(it.link.route)&&!!routes[it.link.route]&&[0,1,2].includes(it.link.slot))&&(it.base10==null||Number.isSafeInteger(it.base10)&&it.base10>=0))
}
function mailCount10(){return office().files.filter(f=>mail10(f)).length}
function introReply10(l){
 if(!l.link)return ''
 let f=fileFor(l),a=routes[f.route]
 if(!f.known||l.i===0)return ''
 return '<div class="whisper10">私人笔记 · '+(f.split?a[10]+'另箱，查 '+f.tag:'本体齐全，第三柜为备用件')+'</div>'
}
