let unveiling=null,showType=-1,showRank=-1,showIndex=null,starUntil=0
const sheetMat=mapped(surface('#274950','floor',512,512),.08,.81,{side:T.DoubleSide,vertexColors:true})
function cloak(b){
let width=b.w/2+.037,depth=b.d/2+.048,k=b.items[0].kind
let g=new T.PlaneGeometry(1,1,78,80),a=g.attributes.position,n=a.count,color=new T.BufferAttribute(new Float32Array(n*3),3)
for(let i=0;i<n;i++){
let u=a.getX(i)*2,v=a.getY(i)*2,ex=Math.abs(u),ez=Math.abs(v)
let t=clamp((ex-.762)/.238),e=clamp((ez-.818)/.182),j=1-(1-e)*(1-t)
let z=clamp(v/.818,-1,1)*depth,x=clamp(u/.762,-1,1)*width
let top=b.h+.081
if(k===19){top=1.592-.455*smooth((z-.163)/.925)-.427*smooth((-z-.621)/1.089)-.122*smooth((z-1.36)/.883);top-=.086*smooth((Math.abs(x)-.617)/.415)}
if(k===23)top=.904+.465*smooth((-z-.42)/.351)
let fold=.035*Math.sin(21*z+7*u)+.017*Math.cos(41*z)*Math.sin(13*x)+.029*Math.sin(23*x+4*v)
let y=lerp(top,.072+.043*Math.sin(21*u+17*v)**2,j)+fold*.45
a.setXYZ(i,x+Math.sign(x)*t*(.031+fold),y,z+Math.sign(z)*e*(.035+fold))
let c=ex>.975||ez>.975?[.46,.51,.53]:Math.abs(u+.373)<.022?[2.24,1.98,1.19]:[1,1,1];color.setXYZ(i,...c)}
g.setAttribute('color',color);g.computeVertexNormals();let p=mesh(new T.Group(),g,sheetMat)
p.userData.original=a.array.slice();p.frustumCulled=false;return p}
function peel(b){
let p=facePile.find(p=>p.userData.pack===b),fabric=p?.children.find(x=>x.userData.original)
if(!fabric)return inspect(b.items[0],'hold')
unveiling={p,fabric,b,at:performance.now()};$('pins').innerHTML='';hint(null)
fx(4560,340,1.26,.29,.01,true);fx(182,56,.717,.074,.19)}
function pull(ms){
let {fabric,b,at}=unveiling,s=clamp((ms-at)/1190),o=fabric.userData.original,a=fabric.geometry.attributes.position
for(let i=0;i<a.count;i++){
let [x,y,z]=[o[i*3],o[i*3+1],o[i*3+2]],t=smooth((1.69*s-.50*(.5-z/b.d))/.993)
a.setXYZ(i,x*(1-.79*t)+.07*Math.sin(16*z-19*s)*t,lerp(y,b.h+.17,t)+Math.sin(t*PI)*(.369+.074*Math.sin(7*z+11*x)),lerp(z,-b.d*.54,t))}
a.needsUpdate=true;fabric.geometry.computeVertexNormals();dirty=true
if(s>=1){unveiling=null;fabric.visible=false;b.cover=false;save();inspect(b.items[0],'hold')}}

