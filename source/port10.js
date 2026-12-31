// Auction views and the captain's manifest
let peeking10=false,pan10=0,lift10=0
function context10(l){
 let f=fileFor(l)
 if(f)return introReply10(l)+'<div class="bar prompt10">'+btn('file10:'+f.id,'联单档案　↗','little')+'<small>'+(f.known&&l.i?'已找到私人记录':f.owners.filter(x=>x!==-2).length+' / 3 已交接')+'</small></div>'
 return l.rule==='bulk'?'<small>双层堆码　/　整柜交割　/　散卖折价</small>':''
}
function prepare10(l,b){
 b.state=({peek:'view10',sealed:'sealed10',dutch:'dutch10'})[l.rule]||'ready'
 if(l.rule==='dutch')b.price=l.start
 if(l.rule==='sealed')b.envelopes=silentTable(l,b)
 if(l.rule==='peek'){l.inspected=true;b.until=Date.now()+15000;pan10=lift10=0}
}
function slitHUD(){return '<div class="scope10"><div><small>INSPECTION　/　'+pad(current().id,3)+'</small><b>'+(peeking10?'门缝观察':'限时验货　<span id="limit10">15</span> s')+'</b></div>'+btn('endpeek10',peeking10?'结束观察':'提前收牌 →','primary')+'</div><div class="help10">拖动画面改变视角　·　'+sceneTip(current())+'</div>'}
function viewSlit10(ms){
 let l=current(),b=G.bid
 if(!peeking10&&(!b||b.state!=='view10'))return
 let tag='peek10'+l.id
 if(peekKey!==tag||!bay.visible){stack();peekKey=tag;bay.visible=true}
 cast.visible=pedestal.visible=previewBay.visible=false
 if(!peeking10){
 let t=Math.ceil((b.until-Date.now())/1000)
 if(t<=0)return endView10()
 if($('limit10'))$('limit10').textContent=t
 }
 doorsAt(peeking10?.32:1)
 if(peeking10){doors[0].rotation.y=-.24;doors[1].rotation.y=.24}
 cam.clearViewOffset();cam.position.set(pan10*(peeking10?.39:1.1),1.37+lift10*.75,peeking10?1.26:2.86)
 cam.lookAt(-pan10*.53,1.06-lift10*.56,-1.37);cam.fov=portrait?73:57;cam.updateProjectionMatrix()
 sweepLight.intensity=3.6;sweepLight.position.set(-pan10,.91-lift10,.02);dirty=true
}
function endView10(){
 if(!peeking10&&G.bid?.state==='view10')G.bid.state='ready'
 peeking10=false;peekKey='';save();activate()
}
function discreet10(l){
 l.surveyed=true;save()
 dialog('survey','MANIFEST　/　'+pad(l.id,3),'封存货单','<div class="radiograph"><img alt="外箱位置" src="'+scanFrame(l,false,false)+'"></div>'+line('包装记录',l.link?'单独分装 · '+l.code:'24 箱 · 同批，品名栏封存')+line('验收情况',l.wet?'发现水渍':'封带干燥')+'<p>'+sceneTip(l)+'</p><div class="actions">'+btn('close','回拍场')+(l.rule==='peek'?'':btn('peek10','门缝观察　↔','primary'))+'</div>')
}
function specialLive10(l,b){
 if(b.state==='view10')return slitHUD()
 let dutch=b.state==='dutch10',max=G.cash-freightFee(l),amount=money(b.price||l.start)
 return '<div class="hero"><div class="eyebrow">LIVE　/　'+contests[l.rule]+'</div><h1>LOT '+pad(l.id,3)+'</h1></div><div class="side live"><div class="eyebrow">'+(dutch?'DUTCH　/　'+pad(b.round+1):'SEALED　/　投标一次')+'</div><h2>'+titleOf(l)+'</h2><div class="hr"></div>'+line(dutch?'当前报价':'最低投标',amount)+line('扣运费后可用',money(max))+(dutch?'<p>每轮降 12%。等下一轮时，其他人可能先按铃。</p>'+btn('claim10','按铃成交　'+amount,'wide primary',b.price>max)+btn('drop10','等一轮　↓','wide'):'<p>所有人同时开标。同价时优先接受先递交的对手报价。</p><input id="envelope10" type="number" min="'+l.start+'" max="'+max+'" step="1" value="'+l.start+'" aria-label="暗标金额">'+btn('seal10','递交密封报价','wide primary'))+btn('leave10','弃拍','wide')+'</div>'
}
function watchPanel(l){
 let s=l.spectator
 dialog('spectator','本局结束　/　'+pad(l.id,3),l.winner+' 拍走了这一柜',line('落槌',money(l.final))+line('你最后一次举牌',l.lastMine?money(l.lastMine):'未出价')+(l.lastMine?line('相差',money(l.final-l.lastMine)):'')+envelopes10(l)+'<p>可以留下看看对手的收获。旁观不扣款，货物不会进入你的仓库。</p><div class="actions">'+btn('close','离场')+btn('rival07','本局复盘')+btn('spectate10','留下看开箱 →','primary')+'</div>')
}
function envelopes10(l){return l.revealed?'<div class="note">暗标揭晓　'+l.revealed.map(a=>profiles[a.j][0]+' '+money(a.v)).join('　')+'</div>':''}
function spectatorHUD(l){
 let s=l.spectator,v=s.value-s.cost
 return '<div class="haul"><div class="eyebrow">RINGSIDE　/　'+l.winner+'</div><h1 class="'+(v>=0?'green':'red')+'">'+(v>=0?'+':'')+money(v)+'</h1><p>按当前回收价，含运费</p></div><div class="dockbar"><p>“'+(v<0?'七号，你刚刚怎么不跟了？':v>s.cost?'今天这顿饭我请！':'这趟总算没白来。')+'”</p>'+btn('results10','查看明细　→','primary')+'</div>'
}
function endWatch10(l){
 let s=l.spectator
 G.haul=null;l.resold=false;l.watch10=false;l.buyback=0;save();activate()
 dialog('r10','RIVAL　/　'+l.winner,'旁观结算',line('成交与运费',money(s.cost))+line('整柜回收报价',money(s.value))+line('估算盈亏',money(s.value-s.cost))+(s.detail.length?'<div class="shelf">'+s.detail.map(a=>'<div class="specimen"><img src="'+thumbnails[a.k]+'"><b>'+goods[a.k][0]+' ×'+a.n+'</b><strong>'+money(a.v)+'</strong></div>').join('')+'</div>':'<p>连包装都没留下。</p>')+btn('close','返回拍场','wide primary'),true)}
