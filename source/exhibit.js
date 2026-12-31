let openBands06=[],moving06=[],tick06=0,joints=[],trail=[],revealFX=null,fxClock=0,modelMove=0
const durations=[.3,.5,.8,1.3,2.5,3.5,5,8]
function isDisplayed(it){return G.exhibits.some(e=>e.uid===it.uid)}
function realName(it){if(it.partName)return esc(it.partName);if(it.link)return it.link.slot===0?goods[it.kind][0]+' · '+it.shipTag:routes[it.link.route][5][it.link.slot]+(it.missing?' · 缺件':it.complete?' · 已齐套':it.spare?' · 备用':'');return it.document?'原装认证证书':goods[it.kind][0]}
function inspectorMesh(it){
let i=it.kind
joints=[]
moving06=[];openBands06=[];tick06=0
let m=cars.has(i)||timepieces06.includes(i)&&i!==192?applyWear06(hingedModel(i),it):actual(it)
if(it.document){
m=base();box(m,linen,0,0,0,.93,1.18,.016);for(let s of sides){box(m,brass,s*.409,0,.014,.009,1.094,.006);box(m,gold,0,s*.534,.014,.827,.009,.006)}
titlePlate(m,'CERTIFICATE',0,.357,.017,.687,.124,'#422719');titlePlate(m,goods[it.target][1],0,.167,.017,.554,.082,'#372724')
for(let j=0;j<6;j++)box(m,tea,0,.054-j*.043,.012,.643,.008,.004);cyl(m,wine,.183,-.342,.014,.095,.016,'z');ring(m,gold,.183,-.342,.03,.071,.008);m.scale.setScalar(goods[i][2]/1.18)}
m.traverse(o=>{if(o.userData.joint)joints.push(o);if(o.userData.strap06)openBands06.push(o);if(o.userData.spin06||o.userData.rotor06)moving06.push([o,o.rotation.z])})
return m}
function jumpJoint(k){
let o=joints[k];if(!o)return
o.userData.open=!o.userData.open;modelMove=performance.now()+650;dirty=true
if(o.userData.open){let role=o.userData.joint.name;targetQ.copy(role==='后备箱'||role==='发动机舱'?Q(.527,2.53):role==='引擎盖'||role==='前备箱'?Q(.546,-.61):role==='表盖'?Q(.11,-.31):Q(.293,role==='左车门'?.98:-.98))}
fx(240,62,.18,.138,0,true);drawHUD()}
function unfold06(parts,pose){
let opening=smooth((-V(0,0,1).applyQuaternion(pose).z-.16)/.62)
for(let part of parts)part.rotation.x=part.userData.strap06*1.247*opening
}
function animateModel(ms){
if(openBands06.length)unfold06(openBands06,turn.quaternion)
if(moving06.length){
 const gravity=V(0,-1,0).applyQuaternion(turn.quaternion.clone().invert())
 for(let [part,start] of moving06){
  if(part.userData.spin06)part.rotation.z=start+ms*.001*part.userData.spin06
  else{
   let offset=Math.atan2(gravity.x,-gravity.y)-part.rotation.z
   part.rotation.z+=Math.atan2(Math.sin(offset),Math.cos(offset))*(1-Math.exp(-Math.min(ms-tick06,70)*.009))*Math.hypot(gravity.x,gravity.y)
  }
 }
 tick06=ms
}
for(let o of joints){let j=o.userData.joint;o.rotation[j.axis]=lerp(o.rotation[j.axis],o.userData.open?j.angle:0,.245)}
if(!revealFX)return
let t=(ms-fxClock)*.001,{rank:d,secs}=revealFX,u=clamp(t/secs),fade=$('cinema')
if(!fade||u>=1){stopFX();return}
let ramp=smooth(u*2.4),p=Math.sin(PI*u)
turn.quaternion.copy(relief(focus.kind))
let angle=[.07,.22,.45,.8,1.37,1.83,3.48,TAU][d]*(1-smooth(u))
if(d>=6)angle=d===7?TAU*(1-smooth((t-2)/4.2)):TAU*(1-smooth(u))
turn.quaternion.premultiply(Q(0,angle,0))
turn.scale.multiplyScalar(d===7?lerp(2.65,1,smooth((t-2.4)/3.2)):1+p*[0,.035,.07,.166,.24,.384,.54][d])
if(d===5)turn.position.x+=.016*Math.sin(t*34)*p
if(d===7){turn.position.y-=.23*(1-smooth((t-3)/2));if(joints[0]&&t>3)joints[0].userData.open=true}
fade.style.setProperty('--v',Math.round(u*100)+'%')
fade.style.setProperty('--shade',d===7?(t<1?.82:t<2?.91+Math.floor(t*6)%2*.06:1-smooth((t-2)/1.8)):d===6?.7*(1-ramp):d*.068*(1-ramp))
fade.classList.toggle('announce',u>.73)
}
function stopFX(){revealFX=null;$('cinema')?.remove();document.body.classList.remove('revealFX');if(screen==='inspect'){turn.quaternion.copy(targetQ);drawHUD()}dirty=true}
function award(it,force=false){
if(it.revealed&&!force)return
if(!force){it.revealed=true;save()}
let d=tierOf(it),s=durations[d],f=document.createElement('div')
revealFX={rank:d,secs:s};fxClock=performance.now()
f.className='full cinema grade'+d;f.id='cinema';f.style.cssText='--shine:'+gradeInk[d]+';--sec:'+s+'s'
f.innerHTML=`<div class="dimFX"></div><div class="beamFX"></div><div class="revealText"><b>${grades[d].toUpperCase()}　·　${zhRank[d]}</b>${d>=4?'<h2>'+realName(it)+'</h2>'+ (d===7?'<small>No. 001 / 001　'+goods[it.kind][1]+'</small>　':'')+money(it.base10??goods[it.kind][3]):''}</div><button data-a="skipFX" class="little">跳过　›</button><div class="clockFX"></div>`
$('cinema')?.remove();document.body.appendChild(f);document.body.classList.add('revealFX')
fx(d===7?563:3420-d*353,86,.126+d*.085,.118,.01,true)
if(d>0)fx(710+d*318,1800+d*123,.14+d*.088,.048,d===7?2:.081)
if(d>2)fx(123,27,.36+d*.061,.214,d===7?5.93:s*.32)
if(d>=6)fx(3120,380,.97,.064,s*.74,true)
dirty=true}
function extraHUD(it){
let src=parentView,stored=src==='stock',demo=src==='catalog',nested=trail.length
let j=joints.map((o,k)=>btn('joint:'+k,(o.userData.open?'合':'开')+o.userData.joint.name,'little')).join('')
let actions=`<div class="subinspect">${demo?btn("compare:"+it.kind,"同类对照","little"):""}${it.child?btn('dive',it.kind===113?'检查前备箱 →':cars.has(it.kind)&&it.kind!==117?'检查后备箱 →':it.child.document?'查看底层 →':'打开内层 →','primary'):''}${nested?btn('upLayer','上层 · '+(nested+1)+'/5','little'):''}${j}${btn('archive','档案','little') }${btn('replay','重播','little')}</div>`
return focusHUD(it).replace('<div class="tool">',actions+'<div class="tool">').replace('收进仓库',nested||it.child?'整组入库':'收进仓库').replace('<h1>'+goods[it.kind][0],'<h1>'+realName(it)).replace(goods[it.kind][1],it.document?'随实物入库 · 全套加成 60%':goods[it.kind][1])}
function dossier(it){
let i=it.kind,d=it.from||G.archive[i]?.from,l=G.lots.find(l=>l.id===it.lot),a=G.owners[i]
dialog('archive',goods[i][1]+(tierOf(it)===7?'  /  001 OF 001':''),realName(it),'<div class="bar">'+plate(i,tierOf(it))+'<b>'+money(it.base10??goods[i][3])+'</b></div>'+(uniqueNames[i]?'<p class="note">'+uniqueNames[i]+'</p>':'')+line('生产年份',it.year||datesOf(i)||'未登记')+line('来源',d||l?ports[d?.port??l.port][0]+' · LOT '+it.lot:'图鉴样品')+line('整柜成交价',money(d?.price??l?.final??0))+line('发现成色',(d?.hp??it.hp)+'%')+line('当前成色',condition(it.hp)+' '+it.hp+'%')+line('持有天数',d?G.day-d.day+1:0)+line('鉴定',it.cert?grade10(it):'待验')+(it.document?'':line('套装',[(it.kit&1)&&'原盒',(it.kit&2)&&'配件',(it.kit&4)&&'证书'].filter(Boolean).join(' / ')||'裸物')+line('加成',pct(it.q?kitRate(it):0)))+(it.paper&&!focus?.document?btn('paper','查看随附证书','wide little'):'')+(a?line('首次登记','第 '+a.first+' 天 · '+money(a.price)):'')+btn('replay','重看演出','wide primary'))}
function uniquePanel(){
let arr=Object.keys(uniqueNames).map(Number)
dialog('unique','ARCHIVES   /   WORLD REGISTER','孤品追踪',arr.map(i=>{let a=G.owners[i],ask=a&&a.j>=0?askPrice(a):0,isSale=(G.day+i)%3===0,done=a?.private?.day===G.day&&a.private.closed
return '<div class="box"><div class="bar"><img class="thumb" src="'+thumbnails[i]+'"><b>'+goods[i][0]+'<br><small>'+(a?(a.j<0?'自己持有':agents[a.j][0]+' 持有'):'尚未登记')+'</small></b>'+btn('preview:'+i,'查看','little')+'</div>'+(a?line('首次登记',ports[a.port][0]+' · 第 '+a.first+' 天 · '+money(a.price)):'')+(ask?(isSale?btn('private:'+i,done?'当日专场已结束':'进入私人拍卖 · '+money(Math.floor(a.ask*.70))+' 起','wide',done||!!G.bid):btn('buyUnique:'+i,'向藏家洽购 '+money(ask),'wide',ask>G.cash||G.stock.length>=capacity()||G.bid)):'')+'</div>'}).join(''))}
function askPrice(a){return Math.ceil(a.ask)}
function propAction(k,i){
if(k==='joint'){jumpJoint(i);return true}
if(k==='archive'){dossier(focus?.document?trail.at(-1)||focus:focus);return true}
if(k==='unique'){uniquePanel();return true}
if(k==='buyUnique'){let a=G.owners[i];if(a&&a.j>=0&&(G.day+i)%3)confirmBox('向藏家购买？',goods[i][0]+' · '+money(askPrice(a)),'confirmUnique:'+i,'确认收购');return true}
if(k==='confirmUnique'){let a=G.owners[i];if(a&&(G.day+i)%3)purchaseUnique(i,askPrice(a));return true}
if(k==='private'||k==='privatePass'||k==='privateBid'){privateRound(i,k==='private'?'open':k==='privatePass'?'pass':'bid');return true}
if(k==='paper'&&focus?.paper){trail.push(focus);inspect(focus.paper,parentView);return true}
if(k==='dive'&&focus?.child){
let cargoHinge=joints.findIndex(a=>['后备箱','前备箱'].includes(a.userData.joint.name))
if(cars.has(focus.kind)&&cargoHinge>=0&&!joints[cargoHinge].userData.open){jumpJoint(cargoHinge);toast('发现行李箱，再点一次检查');return true}
trail.push(focus);inspect(focus.child,parentView);return true}
if(k==='upLayer'&&trail.length){inspect(trail.pop(),parentView);return true}
if(k==='replay'&&focus){close();award(focus,true);return true}
if(k==='recover'){let item=G.archive[i];if(item){close();activate();inspect(item,'catalog');award(item,true)}return true}
return false}

