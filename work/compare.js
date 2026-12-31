// Matched cameras share a pose and a field of view. The career is read-only here.
const pairPresets=[
 ['汽车',19,[19,113,110,122,111,115,112,120,114,121,119,116,117,118,20,123]],
 ['腕表',70,[70,192,193,194,195,3,69,80,196,197]],
 ['珠宝',200,[200,222,201,71,198,199,202,203,204,205,210,215,218]],
 ['皮具',78,[78,207,206,208,79,220]],
 ['香氛',72,[72,212]],
 ['配饰',73,[73,217,209,211,213,214,216,219,221]]
]
let comparing=false,pairKeys=[],pairBack=-1,pairTrue=false,pairZoom=1,pairPose=new T.Quaternion()
const pairCamera=new T.PerspectiveCamera(26,1,.02,100),pairNodes=group(studio),pairPointers=new Map()
pairCamera.position.z=10
function matching06(i){return pairPresets.find(p=>p[2].includes(i))?.[2]||sections[category(i)]}
function resetPair(){
let id=pairKeys[0]
pairPose.copy(relief(id));pairZoom=1;dirty=true
}
function choosePair(i){
if(!comparing){
 pairBack=screen==='inspect'&&parentView==='catalog'?focus.kind:-1
 close();stopTalk();drag.clear();document.body.classList.add('pairMode')
 comparing=true;turn.visible=false;pairTrue=false
}
let candidates=matching06(i)
pairKeys=[i,candidates.find(k=>k!==i)]
resetPair();mountPair()
}
function finishPair(i=pairBack){
pairPointers.clear();pairNodes.clear();turn.visible=true;comparing=false
document.body.classList.remove('pairMode')
activate();if(i>=0)preview(i);else gallery()
}
function mountPair(){
pairNodes.clear()
for(let i of pairKeys)group(pairNodes).add([3,70].includes(i)?hingedModel(i):itemModel(i))
const cards=pairKeys.map((i,s)=>{
let g=goods[i],pool=matching06(i),cat=sections[category(i)]
const list=pool.concat(cat.filter(id=>!pool.includes(id)))
const options=list.map(k=>`<option value="${k}" ${i===k?'selected':''} ${pairKeys[1-s]===k?'disabled':''}>${goods[k][0]}</option>`).join('')
return `<section class="pairCard">
<div class="pairView"></div><div class="pairDesc">
<div class="pairLabel"><span>${s?'B':'A'}</span><select aria-label="选择藏品 ${s?'B':'A'}" data-side="${s}">${options}</select>${btn('pairInspect:'+s,'细看 ↗','little')}</div>
<div class="pairDetails">${plate(i)}<em>${money(g[3])}</em> · ${g[2]>=1?g[2].toFixed(2)+' m':Math.round(g[2]*1000)+' mm'}</div>
</div></section>`}).join('')
$('hud').innerHTML=`<div class="pairUI">
<div class="pairHead"><b>双件对照</b><div class="pairNav">${pairPresets.map(([name,key,ids])=>btn('compare:'+key,name,'little '+(pairKeys.every(k=>ids.includes(k))?'on':''))).join('')}</div>${btn('pairExit','返回','little')}</div>
<div class="pairGrid">${cards}</div><div class="pairFoot"><span>拖动同步旋转　滚轮或双指缩放　·　标注最长边与基准价</span>
${btn('pairScale',pairTrue?'● 真实比例':'○ 真实比例','little '+(pairTrue?'on':''))}${btn('pairFlip','翻面','little')}${btn('pairReset','复位','little')}</div></div>`
for(let el of document.querySelectorAll('.pairLabel select'))el.onchange=()=>{
 let s=+el.dataset.side;if(pairKeys[1-s]===+el.value)return
 pairKeys[s]=+el.value;mountPair()
}
canvas.style.cursor='grab';dirty=true
}
function compareAction(k,i){
if(k==='compare'&&!G.bid){choosePair(i);return true}
if(!comparing)return false
if(k==='pairExit')finishPair()
if(k==='pairInspect')finishPair(pairKeys[i])
if(k==='pairScale'){pairTrue=!pairTrue;mountPair()}
if(k==='pairReset')resetPair()
if(k==='pairFlip'){pairPose.premultiply(Q(0,PI)).normalize();dirty=true}
return true
}
function renderPair(){
if(!dirty)return
const boxes=[...document.querySelectorAll('.pairView')].map(e=>e.getBoundingClientRect())
renderer.setViewport(0,0,W,H);renderer.setClearColor(0x000000,0);renderer.clear()
renderer.setScissorTest(true)
const opening=smooth((-V(0,0,1).applyQuaternion(pairPose).z-.16)/.62)
const envelope=k=>goods[k][2]*(1+([3,70].includes(k)?.43*opening:0))
const max=Math.max(...pairKeys.map(envelope))
for(let i=0;i<2;i++){
 const b=boxes[i],x=Math.round(b.left),y=Math.round(H-b.bottom),w=Math.round(b.width),h=Math.round(b.height)
 if(!w||!h)continue
 renderer.setViewport(x,y,w,h);renderer.setScissor(x,y,w,h)
 pairCamera.aspect=w/h;pairCamera.updateProjectionMatrix()
 let m=pairNodes.children[i],k=pairKeys[i],d=envelope(k)
 m.visible=true;pairNodes.children[1-i].visible=false
 m.quaternion.copy(pairPose)
 if([3,70].includes(k))unfold06(m.children[0].children[0].children.filter(n=>n.userData.strap06),pairPose)
 let tall=category(k)===0&&pairCamera.aspect>1.35?1.12:.87
 if(pairTrue)tall=.87
 m.scale.setScalar(2*10*Math.tan(13*PI/180)*Math.min(.864*w/h,tall)*pairZoom/(pairTrue?max:d))
 renderer.render(studio,pairCamera)
}
renderer.setScissorTest(false);renderer.setViewport(0,0,W,H);dirty=false
}
function pairDist(){let [a,b]=pairPointers.values();return Math.hypot(a.x-b.x,a.y-b.y)}
function pairInput(e){
if(!comparing)return
e.stopImmediatePropagation()
let id=e.pointerId,x=e.clientX,y=e.clientY,prev=pairPointers.get(id)
if(e.type==='wheel'){e.preventDefault();pairZoom=clamp(pairZoom*Math.exp(-.00155*e.deltaY),.38,3.8);dirty=true;return}
if(e.type==='pointerdown'&&e.button===0){canvas.setPointerCapture(id);pairPointers.set(id,{x,y});canvas.style.cursor='grabbing';return}
if(e.type==='pointermove'){
 if(!prev)return
 let factor=5.3/Math.min(W,H)
 if(pairPointers.size===1)pairPose.premultiply(Q((y-prev.y)*factor,(x-prev.x)*factor)).normalize()
 let len=pairPointers.size===2?pairDist():0
 pairPointers.set(id,{x,y});if(len>1)pairZoom=clamp(pairZoom*pairDist()/len,.38,3.8)
 dirty=true;return
}
pairPointers.delete(id);if(!pairPointers.size)canvas.style.cursor='grab'
}
for(let type of ['pointerdown','pointermove','pointerup','pointercancel','lostpointercapture','wheel'])canvas.addEventListener(type,pairInput,{capture:true,passive:false})
window.addEventListener('keydown',e=>{if(!comparing)return
e.stopImmediatePropagation();if(e.key==='Escape')finishPair()
if(e.key.toLowerCase()==='r')resetPair()},true)