function recap10(r){
 let v=sum(G.stock.filter(it=>it.lot===r.id),it=>offer(it))+r.gross-r.cost
 return line('若现在清仓 · 含运费','<span class="'+(v>=0?'green':'red')+'">'+(v>=0?'+':'')+money(v)+'</span>')+(r.note?'<div class="note">'+r.note+'</div>'+btn('file10:'+r.arc,'联单档案 · 私人交易 →','wide'):'')+envelopes10(G.lots.find(l=>l.id===r.id)||{})
}
function manual10(){
 dialog('rules','FIELD NOTES　/　01','码头手册','<p>每柜开拍前可选简单、中等、苦难或竞争。前两档有场边顾问，所有难度都能在竞拍时打开图鉴。第一天的 17 号赛车是缺件车架，复原后从史诗升至传说。</p><p>白天六柜，高端场四柜。前三柜同属一宗破产清算，第四柜是单一货种的批发单。先看清调查、运费和仓租，再决定要不要举牌。</p><p>联单第一柜藏有私人记录，第二柜限时看货，第三柜可能有配套件。拿下整套可以复原。对手买走本体时，保留组件去商会谈价。</p><p>普通柜可在调查中看门缝。批发只查外箱，全盲只公布重量和港口。荷兰场按轮次降价，暗标一次定胜负，海难货有盐蚀折损。高端场的富豪预算更高。</p><p>对手会记住你连续抢标、抬价后让他亏钱的事。商会可查交手记录、收购公司，或接手整船、修复庄园、开自己的拍卖行。</p><div class="actions">'+btn('hub10','进入商会','primary')+btn('modes','新游戏')+'</div>')
}
function nav10(on){
 return '<div class="tabs10">'+[['hub10','联单'],['roster10','对手'],['business10','经营'],['host10','拍卖行'],['ship10','整船']].map(([k,n])=>btn(k,n,'little '+(k===on?'active':''))).join('')+'</div>'
}
function filePanel(f=office().files[0]){
 if(!f)return dialog('hub10','TRADE HOUSE　/　1.1.1','商会',nav10('hub10')+'<p>旧航次仍在交割，下一天起发放联单。</p>')
 let d=office(),a=routes[f.route],today=f.id===G.day,mail=mail10(f),my=roleItem(f,1),part=roleItem(f,2)
 let panels=f.owners.map((j,i)=>{
 let l=G.lots[i],won=j===-1,done=j!==-2
 return '<div class="bill10 '+(won?'mine10':'')+'"><small>0'+(i+1)+'　/　'+['档案','本体','配套'][i]+'</small><h3>'+a[4][i]+'</h3><b>'+(won?'仓库已登记':j>=0?profiles[j][0]:j===-3?'已转出':today?l.status?l.winner:'等待落槌':'已离港')+'</b>'+(won&&i?'<p>'+roleText(f,i)+'</p>':'')+(today&&!G.bid&&!G.haul?btn('go10:'+i,l.status?'回到柜位':'前往 '+pad(l.id,3)+' →','little'):'')+'</div>'}).join('')
 let deal=mail?'<div class="letter10"><small>私人来信　/　'+profiles[mail.j][0]+'</small><h3>“我少了一件东西。封号对上了，你开个价。”</h3><p>'+(f.declined?'“这个数太高，按原先的谈。”　':'')+'对方愿出 '+money(mail.amount)+' 买 '+a[5][2]+'。</p><div class="actions">'+btn('accept:'+f.id,'成交','primary')+btn('counter:'+f.id,'还价 '+money(Math.ceil(mail.amount*1.5)),'',!!f.declined)+btn('decline:'+f.id,'拒绝')+'</div></div>':''
 if(my&&part&&f.split&&!f.closed)deal='<div class="note">保留本体与组件，支付工费即可合并为一件完整藏品。展出、寄售中请先取回。</div>'+btn('assemble10:'+f.id,'复原整套　'+money(a[9]),'primary wide',!freeSlot10(my)||!freeSlot10(part)||G.cash<a[9])
 let other=d.files.filter(x=>x!==f)
 dialog('hub10','BILL OF LADING　/　'+f.tag,'商会 · '+a[0],nav10('hub10')+'<div class="folio10"><div class="bar"><b>'+ports[a[2]][0]+'　/　DAY '+pad(f.id)+'</b><small>清算编号　'+f.tag+'</small></div><p>'+a[1]+'</p><div class="bills10">'+panels+'</div></div><div class="note">'+(f.known?roleText(f,0):'第一柜留有一份私人记录。连封条转卖就读不到它了。')+'</div>'+deal+(f.restored?'<p class="green">已完成复原 · 原配编号匹配</p>':'')+(f.owners[1]>=0&&f.owners[2]===-1&&!mail&&!f.closed?'<p>对方未提出收购。只有本体缺件且仍在买家手中、你的配件未被锁定时才能谈价。</p>':'')+(other.length?'<div class="chips">'+other.map(o=>btn('file10:'+o.id,(mail10(o)?'✉ ':'')+o.tag,'little')).join('')+'</div>':'')+'<div class="hr"></div><small>商会快讯</small>　'+d.news.slice(0,4).map(s=>'<p class="muted">'+esc(s)+'</p>').join('')+btn('rules','玩法手册','little'),true)
}
function roster10(){
 dialog('roster10','BUYERS　/　'+money(G.cash),'竞拍席',nav10('roster10')+'<p>反复截标或中途撤牌让对方吃亏，可能招来报复性跟价。未交手时，怨气会逐日消退。被收购的公司退出竞拍并每日分红。</p><div class="bills10">'+office().roster.map((t,j)=>'<div class="bill10"><small>'+(j+11)+'　/　'+dealers[j][0]+'</small><h3>'+profiles[j][0]+'</h3><b class="'+(t.heat?'red':'green')+'">'+(t.owned?'旗下公司':t.heat?'记仇 '+t.heat+' / 6':'平静')+'</b><p>'+dealers[j][1]+'</p>'+line('现金',money(t.cash))+line('库存 / 成交',t.stock.length+' / '+t.wins)+btn('bio10:'+j,'交手记录　↗','little')+'</div>').join('')+'</div>',true)
}
function offerCompany(j){return Math.round((dealers[j][2]*.44+trader(j).cash*.28)*(1+trader(j).heat*.065))}
function bio10(j){
 let t=trader(j),v=offerCompany(j),eligible=!t.owned&&t.wins&&office().roster.filter(x=>!x.owned).length>1
 dialog('bio10','BUYER　/　'+(11+j),profiles[j][0]+' · '+dealers[j][0],line('收藏目标',goods[dealers[j][3]][0])+line('拍中 / 亏损',t.wins+' / '+t.loss)+line('持有的货柜',t.stock.map(x=>'#'+x.id).join('　')||'空仓')+line('记仇',t.heat+' / 6')+t.memory.map(m=>'<p class="note">第 '+m.day+' 天　'+esc(m.s)+'</p>').join('')+(t.owned?'<b>每日分红 '+money(Math.floor(dealers[j][2]*.0018))+'</b>':eligible?btn('acquire10:'+j,'收购公司　'+money(v),'wide primary',v>G.cash):'<p>至少有一次成交才会接受收购，港口需保留一家独立买家。</p>')+btn('roster10','返回竞拍席','wide'))
}
thumbnails[600]='data:image/webp;base64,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'
