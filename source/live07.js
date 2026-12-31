function crowd07(l,b){
 const rows=b.round?reactions07(l,b):l.rivals.map(a=>({j:a.j,state:'待价'}))
 return '<div class="people crowd07">'+rows.map(a=>'<span class="'+(a.lead?'leading ':'')+(a.down?'cool':a.up?'hot':'')+'">'+profiles[a.j][0]+' · '+(trader(a.j).heat?'记仇 ×'+trader(a.j).heat:categories[profiles[a.j][1]])+' <b>'+(a.up?'↑ ':a.down?'↓ ':'')+a.state+'</b></span>').join('')+'</div>'
}
function pickProbe07(b){
 if(current().link||["blind","bulk"].includes(current().rule)||b.spentProbe||b.round===0)return ''
 return '<div class="requests07"><small>下次举牌点验一次</small>'+['估价','验真','开门'].map((name,i)=>btn('probe:'+i,name,'little'+(i===b.probe?' gold chosen07':''))).join('')+'</div>'
}
function reviewRivals07(l){
 if(G.bid||G.haul||l.status!==-1)return
 let items=content(l).filter(x=>!x.document).sort((a,b)=>intrinsic(b)-intrinsic(a))
 let total=sum(items,intrinsic),delta=total-l.final-l.fee,plus=delta>=0,history=l.hints||[]
 let head='<div class="return07 '+(plus?'clear07':'')+'"><div><small>'+l.winner+' · 落槌 '+money(l.final)+'　运费 '+money(l.fee)+'</small><h2>'+(items.length?plus?'买家捡漏':'买家亏了':'买下空柜')+'</h2></div><strong>'+(plus?'+':'')+money(delta)+'</strong></div>'
 let summary='<p class="muted">全柜估值 '+money(total)+'。按落槌价和标准运费估算盈亏，未计市场波动。'+(l.leftAt!=null?'你离场后又有 '+(history.length-l.leftAt)+' 次出价。':'')+'</p>'
 let top=items.slice(0,4).map(t=>'<div class="specimen" style="--rank:'+gradeInk[tierOf(t)]+'">'+plate(t.kind,tierOf(t))+'<img src="'+thumbnails[t.kind]+'"><b>'+realName(t)+'</b><strong>'+money(intrinsic(t))+'</strong></div>').join('')
 let lines=history.slice().reverse().map((q,i)=>'<div class="box">'+line((q.by===-1?'你':agents[q.by][0])+(l.leftAt!=null&&history.length-i>l.leftAt?' · 离场后':''),money(q.bid))+'<b style="color:'+gradeInk[q.rank]+'">'+q.label+'　'+q.info+'</b></div>').join('')
 dialog('rival07','LOT '+pad(l.id,3)+'   /   AFTER THE HAMMER','对手的战利品',head+summary+'<div class="shelf">'+top+'</div><div class="hr"></div>'+lines,true)
}
function score07(r){
 let held=sum(G.stock.filter(t=>t.lot===r.id),t=>offer(t)),gross=r.gross+held,net=gross-r.cost
 return {held,gross,net,ratio:gross/Math.max(1,r.cost)}
}
function tracker07(r){
 let {ratio,gross,net}=score07(r)
 return '<div class="chalk07 '+(net>=0?'clear07':'')+'"><b>'+ (net>=0?'已回本 · +'+money(net):'距回本 '+money(-net))+'</b><small>回款与库存 '+money(gross)+'</small><div class="meter"><i style="width:'+Math.min(100,ratio*100)+'%"></i></div></div>'
}
function recap07(r){
 let {net,ratio,gross}=score07(r),spread=gross-(r.buyback||0)
 let badge=ratio>=3?'大赚':ratio>=1?'回本':'亏损'
 return '<div class="return07 '+(net>=0?'clear07':'')+'"><div><small>已售回款 ＋ 当前库存报价</small><h2>'+badge+'　'+(net>0?'+':'')+money(net)+'</h2></div><strong>×'+ratio.toFixed(2)+'</strong></div>'+(r.buyback?'<p class="muted">整柜收购价 '+money(r.buyback)+'，自己开柜'+(spread>=0?'多得 ':'少得 ')+money(Math.abs(spread))+'。</p>':'')
}
// A specialist will pay a one-off premium for an inspected matching article.
// No countdown, multiple payouts, or premium on sealed bulk transactions.
function specialist07(it){
 if(it?.link||!it||!G.haul?.opened||current().resold||current().direct||it.child||it.document||!it.q||!it.seen||trail.length||!['hold','bench'].includes(parentView))return
 if(!current().pack.some(b=>b.items.includes(it)))return
 let j=current().rivals.find(a=>profiles[a.j][1]===category(it.kind))?.j
 if(j==null)return
 let price=Math.round(offer(it)*1.38)
 if(trader(j).owned||trader(j).cash<price)return;return {j,price}
}
function specialButton07(it){
 let deal=specialist07(it)
 if(!deal)return ''
 return btn('specialSale',profiles[deal.j][0]+' 抢收 '+money(deal.price),'little primary')
}
function specialtyAction07(k){
 if(k!=='specialSale'&&k!=='specialOK')return false
 let d=specialist07(focus)
 if(screen!=='inspect'||!d)return true
 if(k==='specialSale'){
 confirmBox('接受行家报价？',profiles[d.j][0]+' 愿意出 '+money(d.price)+' 买下'+realName(focus)+'。这柜只能成交一次，其他货物仍归你。','specialOK','收款出售')
 return true}
 let l=current(),r=G.book[0],it=focus
 l.direct={buyer:d.j,uid:it.uid,amount:d.price}
 let cash=storeItems([it],true)
 if(cash>0){
 trader(d.j).cash-=d.price;trader(d.j).stock.push({id:l.id,k:it.kind,day:G.day,value:cash});let tip=d.price-cash
 G.cash+=tip;G.stats[1]+=tip;r.gross+=tip;r.finds.at(-1).v+=tip
 own(it,d.j,l)
 entry('行家抢收 · '+realName(it)+' '+money(d.price))
 }
 save();activate();if(!G.haul)completed();else toast('行家成交 +'+money(d.price))
 return true
}
function open07(it){
 if(!it||it.document||!G.haul||parentView==='catalog'||parentView==='stock')return ''
 let r=G.book[0],v=offer(it),{net}=score07(r),first=!G.found[it.kind]
 let up=net<0&&net+v>=0
 return '<div class="tag07">'+(first?'<em>新发现</em>':'')+(up?'<em>这件能回本</em>':'')+(tierOf(it)>=3&&it.q?'<span>单件报价 '+money(v)+'</span>':'')+'</div>'
}
