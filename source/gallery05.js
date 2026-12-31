
// Positions are metres in the room coordinate system. Former podium indices migrate on entry.
const planCam=new T.OrthographicCamera(-10,10,10,-10,.01,80),guide=group(house),planPlane=new T.Plane(V(0,1,0),0)
const planGrid=new T.GridHelper(19,19,0xdea966,0x45616a)
box(guide,mat(0x122835),0,-.024,0,19,.1,19);planGrid.position.y=.032;guide.add(planGrid)
const locator=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(1,1,1)),new T.LineBasicMaterial({color:0xffce67,transparent:true,depthTest:false}))
locator.renderOrder=490;guide.add(locator)
let roomInspection=false,editing=false,selected=null,trial=[],undos=[],snapGrid=false,propDrag=null
const displayRows=()=>G.exhibits.filter(a=>a.room===rid).concat(trial)
const rowItem=a=>a.uid < -1000000?{uid:300000-a.uid,kind:-1000001-a.uid,hp:100,qty:1,q:2}:G.stock.find(t=>t.uid===a.uid)
const rowBy=id=>displayRows().find(a=>a.uid===id)
const snapshotRoom=()=>JSON.stringify([G.exhibits,trial,selected])
function recoverRoom(json){[G.exhibits,trial,selected]=JSON.parse(json);fillRoom()}
function rememberRoom(prev){if(prev!==snapshotRoom()){undos.push(prev);if(undos.length>40)undos.shift();save()}}
function measure(a){
let it=rowItem(a),[w,h,d]=dimensions[it.kind],s=a.scale,base=a.base
return [Math.max(w*s+.064,base?.52:.21),h*s+base,Math.max(d*s+.064,base?.52:.21)]}
function traits(a){let [w,h,d]=measure(a),c=Math.cos(a.yaw),s=Math.sin(a.yaw)
return {x:a.x,z:a.z,u:[c,-s],v:[s,c],w:w/2,d:d/2,h}}
function interval(f,[x,z]){return f.w*Math.abs(f.u[0]*x+f.u[1]*z)+f.d*Math.abs(f.v[0]*x+f.v[1]*z)}
function legalPlace(a){
let f=traits(a)
if(f.h>5.47||Math.abs(f.x)+interval(f,[1,0])>9.49||Math.abs(f.z)+interval(f,[0,1])>9.49)return false
return !displayRows().some(b=>{if(a.uid===b.uid)return false
let p=traits(b)
return ![p.u,p.v,f.u,f.v].some(v=>Math.abs((f.x-p.x)*v[0]+(f.z-p.z)*v[1])>=interval(f,v)+interval(p,v)+.05)})}
function placeNear(a){
let x=a.x,z=a.z
if(legalPlace(a))return true
for(let j=1;j<=32;j++)for(let t=0;t<j*8;t++){
let u=(t% (2*j))-j
a.x=x+[j,u,-j,-u][Math.floor(t/(j*2))]*.625
a.z=z+[u,j,-u,-j][Math.floor(t/(j*2))]*.625
if(legalPlace(a))return true}
a.x=x;a.z=z;return false}
function prepareRow(a){
let it=rowItem(a),dim=dimensions[it.kind],length=Math.max(...dim)
if(!Number.isFinite(a.x)||!Number.isFinite(a.z)){let k=clamp(Number(a.slot)||0,0,8);a.x=(k%3-1)*5.433;a.z=Math.floor(k/3)*5.68-6.18
a.scale=clamp(1.88/length,.15,100);a.base=.35}
if(!Number.isFinite(a.yaw))a.yaw=0
if(!Number.isFinite(a.scale)||a.scale<=0)a.scale=Math.max(.64/length,1)
if(!Number.isFinite(a.base))a.base=length<1?.84:0
delete a.slot}
function marker(a){
locator.visible=!!a
if(a){let [w,h,d]=measure(a);locator.scale.set(w+.027,h+.034,d+.027)
locator.position.set(a.x,.042+h/2,a.z);locator.rotation.y=a.yaw
locator.material.color.setHex(legalPlace(a)?0xffce67:0xff4231)
let t=$('planPos');if(t)t.textContent=a.x.toFixed(2)+' / '+a.z.toFixed(2)+' m　'+Math.round(a.yaw*180/PI)+'°'}
dirty=true}
function discardDisplays(){
for(let p of roomItems.children)for(let obj of p.children)if(obj.geometry===flat&&obj.material?.map===shadowTex)obj.material.dispose()
roomItems.clear()}
function fillRoom(){
furnish(rid);discardDisplays();let variant=G.lights[rid]||0;houseLamp.color.setHex([0xffe5bf,0xb1deff,0xffb5bc][variant]);houseLamp.intensity=[1.6,2.1,1.26][variant]
roomWall.color.setHex([0x183943,0x333c46,0x53303b,0x3b2a1f,0x243052,0x084334,0x292236,0x46423b,0x273831][rid])
roomLabel.material.map.dispose();roomLabel.material.map=label(rooms[rid],'#efd094','Microsoft YaHei',96,800,790)
interior.visible=!editing;guide.visible=editing
for(let a of displayRows()){
let it=rowItem(a);if(!it)continue
let [w,h,d]=measure(a),p=group(roomItems,a.x,.041,a.z)
p.rotation.y=a.yaw;p.userData.exhibit=a.uid
if(a.base&&!a.hung){
box(p,plinth,0,a.base*.47,0,w*.937,a.base*.94,d*.937)
box(p,bronz,0,a.base*.93,0,w,.023,d)
box(p,inkBlack,0,a.base*.966,0,w,a.base*.066,d)
}
if(a.base&&!a.hung)ao(p,0,a.base+.001,0,w*.99,d*.99,.87);let m=actual(it);m.scale.multiplyScalar(a.scale);m.position.y=(h+a.base)/2;p.add(m)
ao(p,0,.001,0,w*1.17,d*1.17)}
roomHUD();marker(rowBy(selected));dirty=true}
function roomHUD(){
if(editing){
let a=rowBy(selected),it=a&&rowItem(a)
$('hud').innerHTML=`<div class="editTools">
<small>STUDIO　/　${rooms[rid]}　·　${displayRows().length} 件</small>
<h2>${it?(a.uid < -1000000?'试摆 · ':'')+realName(it):'自由布置'}</h2>
<div class="planStats" id="planPos">${it?'':'从仓库取出展品，或先试摆样品'}</div>
<div class="planButtons">${btn('addProp','＋ 仓库','primary')+btn('sample','试摆样品')+btn('gridSnap',snapGrid?'✓ 吸附 0.25 m':'自由移动')+btn('undoPlan','撤销','',!undos.length)}</div>
${a?`<div class="planButtons">${btn('rotateLeft','↶ 15°')+btn('rotateProp','↷ 15°')+btn('shrink','缩小')+btn('grow','放大')+btn('baseProp',a.hung?'取下落地':a.base?'展台 '+a.base+' m':'落地')+btn('trueSize','实物比例')+btn('hangProp',a.hung?'换一面墙':'靠墙挂起')+btn('alignProp','朝向归零')+btn('shelve',a.uid < -1000000?'撤下样品':'取回仓库')+btn('jumpProp','走近看')}</div>`:''}
<p>拖动展品或轻点空地移动 · 红框表示无法摆放<br>Q / E 旋转　方向键微调　松手自动存档</p>
${btn('doneEdit','完成布置','wide primary')}</div>`
marker(a);return}
$('hud').innerHTML=`<div class="roomTitle"><small>BLIND PORT　/　COLLECTION</small><h2>${rooms[rid]}</h2><div class="actions">${btn('estate','房间')+btn('lights','灯光')+btn('leave','离开')}</div></div><div id="walkpad"><div>${btn('walk:w','▲','little')}</div>${btn('walk:a','◀','little')+btn('walk:s','▼','little')+btn('walk:d','▶','little')}</div><div class="dockbar"><p class="xs">${trial.length?'样品仅供试摆，离开展厅即归还':'WASD 移动　·　拖动环视　·　点击展品检查'}</p>${btn('arrange','自由布置','primary')}</div>`}
function roomMenu(){
dialog('estate','PRIVATE COLLECTION　/　'+G.exhibits.length+' 展品','收藏庄园',line('可用资金',money(G.cash))+'<p>展出中的货物自动锁定。进入展厅可自由摆放、调节展台和灯光，试摆样品不计入库存。</p><div class="rooms">'+rooms.map((r,i)=>'<div class="box">'+line('0'+(i+1),r)+btn('room:'+i,i===8&&!G.estates.includes(i)?'前往修复':G.estates.includes(i)?'进入　'+G.exhibits.filter(x=>x.room===i).length+' 件':'购置 '+money(rent[i]),'wide little',!G.estates.includes(i)&&rent[i]>G.cash)+'</div>').join('')+'</div>'+btn('unique','孤品追踪与收购','wide'))}
function pickProp(sample){
let available=sample?[113,20,21,23,24,26,45,70,141,163,281,197,0,1,260].map(kind=>({kind,uid:-1000001-kind})).filter(x=>!rowBy(x.uid)):G.stock.filter(t=>!t.listed&&!isDisplayed(t))
dialog('place','STUDIO　/　'+rooms[rid],sample?'试摆样品':'从仓库取出', (sample?'<p>试摆样品不参与交易，离开本展厅后自动归还。</p>':'')+'<div class="shelf">'+available.map(t=>'<button class="specimen" data-a="'+(sample?'loan:':'display:')+t.uid+'" style="--rank:'+(sample?'#f6c574':gradeInk[tierOf(t)])+'"><img src="'+thumbnails[t.kind]+'"><b>'+realName(t)+'</b></button>').join('')+'</div>'+(!available.length?'<p>暂无可添加的展品。</p>':''))}
function leaveRoom(){estateOpen=editing=false;keys.clear();trial=[];undos=[];selected=propDrag=mousing=null;discardDisplays();activate();dirty=true}
function estateAction(k,i){
if(k==='estate'){roomMenu();return true}
if(k==='room'){
if(i===8&&office().manor<3)return business10();if(!G.estates.includes(i)){if(G.cash<rent[i])return true;G.cash-=rent[i];G.estates.push(i);entry('购置'+rooms[i]+' −'+money(rent[i]))}
close();stopFX();document.body.classList.remove('stage','focus');rid=i;estateOpen=true;look=0;tilt=-.143;editing=false;selected=propDrag=mousing=null;trial=[];undos=[];keys.clear();visitor.position.set(0,1.75,8.957)
for(let x of displayRows())prepareRow(x);save();fillRoom();return true}
if(!estateOpen)return false
if(k==='unique'){leaveRoom();uniquePanel();return true}
if(k==='leave'){leaveRoom();return true}
if(k==='lights'){G.lights[rid]=((G.lights[rid]||0)+1)%3;save();fillRoom();return true}
if(k==='look'){if(i < -1000000){selected=i;editing=true;fillRoom();return true}let it=G.stock.find(t=>t.uid===i);if(it){roomInspection=true;estateOpen=false;keys.clear();trail=[];inspect(it,'stock')};return true}
if(k==='arrange'||k==='doneEdit'||k==='jumpProp'){
editing=k==='arrange';keys.clear();propDrag=mousing=null
if(editing&&!rowBy(selected))selected=displayRows().at(-1)?.uid??null
if(k==='jumpProp'&&rowBy(selected)){let a=rowBy(selected),[w,h,d]=measure(a),r=Math.max(1.5,w*.86,h*.808)+d*.5
visitor.position.set(clamp(a.x+Math.sin(a.yaw+.368)*r,-9.38,9.38),Math.min(h*.61+.91,3.71),clamp(a.z+Math.cos(a.yaw+.368)*r,-9.38,9.38))
if(Math.hypot(visitor.position.x-a.x,visitor.position.z-a.z)<r*.62)visitor.position.set(a.x*.56,1.85,a.z*.56)
look=Math.atan2(visitor.position.x-a.x,visitor.position.z-a.z);tilt=Math.atan2((h+a.base)/2-visitor.position.y,Math.hypot(visitor.position.x-a.x,visitor.position.z-a.z))}
fillRoom();return true}
if(!editing||propDrag)return true
if(k==='gridSnap'){snapGrid=!snapGrid;roomHUD();return true}
if(k==='undoPlan'){if(undos.length){recoverRoom(undos.pop());save()}return true}
if(k==='addProp'||k==='sample'){pickProp(k==='sample');return true}
let prev=snapshotRoom()
if(k==='display'||k==='loan'){
if(rowBy(i)||!(k==='loan'&&i < -1000000&&goods[-1000001-i]||k==='display'&&G.stock.some(t=>t.uid===i&&!t.listed&&!isDisplayed(t))))return true
let a={room:rid,uid:i,x:0,z:0,yaw:0};prepareRow(a)
if(!placeNear(a)){toast('可用空间不足，先挪开几件展品');return true}
selected=i;(i < -1000000?trial:G.exhibits).push(a);close();rememberRoom(prev);fillRoom();return true}
let a=rowBy(selected);if(!a)return true
if(k==='shelve'){G.exhibits=G.exhibits.filter(e=>e!==a);trial=trial.filter(e=>e!==a);selected=null}
else{
if(a.hung&&(k==='rotateProp'||k==='rotateLeft'||(a.hung%2?k==='slideZ':k==='slideX'))){toast('先取下挂件再移动或旋转');return true}
if(k==='rotateProp'||k==='rotateLeft')a.yaw=(a.yaw+(k==='rotateProp'?1:-1)*PI/12)%TAU
else if(k==='baseProp'){a.base=a.hung?0:a.base===0?.35:a.base===.35?.84:a.base===.84?1.2:0;delete a.hung}
else if(k==='alignProp'){a.yaw=0;if(a.hung){a.base=0;delete a.hung}}
else if(k==='hangProp'){
let [w,h,d]=measure(a)
if(h-a.base>4.8||d>1.2){toast('请先缩小展品，挂墙物品厚度需小于 1.2 米');return true}
let wall=a.hung?(a.hung%4)+1:1
a.hung=wall;a.base=Math.max(.25,+(1.72-(h-a.base)*.5).toFixed(2));a.yaw=(wall-1)*PI/2
let dist=9.42-d*.5,x=clamp(a.x,-9.44+w*.5,9.44-w*.5),z=clamp(a.z,-9.44+w*.5,9.44-w*.5)
a.x=[0,x,-dist,x,dist][wall];a.z=[0,-dist,z,dist,z][wall]
if(!legalPlace(a)){for(let j=1;j<80&&!legalPlace(a);j++){let delta=Math.ceil(j/2)*(j%2?1:-1)*.45;if(wall%2)a.x=x+delta;else a.z=z+delta}}}
else if(k==='grow'||k==='shrink')a.scale=clamp(a.scale*(k==='grow'?1.15:1/1.15),.1,100)
else if(k==='trueSize')a.scale=1
else if(k==='slideX')a.x+=i
else if(k==='slideZ')a.z+=i
else return true
if(!legalPlace(a)){recoverRoom(prev);toast('空间不足，请避开墙壁和其他展品');return true}}
rememberRoom(prev);fillRoom();return true}

