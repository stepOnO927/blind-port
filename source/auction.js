const specOf=l=>['20 FT','40 FT','40 HC'][l.size]
function railHUD(l){let vip=l.vip,g=G.lots.filter(x=>x.vip===vip)
return `<div class="rail"><div class="bar"><div class="actions">${btn('floor:0','日场 '+G.lots.filter(x=>!x.status&&!x.vip).length,'little '+(!vip?'active':''))}${G.lots.length>6?btn('floor:1','✦ 高端局 '+G.lots.filter(x=>!x.status&&x.vip).length,'little vipBtn '+(vip?'active':'')):''}</div><span class="xs small">${G.mode===0?milestone():G.mode===1?'30 天目标 '+money(goal):'自由经营'}</span>${btn('day','结束今天 '+ic('arrow'),'little')}</div><div class="lots" style="grid-template-columns:repeat(${g.length},1fr)">${g.map(a=>btn('lot:'+a.i,`<div class="bar">${miniature(a)}<b>${pad(a.id,3)}</b></div><small>${a.status===-2?'EMPTY':a.status?a.resold?'已转售':a.status===1?'已提货':'已结束':(a.myth>=0?'✦ ':'')+lotLabel(a)}</small>`,(a.i===l.i?'sel ':'')+(a.status?'gone':''))).join('')}</div></div>`}
function yardHUD(l){
if(G.bid)return livePanel(l,G.bid)
let closed=!!l.status,cost=freightFee(l),can=G.cash>=cost+(l.rule==='dutch'?1:l.start)
let info=l.vip?'✦  AUREA   /   PRIVATE': 'B–07   /   PACIFIC'
return `<div class="hero"><div class="eyebrow"><i></i>${info}</div><h1>LOT ${pad(l.id,3)}</h1><div class="portJump"><span class="tag">${specOf(l)}</span>${btn('ports',ports[l.port][0]+' · 港口全景 ↗','little')}</div></div>${railHUD(l)}
<div class="side paper04"><div class="bar"><div class="eyebrow">${l.vip?'PRIVATE   /   高端专场':'MANIFEST   /   拍品档案'}</div><span class="tag">${closed?'已结束':l.myth>=0?'传奇货柜':specOf(l)}</span></div>
<h2>${titleOf(l)}</h2><div class="strip10">${contests[l.rule]||'公开竞拍'}　${l.link?l.code+' · 0'+(l.i+1)+' / 03':l.rule==='blind'?l.weight+' kg':'LOT '+pad(l.id,3)}</div><div class="muted mono">BPTU ${pad(l.id*100+14,6)} 4　·　${ports[l.port][1]}</div>
<div class="hr"></div>${line('滞留时间',l.age+' 天')+line('主持人',hosts[l.host][0]+' · '+hosts[l.host][1])+line('竞拍席',l.rivals.length+' 人')}
<div class="note description10">${description10(l)}</div>${context10(l)}
<div class="bar"><small>${l.rule==='blind'?'只看称重单':l.rule==='bulk'?'只公开外包装':l.vip?'高阶货率 ↑ · 专业买家':'资料可信度 '+l.trust+'%'}</small>${btn('rules','场次详情','little')}</div>
<div class="price"><div><small>起拍价</small><b class="num gold">${money(l.start)}</b></div><div><small>提货运费</small><b class="mono">+ ${money(cost)}</b></div></div>
${closed?'<div class="note">'+l.winner+'　'+money(l.final)+'</div>'+(!l.resold&&l.spectator?btn('spectate10','旁观开箱','wide primary')+btn('rival07','本局复盘','wide'):''):`<div class="actions">${l.rule==='blind'?'':btn('cover',l.policy>=0?'✓ '+insurance[l.policy]:'投保','',(l.checks.length>0||l.surveyed)&&l.policy<0)}${l.rule==='blind'?'':btn('survey',ic('eye')+'调查') }${btn('bid','选择难度 →','primary',!can)}</div><div class="muted notice">${l.rule==='blind'?'全盲场 · 仅凭启运港和总重出价。':!can?'资金不足，可回日场经营或切换自由模式。':(l.checks.length||l.surveyed)&&l.policy<0?'已调查 · 保单锁定':l.policy>=0?'保单生效 · '+money(l.premium):'调查前可投保，签单后保费不退。'}</div>`}</div>`}
function livePanel(l,b){if(['sealed10','dutch10','view10'].includes(b.state))return specialLive10(l,b);
let price=nextBid(l,b),max=G.cash-freightFee(l),intro=b.state==='intro',playing=b.state==='clue',q=b.clues.at(-1),lead=b.leader,who=lead===-2?'等待首位买家':lead===-1?'你 · 07 号':profiles[lead][0],jump=price+Math.max(500,Math.round(price*.23/50)*50)
let foot=(intro&&b.part===0&&l.myth>=0?'<div class="mythTitle"><small>✦　LEGENDARY CARGO　 /　0'+(1+l.myth)+'</small><strong>'+titleOf(l)+'</strong></div>':'')+`<div class="caption"><div class="bar"><b class="gold">${hosts[l.host][0]}　<small>${intro?'开场　'+(b.part+1)+' / 4':'拍卖中'}</small></b><div class="actions">${btn('voice','语音 '+(G.voice?'开':'关'),'little') }${btn('sub','字幕 '+(G.sub?'开':'关'),'little')}</div></div><p id="auctionLine">${G.sub?bidWords(l,b):''}</p></div>`
let action=intro?`<div class="note">${ports[l.port][0]}　·　${l.age} 天<br>${titleOf(l)}　·　${specOf(l)}</div><div class="actions">${btn('skipIntro','跳过介绍')+btn('part','下一句 →','primary')}</div>`:
playing?`<div class="intelligence" style="--rank:${gradeInk[q.rank]}"><small>${q.ordered?"指定点验":"新情报"}　/　${pad(b.round)}</small><h3>${q.label}</h3><strong>${q.info}</strong>${q.kind==='xray'?'<div class="radiograph lit"><img src="'+scanFrame(l,false,true)+'"></div>':''}</div>${btn('next',lead===-1?'看对手反应 →':'继续竞价 →','wide primary')}`:
b.state==='hammer'?`<div class="note">最后一次，准备落槌…</div><div class="meter"><i id="clock"></i></div>`:
`<div class="stack">${pickProbe07(b)}${btn('raise','举牌　'+money(price),'primary wide',price>max)}<div class="actions">${btn('jump','跳价 '+money(jump),'',jump>max)+btn('maxBid','最高价','',price>max)}</div><div class="actions">${btn('watch','观望')+btn('pass','退出竞拍')}</div><small>观望时没有新报价，当前领先者即得标。</small></div>`
return `<div class="hero liveTitle"><div class="eyebrow">● LIVE　　${l.vip?'高端专场':'日场'}　 /　${pad(l.id,3)}</div></div>${foot}<div class="side live"><div class="bar"><b>${titleOf(l)}</b>${btn('intelLog','情报 '+b.clues.length,'little')}</div><div class="hr"></div><div class="bar"><div class="num gold">${money(b.price||l.start)}</div><b>${who}</b></div>
${crowd07(l,b)}
${line('可用上限 · 已留运费',money(max))}<div class="gap"></div>${action}</div>`}
function holdHUD(l){
if(l.watch10&&screen==='hold')return spectatorHUD(l);if(screen==='sealed')return `<div class="haul"><div class="eyebrow">LOT　${pad(l.id,3)}　/　成交</div><h1>${money(l.final)}</h1><small>含费用成本 ${money(G.book[0].cost)}</small></div><div class="dockbar">${l.buyback&&!l.resold?'<p>'+agents[l.buyer][0]+' 想连封条一起买走</p>'+btn('resale','整柜转卖 '+money(l.buyback))+' ':''}${btn('unseal',l.resold?'看买家开柜':'剪封开箱　→','primary')}</div>`
if(screen==='hold'&&(l.resold||!remaining().length)){
let a=content(l),v=sum(a,intrinsic),best=a.slice().sort((x,y)=>intrinsic(y)-intrinsic(x))[0]
return `<div class="haul"><div class="eyebrow">${l.resold?'SOLD　/　'+agents[l.buyer][0]:'EMPTY'}</div><h1>${a.length?'柜内估值 '+money(v):'空柜'}</h1><p>${!a.length?sayAt(l,5):(v>l.buyback*2?'“哈哈，捡到宝了！”　':'')+realName(best)+' · '+money(intrinsic(best))}</p></div><div class="dockbar">${btn('seeSold',a.length?'查看买家收获 →':'返回拍卖场','primary')}</div>`}
return standardHold(l)}
function coverShop(){
let l=current()
let desc=['排除完全空柜。废品也算货物。','排除空柜，并以红色标记空包装。','成色低于 52% 的真品按缺损补偿。','仿品按基准价的 52% 赔付。','含高级不空、运输损坏和真伪保障。']
dialog('policies','INSURANCE  /  '+pad(l.id,3),'拍前投保','<p>同柜限一份，调查或竞拍后不能补买。未拍下不退费。拆货入库时理赔，合计不超过落槌价。整柜转卖不赔付。</p>'+insurance.map((a,j)=>{let cost=Math.ceil(insuranceRate[j]*(l.anchor||l.start));return '<div class="box"><div class="bar"><b>'+a+' · '+Math.round(insuranceRate[j]*100)+'%</b>'+btn('policy:'+j,l.policy===j?'已购买':money(cost),'little',G.cash<cost||l.policy>=0)+'</div><small>'+desc[j]+'</small></div>'}).join(''))}
function intelLog(){let b=G.bid
dialog('log','BID HISTORY','举牌记录',b.clues.slice().reverse().map(q=>'<div class="box">'+line(q.by===-1?'你':agents[q.by][0],money(q.bid))+'<b style="color:'+gradeInk[q.rank]+'">'+q.label+'　'+q.info+'</b>'+(q.reactions?'<div class="muted">'+q.reactions.map((s,i)=>profiles[current().rivals[i].j][0]+' '+s).join(' · ')+'</div>':'')+'</div>').join('')||'首轮举牌后公布情报。')}
function modes(){
dialog('modes','THE AUCTION   /   NEW SAVE','选择新经营档',modeNames.map((a,i)=>'<div class="box"><div class="bar"><b>'+a+'</b>'+btn('start:'+i,money([17500,10000,500000][i])+' 开局','little primary')+'</div><p>'+['从码头新人做到港口大亨，解锁传奇线索，挑战百万现金。','第 30 天结束前，现金达到 $95,000。','无期限，大额启动金，可直接玩高端专场。'][i]+'</p></div>').join('')+'<small>确认后才替换进度。可先在设置导出备份。</small>')}
function rulesInfo(){return manual10()}function oldRules(){
dialog('rules','FIRST SEASON  /  04','日场与高端局','<p>每天 6 柜日场、4 柜高端局。高端局有 5 位资金更足、更看重公开线索的买家，至少一只传奇货柜。每次有效出价公布 1 条情报，跳价只算一次。</p>'+line('普通货位抽取权重','日场　 /　高端')+grades.map((x,i)=>line('<span style="color:'+gradeInk[i]+'">'+x+'</span>',baseRates[i]+'%　 /　'+vaultRates[i]+'%')).join('')+'<small>尺寸、主题、空柜、剧情、配套件和孤品唯一性会改变最终比例。每个存档有 8 件孤品。</small><div class="hr"></div>'+myths.map((a,i)=>line('✦ '+a[0],![3,6,7].includes(i)||G.unlock.includes(i)?'可遇见':'再拍 '+([2,4,7][[3,6,7].indexOf(i)]-G.shards)+' 柜')).join('')+btn('modes','选择新模式','wide'))}
function bidAction(k,i){
let l=current(),b=G.bid
if(k==='probe'&&b?.state==='ready'&&!b.spentProbe&&b.round>0&&[0,1,2].includes(i)){if(b.probe===i)delete b.probe;else b.probe=i;save();drawHUD();return true}
if(k==='rival07'){reviewRivals07(l);return true}
if(k==='voice'){G.voice=!G.voice;save();drawHUD();if(modal==='settings')settings();if(G.voice){if(!window.speechSynthesis)toast('此浏览器不支持朗读');else if(!speechSynthesis.getVoices().some(v=>v.lang.startsWith('zh')))toast('未检测到中文语音，建议保留字幕');if(b)talkNow(bidWords(l,b),bidCue(l,b))}else stopTalk();return true}
if(k==='sub'){G.sub=!G.sub;drawHUD();save();return true}
if(k==='rules'){rulesInfo();return true}
if(k==='modes'||k==='restart'){modes();return true}
if(k==='start'){confirmBox('开始'+modeNames[i]+'？','当前存档将替换，可取消并先导出备份。','new:'+i,'确认开局');return true}
if(k==='new'){G=fresh(undefined,i);populate(G);G.revision11=1;filter=-1;save();activate(true);return true}
if(k==='floor'){G.chosen=G.lots.findIndex(a=>a.vip===!!i&&!a.status);if(G.chosen<0)G.chosen=i?6:0;save();activate();return true}
if(k==='cover'){coverShop();return true}
if(k==='policy'){if(payCover(l,i)){activate();save();toast(l.status===-2?'EMPTY　发现空柜，已阻止参拍':'保单生效 · '+insurance[i])}return true}
if(k==='part'){nextIntro();return true}
if(k==='intelLog'){intelLog();return true}
if(k==='maxBid'){confirmBox('用全部可用资金举牌？','出价 '+money(G.cash-freightFee(l))+'，只保留运费。','max','确认出价');return true}
if(k==='resale'){confirmBox('保持原封转售？',agents[l.buyer][0]+' 出价 '+money(l.buyback)+'，净收益 '+money(l.buyback-G.book[0].cost)+'。成交后可以看买家开箱。','resell','成交');return true}
if(k==='resell'){resale();save();activate();reveal();return true}
if(k==='seeSold'){let arr=content(l).filter(x=>!x.document).map(x=>({k:x.kind,v:intrinsic(x),t:tierOf(x)}));G.haul=null;save();activate();if(arr.length)dialog('sold','PRIVATE SALE','买家开出了什么','<div class="shelf">'+arr.map(a=>'<div class="specimen" style="--rank:'+gradeInk[a.t]+'">'+plate(a.k,a.t)+'<img src="'+thumbnails[a.k]+'"><b>'+goods[a.k][0]+'</b><strong>'+money(a.v)+'</strong></div>').join('')+'</div>',true);return true}
if(k==='bid'){chooseRound11();return true}
if(k==='startRound11'){close();startRound11();if(G.bid){stopTalk();bidStamp='';save();drawHUD();dirty=true}return true}
if(b&&['pass','jump','raise','watch','skipIntro','next','max'].includes(k)){
close();let ok=stepBid(k);if(!ok)toast('出价不足，需预留运费');save();fx(428,152,.193,.113)
if(!G.bid){activate();toast(l.winner+'　'+money(l.final));if(l.spectator)watchPanel(l);else passEnd11(l)}else{drawHUD();dirty=true}
return true}
return false}