function relief(i){let angle=category(i)===0?-.994:i===23?-.672:i===53?-.428:-.34;return Q(i===71?.735:i===23?.379:i===53?.61:.19,angle,-.012)}
function plate(i,t=goods[i][8]){return '<span class="rarity" style="--rank:'+gradeInk[t]+'">'+grades[t]+'</span>'}
let edition07=-1
const inEdition07=i=>edition07===-1||(edition07===0?i>=350&&i<600:refurbished07.includes(i))
function gallery(){
let ar=allIDs.filter(i=>match11(i)&&inEdition07(i)&&(showType<0||category(i)===showType)&&(showRank<0||goods[i][8]===showRank))
let top=[449,450,21,356,527,424,258,577,428,398,447,23,531,578,468,19,549,500,197,24,406,83,267,195,140,251,164,281,70,69,105,26,61,48,3]
ar.sort((a,b)=>(top.indexOf(a)<0?999:top.indexOf(a))-(top.indexOf(b)<0?999:top.indexOf(b)))
let chips=(a,t,key)=>a.map((s,i)=>btn(key+':'+(i-1),s,'little '+(i-1===t?'active':''))).join('')
dialog('gallery','COLLECTION   /   '+Object.keys(G.found).length+' OF '+goods.length,'货物图鉴', searchBox11()+'<div class="bar"><div class="chips">'+(G.bid?btn('close','回到本局','primary little'):btn('compare:19','双件对照','primary little'))+(G.bid?'':btn('unique','✦ 孤品追踪','little')+btn('memories','收藏回放','little'))+'</div><div class="chips">'+chips(['全版本','新增 250','精修 50'],edition07,'edition')+'</div></div><div class="chips">'+chips(['全部',...categories],showType,'type')+'</div><div class="chips">'+chips(['全部等级',...grades],showRank,'rank')+'</div><div class="bar muted"><span>点击查看 3D 实物</span><span>'+ar.length+' 种 · 游戏基准价</span></div><div class="shelf">'+ar.map(i=>{
let a=goods[i],t=a[8];return '<button class="specimen" style="--rank:'+gradeInk[t]+'" data-a="preview:'+i+'"><div class="bar wide">'+plate(i)+'<span class="green">'+(G.found[i]?'✓':i>=350?'NEW':refurbished07.includes(i)?'精修':'')+'</span></div><img src="'+thumbnails[i]+'"><b>'+a[0]+'</b><small>'+a[1]+'</small><strong>'+money(a[3])+'</strong></button>'}).join('')+'</div>'+(ar.length?'':'<p>当前分类下没有对应物品。</p>'),true)}
function preview(i){trail=[];if(screen==='inspect'||screen==='bench')activate();showIndex=i;inspect({uid:0,kind:i,q:2,hp:100,qty:1,seen:false,cert:true,lot:0},'catalog')}
function focusHUD(it){
let i=it.kind,[name,type,l,c,,,mark,side]=goods[i],stock=parentView==='stock',demo=parentView==='catalog',tier=tierOf(it)
c=it.base10??c;if(it.document){c=0;mark='认证印章';side='背面'}
let dim=it.document?'13.4 × 17 × 0.3':dimensions[i].map(x=>+(x*100).toFixed(1)).join(' × ')
let tag='<span class="rarity" style="--rank:'+gradeInk[tier]+'">'+grades[tier]+'</span>'
return '<div class="prize" style="--rank:'+gradeInk[tier]+'"><div class="bar">'+tag+'<small class="mono">'+(demo?'图鉴预览':it.lot<0?'私人专场':'LOT '+pad(it.lot,3))+'</small></div><div class="maker">'+type+'</div><h1>'+name+'</h1><small>'+dim+' cm</small><div class="quote"><small>'+(it.document?'随实物入库':demo?'基准价':'当日回收价')+'</small><div class="num">'+(it.document?'全套 +60%':money(demo?c:offer(it)))+'</div></div>'+(demo?'':line('基准价',money(c))+line(condition(it.hp),it.hp+'%')+'<div class="meter"><i style="width:'+it.hp+'%;background:var(--rank)"></i></div>')+'<div class="readout">'+(it.seen?'✓ '+mark+'　'+(demo?'':(it.cert?grade10(it):'已登记，尚未送检')):'↻　查看'+side+' · '+mark)+'</div></div>'+
'<div class="tool"><div class="actions">'+btn('minus','−','square')+btn('plus','+','square')+'</div>'+btn('flip','翻面')+btn('under','看底部')+btn('straight','复位')+'</div>'+
'<div class="dockbar"><p>拖动旋转　·　滚轮 / 双指缩放</p><div class="actions">'+btn('back',ic('back')+(trail.length?'回上层':demo?'回图鉴':stock?roomInspection?'回展厅':'回仓库':'放回去'))+(demo?btn('nextModel','下一件 '+ic('arrow'),'primary'):stock&&(it.document||roomInspection||isDisplayed(it))?'':stock?btn('sell:'+it.uid,'出售 '+money(offer(it)),'primary'):btn('take',ic('box')+' 收进仓库','primary'))+'</div></div>'
}
function revealTray(it){
return '<div class="haul drops"><div class="eyebrow">UNPACKED　/　'+pad(slot.num)+'</div><h2>待查验</h2><span class="muted">拿起来看看，翻面检查成色</span></div>'}
function showRecap(r){
let items=r.finds||[],list=items.slice().sort((a,b)=>b.v-a.v)
dialog('complete','LOT '+pad(r.id,3)+'   /   '+r.items+' 件','本柜收获', recap07(r)+recap10(r)+'<div class="loot">'+list.map(it=>'<div style="--rank:'+gradeInk[it.t]+'"><img src="'+thumbnails[it.k]+'"><span>'+goods[it.k][0]+(it.qty>1?' ×'+it.qty:'')+'</span><strong>'+money(it.v)+'</strong></div>').join('')+'</div>'+line('本柜成本',money(r.cost))+line('已售回款',money(r.gross))+line('本柜库存报价',money(sum(G.stock.filter(a=>a.lot===r.id),it=>offer(it))))+'<div class="gap"></div><div class="actions">'+btn('close','返回拍场')+btn('stock','进入仓库','primary')+'</div>')}

