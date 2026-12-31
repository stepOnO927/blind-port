let aerial=false
const scans=new WeakMap()
function scanFrame(l,top,paid){
let key=Number(top)+Number(paid)*2
let cache=scans.get(l)||[]
if(cache[key])return cache[key]
const out=document.createElement('canvas'),W=1080,H=l.size?254:448,Z=W/(l.L+.31)
out.width=W;out.height=H
let c=out.getContext('2d'),s=new T.Scene(),cam=new T.OrthographicCamera(-W/Z/2,W/Z/2,H/Z/2,-H/Z/2,.05,25)
if(top){cam.position.set(0,9,-l.L*.5);cam.up.set(1,0,0);cam.lookAt(0,0,-l.L*.5)}
else{cam.position.set(-9,1.2,-l.L*.5);cam.lookAt(0,1.2,-l.L*.5)}
let xray=paid?new T.ShaderMaterial({
vertexShader:'varying vec3 axial;void main(){axial=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:'varying vec3 axial;void main(){float k=abs(normalize(axial).z);float edge=pow(max(0.,1.-k),1.9);gl_FragColor=vec4(.095+edge*.45,.71+.25*edge,.9,.13+edge*.34);}',
side:T.DoubleSide,blending:T.AdditiveBlending,transparent:true,depthWrite:false,depthTest:false}):null
rect(c,'#071c28',0,0,W,H)
for(let i=-14;i<=14;i++){rect(c,'#72e1ee26',W/2+i*Z/4,0,1,H);rect(c,'#72e1ee26',0,H/2+i*Z/4,W,1)}
c.strokeStyle='#529db3';c.lineWidth=2;c.strokeRect(26,16,W-52,H-32)
for(let b of l.pack){
let x=W/2+(l.L*.5+b.z-b.d/2)*Z,y=H/2-(top?b.x+b.w/2:b.h+b.y-1.2)*Z,w=b.d*Z,h=(top?b.w:b.h)*Z
let loose=b.kind==='loose'
c.strokeStyle=loose?'#ffce83b8':'#95daee9c';c.lineWidth=paid?1:3
c.setLineDash(loose?[11,7]:[]);c.strokeRect(x,y,w,h)
if(!paid){rect(c,loose?'#df972528':'#65bdd236',x,y,w,h);txt(c,pad(b.num),x+w/2,y+h/2,22,loose?'#efbe79':'#bbeda4','monospace')}
else{
if(b.secret){rect(c,'#4c92a57d',x,y,w,h);txt(c,'?',x+w/2,y+h/2,24,'#d4f8fc','monospace');continue}
let it=b.items[0];if(!it)continue
let m=itemModel(it.kind)
m.traverse(o=>{if(o.isMesh)o.material=xray})
m.position.set(b.x,b.y+b.h/2,b.z);s.add(m)
}}
if(paid){
let target=new T.WebGLRenderTarget(W,H,{depthBuffer:false}),prev=renderer.getRenderTarget(),pixels=new Uint8Array(W*H*4)
renderer.setRenderTarget(target)
try{renderer.render(s,cam);renderer.readRenderTargetPixels(target,0,0,W,H,pixels)}
finally{renderer.setRenderTarget(prev);target.dispose();xray.dispose()}
let img=c.getImageData(0,0,W,H)
for(let y=0;y<H;y++)for(let x=0;x<W;x++){
let j=((H-y-1)*W+x)*4,i=(y*W+x)*4
for(let t=0;t<3;t++)img.data[i+t]+=pixels[j+t]*1.62
}
c.putImageData(img,0,0)
}
for(let i=0;i<H;i+=5)rect(c,'#000b192f',0,i,W,2)
for(let i=0;i<6;i++){rect(c,'#5cb2cd',W-33,53+i*64,10,41)}
cache[key]=out.toDataURL('image/png');scans.set(l,cache);return cache[key]}
function portSurvey(){if(current().rule==='bulk'||current().link)return discreet10(current());if(current().rule==='blind')return;
if(!current().surveyed){current().surveyed=true;save()}
let l=current(),a=l.pack.flatMap(b=>b.items),paid=l.checks.includes(3),t=l.checks.includes(0),wet=l.wet
let field=(i,label)=>l.checks.includes(i)?'':btn('intel:'+i,label+'　'+(fees[i]?money(fees[i]):'免费'),i===3?'primary little':'little',G.cash<fees[i])
let v=(l.anchor||l.start)*l.noise*1.8
let audit=[
t?ic('eye')+'　'+(!a.length?'无货物读数':wet?'水渍　成色约 '+Math.round(sum(a,x=>x.hp)/a.length)+'%':l.age>270?'封条完整 · 积灰':'封条完整 · 干燥'):field(0,'查封条'),
l.checks.includes(1)?ic('box')+'　'+(a.some(x=>[6,7,10,14,19,20,21,95,98].includes(x.kind))?'金属碰撞':'轻微杂音')+' · 木箱 '+l.pack.filter(b=>b.kind==='wood').length:field(1,'听箱壁'),
l.checks.includes(2)?cats.map((u,i)=>{let n=sum(a,it=>goods[it.kind][4]===i?it.qty:0);return n?u+' ×'+n:''}).filter(Boolean).join('　')||'空白清单':field(2,'查清单'),
l.checks.includes(4)?'同行出价参考　'+money(v*.83)+' – '+money(v*1.19):field(4,'估竞价')
]
dialog('survey','LOT '+pad(l.id,3)+'   /   '+l.weight.toLocaleString()+' KG','拍前调查',
'<div class="bar"><div class="chips">'+btn('scanView:0','侧视','little '+(aerial?'':'active'))+btn('scanView:1','俯视','little '+(aerial?'active':''))+'</div>'+(paid?'<b class="green">透视已解锁</b>':field(3,'透视扫描'))+'</div>'+
'<div class="radiograph '+(paid?'lit':'')+'"><img alt="货物排布" src="'+scanFrame(l,aerial,paid)+'"></div><div class="bar mono"><span class="gold">┄ 散货</span><span style="color:#8fd5ec">▢ 货箱</span><span>柜门 →</span></div><div class="audits">'+audit.map(r=>'<div>'+r+'</div>').join('')+'</div>'+'<p class="note">'+sceneTip(l)+'</p>'+btn('peek10','门缝观察　↔','wide')+btn('close','回拍卖场','primary wide'))}