function planView(){
let narrow=W<=720||W<=H,px=Math.max(2,Math.min(narrow?W-22:W-314,narrow?H-Math.min(317,H*.46):H-44)/20),
cx=narrow?W*.5:(W-280)*.5,cy=narrow?(H-Math.min(311,H*.46))*.5:H*.5
Object.assign(planCam,{left:-cx/px,right:(W-cx)/px,top:cy/px,bottom:(cy-H)/px})
planCam.position.set(0,29,3.88);planCam.lookAt(0,0,0);planCam.updateProjectionMatrix();planCam.updateMatrixWorld()}
function roomTick(ms){
let dt=clamp((ms-lastROOM)*.001,0,.065);lastROOM=ms
if(!modal&&!editing&&keys.size){let u=+keys.has('w')-keys.has('s'),v=+keys.has('d')-keys.has('a')
visitor.position.x=clamp(visitor.position.x+dt*4.8*(v*Math.cos(look)-u*Math.sin(look)),-9.49,9.49);visitor.position.z=clamp(visitor.position.z-dt*4.8*(u*Math.cos(look)+v*Math.sin(look)),-9.49,9.49);dirty=true}
if(!dirty)return
if(editing){planView();renderer.render(house,planCam)}
else{visitor.aspect=W/H;visitor.updateProjectionMatrix();visitor.rotation.set(tilt,look,0,'YXZ');renderer.render(house,visitor)}
dirty=false}
window.addEventListener('keydown',e=>{
if(!estateOpen)return
let k=e.key.toLowerCase()
if(k==='escape'){e.stopImmediatePropagation();if(propDrag)releaseProp(false);else if(modal)close();else if(editing)estateAction('doneEdit');else leaveRoom();return}
if(modal)return
if(!editing){keys.add(k);return}
let op={q:['rotateLeft'],e:['rotateProp'],delete:['shelve'],arrowleft:['slideX',-.05],arrowright:['slideX',.05],arrowup:['slideZ',-.05],arrowdown:['slideZ',.05]}[k]
if(k==='z'&&(e.ctrlKey||e.metaKey))op=['undoPlan']
if(op){e.preventDefault();estateAction(...op)}},true)
window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()))
window.addEventListener('blur',()=>{keys.clear();if(propDrag)releaseProp(false);mousing=null})
function pointRay(e){ray.setFromCamera(new T.Vector2(e.clientX/W*2-1,1-e.clientY/H*2),editing?planCam:visitor)}
function aimedId(e){pointRay(e);let o=ray.intersectObjects(roomItems.children,true)[0]?.object
while(o&&o.parent!==roomItems)o=o.parent
return o?.userData.exhibit}
function pointFloor(e){pointRay(e);return ray.ray.intersectPlane(planPlane,V())}
function shiftPlan(e){
let hit=pointFloor(e),a=rowBy(selected);if(!hit||!a)return
let snap=x=>snapGrid?Math.round(x*4)*.25:Math.round(x*100)/100
if(!a.hung||a.hung%2)a.x=snap(hit.x+propDrag.dx);if(!a.hung||!(a.hung%2))a.z=snap(hit.z+propDrag.dz)
let p=roomItems.children.find(p=>p.userData.exhibit===selected);p.position.set(a.x,.041,a.z);marker(a)}
function releaseProp(commit){
let prev=propDrag.prev;propDrag=null
if(!commit||!legalPlace(rowBy(selected))){recoverRoom(prev);if(commit)toast('这里放不下，已恢复原位');return}
rememberRoom(prev);roomHUD();dirty=true}
document.addEventListener('pointerdown',e=>{
if(!estateOpen||modal)return
let act=e.target.closest('[data-a]')?.dataset.a;if(act?.startsWith('walk:'))keys.add(act.slice(-1))
if(e.target!==canvas||propDrag||mousing)return
canvas.setPointerCapture(e.pointerId);e.stopPropagation()
if(!editing){mousing={x:e.clientX,y:e.clientY,m:0,id:e.pointerId};return}
planView();let hit=pointFloor(e),id=aimedId(e);if(!hit)return
if(id!=null)selected=id
let a=rowBy(selected)
if(!a)return
propDrag={prev:snapshotRoom(),id:e.pointerId,dx:id==null?0:a.x-hit.x,dz:id==null?0:a.z-hit.z}
roomHUD();if(id==null)shiftPlan(e)},true)
document.addEventListener('pointermove',e=>{
if(!estateOpen)return
if(propDrag&&propDrag.id===e.pointerId){shiftPlan(e);e.stopPropagation();return}
if(!mousing||mousing.id!==e.pointerId)return
let dx=e.clientX-mousing.x,dy=e.clientY-mousing.y;look-=dx*.005;tilt=clamp(tilt-dy*.005,-1.28,1.13)
mousing={x:e.clientX,y:e.clientY,m:mousing.m+Math.hypot(dx,dy),id:e.pointerId};dirty=true;e.stopPropagation()},true)
function roomRelease(e){
if(!estateOpen)return
if(e.pointerType!=='mouse')keys.clear()
if(propDrag?.id===e.pointerId){shiftPlan(e);releaseProp(e.type==='pointerup');e.stopPropagation();return}
if(mousing&&mousing.id===e.pointerId&&mousing.m<6&&e.type==='pointerup'){let id=aimedId(e);if(id!=null)estateAction('look',id)}
mousing=null;for(let k of ['w','a','s','d'])keys.delete(k)}
document.addEventListener('pointerup',roomRelease,true);document.addEventListener('pointercancel',roomRelease,true)

