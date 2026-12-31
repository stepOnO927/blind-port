const collections10=[['远洋导航',[4,108,235]],['午夜录音室',[16,259,260]],['车房旧物',[96,117,266]],['私人画廊',[310,234,248]],['横滨夜市',[9,69,350]],['水下勘探',[105,184,250]]]
function grade10(it){return !it.q?'仿制品':it.swapped?'真表 · 后配机芯':it.sign||(it.history?'有来源记录 · ':'')+quality[it.q]+(it.hp<45?' · 重损':'')+(it.kit===7?' · 原装全套':'')}
function lab10(it){
 let w=isWatch10(it),check=it.seen||it.cert,lock=isDisplayed(it)||it.listed,price=certCost(it)
 dialog('lab10','APPRAISAL　/　'+pad(it.lot,3),realName(it),'<div class="bar"><img width="130" src="'+thumbnails[it.kind]+'"><div>'+line('今日回收',money(offer(it)))+line('成色',it.hp+'%')+line('套装',[(it.kit&1)&&'原盒',(it.kit&2)&&'附件',(it.kit&4)&&'证书'].filter(Boolean).join(' · ')||'裸物')+'</div></div>'+line('专业鉴定',it.cert?grade10(it):'尚未送检')+(it.salt?'<p>海水侵蚀 · 修复前额外折价 30%</p>':'')+(it.missing?'<p>关键组件缺失，前往商会核对联单。</p>':'')+'<div class="note">'+(check?w?it.swapped?'机芯序号与表壳不符。':!it.q?'铭文模糊，齿轮为冲压件。':'机芯打磨均匀，序号一致。':!it.q?'标记边缘有二次描画的痕迹。':'背印和出厂记录相合。':'拿起实物，翻面检查厂标。专业鉴定可确认来源与真伪。')+'</div>'+bench10(it)+(it.search10?'<p class="green">'+it.search10+'</p>':'')+'<div class="actions">'+btn('view:'+it.uid,w?'查看机芯':'实物检查')+btn('cert:'+it.uid,'送检 '+money(price),'primary',lock||it.cert||price>G.cash)+'</div><div class="actions">'+btn('papers10:'+it.uid,'追查原盒与证书 $65','',lock||!!it.search10||it.kit===7||G.cash<65)+btn('fix:'+it.uid,'修复 '+money(restoreCost(it)),'',lock||it.hp===100||it.fixed||G.cash<restoreCost(it))+'</div>'+btn('stock','返回仓库','wide'))
}
function business10(){
 let d=office(),cost=[18500,9200,14800][d.manor],cars10=G.stock.filter(it=>cars.has(it.kind)&&it.fixed&&!it.missing&&it.q&&!it.listed)
 let n=G.exhibits.filter(x=>x.room===7).length
 let sets=collections10.map(([name,ks],j)=>'<div class="box"><div class="bar"><b>'+name+'</b>'+btn('set10:'+j,d.sets.includes(j)?'已归档':'登记 +$850','little',d.sets.includes(j)||!ks.every(k=>G.found[k]))+'</div><p>'+ks.map(k=>'<span class="'+(G.found[k]?'green':'muted')+'">'+(G.found[k]?'✓ ':'')+goods[k][0]+'</span>').join(' · ')+'</p></div>').join('')
 dialog('business10','HOLDINGS　/　'+money(G.cash),'港口产业',nav10('business10')+'<div class="bills10"><div class="bill10"><small>01　/　CAPE HOUSE</small><h3>岬角废弃庄园</h3><p>'+['屋顶坍塌，旧契约仍在。','契约到手，先修屋顶。','接通照明，修复展墙。','修复完毕，可自由布置。'][d.manor]+'</p>'+(d.manor===3?btn('room:8','进入庄园','little primary'):btn('manor10',['购地','修屋顶','修内厅'][d.manor]+' '+money(cost),'little',G.cash<cost))+'</div><div class="bill10"><small>02　/　MUSEUM</small><h3>私人博物馆</h3><p>展品 '+n+' 件 · 至少摆一件，次日按票价和客流收款。</p>'+btn('room:7',G.estates.includes(7)?'布置展览':'购置 $149,000','little',!G.estates.includes(7)&&G.cash<rent[7])+(G.estates.includes(7)?'<div class="chips">'+[0,12,35].map(p=>btn('ticket10:'+p,p?'$'+p:'闭馆','little '+(d.ticket===p?'active':''))).join('')+'</div>':'')+'</div><div class="bill10"><small>03　/　CONCOURS</small><h3>经典车展</h3><p>修复过的真车可参展。报名费 $250，一天一场，同车限一次。</p>'+cars10.filter(it=>!it.entered).map(it=>btn('show10:'+it.uid,realName(it),'little',d.show===G.day||G.cash<250)).join('')+(d.lastShow?'<p>'+d.lastShow+'</p>':'')+'</div></div><div class="hr"></div><h3>全球寻藏　'+d.sets.length+' / '+collections10.length+'</h3><p>按图鉴首次入库记录集齐，复原或出售后仍然计数。</p><div class="bills10">'+sets+'</div>'+line('累计门票与分红',money(d.passive||0)),true)
}
function saleLots10(){let d=office();return d.sellOrder.map(id=>G.stock.find(it=>it.uid===id)).filter(freeSlot10)}
function host10(){
 let d=office(),a=saleLots10();d.sellOrder=a.map(x=>x.uid)
 let active=d.auction
 if(active){
 let j=active.lead
 return dialog('host10','PODIUM　/　ROUND '+pad(active.round),'你来主持',line('当前出价',money(active.bid))+line('领先',j>=0?profiles[j][0]:'无人')+'<div class="note">'+active.log.map(esc).join('<br>')+'</div><p>每次叫价提高一成。敲槌后按最高价交割。</p><div class="actions">'+btn('call10','再叫一口','',active.done)+btn('hammer10',j<0?'撤柜':'落槌成交','primary')+'</div>',false,true)
 }
 let available=G.stock.filter(freeSlot10)
 dialog('host10','AUCTIONEER　/　'+money(G.cash),'自己的拍卖行',nav10('host10')+(d.house?'<p>按顺序装入最多六批。第一批放在门口，买家先看它，再估算后面的货。点击已装入的货物可取回重排。</p><div class="stow10">'+Array.from({length:6},(_,i)=>a[i]?btn('unpack10:'+a[i].uid,'<img src="'+thumbnails[a[i].kind]+'"><small>'+realName(a[i])+'</small>',''):'<div>'+(i?'0'+(i+1):'门口')+'</div>').join('')+'</div>'+line('若直接回收',money(sum(a,it=>offer(it))))+btn('launch10','开拍 · 场租 $120','wide primary',!a.length||G.cash<120)+(d.lastAuction?'<p class="note">'+d.lastAuction+'</p>':'')+'<div class="chips">'+available.filter(x=>!a.includes(x)).map(it=>btn('stow10:'+it.uid,'＋ '+realName(it)+' · '+money(offer(it)),'little',a.length>=6)).join('')+'</div>':'<p>接管码头旧拍卖行。将库存装成自己的货柜，安排前后顺序，亲自叫价、落槌，向在场的独立买家出售。</p>'+btn('house10','收购拍卖行　$24,000','primary wide',G.cash<24000)),true,!!active)
}
function launch10(){
 let d=office(),a=saleLots10()
 if(d.auction||!a.length||G.cash<120)return
 let front=offer(a[0]),total=sum(a,it=>offer(it)),start=Math.max(1,Math.round(total*.49))
 let offers=d.roster.map((t,j)=>({j,v:t.owned?0:Math.min(t.cash,Math.floor((total*.63+front*.32+Math.sqrt(front*total)*.21)*(.64+rng(G.key+j*719+G.day+a[0].uid)()*.64)*(profiles[j][1]===category(a[0].kind)?1.25:1)/(1+t.heat*.05)))}))
 G.cash-=120;d.auction={round:0,lead:-1,bid:0,next:start,log:['七号主持 · 底价 '+money(start)],offers};call10()
}
function call10(){
 let t=office().auction;if(!t||t.done)return
 let pos=t.offers.filter(x=>x.v>=t.next&&x.j!==t.lead)
 if(pos.length){t.round++;let w=pos[t.round%pos.length];t.lead=w.j;t.bid=t.next;t.next=Math.ceil(t.bid*1.1);t.log.unshift(profiles[w.j][0]+' 举牌　'+money(t.bid))}
 else{t.done=true;t.log.unshift('没有更高报价了。')}
 t.log=t.log.slice(0,5);save();host10()
}
function hammer10(){
 let d=office(),t=d.auction,a=saleLots10()
 if(!t)return
 if(t.lead>=0&&a.length&&trader(t.lead).cash>=t.bid){
 let buyer=trader(t.lead);buyer.cash-=t.bid;buyer.wins++
 buyer.stock.push({id:'S'+G.day,day:G.day,value:sum(a,it=>offer(it)),k:a[0].kind})
 transfer10(a,t.bid);for(let it of a)own(it,t.lead)
 d.lastAuction=profiles[t.lead][0]+' 以 '+money(t.bid)+' 拍走 '+a.length+' 批。扣场租实收 '+money(t.bid-120)
 logTrader(t.lead,'在你的拍卖行买下了自装货柜。',-1)
 }else d.lastAuction='撤柜，退回库存。场租已付。'
 d.auction=null;d.sellOrder=[];save();drawHUD();host10()
}
function shipQuote10(){
 let lots=G.lots.filter(l=>!l.status),n=lots.length,fee=sum(lots,l=>freightFee(l)),cost=sum(lots,l=>Math.round((l.anchor||l.start)*2.11)),space=sum(lots,l=>content(l).filter(x=>!x.document).length)
 return {lots,n,fee,cost,ok:n===10&&!G.haul&&!G.bid&&G.cash>=cost+fee&&capacity()-G.stock.length>=space}
}
function ship10(){
 let q=shipQuote10(),d=office()
 dialog('ship10','WHOLE SHIP　/　DAY '+pad(G.day),'整船收购',nav10('ship10')+'<p>当天首柜成交前可买断全部十柜。整船直接卸入仓库，保留剧情线索，空柜、仿品和海损风险一并接手。仓位不足时请先清仓或扩建。</p>'+line('剩余在港',q.n+' / 10')+line('全船报价',money(q.cost))+line('总运费',money(q.fee))+line('资金',money(G.cash))+btn('buyship10','整船交割　'+money(q.cost+q.fee),'wide primary',!q.ok)+(d.lastShip?'<p class="note">'+d.lastShip+'</p>':''),true)
}
function buyShip10(){
 let q=shipQuote10();if(!q.ok)return
 for(let l of q.lots){
 G.chosen=l.i;let price=Math.round((l.anchor||l.start)*2.11)
 G.bid={price,clues:[],leader:-1,index:l.i,round:0};finishBid(true);G.haul.opened=true
 let items=l.pack.flatMap(b=>b.items)
 if(items.length)storeItems(items)
 else{G.haul=null;G.rep++}
 }
 let value=sum(G.stock.filter(x=>q.lots.some(l=>l.id===x.lot)),it=>offer(it))
 office().lastShip='第 '+G.day+' 天 · 已接收 10 柜，含运费 '+money(q.cost+q.fee)+'，当前回收报价 '+money(value)+'。'
 save();activate();ship10()
}
