function fileFor(l){return l.link&&office().files.find(a=>a.id===l.link.id)}
function roleText(f,i){
 let a=routes[f.route]
 if(i===0)return a[5][0]+(f.split?'「'+f.tag+'，'+a[10]+'已另箱，封号相同，见第三柜。」':'「'+f.tag+'，本体齐全，第三柜仅有一份备用件。」')
 return a[5][i]+(i===1?f.split?' · 缺少'+a[10]:' · 完整':f.split?' · 编号吻合':' · 备用件')}
function updateOwner(l,j){
 let f=fileFor(l);if(!f)return
 let i=l.link.slot;f.owners[i]=j
 if(j===-1&&i===0)f.known=true
 if(j===-1&&i===1)f.viewed=true
 if(j===-1&&i===2)f.viewed=true
}
function tradeSummary(l){
 let a=content(l).filter(x=>!x.document)
 return {value:sum(a,it=>offer(it)),detail:a.map(x=>({k:x.kind,n:x.qty,v:offer(x)}))}
}
function traderBuys(j,l,price,engaged=false){
 if(j<0)return
 let t=trader(j),s=tradeSummary(l),cost=price+freightFee(l)
 if(t.cash<cost||t.owned)return false
 updateOwner(l,j);t.cash-=cost;t.wins++;t.net+=s.value-cost
 if(cost>s.value)t.loss++
 t.stock.push({id:l.id,day:G.day,value:s.value,k:s.detail[0]?.k??-1,link:l.link})
 l.spectator={...s,cost,who:j}
 let over=engaged&&cost>s.value*1.09
 if(over||engaged&&l.myBids>=3)logTrader(j,'#'+l.id+' 你抬价后离席，'+(over?'我亏了 '+money(cost-s.value)+'。':'我记住了七号牌。'),over?2:1)
 else logTrader(j,'#'+l.id+' '+(cost>s.value?'高买了 '+money(cost-s.value):'账面赚了 '+money(s.value-cost)))
 if(over)notice10(profiles[j][0]+' 记下了你的号牌。')
 return true
}
function lastHammer10(win,l,b){
 if(win){
  let rival=b.clues.filter(q=>q.by>=0).at(-1)?.by
  if(rival!=null&&l.myBids>=2)logTrader(rival,'#'+l.id+' 被你截走了。',rival===5?2:1)
  let a=trader(l.buyer)
  l.buyback=a.owned?0:Math.max(0,Math.floor(Math.min(a.cash-freightFee(l),l.buyback*.74,l.final*(.61+(.53*rng(l.id^G.key)())))/(1+a.heat*.055)))
 }else if(b.leader>=0){
  traderBuys(b.leader,l,b.price,l.myBids>0)
 }
 l.lastMine=b.mine||0
}
function advanceTrade(){
 let d=office(),proceeds=0
 for(let [j,t] of d.roster.entries()){
 let held=t.stock.filter(h=>h.link&&!d.files.find(a=>a.id===h.link.id)?.closed&&h.link.slot===1&&G.day-h.day<5)
 let back=sum(t.stock.filter(x=>!held.includes(x)),x=>x.value)
 t.stock=held
 if(t.owned)proceeds+=Math.floor(dealers[j][2]*.0018)
 else t.cash+=back+Math.floor(dealers[j][2]*.016)
 if(t.last<G.day&&t.heat>0)t.heat--
 }
 let n=G.exhibits.filter(x=>x.room===7).length
 if(d.ticket&&n){let qty=Math.floor((12+Math.sqrt(n)*18+G.rep*.4)*(d.ticket===35?.46:1));proceeds+=qty*d.ticket;notice10('私人博物馆 · '+qty+' 位访客，收入 '+money(qty*d.ticket))}
 if(proceeds){G.cash+=proceeds;d.passive=(d.passive||0)+proceeds}
}
function bidActivities(l,b,by,n){
 if(by===-1){l.myBids=(l.myBids||0)+1;b.mine=n}
 if(by>=0&&b.log.length>1&&b.log[1][0]==='你'&&trader(by).heat){
 let j=by,s=trader(j);b.leadLine=profiles[j][0]+'：“'+(s.heat>=4?'七号，那笔账我可还记着。继续加啊。':j===5?'上回你先跑了。这次敢跟吗？':'七号又来了？这次我奉陪。')+'”'
 b.reprisals??=[];if(!b.reprisals.includes(j)){b.reprisals.push(j);logTrader(j,'#'+l.id+' 为了上次那笔账，我专门跟了你一手。')}
 }}
