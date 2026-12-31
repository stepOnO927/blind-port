(()=>{
'use strict'
const $=id=>document.getElementById(id),PI=Math.PI,TAU=2*PI,V=(...a)=>new T.Vector3(...a),Q=(x=0,y=0,z=0)=>new T.Quaternion().setFromEuler(new T.Euler(x,y,z)),clamp=(a,l=0,h=1)=>Math.min(h,Math.max(l,a)),smooth=t=>clamp(t)**2*(3-2*clamp(t)),lerp=(a,b,x)=>a+(b-a)*x
let seed=2701;const rnd=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
const canvas=$('gl'),renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'})
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false
const world=new T.Scene(),studio=new T.Scene(),cam=new T.PerspectiveCamera(39,1,.025,135),eye=new T.PerspectiveCamera(33,1,.01,80)
let W,H,portrait,mode='closed',t0=0,now=0,dirty=true,elapsed=0
const group=(p,x=0,y=0,z=0)=>{let o=new T.Group();p.add(o);o.position.set(x,y,z);return o}
function texture(w,h,fn){let b=document.createElement('canvas');b.width=w;b.height=h;let c=b.getContext('2d');fn(c,w,h);let m=new T.CanvasTexture(b);m.colorSpace=T.SRGBColorSpace;m.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return m}
function txt(c,s,x,y,k,col='#fff',font='Arial',bold=800,align='center'){c.fillStyle=col;c.font=bold+' '+k+'px '+font;c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y)}
function rect(c,col,x,y,w,h){c.fillStyle=col;c.fillRect(x,y,w,h)}
function circle(c,x,y,r,col,width=0){c.beginPath();c.arc(x,y,r,0,TAU);if(width){c.strokeStyle=col;c.lineWidth=width;c.stroke()}else{c.fillStyle=col;c.fill()}}
function grain(c,w,h,n=.14){let d=c.getImageData(0,0,w,h);for(let i=0;i<d.data.length;i+=4){let k=1+n*(rnd()-.5);for(let j=0;j<3;j++)d.data[i+j]*=k}c.putImageData(d,0,0)}
function surface(col,type='iron',w=512,h=512){return texture(w,h,c=>{rect(c,col,0,0,w,h)
if(type=='wood'){for(let j=0;j<1500;j++){let x=rnd()*w,y=rnd()*h;c.fillStyle=rnd()<.4?'#401f0814':'#fff1b211';c.beginPath();c.ellipse(x,y,rnd()*300,rnd()*2,.012*rnd(),0,TAU);c.fill()}for(let i=0;i<5;i++){let x=rnd()*w,y=rnd()*h;for(let j=1;j<7;j++){c.beginPath();c.ellipse(x,y,j*7,j*1.3,0,0,TAU);c.strokeStyle='#401f0828';c.stroke()}}}
else if(type=='leather'){for(let j=0;j<26000;j++){let x=rnd()*w,y=rnd()*h;circle(c,x,y,1.9,'#07060888');circle(c,x,y+1.1,1.5,'#ffffff13')}}
else{for(let i=0;i<650;i++){let x=rnd()*w,y=rnd()*h;rect(c,i%2?'#12171608':'#ffefd907',x,y,2+rnd()*13,rnd()*200)}
for(let i=0;i<160;i++){let x=rnd()*w,y=rnd()*h;rect(c,'#39231d38',x,y,.8,rnd()*62);if(type=='rust'){for(let k=0;k<26;k++)rect(c,k%2?'#3d211799':'#d4935d72',x+rnd()*rnd()*13,y+rnd()*rnd()*19,rnd()*3,rnd()*4)}}
}grain(c,w,h,type=='floor'?.44:.18)})}
const mat=(color,metalness=0,roughness=.6,opt={})=>new T.MeshStandardMaterial({color,metalness,roughness,...opt}),mapped=(map,m=.04,r=.65,opt={})=>mat(0xffffff,m,r,{map,...opt}),plain=color=>new T.MeshBasicMaterial({color})
const steel=mat(0xafb5b2,.83,.29),chrome=mat(0xe3e6e5,.91,.16),dark=mat(0x171c1d,.22,.52),rubber=mat(0x0c1012,.08,.72),gold=mat(0xe5b65a,.76,.28),cream=mat(0xffe2ae,.18,.38),black=mat(0x252528,.62,.28),alum=mat(0xc3c2b8,.68,.39)
const unit=new T.BoxGeometry(),flat=new T.PlaneGeometry()
function mesh(p,g,m,x=0,y=0,z=0){let o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o}
function box(p,m,x,y,z,w,h,d){let o=mesh(p,unit,m,x,y,z);o.scale.set(w,h,d);return o}
function rounded(w,h,d,r){let g=new T.BoxGeometry(w,h,d,7,7,7),pos=g.attributes.position,norm=g.attributes.normal
for(let i=0;i<pos.count;i++){let a=V().fromBufferAttribute(pos,i),b=V();for(let [key,v] of [['x',w],['y',h],['z',d]]){let u=a[key]*2/v,sg=Math.sign(u);b[key]=sg*(v/2-r);a[key]=b[key]+sg*(Math.abs(u)-1/7)}let N=a.sub(b).normalize();pos.setXYZ(i,...b.addScaledVector(N,r).toArray());norm.setXYZ(i,...N.toArray())}return g}
function soft(p,m,x,y,z,w,h,d,r=.02){return mesh(p,rounded(w,h,d,Math.min(r,w*.49,h*.49,d*.49)),m,x,y,z)}
function cyl(p,m,x,y,z,r,h,axis='y',n=48,rt=r){let o=mesh(p,new T.CylinderGeometry(rt,r,h,n),m,x,y,z);if(axis=='z')o.rotation.x=PI/2;if(axis=='x')o.rotation.z=-PI/2;return o}
function ring(p,m,x,y,z,r,k,axis='z'){let o=mesh(p,new T.TorusGeometry(r,k,10,72),m,x,y,z);if(axis=='y')o.rotation.x=PI/2;return o}
function panel(p,m,x,y,z,w,h,ry=0,rx=0){let o=mesh(p,flat,m,x,y,z);o.scale.set(w,h,1);o.rotation.set(rx,ry,0);o.castShadow=false;return o}
function sticker(p,map,x,y,z,w,h,ry=0,rx=0){let o=panel(p,mapped(map,.08,.52,{transparent:true,depthWrite:false,alphaTest:.1}),x,y,z,w,h,ry,rx);o.receiveShadow=false;return o}
function label(s,col='#fff',font='Arial',size=84,bold=900,w=512){return texture(w,128,c=>txt(c,s,w/2,68,size,col,font,bold))}
function screw(p,x,y,z,r=.025,side=1){cyl(p,steel,x,y,z,r,.007,'z',16);box(p,dark,x,y,z+side*.004,r*1.5,r*.24,.002).rotation.z=rnd()*3}
const shadowTex=texture(128,128,c=>{let g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#000f');g.addColorStop(.42,'#000a');g.addColorStop(1,'#0000');rect(c,g,0,0,128,128)})
function ao(p,x,y,z,w,d,a=.77){let o=panel(p,new T.MeshBasicMaterial({map:shadowTex,transparent:true,depthWrite:false,opacity:a}),x,y,z,w,d,0,-PI/2);o.receiveShadow=false;return o}
let env=texture(1024,512,c=>{let g=c.createLinearGradient(0,0,0,512);[[0,'#bdc5d0'],[.43,'#656c75'],[.5,'#131f28'],[.62,'#40404a'],[1,'#878073']].forEach(([x,col])=>g.addColorStop(x,col));rect(c,g,0,0,1024,512)
for(let [x,y,w,h,col] of [[0,130,130,102,'#fffcf0'],[285,35,40,202,'#fff'],[335,35,11,202,'#fff'],[553,55,180,80,'#ffffff'],[770,80,26,196,'#ffeecc'],[906,105,82,127,'#fff'],[362,295,220,11,'#ecd5b7']])rect(c,col,x,y,w,h)})
env.mapping=T.EquirectangularReflectionMapping;world.environment=studio.environment=env;world.environmentIntensity=.69;studio.environmentIntensity=1.25
function sun(s,c,k,x,y,z){let l=new T.DirectionalLight(c,k);l.position.set(x,y,z);s.add(l);return l}
world.add(new T.HemisphereLight(0xc3e1ff,0xe1b188,1.04));studio.add(new T.HemisphereLight(0xecf3ff,0xb7a391,.95))
sun(studio,0xffeed1,1.85,-4,6,4);sun(studio,0xa3dbff,2.6,4,2,-3);sun(studio,0xffdfaf,1.1,-1,-3,-4)
const key=sun(world,0xffdfad,2.12,-4,7,10);key.castShadow=true;Object.assign(key.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.1,far:27});key.shadow.mapSize.set(2048,2048);key.shadow.normalBias=.009;key.shadow.bias=-.00016
const lamp=new T.PointLight(0xffe0af,10,9,1.65);lamp.position.set(-1.1,4.95,-1.75);world.add(lamp)
const fill=new T.PointLight(0xa6dcff,4.2,7,1.9);fill.position.set(2.65,4.2,-2.6);world.add(fill)
world.fog=new T.FogExp2(0x99b4c3,.021)
world.background=texture(4,512,c=>{let g=c.createLinearGradient(0,0,0,512);g.addColorStop(0,'#6c9ab2');g.addColorStop(.5,'#f8e5c4');g.addColorStop(1,'#c9c3a9');rect(c,g,0,0,4,512)})
const red=mapped(surface('#b54323','rust'),.33,.6),edge=mapped(surface('#91321c','rust'),.37),blue=mapped(surface('#29525b','rust'),.32),wall=mapped(surface('#354c50'),.25),steel2=mapped(surface('#92948c','rust'),.57,.44),wood=mapped(surface('#af7c4e','wood')),pine=mapped(surface('#d3a469','wood')),oak=mapped(surface('#755034','wood')),yellow=mat(0xf2ad26,.3),paint=mat(0xe4b543),charcoal=mat(0x293036,.5)
const ground=surface('#6b6c67','floor');ground.wrapS=ground.wrapT=T.RepeatWrapping;ground.repeat.set(18,18)
panel(world,mapped(ground),0,-.025,0,80,80,0,-PI/2)
for(let s of [-1,1]){box(world,paint,3.36*s,-.015,0,.105,.018,24);for(let i=0;i<6;i++)box(world,paint,3.7*s,-.008,1+i*.85,.49,.015,.17).rotation.y=s*.64}
box(world,paint,0,-.012,.68,6.7,.017,.085)
function beam(p,m,a,b,r){let dir=b.clone().sub(a),o=box(p,m,...a.clone().lerp(b,.5).toArray(),r,r,dir.length());o.quaternion.setFromUnitVectors(V(0,0,1),dir.normalize());return o}
const cargoM=[blue,edge,mat(0x937747),mat(0x364859),mat(0x376c70)]
for(let s of [-1,1]){
for(let j=0;j<3;j++)for(let k=0;k<(j==1?3:2);k++){let p=group(world,s*(10.84+j*1.8),1.65+3.3*k,-3-j*5),m=cargoM[(k+j+(s<0?0:2))%5];box(p,m,0,0,0,9.5,3.22,3.35);for(let i=-11;i<=11;i++)box(p,m,i*.39,0,1.71,.21,3,.11);for(let i of [-1,1])box(p,charcoal,0,i*1.56,1.77,9.55,.09,.12);sticker(p,label(k?'NORTH':'OCEAN','#ece8cf'),-s*2.61,.18,1.79,3.38,.96);for(let u=-3;u<=3;u++)box(p,m,-4.8*s,0,u*.44,.13,3,.23)}
let p=group(world,s*18.5,0,-22),m=mat(0xb04e2c);for(let i of [-1,1]){beam(p,m,V(3*i,0,0),V(1*i,15,0),.66);beam(p,charcoal,V(0,17,0),V(10*i,11,0),.095)}
box(p,m,0,11,0,24,.65,.81);box(p,m,0,14,0,.66,6,.68);for(let a of [6,7])box(p,charcoal,-s*a,8,0,.05,6,.06);box(p,m,-6.5*s,5,0,1.5,.42,.65)
}
const shell=group(world);box(shell,wall,0,2.85,-8,6.3,5.7,.12);box(shell,wall,0,5.62,-4,6.3,.16,8);box(shell,charcoal,0,.10,-4,6.3,.2,8)
for(let i=0;i<16;i++)box(shell,oak,0,.211,-i*.495-.25,6.1,.055,.481)
for(let i=-6;i<=6;i++)box(shell,blue,i*.47,2.84,-7.87,.25,5.56,.14)
for(let s of [-1,1]){box(shell,wall,3.11*s,2.82,-4,.13,5.64,8);for(let i=0;i<18;i++)box(shell,blue,3.016*s,2.83,-.28-i*.445,.105,5.5,.25)
box(shell,edge,3.09*s,2.85,0,.22,5.7,.24);box(shell,rubber,s*2.965,2.84,0,.044,5.43,.14)
for(let y of [.17,5.53]){soft(shell,steel2,3.065*s,y,.06,.32,.32,.31,.04);soft(shell,rubber,3.065*s,y,.218,.14,.08,.012)}
for(let i=0;i<4;i++){let y=.68+i*1.4;cyl(shell,steel2,3.02*s,y,.19,.075,.39);for(let dy of [-.16,.16])cyl(shell,dark,3.02*s,y+dy,.19,.081,.036)}
ao(shell,3*s,.007,0,2.4,2)}
for(let y of [.14,5.55])box(shell,edge,0,y,0,6,.28,.22)
for(let z of [-1.7,-4.7,-7.4]){box(shell,dark,0,5.41,z,6.04,.19,.25);box(shell,plain(0xfff1c6),0,5.30,z,3.4,.052,.18)}
ao(world,0,-.001,0,11,4)
const hazard=texture(512,64,c=>{rect(c,'#1d2121',0,0,512,64);for(let i=-1;i<8;i++){c.save();c.translate(i*80,0);c.transform(1,0,-.65,1,0,0);rect(c,'#ffbc1c',0,0,41,64);c.restore()}grain(c,512,64,.45)})
for(let s of [-1,1])for(let y of [.14,5.55])sticker(shell,hazard,2.16*s,y,.112,1.46,.178)
const doors=[],handles=[]
for(let s of [-1,1]){
let hinge=group(world,3*s,0,.16),p=group(hinge,-1.51*s,0,-.122);doors.push(hinge)
box(p,red,0,2.84,0,2.92,5.16,.116)
for(let j=0;j<5;j++)soft(p,red,0,.81+j*1.014,.071,2.64,.709,.115,.055)
for(let a of [-1,1]){box(p,edge,a*1.396,2.84,.052,.134,5.22,.128);box(p,rubber,a*1.475,2.84,.01,.035,5.29,.13)}
for(let y of [.34,5.35])box(p,edge,0,y,.08,2.89,.14,.09)
for(let a of [-1,1]){let x=1.04*a;cyl(p,steel2,x,2.84,.218,.054,5.37);for(let y of [.42,1.323,2.34,3.37,4.38,5.28]){box(p,charcoal,x,y,.151,.28,.152,.06);soft(p,steel,x,y,.22,.144,.176,.15,.02);for(let t of [-1,1])cyl(p,steel,x+t*.112,y,.191,.024,.035,'z',6)}
let h=group(p,x,2.016,.259);handles.push([h,-a]);box(h,steel,-a*.365,0,.052,.785,.094,.072);box(h,dark,-a*.575,0,.053,.344,.113,.087);cyl(h,alum,0,0,.086,.08,.075,'z',8);box(p,steel2,-a*-.34,2.005,.253,.156,.27,.14)}
for(let i=0;i<4;i++)box(p,steel2,s*1.34,.68+i*1.4,.156,.28,.19,.063)
if(s<0){
sticker(p,texture(512,256,c=>{for(let j=0;j<3;j++){c.beginPath();c.moveTo(38+80*j,156);c.lineTo(151+80*j,35);c.lineTo(223+80*j,35);c.lineTo(110+80*j,156);c.fillStyle='#f3edd4';c.fill()}rect(c,'#f3edd4',307,116,106,40);txt(c,'BLIND PORT',239,208,63,'#f3edd4','Arial',900)}),0,4.862,.131,1.67,.72)
sticker(p,label('027','#f8ecd5','Arial',114,900,256),0,3.87,.131,1.53,.63)
sticker(p,texture(512,384,c=>{rect(c,'#bebaa3',0,0,512,384);rect(c,'#232a2a',12,12,488,360);txt(c,'CSC  SAFETY  APPROVAL',256,48,33,'#eee7cc');for(let j=0;j<8;j++){rect(c,'#aaa999',32,83+j*34,441,1.5);txt(c,['JPN / YOK  84-021','DATE MFG   02 / 1984','IDENT.   BP 8271','MAX GROSS   30480 KG','STACKING  192000 KG','RACKING     150 KN','ACEP   JP 023-B','INSPECTION   87/12'][j],35,100+j*34,20,'#ccc9ad','monospace',600,'left')}grain(c,512,384)}),-.21,.82,.135,.85,.595)
}else{
sticker(p,label('BPTU 002714  4','#fff4d8','monospace',60,900,512),0,4.91,.134,1.826,.42);sticker(p,label('22G1','#fff4d8','monospace',83),-.395,4.641,.132,1.63,.246)
sticker(p,texture(512,256,c=>{['MAX. GR.    30 480 KG','            67 200 LB','TARE          2 200 KG','              4 850 LB','NET         28 280 KG','CU. CAP.      33.2 M³'].forEach((a,i)=>txt(c,a,12,24+41*i,36,'#fff4db','monospace',700,'left'))}),0,3.84,.132,1.47,.61)
sticker(p,texture(512,256,c=>{rect(c,'#ffc42b',0,0,512,256);rect(c,'#161c1d',9,9,494,103);txt(c,'CAUTION',256,64,83,'#ffc42b');txt(c,'HIGH CONTAINER',256,158,51,'#161c1d');txt(c,'KEEP CLEAR OF DOORS',256,216,38,'#161c1d')}),0,2.86,.132,1.23,.54)
sticker(p,texture(256,256,c=>{rect(c,'#e6d9b7',0,0,256,256);rect(c,'#232d31',0,176,256,10);for(let i=0;i<82;i++)rect(c,'#1b1e21',15+rnd()*223,60,1+rnd()*3,86);txt(c,'JP   >   LAX',128,32,29,'#181c20');txt(c,'02  714  4',128,217,29,'#181c20')}),.22,.82,.135,.47,.53)
}}
let seal=group(doors[1],-2.66,2.02,.251);ring(seal,gold,0,-.072,0,.088,.018);soft(seal,yellow,0,-.284,.018,.224,.39,.055,.018);sticker(seal,label('027','#1c2122','Arial',94,900,234),0,-.294,.05,.187,.09);seal.rotation.z=.16
const freight=texture(512,256,c=>{rect(c,'#efe3c8',0,0,512,256);rect(c,'#1b1a19',13,13,486,64);txt(c,'YOKOHAMA   /   JP',256,47,39);txt(c,'LAX   027',150,133,54,'#141a1a');for(let i=0;i<86;i++)rect(c,'#151a1c',22+rnd()*280,175,1+rnd()*3,59);for(let i=0;i<2;i++){let x=358+90*i;rect(c,'#1e2423',x,132,17,86);c.beginPath();c.moveTo(x+9,97);c.lineTo(x-20,137);c.lineTo(x+37,137);c.fill()}})
const stencil=label('↑↑     FRAGILE','#3b2919','monospace',74)
function crate(x,h,z,w,d,a=0){let p=group(world,x,.24,z);p.rotation.y=a;h-=.24
box(p,oak,0,h/2,0,w-.03,h-.06,d-.04)
let n=Math.max(2,Math.round(h/.25));for(let i=0;i<n;i++)box(p,i%3==1?pine:wood,0,(i+.5)*h/n,d/2-.01,w-.08,h/n-.009,.04)
for(let s of [-1,1]){box(p,wood,(w/2-.078)*s,h/2,d/2+.03,.146,h,.076);box(p,pine,(w/2-.058)*s,h/2,0,.112,h,d);box(p,pine,0,h/2+s*(h/2-.085),d/2+.044,w,.138,.081)
for(let t of [-1,1]){cyl(p,steel2,s*(w/2-.087),h/2+t*(h/2-.09),d/2+.094,.025,.015,'z',8);box(p,charcoal,(w/2-.26)*s,h/2,d/2+.018,.045,h,.026);box(p,charcoal,(w/2-.26)*s,h,d*0,.045,.015,d)}}
for(let i=0;i<6;i++)box(p,i%2?wood:pine,0,h-.028,(-2.5+i)*d/6,w-.009,.054,d/6-.008)
sticker(p,freight,-.12*w,h-.423,d/2+.027,.55,.274).rotation.z=-.05;sticker(p,stencil,.097*w,.38,d/2+.028,.72,.18)
ao(world,x,.244,z,w*1.8,d*1.7)
return p}
let paper=mapped(surface('#ab7647')),tape=mat(0xbb9863,.15)
function carton(x,y,z,w,h,d,a=0){let p=group(world,x,y,z);p.rotation.y=a;box(p,paper,0,h/2,0,w,h,d);box(p,tape,0,h/2,0,.166,h+.008,d+.009);sticker(p,freight,-.195*w,h*.68,d/2+.01,.43,.22);sticker(p,stencil,.08,.168,d/2+.012,.54,.14);ao(p,0,.006,0,w*1.6,d*1.6);return p}
for(let i of [-1,1]){crate(1.95*i,2.12,-6.51,1.79,1.95);carton(i*2.04,2.12,-6.33,1.35,1.02,1.39,i*.081);carton(i*2.24,.24,-4.37,1.26,1.32,1.33);carton(i*2.11,1.56,-4.37,1.36,1.04,1.25,.04*i);carton(i*2.25,2.6,-4.465,1.18,.94,1.16,-.11*i)}
carton(.22,.24,-6,2,1.58,1.6);carton(-.22,1.82,-6,1.64,.83,1.42);carton(-.47,.24,-4.17,1.79,1.69,1.42)
const cargo=[],pivot=group(studio),leather=mapped(surface('#262626','leather'),.06,.72),glass=mat(0x233a51,.78,.095)
function piece(x,y,z,w,d,ang,h,name,en,hint,title,detail,axis,radius){
crate(x,y,z,w,d,ang)
let root=group(world,x,y+.015+h/2,z),body=group(root,0,-h/2,0);root.rotation.y=ang;let spot=ao(world,x,y+.014,z,w*1.03,d*.86,.93)
let pin=document.createElement('button');pin.className='marker';pin.innerHTML='<span>'+name+'</span>';pin.setAttribute('aria-label','拿起'+name);$('pins').append(pin)
let i=cargo.length;pin.onclick=()=>take(i)
cargo.push({root,home:root.position.clone(),q:root.quaternion.clone(),name,en,hint,title,detail,axis,radius,h,pin,spot,found:false});return body}
let camera=piece(-1.85,1.67,-1.60,1.95,1.67,.145,1.06,'旁轴相机','KŌYO   /   K-35','翻到机背，查看金属铭牌。','记者专用机','背板刻有 PRESS · 017，机身编号与横滨新闻社的器材登记号一致。',V(0,0,-1),1.12)
soft(camera,black,0,.513,-.104,1.61,.944,.648,.096)
soft(camera,leather,0,.454,-.089,1.636,.704,.667,.093)
soft(camera,alum,0,.068,-.083,1.645,.127,.69,.05)
soft(camera,alum,0,.899,-.082,1.65,.276,.694,.05)
box(camera,chrome,0,.769,.261,1.54,.021,.013)
for(let [x,w,h] of [[-.603,.251,.159],[-.222,.155,.13],[.092,.298,.146]]){
soft(camera,steel,x,.911,.273,w+.045,h+.046,.03,.013);soft(camera,dark,x,.911,.294,w,h,.028,.012);box(camera,glass,x,.911,.31,w-.034,h-.026,.014);box(camera,steel,x-w*.27,.94,.319,.013,h*.4,.004)}
sticker(camera,label('KŌYO','#191719','Georgia',92,900,340),.532,.914,.268,.423,.16)
sticker(camera,label('K - 35','#ffebc2','Arial',77,800,342),-.581,.655,.25,.256,.086)
for(let s of [-1,1]){ring(camera,chrome,s*.842,.739,-.074,.061,.014);cyl(camera,steel,s*.804,.706,-.074,.054,.083,'x');screw(camera,s*.739,.215,.242,.023);cyl(camera,dark,s*.591,1.055,-.09,.145,.039);cyl(camera,alum,s*.591,1.116,-.09,.135,.096);cyl(camera,chrome,s*.591,1.17,-.09,.107,.02)
for(let i=0;i<36;i++){let t=i*TAU/36;cyl(camera,steel,s*.591+Math.cos(t)*.135,1.114,-.09+Math.sin(t)*.135,.006,.077,'y',5)}}
cyl(camera,steel,.315,1.08,.061,.1,.086);cyl(camera,dark,.315,1.128,.061,.07,.015);cyl(camera,mat(0xb52b1a,.42),.315,1.147,.061,.059,.032)
box(camera,black,0,1.049,-.128,.264,.036,.27);for(let s of [-1,1])box(camera,chrome,s*.109,1.079,-.128,.054,.036,.26)
let lens=group(camera,.031,.438,0)
for(let [z,r,d,m] of [[.257,.412,.057,steel],[.31,.39,.07,black],[.353,.378,.032,chrome],[.411,.364,.096,dark],[.48,.343,.046,alum],[.52,.338,.045,black],[.562,.335,.047,steel],[.592,.32,.028,black],[.613,.306,.018,rubber]])cyl(lens,m,0,0,z,r,d,'z',80)
for(let i=0;i<80;i++){let a=TAU*i/80;box(lens,black,Math.sin(a)*.364,Math.cos(a)*.364,.416,.015,.013,.077).rotation.z=-a;box(lens,i%5?steel:dark,Math.sin(a)*.336,Math.cos(a)*.336,.567,.009,.011,.027).rotation.z=-a}
function arcText(c,s,x,y,r,a,step,k,col){[...s].forEach((v,i)=>{c.save();c.translate(x,y);c.rotate(a+(i-(s.length-1)*.5)*step);txt(c,v,0,-r,k,col);c.restore()})}
let lensMap=texture(768,768,c=>{circle(c,384,384,380,'#141416');for(let i=0;i<13;i++)circle(c,384,384,252+i*10,i%2?'#242524':'#141416',3);arcText(c,'KŌYO  OPTICAL  CO.',384,384,316,0,.134,43,'#fff4ce');arcText(c,'1:1.8   f=50mm   JAPAN',384,384,316,PI,.119,35,'#f0eee5');circle(c,64,384,10,'#ea5b28');circle(c,704,384,10,'#eee3d2')})
sticker(lens,lensMap,0,0,.624,.626,.626)
ring(lens,chrome,0,0,.624,.312,.009);ring(lens,black,0,0,.627,.219,.016)
let lensGlass=texture(512,512,c=>{let g=c.createRadialGradient(245,240,40,256,256,251);[[0,'#01040c'],[.41,'#111029'],[.53,'#433163'],[.64,'#122b44'],[.81,'#19727c'],[.94,'#081321'],[1,'#000']].forEach(([a,b])=>g.addColorStop(a,b));circle(c,256,256,256,g);circle(c,256,256,104,'#01040e');for(let i=0;i<6;i++)circle(c,256,256,130+14*i,'#c0aaff38',3);circle(c,170,145,54,'#75fbea44');circle(c,194,185,27,'#fff8');circle(c,350,352,52,'#d2a1ff44');circle(c,355,346,15,'#ffcc9dcc')})
cyl(lens,black,0,0,.648,.216,.054,'z',80);let convex=mesh(lens,new T.SphereGeometry(.206,64,32),mat(0x233364,.6,.12),0,0,.624);convex.scale.z=.26
sticker(lens,lensGlass,0,0,.679,.404,.404)
ring(lens,dark,0,0,.65,.206,.012)
cyl(camera,chrome,-.56,.421,.258,.075,.039,'z');box(camera,alum,-.596,.347,.298,.047,.209,.025).rotation.z=-.45
soft(camera,black,0,.443,-.428,1.48,.577,.061,.027);soft(camera,leather,0,.44,-.458,1.419,.51,.018,.009)
soft(camera,gold,.02,.45,-.475,.76,.295,.021,.009)
sticker(camera,texture(768,288,c=>{rect(c,'#b38a48',0,0,768,288);c.strokeStyle='#33281c';c.lineWidth=6;c.strokeRect(16,16,736,256);txt(c,'YOKOHAMA   NEWS',384,77,43,'#2c2214');txt(c,'PRESS  ·  017',384,172,85,'#201b17','Georgia');grain(c,768,288,.3)}),.02,.45,-.487,.753,.287,PI)
for(let s of [-1,1])screw(camera,.02+.33*s,.45,-.492,.019,-1)
soft(camera,rubber,-.568,.899,-.445,.353,.195,.099,.038);box(camera,glass,-.568,.899,-.501,.234,.114,.026);sticker(camera,label('MADE IN JAPAN    762017','#302d2a','monospace',41),.29,.902,-.433,.78,.138,PI)
cyl(camera,rubber,0,0,-.077,.098,.019);ring(camera,steel,0,-.01,-.077,.084,.011,'y')
for(let s of [-1,1])cyl(camera,black,s*.625,.001,-.077,.047,.015)
let bottle=piece(0,2.014,-2.13,1.66,1.74,-.02,1.85,'青花山水瓶','染付   /   NO. 08','翻转瓶身，查看圈足内的落款。','有田窑款','底部的「有田八号」方印留有钴料晕染，和瓶身山水用的是同一种釉下蓝。',V(0,-1,0),1.1)
let ceramic=texture(2048,1024,(c,w,h)=>{
rect(c,'#edece0',0,0,w,h)
for(let i=0;i<3400;i++)circle(c,rnd()*w,rnd()*h,rnd()*6,'#49638008')
const ink='#15407a'
for(let j of [24,44,109,128,158,209,244,276,301,320,353,821,843,902,927,975,1002])rect(c,ink,0,j,w,j%3?6:12)
for(let k=0;k<32;k++){
let x=k*64;c.beginPath();c.moveTo(x,900);c.quadraticCurveTo(x+6,805,x+32,880);c.quadraticCurveTo(x+57,805,x+64,900);c.strokeStyle=ink;c.lineWidth=5;c.stroke()
for(let y of [74,183,264,335,941]){circle(c,x+32,y,10,ink);circle(c,x+32,y,5,'#edece0')}
}
function line(x,y,u,v,col,t){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=t;c.strokeStyle=col;c.stroke()}
for(let i=0;i<3;i++){
for(let x=0;x<w;x+=2){let y=613+i*62+Math.sin(x*.0184+i*4)*42+Math.sin(x*.0092+i*2)*77+15*Math.sin(.049*x)+rnd()*13
line(x,y,x,783,'rgba(26,71,137,'+(.11+i*.105+rnd()*.12)+')',2.5);line(x,y,x,y+8+rnd()*22,'#23467988',2.5)}
}
for(let j=0;j<320;j++){let x=rnd()*w,y=730+rnd()*82;line(x,y,x+rnd()*120,y,'#1a47778a',1+rnd()*3)}
function pineTree(x,y,u){line(x,y,x-u*.1,y-u,ink,8);for(let j=0;j<13;j++){let a=j%2?1:-1,xx=x+a*u*.27*rnd()-u*.07,yy=y-u*(.36+.05*j);line(x-u*.05,yy+23,xx,yy,ink,4);for(let k=0;k<54;k++)circle(c,xx+(rnd()-.5)*u*.38,yy+rnd()*24,2+rnd()*6,'#143f78cf')}}
for(let j=0;j<8;j++){let x=256*j+68;pineTree(x,776,118+rnd()*170);pineTree(x+66,785,80+rnd()*129)}
for(let x of [356,1132,1740]){for(let j=0;j<4;j++){let a=86-11*j,y=700-j*51;rect(c,'#f5f3df',x-a/2,y,a,52);for(let n=-2;n<=2;n++)rect(c,ink,x+n*a*.24,y,5,53);c.fillStyle=ink;c.beginPath();c.moveTo(x-a,y-6);c.quadraticCurveTo(x-a*.48,y,x,y-42);c.quadraticCurveTo(x+a*.48,y,x+a,y-6);c.lineTo(x+a*.4,y+9);c.lineTo(x-a*.4,y+9);c.fill()}line(x,515,x,469,ink,5)}
for(let j=0;j<17;j++){let x=rnd()*w,y=388+rnd()*85;line(x,y,x+14,y+9,ink,3);line(x+14,y+9,x+28,y-4,ink,3)}
grain(c,w,h,.062)})
const profile=[[.305,0],[.311,.045],[.295,.085],[.314,.126],[.373,.19],[.45,.31],[.507,.48],[.53,.66],[.528,.79],[.484,.953],[.402,1.079],[.295,1.185],[.21,1.285],[.178,1.404],[.183,1.551],[.205,1.688],[.258,1.79],[.287,1.824],[.286,1.855],[.259,1.86]].map(a=>new T.Vector2(...a))
let clay=new T.LatheGeometry(new T.SplineCurve(profile).getPoints(92),96);let uv=clay.attributes.uv;for(let i=0;i<uv.count;i++)uv.setY(i,clay.attributes.position.getY(i)/1.86)
mesh(bottle,clay,mapped(ceramic,.07,.19,{side:T.DoubleSide}))
let white=mat(0xf0ede1,.03,.21),cobalt=mat(0x164587,.04,.26)
mesh(bottle,new T.LatheGeometry([new T.Vector2(.26,1.86),new T.Vector2(.158,1.57),new T.Vector2(.145,1.35),new T.Vector2(.3,1.08)],72),white)
cyl(bottle,mat(0x42464b),0,1.245,0,.209,.02);ring(bottle,cobalt,0,1.848,0,.275,.016,'y')
ring(bottle,mat(0xbda88b),0,.01,0,.281,.028,'y');cyl(bottle,white,0,.035,0,.304,.023)
let mark=texture(512,512,c=>{circle(c,256,256,239,'#174a82',7);circle(c,256,256,221,'#1d5895',3);c.strokeStyle='#174988';c.lineWidth=11;c.strokeRect(119,117,274,278);[...'有田八号'].forEach((s,i)=>txt(c,s,195+i%2*123,202+(i>>1)*119,107,'#194d85','serif'));grain(c,512,512,.36)})
sticker(bottle,mark,0,.022,0,.47,.47,0,PI/2)

let radio=piece(1.823,1.493,-1.75,1.94,1.71,-.186,1.427,'便携收音机','SEABIRD   /   T-77','转到背面，检查电池仓盖上的标签。','船员的旧物','电池盖上贴着手写的「汐風丸・三等航海士」，边缘还有一圈旧胶印。',V(0,0,-1),1.24)
let orange=mat(0xd94716,.13,.34),ivory=mat(0xeddcb4,.09,.36)
soft(radio,orange,0,.597,0,1.76,1.111,.589,.123)
soft(radio,black,0,.591,-.116,1.768,1.093,.031,.014)
for(let s of [-1,1]){
soft(radio,rubber,s*.603,.04,0,.236,.087,.393,.032)
cyl(radio,black,s*.884,.9,0,.104,.058,'x');box(radio,alum,s*.919,1.174,0,.047,.61,.133);cyl(radio,chrome,s*.951,.9,0,.066,.031,'x')
}
box(radio,steel,0,1.473,0,1.886,.052,.133);soft(radio,dark,0,1.489,0,1.37,.121,.179,.051)
for(let i=0;i<11;i++)box(radio,rubber,-.55+.11*i,1.434,0,.063,.03,.153)
cyl(radio,steel,-.692,1.169,-.094,.061,.072)
cyl(radio,chrome,0,1.219,-.094,.021,1.421,'x');cyl(radio,steel,.724,1.219,-.094,.037,.075,'x')
for(let i=0;i<4;i++)soft(radio,i==3?dark:cream,.11+i*.141,1.179,.082,.121,.081,.134,.01)
soft(radio,ivory,0,.591,.295,1.592,.942,.062,.03)
cyl(radio,dark,-.325,.594,.34,.417,.05,'z',96)
ring(radio,chrome,-.325,.594,.373,.415,.015)
let grid=texture(768,768,c=>{circle(c,384,384,383,'#332e27');for(let i=-24;i<=24;i++)for(let j=-24;j<=24;j++){let x=16*i+8*(j%2),y=15*j;if(x*x+y*y<373**2){circle(c,384+x,384+y,6.65,'#070706');circle(c,384+x,385+y,5.9,'#131313');circle(c,384+x,388+y,4.1,'#060606')}}})
sticker(radio,grid,-.325,.594,.367,.808,.808)
for(let i=-12;i<=12;i++){let y=i*.0315,w=Math.sqrt(.399**2-y*y)*2;soft(radio,cream,-.325,.594+y,.384,w,.012,.024,.005)}
soft(radio,black,-.325,.594,.408,.41,.125,.025,.012);sticker(radio,label('SEABIRD','#ffeabd','Arial',81,900,435),-.325,.594,.423,.365,.105)
soft(radio,dark,.431,.837,.345,.621,.307,.048,.018)
let dial=texture(1024,512,c=>{rect(c,'#122129',0,0,1024,512);txt(c,'FM    76   80   84   88   92   96',510,78,45,'#fff1c4','monospace');txt(c,'AM   53     70    90   120   160',508,415,46,'#e8c098','monospace');for(let i=0;i<81;i++){let x=46+i*11.6;rect(c,'#fbe2bf',x,140,4,i%5?43:96);rect(c,'#de9555',x,338,4,i%5?-41:-77)}rect(c,'#f5b677',33,246,957,6);rect(c,'#ff4422',398,18,13,467);rect(c,'#fbc37b33',0,0,1024,100)})
sticker(radio,dial,.431,.837,.371,.58,.264)
for(let x of [.289,.582]){
cyl(radio,black,x,.437,.375,.137,.092,'z');cyl(radio,chrome,x,.437,.432,.112,.037,'z');cyl(radio,ivory,x,.437,.456,.09,.02,'z')
box(radio,rubber,x,.496,.468,.009,.057,.005)
for(let j=0;j<30;j++){let a=j*TAU/30;box(radio,dark,x+.137*Math.sin(a),.437+.137*Math.cos(a),.386,.012,.011,.077).rotation.z=-a}}
sticker(radio,label('VOLUME       TUNING','#262625','Arial',51,800,610),.434,.233,.329,.546,.119)
soft(radio,orange,0,.605,-.309,1.517,.906,.062,.024)
for(let i=-10;i<=10;i++)box(radio,dark,i*.057,.85,-.343,.022,.191,.008)
for(let s of [-1,1])for(let k of [-1,1])screw(radio,s*.675,.61+.327*k,-.348,.025,-1)
soft(radio,dark,0,.435,-.341,1.181,.385,.035,.016)
soft(radio,black,0,.435,-.363,1.141,.345,.022,.009)
sticker(radio,texture(900,244,c=>{rect(c,'#9b8257',0,0,900,244);rect(c,'#e6d5a2',9,13,882,220);txt(c,'汐風丸・三等航海士',450,115,82,'#2c344c','KaiTi,serif',700);rect(c,'#453b3299',52,188,807,3);grain(c,900,244,.22)}),.026,.447,-.38,.869,.221,PI).rotation.z=-.042
sticker(radio,label('T-77   •   6V DC   •   JAPAN','#342518','monospace',38),0,.659,-.342,.771,.139,PI)
let active=null,progress=0,lastDraw=-1,tx=0,ty=0,zoom=1,qGoal=new T.Quaternion(),zoomGoal=1,sfx=true,ac,timer,hover=null
function audio(){if(!sfx)return;try{ac??=new AudioContext();ac.resume()}catch{}}
function fx(f,to,d,g=.1,delay=0,noise=false){if(!ac||!sfx)return;let t=ac.currentTime+delay,a=ac.createGain(),o=noise?ac.createBufferSource():ac.createOscillator(),filt=ac.createBiquadFilter()
if(noise){let b=ac.createBuffer(1,Math.floor(ac.sampleRate*d),ac.sampleRate),data=b.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;o.buffer=b;filt.type='lowpass';o.connect(filt).connect(a)}else{o.connect(a);o.type='sine'}
let freq=noise?filt.frequency:o.frequency;freq.setValueAtTime(f,t);freq.exponentialRampToValueAtTime(to,t+d);a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g,t+.009);a.gain.exponentialRampToValueAtTime(.0001,t+d);a.connect(ac.destination);o.start(t);o.stop(t+d)}
function toast(s){clearTimeout(timer);$('toast').innerText=s;$('toast').hidden=false;timer=setTimeout(()=>$('toast').hidden=true,2200)}
function visible(ids,b){ids.split(' ').forEach(id=>$(id).hidden=!b)}
function hud(){
let count=cargo.filter(a=>a.found).length,ins=mode=='inspect',open=mode=='open',closed=mode=='closed'
visible('info tools back tips',ins);visible('open',closed);visible('tiptext pins',open);visible('lot route',closed||open);visible('again',closed||open||ins);$('again').disabled=closed;$('again').style.display=closed?'none':''
$('tiptext').innerText=count===3?'验货完成 · 点击货物可再次查看':'点击货物，拿起检查'
$('progress').innerText=closed?'SEALED':'0'+count+' / 03';$('status').innerText=closed?'封条完好':'已找到的线索'
$('bars').innerHTML=closed?'':[0,1,2].map((_,i)=>'<i class="bar '+(i<count?'yes':'')+'"></i>').join('')
if(ins){$('seq').innerText='ITEM  0'+(cargo.indexOf(active)+1)+'   /   03';$('item').innerText=active.name;$('model').innerText=active.en;$('clue').innerHTML=active.found?'<b>✓ '+active.title+'</b>'+active.detail:'<b>检查提示</b>'+active.hint}
for(let a of cargo)a.pin.classList.toggle('done',a.found)
canvas.style.cursor=ins?'grab':closed?'pointer':'default'
}
function adjust(){W=innerWidth;H=innerHeight;portrait=W<=H;renderer.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(3350000/(W*H))));renderer.setSize(W,H,false);cam.aspect=eye.aspect=W/H
eye.updateProjectionMatrix();layout();dirty=true;renderer.shadowMap.needsUpdate=true}
function layout(){
let narrow=Math.min(W/H,1);let s=smooth((progress-.27)/.73)
world.fog.density=.021*Math.min(1,W/H);cam.position.set(0,lerp(3.14,3.29,s),lerp(10.23+(1/narrow-1)*9.55,Math.max(5.08,9.89/(W/H)-1.1),s));cam.lookAt(0,lerp(2.80,2.32,s),lerp(0,-1.74,s));cam.fov=lerp(39,37.5,s);cam.updateProjectionMatrix();cam.updateMatrixWorld()
for(let a of cargo){let pos=a.home.clone().add(V(0,a.h*.5+.205,0)).project(cam);a.pin.style.left=(pos.x+1)*W*.5+'px';a.pin.style.top=(1-pos.y)*H*.5-(portrait?11:0)+'px'}
}
function openBox(){if(mode!='closed')return;audio();mode='opening';t0=performance.now();hud()
fx(4300,240,.24,.26,0,true);fx(830,280,.21,.105);fx(245,86,.5,.2,.21);fx(1600,75,.45,.31,.29,true);fx(450,71,1.73,.46,.48,true);fx(140,52,1.47,.08,.51);fx(82,33,.85,.42,1.45);fx(870,50,.88,.22,1.5,true)
}
function moveDoors(t){
progress=t;let a=smooth((t-.05)/.098);seal.rotation.z=.16-3*a;seal.position.y=2.02-a*a*2.9;seal.visible=a<.99
handles.forEach(([h,s])=>h.rotation.z=-s*smooth((t-.08)/.125)*1.2)
doors[0].rotation.y=-1.91*smooth((t-.238)/.501);doors[1].rotation.y=1.91*smooth((t-.155)/.515);layout();renderer.shadowMap.needsUpdate=true;dirty=true
}
function setHover(a){if(hover===a)return;if(hover)hover.pin.classList.remove('hot');if(a)a.pin.classList.add('hot');hover=a;canvas.style.cursor=a?'pointer':'default'}
const ray=new T.Raycaster()
function hit(x,y){ray.setFromCamera(new T.Vector2(x/W*2-1,1-y/H*2),cam);let hits=ray.intersectObjects(cargo.map(a=>a.root),true);if(!hits.length)return null;let o=hits[0].object;while(o&&o.parent!==world)o=o.parent;return cargo.find(a=>a.root===o)}
function take(i){
if(mode!='open')return;audio();setHover(null);active=cargo[i];fx(1150,160,.39,.14,0,true);fx(130,280,.125,.05)
mode='lifting';t0=performance.now();let a=active
a.root.visible=false;a.spot.visible=false;renderer.shadowMap.needsUpdate=true;renderer.render(world,cam)
let b=$('still');b.width=canvas.width;b.height=canvas.height;b.getContext('2d').drawImage(canvas,0,0)
document.body.classList.add('ins');pivot.add(a.root);a.root.position.set(0,0,0);a.root.quaternion.identity();a.root.visible=true
zoom=zoomGoal=1;qGoal.copy(Q(.175,i===1?-.165:-.322,-.018));pivot.quaternion.copy(qGoal);hud();dirty=true
}
function back(){if(mode!='inspect')return;mode='lowering';t0=performance.now();startQ.copy(pivot.quaternion);startZoom=zoom;drag.clear();hud();fx(388,75,.3,.12,0,true);fx(92,54,.28,.13,.244)}
function put(){let a=active;world.add(a.root);a.root.position.copy(a.home);a.root.quaternion.copy(a.q);a.spot.visible=true;active=null;document.body.classList.remove('ins');renderer.shadowMap.needsUpdate=true;mode='open';dirty=true;hud()}
function restart(){if(active)put();cargo.forEach(a=>a.found=false);mode='closed';moveDoors(0);hud();setHover(null);$('toast').hidden=true;drag.clear()}
const startQ=new T.Quaternion();let startZoom=1
function show(t,dt){
let a=active,b=a.home.clone().project(cam),r=eye.position.z=5.5,half=r*Math.tan(PI*eye.fov/360),ratio=cam.aspect
let homeScale=half/(Math.tan(cam.fov*PI/360)*-a.home.clone().applyMatrix4(cam.matrixWorldInverse).z)
let big=half*Math.min(portrait?.77*ratio:.51*ratio,portrait?.492:.695)/a.radius
let s=mode=='lifting'?smooth(t/.385):mode=='lowering'?1-smooth(t/.29):1
pivot.position.set(half*ratio*lerp(b.x,portrait?0:.06,s),half*lerp(b.y,portrait?-.06:.04,s)+.23*Math.sin(s*PI),0)
if(mode=='lifting'||mode=='lowering'){
let init=cam.quaternion.clone().invert().multiply(a.q);pivot.quaternion.copy(init).slerp(mode=='lifting'?qGoal:startQ,s)
if(mode=='lowering')zoom=lerp(1,startZoom,s)
}else{
let c=1-Math.exp(-dt*(drag.size?38:17));pivot.quaternion.slerp(qGoal,c);zoom=lerp(zoom,zoomGoal,c)
let dot=a.axis.clone().applyQuaternion(pivot.quaternion).z
if(!a.found&&dot>.875){a.found=true;hud();fx(932,932,.22,.066);fx(1396,1396,.38,.052,.105);if(cargo.every(u=>u.found))toast('验货完成　·　3 / 3')}
}
pivot.scale.setScalar(lerp(homeScale,big*zoom,s));renderer.render(studio,eye)
if(mode=='lifting'&&s>=1){mode='inspect';hud()}
if(mode=='lowering'&&s<=0)put()
}
let last=performance.now()
function frame(ms){
let dt=Math.min(.12,Math.max(.001,(ms-last)/1000));last=ms
let t=Math.max(0,(ms-t0)*.001)
if(mode=='opening'){moveDoors(clamp(t/2.4));if(t>=2.4){mode='open';hud()}}
if(active){let draw=dirty||mode!='inspect'||Math.abs(zoom-zoomGoal)>.00005||pivot.quaternion.angleTo(qGoal)>.0001
if(draw){dirty=false;show(t,dt)}}else if(dirty){renderer.render(world,cam);dirty=false}
requestAnimationFrame(frame)}
const drag=new Map();let pinch=0
function distance(){let [a,b]=drag.values();return Math.hypot(a.x-b.x,a.y-b.y)}
function spin(dx,dy){let k=4.5/Math.min(H,W);qGoal.premultiply(Q(dy*k,dx*k)).normalize();dirty=true}
function scale(k){zoomGoal=clamp(zoomGoal*k,.6,2.45);dirty=true}
canvas.onpointerdown=e=>{if(e.button!==0)return;if(mode=='closed'){openBox();return}
if(mode=='open'){let obj=hit(e.clientX,e.clientY);if(obj)take(cargo.indexOf(obj));return}
if(mode!='inspect')return;canvas.setPointerCapture(e.pointerId);drag.set(e.pointerId,{x:e.clientX,y:e.clientY});if(drag.size==2)pinch=distance();canvas.style.cursor='grabbing'}
canvas.onpointermove=e=>{let x=e.clientX,y=e.clientY;if(mode=='open'&&e.pointerType=='mouse')setHover(hit(x,y));if(!drag.has(e.pointerId)||mode!='inspect')return
let prev=drag.get(e.pointerId);drag.set(e.pointerId,{x,y});if(drag.size===1){if(e.shiftKey){qGoal.premultiply(Q(0,0,-(x-prev.x)*.009));dirty=true}else spin(x-prev.x,y-prev.y)}else if(drag.size===2){let d=distance();if(pinch>2)scale(d/pinch);pinch=d}}
canvas.onpointerup=canvas.onlostpointercapture=canvas.onpointercancel=e=>{drag.delete(e.pointerId);if(!drag.size&&mode=='inspect')canvas.style.cursor='grab'}
canvas.onwheel=e=>{if(mode=='inspect'){e.preventDefault();scale(Math.exp(-clamp(e.deltaY,-300,300)*.00165))}}
$('plus').onclick=()=>scale(1.22);$('minus').onclick=()=>scale(1/1.22)
$('flip').onclick=()=>{qGoal.copy(Q(0,V(0,0,1).applyQuaternion(qGoal).z<-.85?0:PI));dirty=true}
$('base').onclick=()=>{qGoal.copy(Q(-PI/2,0,0));dirty=true}
$('reset').onclick=()=>{qGoal.copy(Q(.175,-.322,-.018));zoomGoal=1;dirty=true}
$('open').onclick=openBox;$('again').onclick=restart;$('back').onclick=back
$('sound').onclick=()=>{sfx=!sfx;audio();if(ac)ac[sfx?'resume':'suspend']();$('wave').setAttribute('d',sfx?'M16 8q4 4 0 8M19 5q7 7 0 14':'M16 9l6 6M22 9l-6 6');fx(610,665,.12,.04)}
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{toast('当前窗口不支持全屏')}}
window.onkeydown=e=>{if(e.key=='Escape')back();if(e.target.tagName==='BUTTON'&&['Enter',' '].includes(e.key))return
if(mode=='closed'&&['Enter',' '].includes(e.key))openBox();else if(mode=='open'&&/^[123]$/.test(e.key))take(+e.key-1);else if(mode=='inspect'){let a=e.key;if(a=='ArrowRight')spin(60,0);if(a=='ArrowLeft')spin(-60,0);if(a=='ArrowDown')spin(0,60);if(a=='ArrowUp')spin(0,-60);if(a=='='||a=='+')scale(1.18);if(a=='-')scale(.85);if(a.toLowerCase()=='r')$('reset').click()}}
window.onresize=adjust;adjust();hud();renderer.render(world,cam);$('load').hidden=true;requestAnimationFrame(frame)
})()
