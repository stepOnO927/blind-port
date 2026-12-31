const ray=new T.Raycaster(),drag=new Map(),targetQ=new T.Quaternion()
let bright=true,zoom=1,targetZoom=1,pinch=0,focusDim=1,animStart=0,pins=[],activePack=null,busy=false
function adjust(){
W=innerWidth;H=innerHeight;skyRatio();portrait=W<=H;renderer.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(3130000/(W*H))));renderer.setSize(W,H,false)
cam.aspect=eye.aspect=W/H;eye.updateProjectionMatrix();if(screen==='bench')deskFit(slot);layout();bidStamp="";syncPins();dirty=true;renderer.shadowMap.needsUpdate=true}
function layout(t=1){
let haul=G.haul?.opened&&(screen==='hold'||screen==='unseal'||screen==='bench'||screen==='inspect')
let ang=.665+spinY,rad=portrait?12.4:Math.max(9.55,11.47/(W/H)),offset=portrait?.0:Math.min(.239,(parseFloat(getComputedStyle(document.body).getPropertyValue('--edge'))||35)/W+.151)
if(W<=1150&&!portrait)offset=170/W
cam.clearViewOffset()
if(!haul){
let long=current()?.size?1.421:1;rad*=long;let center=V(0,1.57,-2.57*long);cam.position.set(-Math.sin(ang)*rad,2.12+insYaw,Math.cos(ang)*rad-2.57*long);cam.lookAt(center);cam.fov=portrait?2*Math.atan(Math.max(.395,.303/(W/H)))*180/PI:40
cam.setViewOffset(W,H,W*offset,portrait?H*.247:H*-.044,W,H)
}else{
let b=front()[0]||{front:0},s=screen==='unseal'?smooth((t-.26)/.74):1,dist=portrait?2.76:2.69
cam.position.set(0,lerp(1.39,1.46,s),lerp(portrait?3.66:4.18,dist-(b.front??b.row*1.15),s))
cam.lookAt(0,lerp(1.29,1.13,s),-.62-(b.front??b.row*1.15))
cam.fov=portrait?2*Math.atan(.558/(W/H))*180/PI:lerp(46,55,s)
}
if(screen==='sealed'){cam.clearViewOffset();cam.position.set(0,1.39,portrait?3.66:4.18);cam.lookAt(0,1.29,0);cam.fov=portrait?2*Math.atan(.504/(W/H))*180/PI:46}
cam.updateProjectionMatrix();cam.updateMatrixWorld()
}
function syncPins(){let el=$('pins');if(!el)return;el.innerHTML='';pins=[]
let is=screen==='bench',list=is?tray:facePile.filter(p=>clearAbove(p.userData.pack)),C=is?dcam:cam
if(is&&slot.secret||screen==='hold'&&current().resold)return
if(is)benchItems.updateMatrixWorld(true)
for(let p of list){if(is&&list.find(o=>o.userData.uid===p.userData.uid)!==p)continue;let b=p.userData.pack,v=is?p.getWorldPosition(V()):V(b.x,b.y+(b.kind==='loose'?p.children[0].userData.dim[1]*.59:b.h*.564),b.z+b.d*.45)
v.project(C);if(is)v.x+=.065;let e=document.createElement('button');e.className='circle';e.style.left=W*(1+v.x)/2+'px';e.style.top=H*(1-v.y)/2+'px'
e.dataset.a=is?'inside:'+p.userData.uid:'pack:'+b.num;e.textContent=is?'＋':b.empty&&covered(current(),1)?'EMPTY':pad(b.num);if(b?.empty&&covered(current(),1))e.classList.add('emptyTag');e.title=is?goods[slot.items.find(x=>x.uid===p.userData.uid).kind][0]:packNames[b.kind];el.appendChild(e);pins.push([e,p])}}
function snapshot(){let c=$('still');c.width=canvas.width;c.height=canvas.height;let a=c.getContext('2d');a.drawImage(canvas,0,0);document.body.classList.add('focus')}
function source(){if(screen==='bench')renderer.render(desk,dcam);else renderer.render(world,cam)}
function activate(force=false){peeking10=false;
roomInspection=false;
stopTalk();bidStamp="";peekKind="";sweepLight.intensity=0;trail=[];revealFX=null;document.body.classList.remove("revealFX");$("cinema")?.remove();cast.visible=pedestal.visible=previewBay.visible=false;close();drag.clear();slot=focus=null;document.body.classList.remove('focus','stage','unpacking');$('burst').innerHTML='';spinY=insYaw=0
if(force){clearCache();displayLot=0}
let l=current();paintLot(l);bay.visible=!!G.haul
screen=G.haul?G.haul.opened?'hold':'sealed':'yard'
if(G.haul)stack()
doorsAt(screen==='hold'?1:0);layout();drawHUD()
if(G.bid?.leader===-1)bidClock=performance.now()
if(G.end)result();dirty=true
}
function reveal(){
if(!G.haul||screen!='sealed')return
screen='unseal';G.haul.opened=true;save();animStart=performance.now();drawHUD()
fx(4700,260,.26,.29,0,true);fx(960,230,.11,.12);fx(220,82,.47,.22,.18);fx(1850,93,.46,.27,.28,true);fx(493,76,1.65,.43,.41,true);fx(149,54,1.35,.074,.5);fx(98,31,.88,.4,1.31);fx(940,60,.77,.21,1.3,true)}
function openPack(b){
if(!b||unveiling||screen!=='hold'||current().resold)return
trail=[];if(b.empty){b.checked=true;save();activate();toast('EMPTY · 空包装');return}
if(!clearAbove(b))return toast('这件货物上面还有东西，先卸标有数字的上层。')
slot=b
if(b.cover)return peel(b)
if(b.kind==='loose')return inspect(b.items[0],'hold')
b.open=true;save();renderer.render(world,cam);snapshot();screen='bench';makeBench(b);openedAt=performance.now();drawHUD();document.body.classList.add("unpacking");
fx(b.kind==='paper'?3200:740,120,.65,.162,.02,true);fx(143,74,.24,.071,.17)
}
function inspect(it,from){
if(!it)return
close();parentView=from;focus=it
if(from!=='bench'){source();snapshot()}
screen='inspect';turn.clear();let model=inspectorMesh(it);turn.add(model)
focusDim=goods[it.kind][2];zoom=targetZoom=1;targetQ.copy(relief(it.kind));turn.quaternion.copy(targetQ);document.body.classList.add('stage');document.body.style.setProperty('--aura',gradeInk[tierOf(it)]);if(from!=='catalog'&&from!=='stock')award(it)
if([4,3,12,16].includes(it.kind))targetQ.copy(Q(.055,-.123,.041))
openedAt=performance.now();drawHUD();if(!revealFX)fx(1298,164,.32,.13,.01,true);dirty=true
}
function goBack(){if(revealFX){stopFX();return}if(trail.length&&screen==="inspect")return inspect(trail.pop(),parentView);drag.clear();if(parentView==='catalog'&&screen==='inspect'){activate();gallery();return}if(screen==='inspect'&&parentView==='bench'){document.body.classList.remove('stage');screen='bench';openedAt=0;drawHUD();dirty=true;return}
if(screen==='inspect'&&parentView==='stock'){if(roomInspection){activate();estateOpen=true;fillRoom();return}activate();warehouse();return}
activate()}
function collect(list,quick=false){
if(!G.haul||!G.haul.opened||!list?.length)return
if(!quick&&G.stock.length+list.flatMap(inside).filter(t=>!t.document).length>capacity()){toast('仓位不足，请先出售库存或扩建。');return}
let n=sum(list.flatMap(inside).filter(x=>!x.document),it=>it.qty),v=storeItems(list,quick);save();fx(350,133,.235,.11);fx(1070,210,.193,.12,0,true)
if(!G.haul){activate();completed();return}
toast(quick?'已售 '+money(v):'已入库 '+n+' 件')
if(parentView==='bench'&&screen==='inspect'&&slot?.items.length){document.body.classList.remove('stage');screen='bench';openedAt=0;makeBench(slot);drawHUD()}
else activate()}
function sale(it){
if(!it||it.listed||isDisplayed(it))return;let from=screen==='inspect';let v=income([it]);save();if(from)activate();else drawHUD();warehouse();toast('成交 +'+money(v));fx(968,1200,.185,.055)}
function command(raw){
let [k,val]=raw.split(':'),i=+val,l=current(),it=G.stock.find(a=>a.uid===i);audio()
if(revealFX){stopFX();return}
if(action11(k,i))return;
if(peeking10&&k!=='endpeek10')return;if(k==='close'&&office().auction)return host10();if(k==='close'){if(G.end&&!homeOpen11)result();else close();return}
if(G.end&&!homeOpen11&&!['restart','start','new','endless','export','import'].includes(k))return
if(screen==='unseal'||unveiling)return
if(screen==='bench'&&openedAt&&k!=='closeBox'&&!(k==='pullTab'&&performance.now()-openedAt>=650))return
if(action10(k,i))return;if(G.bid&&k==='estate')return toast('请先完成当前竞拍');if(modal==='speaker'&&k==='settings')stopTalk();if(compareAction(k,i))return;if(voiceControl(k,i))return;if(coastAction(k,i))return;if(estateAction(k,i))return
if(k==='memories')return memories()
if(G.bid&&['home','stock','shop','estate'].includes(k))return toast('请先完成当前竞拍')
if(propAction(k,i)||bidAction(k,i))return
if(k==='gallery')return openCatalog11()
if(k==='edition'){edition07=i;showRank=showType=-1;modal='';return gallery()}
if(k==='type'){showType=i;modal='';return gallery()}
if(k==='rank'){showRank=i;modal='';return gallery()}
if(k==='preview')return preview(i)
if(k==='nextModel'){for(let j=1;j<=goods.length;j++){let a=(showIndex+j)%goods.length;if(match11(a)&&inEdition07(a)&&(showType<0||category(a)===showType)&&(showRank<0||goods[a][8]===showRank))return preview(a)}return}
if(k==='home'){if(screen==='inspect'||screen==='bench')goBack();else if(G.haul)toast('当前货柜卸完后返回拍卖场');else if(G.bid)toast('本场竞拍正在进行');return}
if(k==='settings')return settings()
if(k==='help')return help()
if(k==='sound'){sfx=!sfx;if(ac)ac[sfx?'resume':'suspend']();audio();fx(735,855,.142,.064);return settings()}
if(k==='full'){(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())?.catch(()=>toast('当前窗口不支持全屏'));close();return}
if(k==='export'){stamp11();let url=URL.createObjectURL(new Blob([JSON.stringify(G)],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download='Blind-Port-Day-'+G.day+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000);return}
if(k==='import')return $('importer').click()

if(k==='endless'&&G.end!=='bankrupt'){G.end='';G.endless=true;G.initial=10000;G.mode=2;G.day++;populate(G);save();return activate(true)}
if(k==='stock'){if(screen==='inspect'&&parentView==='stock')activate();return warehouse()}
if(k==='book')return ledger()
if(k==='shop')return shop()
if(k==='up'&&!G.bid&&G.gear[i]<3&&G.cash>=upCost(i)){G.cash-=upCost(i);G.gear[i]++;save();drawHUD();shop();return}
if(k==='cat'){filter=i;return warehouse()}
if(k==='sort'){sort=sort==='worth'?'recent':'worth';return warehouse()}
if(k==='list'&&it&&!it.listed)return consign(it)
if(k==='listing')return listingPanel()
if(k==='cancelList'&&it){delete it.listed;delete it.due;save();return listingPanel()}
if(k==='view'&&it){if(screen==='inspect'||screen==='bench')activate();return inspect(it,'stock')}
if(k==='sell')return sale(it)
if(k==='cheap'){let a=filtered().filter(x=>offer(x)<60);return confirmBox('清理低价货','将卖出筛选结果中整批报价低于 $60 的 '+a.length+' 批货物，保留其余库存。','cheapOK','收款 '+money(sum(a,x=>offer(x))))}
if(k==='cheapOK'){let v=income(filtered().filter(x=>offer(x)<60));save();drawHUD();warehouse();toast('收到 '+money(v));return}
if(k==='sellAll')return confirmBox('出售筛选结果','一次性卖出当前 '+filtered().length+' 批货物。','sellOK','收款 '+money(sum(filtered(),x=>offer(x))))
if(k==='sellOK'){let v=income(filtered());save();if(screen==='inspect')activate();drawHUD();warehouse();toast('成交 +'+money(v));return}
if(k==='cert'&&!G.bid&&it&&!it.cert&&G.cash>=certCost(it)){charge(it,certCost(it));it.cert=true;save();drawHUD();lab10(it);return}
if(k==='fix'&&!G.bid&&it&&!it.fixed&&it.hp<100&&G.cash>=restoreCost(it)){charge(it,restoreCost(it));it.hp=100;it.salt=false;it.fixed=true;save();drawHUD();warehouse();toast('已修至 100%');return}
if(k==='survey'&&!l.status){if(!l.surveyed&&!l.checks.length&&l.policy<0)return confirmBox('现在调查？','查看装载图后，本柜将无法补买保险。','startSurvey','继续调查');aerial=true;return portSurvey()}
if(k==='startSurvey'){aerial=true;return portSurvey()}
if(k==='scanView'&&modal==='survey'){aerial=!!i;return portSurvey()}
if(k==='intel'&&!l.checks.includes(i)&&G.cash>=fees[i]){G.cash-=fees[i];l.intel+=fees[i];l.checks.push(i);save();drawHUD();portSurvey();if(i===3)fx(4690,960,.719,.09,.01,true);return}
if(k==='lot'&&!G.bid&&!G.haul){G.chosen=i;save();activate();fx(420,205,.098,.054);return}
if(k==='day'&&!G.bid&&!G.haul)return dayDialog()
if((k==='work'||k==='tomorrow')&&!G.bid&&!G.haul){if(k==='work'){G.cash+=450;entry('码头打工 +$450')}advance();save();activate(true);if(!G.end)toast('第 '+G.day+' 天　·　'+(G.lastSale||'新一批货物已抵港'));return}

if(k==='unseal')return reveal()
if(k==='light'){bright=!bright;lamp.intensity=bright?2.2:.16;fill.intensity=bright?1.9:.3;dirty=true;drawHUD();return}
if(k==='pack')return openPack(front().find(a=>a.num===i))
if(k==='pullTab'&&screen==='bench'&&slot.secret){
slot.secret=false;sliding=true;openedAt=performance.now();document.body.classList.add('unpacking');save();drawHUD();fx(5240,436,.456,.19,0,true);fx(296,88,.326,.065,.25);dirty=true;return}
if(k==='inside'&&screen==='bench')return inspect(slot.items.find(it=>it.uid===i),'bench')
if(k==='closeBox')return activate()
if(k==='row')return collect(front().flatMap(b=>b.items))
if(k==='batch')return batch()
if(k==='all')return collect(remaining().flatMap(b=>b.items))
if(k==='quickAsk')return confirmBox('按现状整柜出售？','剩余货物会直接交给收购商，按当前行情结算，无法再次检查。','quick','确认出售')
if(k==='quick')return collect(remaining().flatMap(b=>b.items),true)
if(k==='boxAll')return collect(slot.items.slice())
if(k==='take'&&focus&&!['stock','catalog'].includes(parentView))return collect([trail[0]||focus])
if(k==='back')return goBack()
if(screen==='inspect'){
if(k==='minus')magnify(.8);if(k==='plus')magnify(1.25)
if(k==='flip'){
 let front=V(0,0,1).applyQuaternion(targetQ).z<-.82
 targetQ.copy(Q(0,front?0:PI))
 if(openBands06.length)targetZoom=front?1:portrait?1.38:2.14
}
if(k==='under')targetQ.copy(Q(-PI/2,0,0))
if(k==='straight'){targetQ.copy(relief(focus.kind));targetZoom=1}
dirty=true}}
document.addEventListener('click',e=>{let a=e.target.closest('[data-a]');if(a&&!a.disabled)command(a.dataset.a);else if(e.target===$('cover'))command('close')})
document.addEventListener('pointerover',e=>{let a=e.target.closest('button');if(!a||!a.dataset.a?.startsWith('pack:'))return;let b=front().find(x=>x.num===Number(a.dataset.a.split(':')[1]));if(b)hint(b)})
$('importer').onchange=async e=>{try{let f=e.target.files[0];if(!f)return;let d=JSON.parse(await f.text());if(!valid(d)||JSON.stringify(d).includes('\\u003c')||JSON.stringify(d).match(/[<>]/)||!d.lots.every(a=>a.pack.length<=80&&a.rivals.every(y=>agents[y.j])&&a.checks.every(n=>Number.isInteger(n))&&ports[a.port]&&Number.isInteger(a.id)&&Number.isInteger(a.status))||d.bid?.log?.some(v=>typeof v[0]!=='string'))throw Error();
 let edition=sourceEdition11(d),previous=G,paused=pause11,atHome=homeOpen11
 let target=upgrade(d)
 if(!valid(target))throw Error()
 let replace=hasSave11()
 let prompt='导入 '+edition+' 存档？\n'+note11(target)+'\n仓库 '+target.stock.length+' 批 · 图鉴 '+Object.keys(target.found).length+' 种'
 if(replace)prompt+='\n当前进度会移至「导入前备份」，替换上一次备份。'
 if(!confirm(prompt))return
 if(replace){
  try{
   stamp11()
   localStorage.setItem(saveKey+'.slot0',JSON.stringify(G))
  }catch{toast('无法备份当前进度，导入已取消。请先导出存档并腾出空间。');return}
 }
 try{
  G=target;pause11=G.bid?.remaining11??null;resume11()
 }catch(err){
  G=previous;pause11=paused;resume11();if(atHome)menu11()
  throw err
 }
 toast(saved?'已恢复 '+edition+' 存档':'已载入，自动保存失败，请导出 JSON')
 }catch{toast('存档格式不正确，未能恢复')}finally{e.target.value=''}}
function underMouse(x,y){
let is=screen==='bench',list=is?tray:facePile
ray.setFromCamera(new T.Vector2(x/W*2-1,1-y/H*2),is?dcam:cam);let a=ray.intersectObjects(list,true).find(v=>v.object.material.map!==shadowTex)
if(!a)return null;let p=a.object;while(p&&!list.includes(p))p=p.parent;return p}
function hint(b){let e=$('floating');if(e)e.textContent=b?'#'+pad(b.num)+'　'+(b.cover?'揭开防尘布':b.kind==='loose'?goods[b.items[0].kind][0]:packNames[b.kind])+(clearAbove(b)?'':' · 先取上层'):''}
function dist(){let [a,b]=drag.values();return Math.hypot(a.x-b.x,a.y-b.y)}
function magnify(k){targetZoom=clamp(targetZoom*k,.54,2.85);dirty=true}
canvas.onpointerdown=e=>{if(revealFX){stopFX();return}if((peeking10||G.bid?.state==='view10'&&screen!=='inspect')&&!modal){canvas.setPointerCapture(e.pointerId);drag.set(e.pointerId,{x:e.clientX,y:e.clientY});return}if(e.button!==0||modal||(G.bid&&screen!=='inspect')||estateOpen||screen==='bench'&&openedAt)return;audio()
if(screen==='bench'&&slot.secret)return command('pullTab')
if(screen==='hold'&&current().resold)return
if(screen==='hold'||screen==='bench'){let p=underMouse(e.clientX,e.clientY);if(!p)return;if(screen==='hold')openPack(p.userData.pack);else inspect(slot.items.find(a=>a.uid===p.userData.uid),'bench');return}
if(screen==='sealed'){reveal();return}
if(!['yard','inspect'].includes(screen))return
canvas.setPointerCapture(e.pointerId);drag.set(e.pointerId,{x:e.clientX,y:e.clientY});if(drag.size===2)pinch=dist();canvas.style.cursor='grabbing'}
canvas.onpointermove=e=>{if((peeking10||G.bid?.state==='view10'&&screen!=='inspect')&&drag.has(e.pointerId)){let old=drag.get(e.pointerId);pan10=clamp(pan10+(e.clientX-old.x)*.006,-1,1);lift10=clamp(lift10+(e.clientY-old.y)*.006,-1,1);drag.set(e.pointerId,{x:e.clientX,y:e.clientY});dirty=true;return}if(modal||G.bid&&screen!=='inspect'||estateOpen)return;let x=e.clientX,y=e.clientY
if(screen==='hold'&&current().resold)return
if(screen==='hold'||screen==='bench'){let p=underMouse(x,y);for(let [el,q] of pins)el.classList.toggle('hit',q===p);hint(p?.userData.pack);canvas.style.cursor=p?'pointer':'default';return}
if(!drag.has(e.pointerId))return
let old=drag.get(e.pointerId),dx=x-old.x,dy=y-old.y;drag.set(e.pointerId,{x,y});let k=4.7/Math.min(H,W)
if(screen==='yard'){spinY=clamp(spinY+dx*.005,-1.92,.67);insYaw=clamp(insYaw+dy*.012,-1.32,3.7);layout()}
else if(screen==='inspect'){if(drag.size===1)targetQ.premultiply(e.shiftKey?Q(0,0,-dx*k):Q(dy*k,dx*k)).normalize();else{let d=dist();if(pinch>1)magnify(d/pinch);pinch=d}}
dirty=true}
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{drag.delete(e.pointerId);if(!drag.size)canvas.style.cursor=screen==='inspect'?'grab':'default'}
canvas.onwheel=e=>{if(screen==='inspect'&&!modal){e.preventDefault();magnify(Math.exp(-clamp(e.deltaY,-300,300)*.0016))}}
window.onkeydown=e=>{if(estateOpen)return;if(e.key==='Escape'&&homeOpen11&&!modal)return resume11();if(e.key==='Escape'&&peeking10)return command('endpeek10');if(revealFX&&['Escape',' '].includes(e.key)){stopFX();return}if(e.key==='Escape'){if(modal)command('close');else if(['inspect','bench'].includes(screen))goBack()}if(!modal&&screen==='inspect'&&e.key.toLowerCase()==='r')command('straight')}
function viewItem(ms,dt){
let c=1-Math.exp(-dt*(drag.size?46:17)),s=smooth((ms-openedAt)/480)
turn.quaternion.slerp(targetQ,c);zoom=lerp(zoom,targetZoom,c);let half=5.5*Math.tan(eye.fov*PI/360),wide=W/H
let coverBias=([196,197].includes(focus.kind)&&joints[0]?.userData.open)?1:0
eye.position.z=5.5;turn.position.set(half*wide*(portrait?.218*coverBias:.074+.139*coverBias),half*(portrait?-.055:.043),0)
turn.scale.setScalar(half*2*Math.min(portrait?.79*wide:.473*wide,portrait?.379:((category(focus.kind)===0||[53,54].includes(focus.kind))?.767:.612))*zoom*(.71+.29*s)*(1-coverBias*(portrait?.39:.163))/focusDim)
animateModel(ms);renderer.render(studio,eye)
let underside=[1,14,17].includes(focus.kind)
if(!revealFX&&!focus.seen&&(underside?V(0,-1,0):V(0,0,-1)).applyQuaternion(turn.quaternion).z>.887){
focus.seen=true;save();drawHUD();fx(782,782,.19,.063);fx(1174,1174,.46,.045,.103)}
dirty=!!revealFX||ms<modelMove||s<1||Math.abs(zoom-targetZoom)>.0001||turn.quaternion.angleTo(targetQ)>.0001}
let last=0
function frame(ms){requestAnimationFrame(frame);let dt=clamp((ms-last)*.001,.001,.1);last=ms
if(comparing){renderPair();return}if(portMode){renderCoast(ms);return}if(estateOpen){roomTick(ms);return}if(unveiling)pull(ms);if(homeOpen11){dockFrame11(ms);return} if(!modal&&!(G.bid&&screen==='inspect'))auctionFrame(ms);else if(G.bid)eventClock+=dt*1000
if(screen==='unseal'){let t=clamp((ms-animStart)/2120);doorsAt(t);layout(t);if(t===1){screen='hold';if(!current().resold&&!content(current()).length)talkNow(sayAt(current(),5),5);drawHUD()}}
if(screen==='bench'&&openedAt){let t=clamp((ms-openedAt)/984);dirty=true
if(t>.56&&document.body.classList.contains('unpacking')){
document.body.classList.remove('unpacking');let rank=slot.secret?0:tierOf(slot.items[0]);fx(1520+rank*350,606,.29,.046);if(rank>=2)fx(182,43,.54,.157,0,true)}
if(t>=1){openedAt=0;animateLid(1);sliding=false;syncPins()}}
if(!dirty&&!(screen==='inspect'&&moving06.length&&!modal&&ms-tick06>88))return
if(screen==='inspect')viewItem(ms,dt)
else{if(screen==='bench')animateLid(openedAt?clamp((ms-openedAt)/984):1);source();dirty=false}}
window.onresize=adjust
adjust();activate(true);source();menu11();$('loading').hidden=true;requestAnimationFrame(frame)