function silentTable(l,b){return l.rivals.map(a=>({j:a.j,v:Math.floor(caps10(l,b,a)*(.68+.31*a.temper))})).filter(z=>z.v>=l.start).sort((a,b)=>b.v-a.v)}
function bidFinal10(l,b,n,j){
 b.price=n;b.leader=j;l.revealed=b.envelopes
 if(j===-1){b.state='hammer';b.mine=n;l.myBids=1}
 else finishBid(false)
 save();activate();if(!G.bid&&l.spectator)watchPanel(l)
}
function drop10(l,b,manual){
 let offers=l.rivals.map(a=>({j:a.j,v:caps10(l,b,a)})).sort((a,b)=>b.v-a.v)
 let price=Math.max(1,Math.floor(b.price*.88))
 if(manual==='claim'&&b.price+freightFee(l)<=G.cash)return bidFinal10(l,b,b.price,-1)
 if(manual==='pass'){let a=offers[0];return bidFinal10(l,b,a.v?Math.min(b.price,a.v):0,a.v?a.j:-2)}
 if(offers[0].v>=price)return bidFinal10(l,b,price,offers[0].j)
 if(price===1)return bidFinal10(l,b,0,-2)
 b.price=price;b.round++;save();drawHUD()
}
function freeSlot10(it){return it&&!it.listed&&!isDisplayed(it)}
function roleItem(f,slot){return G.stock.find(x=>x.link?.id===f.id&&x.link.slot===slot)}
function mail10(f){
 let j=f.owners[1],it=roleItem(f,2)
 if(!f.split||f.closed||j<0||!freeSlot10(it))return
 let t=trader(j),held=t.stock.some(h=>h.link?.id===f.id&&h.link.slot===1)
 if(!held||t.owned)return
 let amount=Math.min(t.cash,Math.round(routes[f.route][8]*(.35-.021*t.heat)))
 if(amount<=0)return
 return {j,it,amount,limit:Math.min(t.cash,Math.round(amount*(1.2+((G.key+f.id+j)%5)*.15)))}
}
function finishDeal(f,k){
 let z=mail10(f);if(!z)return
 let {j,it,amount,limit}=z,t=trader(j)
 let p=k==='accept'?amount:Math.ceil(amount*1.5)
 if(k==='decline'){f.closed=true;logTrader(j,'你拒绝了我的配件报价。',1);return}
 if(p>limit){f.declined=true;logTrader(j,'你的还价太高，原价还能谈。',1);return}
 t.cash-=p;t.stock.find(h=>h.link?.id===f.id&&h.link.slot===1).value=Math.round(routes[f.route][8]*.87)
 transfer10([it],p);f.closed=true;f.owners[2]=j
 logTrader(j,'从七号手里买回组件，成交 '+money(p)+'。',-2);notice10(profiles[j][0]+' 已付 '+money(p)+'，整套归他了。')
}
function transfer10(items,n){
 let total=sum(items,it=>offer(it)),left=n
 items.forEach((it,i)=>{let v=i===items.length-1?left:Math.min(left,Math.floor(offer(it)*n/Math.max(1,total)));left-=v
 let r=G.book.find(a=>a.id===it.lot);if(r)r.gross+=v;removeStock(it)})
 G.stock=G.stock.filter(it=>!items.includes(it));G.stats[1]+=n;G.cash+=n
}
function assemble10(f){
 let body=roleItem(f,1),spare=roleItem(f,2),a=routes[f.route]
 if(f.closed||!f.split||!freeSlot10(body)||!freeSlot10(spare)||G.cash<a[9])return
 charge(body,a[9]);G.stock.splice(G.stock.indexOf(spare),1);body.complete=true;body.missing=false;body.hp=100;body.kit=7;body.base10=a[8];body.fixed=body.cert=true;f.closed=true;f.restored=true
 notice10('复原完成 · '+a[0]+' / '+f.tag+'，证书已归档。')
}
function attach10(l,list,quick){
 if(!l.link||!list.some(x=>x.link))return
 let rec=G.book.find(x=>x.id===l.id),f=fileFor(l)
 updateOwner(l,quick?-3:-1)
 if(l.link.slot===0)f.known=true
 rec.note=roleText(f,l.link.slot);rec.arc=f.id
}
function usedBy10(it){
 if(!it.link)return
 let f=office().files.find(a=>a.id===it.link.id)
 if(f&&f.owners[it.link.slot]===-1)f.owners[it.link.slot]=-3
}
function sceneTip(l){
 if(l.rule==='bulk')return l.wet?'最下面一层纸板塌了，四角有水印。':'纸箱的封带方向一致，外侧没有商标。'
 if(l.rule==='blind')return ''
 let a=content(l),v=l.pack[0],car=a.find(x=>cars.has(x.kind)),bad=l.pack.filter(x=>x.empty).length
 if(!v)return '光能一直照到后墙，地板上没有新的压痕。'
 if(l.link)return '边角的封号是 '+l.code+'。'+(l.link.slot===1&&fileFor(l)?.known?'你读过第一柜留下的记录。':'')
 return [l.wet?'底梁漆面起泡，柜角积着浑水。':'',car?'绑带底下能看见轮胎印，'+(car.hp<45?'地上还积了一摊油。':'轮廓很完整。'):'',bad?'侧面有 '+bad+' 处箱顶凹陷，封带松弛。':'',a.some(x=>x.kit&4)?'清点员摸到一张带压印的纸。':'',v.kind==='loose'?'前排露在外面的物件，最长约 '+Math.round(goods[v.items[0].kind][2]*100)+' 厘米。':'木地板留下了 '+l.rows+' 排货物的压痕。'].filter(Boolean).join(' ')
}
