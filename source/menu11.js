let homeOpen11=false,selected11=2,query11='',pause11=null,stage11=0
const launch11=document.createElement('div')
launch11.id='launch11';document.body.appendChild(launch11)
const difficultyCopy11=['顾问查价并提醒成本，对手出价谨慎。','顾问解读公开线索，买家按市价竞争。','独自估价，对手更积极抢货。','更多买家入场，更常跳价，留意记仇的老对手。']
function note11(d){
 if(d.end)return '本航季已结束'
 let l=d.lots[d.haul?.index??d.bid?.index??d.chosen]
 return '第 '+d.day+' 天　/　'+(d.haul?'卸货中':d.bid?'竞价中 · '+difficulties11[level11(l)-1]:'拍卖场')+'　/　'+money(d.cash)
}
function homeLeave11(){
 homeOpen11=false;launch11.innerHTML='';document.body.classList.remove('atHome11');close()
}
function hasSave11(){try{return !!localStorage.getItem(saveKey)}catch{return false}}
function freeze11(){
 if(pause11==null&&G.bid?.state==='view10')pause11=Math.max(0,G.bid.until-Date.now())
 if(G.bid?.state==='sealed10'&&$('envelope10'))G.bid.draft11=$('envelope10').value
 stopTalk()
}
function thaw11(){
 if(pause11!=null&&G.bid?.state==='view10')G.bid.until=Date.now()+pause11
 pause11=null
}
function menu11(){
 if(homeOpen11)return
 freeze11();if(G.bid||G.haul||G.roundCount11)save()
 homeOpen11=true;close();drag.clear();cast.visible=pedestal.visible=previewBay.visible=bay.visible=false;doorsAt(0);sweepLight.intensity=0
 document.body.classList.add('atHome11')
 let active=hasSave11(),l=current(),mark=header().match(/<svg[^]*?<\/svg>/)?.[0]||''
 launch11.innerHTML=`<div class="portBar11"><div>${mark}<b>BLIND PORT</b> <span> / 1.1.1</span></div><span class="portLight11">港口开放　·　${pad(ports.length)} 座港口</span></div>
 <section class="title11"><small>SEASON 01　 /　港口风云</small><h1>盲港</h1>
 <p>看一眼货柜，猜一个底价。<br>落槌前，你敢再跟一手吗？</p>
 <div class="play11">${btn('resume11',(active?'继续游戏':'进入拍卖场')+'<span>⟶</span>','primary heroBtn11')}
 <div class="choices11">${btn('newGame11','新建生涯')+btn('slots11','存档管理')+btn('help11','玩法说明')}</div></div>
 <div class="recent11">${active?note11(G):'首笔资金 '+money(G.cash)+'　 /　每柜一局 · 四档难度'}</div></section>
 <div class="manifest11"><small>LOT　${pad(l.id,3)}　 /　${specOf(l)}</small><b>${ports[l.port][0]}　·　${titleOf(l)}</b></div>
 <footer><span>01　 /　${goods.length} 种货物　 ·　 8 级稀有度</span><span>本机存档　/　支持导入导出</span></footer>`
 stage11=0;dirty=true
}
function dockFrame11(ms){
 if(ms-stage11<55&&!dirty)return
 stage11=ms;let long=current().size?1.44:1,angle=-.62+Math.sin(ms*.00013)*.09,rad=(portrait?12.2:10.6)*long
 cam.clearViewOffset();cam.position.set(Math.sin(angle)*rad,2.12+.16*Math.sin(ms*.00023),Math.cos(angle)*rad-2.46*long)
 cam.lookAt(V(0,1.42,-2.46*long));cam.fov=portrait?2*Math.atan(.46/(W/H))*180/PI:39
 cam.setViewOffset(W,H,portrait?0:-W*.18,portrait?-H*.15:0,W,H);cam.updateProjectionMatrix();renderer.render(world,cam);dirty=false
}
function resume11(){
 homeLeave11();thaw11();activate(true);if(office().auction)host10();save()
}
function pickSave11(i){try{let d=JSON.parse(localStorage.getItem(saveKey+'.slot'+i));return valid(d)?d:null}catch{return null}}
function slots11(){
 let body='<p class="muted">可导入 0.7 和 1.0 存档，自动识别旧版物品。换设备前请导出 JSON。</p>'
 for(let i=1;i<=3;i++){
  let x=pickSave11(i)
  body+='<div class="slot11"><div><small>存档 0'+i+'　'+(x?.savedAt?new Date(x.savedAt).toLocaleString('zh-CN'):'')+'</small><b>'+(x?note11(x):'空位')+'</b></div><div class="actions">'+btn('writeSlot11:'+i,x?'覆盖':'保存','little')+btn('readSlot11:'+i,'读取','primary little',!x)+'</div></div>'
 }
 let backup=pickSave11(0)
 if(backup)body+='<div class="slot11"><div><small>导入前备份</small><b>'+note11(backup)+'</b></div><div class="actions">'+btn('readSlot11:0','恢复','little')+'</div></div>'
 dialog('slots11','LOCAL　 /　'+(saved?'本机进度':'自动保存失败'),'存档管理',body+'<div class="actions">'+btn('export','导出当前进度')+btn('import','导入 JSON')+'</div>')
}
function chooseRound11(){
 if(G.haul||G.bid||current().status)return
 selected11=G.lastLevel11||2;renderLevels11()
}
function renderLevels11(){
 let l=current(),n=selected11
 dialog('match11','第 '+pad((G.roundCount11||0)+1)+' 局　 /　LOT '+pad(l.id,3),'选择竞拍难度','<div class="bar"><b>'+titleOf(l)+'</b><span class="muted">'+(contests[l.rule]||'公开竞拍')+' · '+money(l.start)+'</span></div><div class="levels11">'+difficulties11.map((name,k)=>btn('level11:'+(k+1),'<span>0'+(k+1)+'</span><b>'+name+'</b><small>'+rivals11(l,k+1).length+' 位对手'+(k<2?'　·　有顾问':'　·　独立竞拍')+'</small>','level11 '+(k+1===n?'picked11':''))).join('')+'</div><p class="note">'+difficultyCopy11[n-1]+'</p><p class="muted">本局只拍这一个柜。资金、货物、商会关系和联单线索会带到下一局。</p>'+btn('startRound11','开始本局　→','primary wide'))
}
function passEnd11(l){dialog('passed11','LOT '+pad(l.id,3)+'　/　本局结束','无人出价，流拍了',btn('close','返回拍场','wide'))}
function match11(i){return !query11||[goods[i][0],goods[i][1],categories[category(i)],grades[goods[i][8]],zhRank[goods[i][8]]].join(' ').toLowerCase().includes(query11.toLowerCase())}
function searchBox11(){
 return '<div class="search11"><input type="search" maxlength="42" id="query11" placeholder="搜名称、厂牌或类别，如 三脚架" value="'+esc(query11).replaceAll('"','&quot;')+'" aria-label="查找货物">'+btn('search11','查价','little primary')+(query11?btn('clear11','清除','little'):'')+'</div>'
}
function openCatalog11(index){
 freeze11();query11=index!=null&&goods[index]?goods[index][0]:'';showType=showRank=edition07=-1;gallery()
}
document.addEventListener('keydown',e=>{if(e.target.id==='query11'&&e.key==='Enter'&&!e.isComposing){e.preventDefault();command('search11')}})
document.addEventListener('input',e=>{if(e.target.id==='envelope10'&&G.bid){G.bid.draft11=e.target.value;save()}})
function advice11(l,b){
 let q=b.clues.at(-1),s='',k=q?.key||'',simple=level11(l)===1,fee=freightFee(l),v=nextBid(l,b),sample=q?.sample,look=''
 if(sample!=null&&goods[sample]&&!['bulk','blind'].includes(l.rule)){
  let name=goods[sample][0],group=goods.filter(g=>g[0].includes(name))
  let p=Math.min(...group.map(g=>g[3]))
  s='图鉴里「'+name+'」最低基准价 '+money(p)+'。旧货、仿品可能更便宜，别按全新品算。'
  look=btn('lookup11:'+sample,'查这件','little')
 }else if(l.rule==='blind')s='全盲只看来源和重量。吨位不等于价值，给自己留下一柜的预算。'
 else if(l.rule==='bulk')s=/(水印|水渍)/.test(q?.info)?'有水渍。同批货可能一起受损，不能只扣一箱。':'24 箱来自同一批。按下次出价和运费算，每箱平均要卖 '+money(Math.ceil((v+fee)/24))+' 才能回本。'
 else if(l.rule==='sealed')s='只有一次投标机会，同价对方优先。先扣掉 '+money(fee)+' 运费。'
 else if(l.rule==='dutch')s='下一轮降到 '+money(Math.max(1,Math.floor(b.price*.88)))+'。等价时别人也能抢先。'
 else if(q?.vacant||k==='load'&&parseFloat(q.info)===0)s='已确认空柜，别再追价。'
 else if(k==='wet'&&/水印|水渍/.test(q.info)||k==='damage'&&parseInt(q.info))s='水损和重损都会压低回收价，电子产品尤其要小心。'
 else if(k==='risk'&&q.info.includes('仿制')||k==='fake'&&parseInt(q.info))s='已有仿品记录。按真品估值出价风险很高，先看其他货能否回本。'
 else if(k==='max')s='这个区间只算最贵的单件。留意它的真伪和全柜运费。'
 else if(k==='cheap')s='这是全柜最低价，不能当成均价。先看件数和大件。'
 else if(k==='load'&&parseInt(q.info)>0)s='平均每件至少卖到 '+money(Math.ceil((v+fee)/parseInt(q.info)))+' 才能覆盖下次出价和运费。'
 else if(k==='mean')s='记下均价，再乘实物数量。预估价还没扣回收折价。'
 else if(l.link)s=l.link.slot===0?'联单首柜经常藏着维修单。自己开封才能拿到私人线索。':l.link.slot===1?'查查首柜的记录，缺件的本体要再算配件和修复费。':'留意配件编号。持有本体的买家可能会主动来信。'
 else if(l.rule==='sea')s='打捞货有盐蚀，回收会打折。别把外表完好当成内部完好。'
 else s=q?.outline?'布下是大件，暂时看不出型号。可以先看下一条线索。':'点图鉴可查基准价。主动点验的结果，对手也看得见。'
 return '<aside class="tip11"><div><b>场边顾问 · 小岚</b>'+look+'</div>'+s+(simple&&['ready','clue'].includes(b.state)?'<small>下次起码要回收 '+money(v+fee+(l.intel||0))+'　·　含运费和调查费</small>':'')+'</aside>'
}
function decorate11(){
 let b=G.bid,l=current()
 if(!saved){let el=document.createElement('div');el.className='failed11';el.textContent='自动保存失败，请从设置导出进度';$('hud').appendChild(el)}
 if(!b||screen!=='yard')return
 let el=document.querySelector('.side.live')
 if(!el)return
 let level=level11(l),bar='<div class="roundBar11"><b>第 '+pad(l.matchNo||1)+' 局　/　'+difficulties11[level-1]+'</b>'+btn('gallery','图鉴查价','little')+'</div>'
 el.insertAdjacentHTML('afterbegin',bar)
 if(level<3&&!['intro','hammer'].includes(b.state)){
 let panel=document.createElement('div');panel.innerHTML=advice11(l,b)
 let base=el.querySelector('.intelligence')||el.querySelector('.stack')
 if(base)base.before(panel);else el.appendChild(panel)
 }
 if(b.state==='sealed10'&&b.draft11!=null&&$('envelope10'))$('envelope10').value=b.draft11
}
function action11(k,i){
 if(k==='resume11'){resume11();return true}
 if(k==='menu11'){if(screen==='yard'||screen==='sealed'||screen==='hold')menu11();else toast('请先放回实物');return true}
 if(k==='help11'){dialog('welcome11','FIELD GUIDE　/　入港须知','怎样拍下第一柜','<p>在拍场选一只货柜，先看来源、运费和场次规则。想买保险就先投保，再调查。</p><p>每柜一局。简单和中等有场边顾问。每次有效加价会公开一条情报，全盲及特殊场次按各自规则进行。拍卖中也能查图鉴。</p><p>落槌后可以整柜转卖，或剪封开箱。留住配件，在商会查询联单和来信。结束今天会刷新货柜。</p>'+btn('close','知道了','primary wide'));return true}
 if(k==='newGame11'){modes();return true}
 if(k==='new'){if(homeOpen11)homeLeave11();pause11=null}
 if(k==='slots11'){slots11();return true}
 if(k==='writeSlot11'&&i>=1&&i<=3){
  if(pickSave11(i)&&!confirm('覆盖手动存档 0'+i+'？'))return true
  try{stamp11();localStorage.setItem(saveKey+'.slot'+i,JSON.stringify(G));if(!pickSave11(i))throw Error();slots11();toast('已保存到 0'+i)}catch{toast('可用空间不足或数据异常，请导出存档')}
  return true
 }
 if(k==='readSlot11'){
  let x=pickSave11(i);if(x&&confirm(i===0?'恢复导入前的进度并替换当前自动存档？':'读取存档 0'+i+' 并替换当前自动进度？')){G=upgrade(x);pause11=G.bid?.remaining11??null;resume11();toast('已读档')}
  return true
 }
 if(k==='level11'&&modal==='match11'&&i>=1&&i<=4){selected11=i;renderLevels11();return true}
 if(k==='startRound11'&&modal!=='match11')return true
 if(k==='lookup11'){openCatalog11(i);return true}
 if(k==='search11'||k==='clear11'){query11=k==='clear11'?'':$('query11').value.trim();showRank=showType=edition07=-1;gallery();return true}
 if(k==='close'&&modal==='gallery')thaw11()
 return false
}
if(G.bid?.state==='view10'&&G.bid.remaining11!=null)G.bid.until=Date.now()+G.bid.remaining11