function memories(){
let a=Object.values(G.archive)
dialog('memories','REVEAL  /  '+a.length,'首次入库回放','<div class="shelf">'+a.map(t=>`<button class="specimen" data-a="recover:${t.kind}" style="--rank:${gradeInk[tierOf(t)]}">${plate(t.kind,tierOf(t))}<img src="${thumbnails[t.kind]}"><b>${realName(t)}</b><small>LOT ${t.lot}　·　回放</small></button>`).join('')+'</div>'+(a.length?'':'尝试卸下一柜货物，或先在图鉴中查看演出。'),true)}

function privateRound(i,action='open'){
let a=G.owners[i]
if(!a||a.j<0||G.bid||(G.day+i)%3!==0)return
let p=a.private
if(!p||p.day!==G.day){
let r=rng(G.key+G.day*713+i*1729),j=(a.j+1+Math.floor(r()*11))%12
p=a.private={day:G.day,j,step:Math.ceil(a.ask*.045),price:Math.floor(a.ask*.70),limit:Math.floor(a.ask*(.81+r()*.39)),round:0};save()}
if(p.closed)return uniquePanel()
if(action==='pass'){
if(p.round){a.j=p.j;a.ask=Math.round(p.price*1.17);entry(agents[a.j][0]+' 拍走 '+goods[i][0]+' · '+money(p.price))}
p.closed=true;save();return uniquePanel()}
if(action==='bid'&&G.cash>=p.price+p.step&&G.stock.length<capacity()){
let n=p.price+p.step
if(n+p.step>p.limit){purchaseUnique(i,n);toast('私人场成交 · '+money(n));return}
p.round++;p.price=n+p.step;save();fx(410,155,.12,.071)}
let next=p.price+p.step
dialog('private','PRIVATE AUCTION   /   001 OF 001',goods[i][0],'<div style="text-align:center"><img width="182" src="'+thumbnails[i]+'"></div>'+line('委托人',agents[a.j][0])+line(p.round?agents[p.j][0]+' 刚刚跟价':'起拍底价',money(p.price))+line('每轮加价',money(p.step))+line('可用资金',money(G.cash))+'<p>明拍孤品，来源和鉴定记录已公开。'+agents[p.j][0]+' 也在场。关闭可于当天继续，弃拍后本场结束。</p><div class="actions">'+btn('privatePass:'+i,'弃拍')+btn('privateBid:'+i,'举牌 '+money(next),'primary',next>G.cash||G.stock.length>=capacity())+'</div>')}
function purchaseUnique(i,v){
let a=G.owners[i]
if(!a||a.j<0||G.cash<v||G.bid||G.stock.length>=capacity())return
let it={...a.it,uid:-(i+1),lot:-i,from:{hp:a.it.hp,port:a.port,day:G.day,price:v}};delete it.listed
G.cash-=v;G.stock.push(it);G.found[i]=1;G.archive[i]??={...it};a.j=-1;delete a.private
entry('私人收购 '+goods[i][0]+' −'+money(v));save();drawHUD();uniquePanel()}

