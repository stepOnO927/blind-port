steelBox.scale.set(.398,.449,.738)
const outer=group(steelBox),doorPaint=mapped(surface('#eeeeeb','rust',512,512),.24,.57),trim=mapped(surface('#b4b5b4','rust'),.31,.49)
steelBox.traverse(o=>{if(o.material===red)o.material=doorPaint;else if(o.material===edge)o.material=trim})
for(let s of [-1,1]){
box(outer,doorPaint,s*3.2,2.84,-4,.094,5.59,7.98)
for(let i=0;i<25;i++)box(outer,doorPaint,s*3.26,2.84,-.19-i*.314,.115,5.25,.157)
for(let y of [.127,5.553])box(outer,trim,s*3.247,y,-4,.19,.239,8)
for(let z of [-.052,-7.904])box(outer,trim,s*3.259,2.84,z,.2,5.68,.134)
let mark=texture(1536,512,c=>{for(let i=0;i<3;i++){c.fillStyle='#fff1c7';c.beginPath();c.moveTo(20+i*79,353);c.lineTo(208+i*79,126);c.lineTo(278+i*79,126);c.lineTo(90+i*79,353);c.fill()}txt(c,'PACIFIC',969,246,244,'#fff2ce','Arial',1000);txt(c,'B L I N D   P O R T    /    L I N E S',959,403,46,'#fceece');for(let i=0;i<8700;i++)c.clearRect(rnd()*1536,rnd()*512,rnd()*4,rnd()*7);for(let j=0;j<19;j++){c.globalCompositeOperation='destination-out';rect(c,'#0005',j*84,0,34,512)}})
sticker(outer,mark,s*3.324,3.322,-3.95,5.64,2.25,s*PI/2)
for(let i=0;i<7;i++)sticker(outer,hazard,s*3.335,.193,-.589-i*1.12,.52,.142,s*PI/2)}
const dock=group(world),dockMats=[mat(0x24515e),mat(0x843b2d),mat(0xc17f34),mat(0x314151),mat(0x526858)],cranePaint=mat(0xb84525,.21,.61),girder=mat(0x233943,.48,.64)
for(let i=-3;i<=3;i++){box(dock,paint,1.59+i*3.18,-.018,-3,.061,.008,7.03);box(dock,paint,i*3.18,-.018,.532,2.84,.01,.076)}
for(let i=0;i<31;i++){box(dock,paint,i*.585-9,-.017,1.572,.29,.009,.073);box(dock,paint,-4.4,-.019,-10+i*.69,.142,.008,.317)}
ao(dock,0,-.008,-2.85,5.15,11);for(let j=0;j<6;j++)ao(dock,0,-.009,-.118-j*1.069,4.16,2.55,.93)
for(let [x,z,h] of [[-13,-22,.55],[21,7,.64]]){
let f=group(dock,x,0,z);f.scale.setScalar(.823*h);f.rotation.y=.5
for(let s of [-1,1]){
for(let t of [-1,1]){beam(f,cranePaint,V(s*4.2,0,t*2),V(s*1.6,13,t*1.6),.526);beam(f,girder,V(s*1.6,13,t*1.6),V(-s*3.5,5,t*2),.15);beam(f,girder,V(-1,19,t*1.3),V(s*10,12,t*1.6),.087);beam(f,girder,V(-1,19,t*1.3),V(s*5,12,t*1.6),.067)}
box(f,cranePaint,1,12,s*1.55,26,.61,.47);box(f,cranePaint,-1,15,s*1.45,.47,8,.51)
for(let i=0;i<21;i++)beam(f,cranePaint,V(-11+i*1.17,12.29,s*1.51),V(-10.42+i*1.17,13.19,s*1.51),.086);box(f,cranePaint,1,13.21,s*1.53,26,.101,.17)
box(f,girder,7+s*.71,8,0,.054,8,.056)}
box(f,girder,7,4,0,2.63,.58,1.13);box(f,cream,-4.7,13,0,3.2,2,3.3);box(f,girder,-4.7,13.21,1.68,2.94,.67,.085)
}
for(let [x,z] of [[-9,-11],[11,3]]){cyl(dock,girder,x,4.55,z,.086,9.1,'y',12,.057)
box(dock,girder,x,9,z,1.93,.7,.21)
for(let t=0;t<6;t++)box(dock,plain(0xffe5a2),x-.77+t*.314,9,z+.111,.265,.54,.04)}
for(let i=0;i<14;i++){let x=3.55+(i%2)*.56,z=-6+i*.604;cyl(dock,charcoal,x,.37,z,.073,.75);for(let y of [.42,.62])cyl(dock,yellow,x,y,z,.076,.106)}
let yard=compact(dock);world.remove(dock);world.add(yard)

const bay=group(world),desk=new T.Scene(),dcam=new T.PerspectiveCamera(35,1,.012,28),turn=group(studio)
desk.environment=env;desk.environmentIntensity=1.14;desk.add(new T.HemisphereLight(0xfff8ee,0xe1c199,1.15));sun(desk,0xffe6cb,2.81,-4,7,3);sun(desk,0xb5deff,1,4,2,-3)
function kraft(base){return texture(512,512,c=>{rect(c,base,0,0,512,512)
for(let x=0;x<512;x+=4){rect(c,'#2915020c',x,0,1,512);rect(c,'#fee5bd09',x+1,0,1,512)}
for(let i=0;i<2200;i++)rect(c,i%2?'#3b1c0620':'#ffe4c22b',rnd()*512,rnd()*512,rnd()*4,1.3)
for(let j=0;j<4;j++){c.save();c.translate(256,256);c.rotate(j*PI/2);c.translate(-256,-256);let g=c.createLinearGradient(0,0,0,31);g.addColorStop(0,'#34140266');g.addColorStop(.12,'#fee6bb27');g.addColorStop(1,'#42250d00');rect(c,g,0,0,512,34);for(let i=0;i<91;i++)rect(c,'#65331225',rnd()*512,0,1+rnd()*2,rnd()*rnd()*33);c.restore()}
grain(c,512,512,.195)})}
const paperTones=['#bd8955','#9f704a','#c8a87b','#af7f52','#976440'].map(c=>mapped(kraft(c),0,.92)),caseTones=[sage,navy,black,wine,blue]
const packing=mat(0xd7b47e,.05,.76),strap=mat(0x2b2e2a,.24),cork=mapped(surface('#e2cda8','floor')),paperFill=mapped(surface('#a4865c','floor')),velvet=mapped(surface('#2a3332','leather'),.08,.91)
const stamps=[freight,texture(512,256,c=>{rect(c,'#e0b84e',0,0,512,256);txt(c,'CAUTION',256,72,83,'#161817');txt(c,'HANDLE WITH CARE',256,169,47,'#161817');grain(c,512,256)}),texture(512,256,c=>{rect(c,'#e0ddd1',0,0,512,256);rect(c,'#b13925',6,6,500,244);txt(c,'FRAGILE',256,81,96);txt(c,'↑    THIS SIDE UP   ↑',256,183,44)}),texture(512,256,c=>{rect(c,'#e5d8bd',0,0,512,256);txt(c,'TOKYO   /   12',256,51,55,'#17314a');for(let i=0;i<150;i++)rect(c,'#152539',30+rnd()*450,95,1+rnd()*5,118);grain(c,512,256,.33)}),label('B. P. L.','#251e18')]
const numbers=Array.from({length:80},(_,i)=>label('Nº '+pad(i+1),'#eee7cc','monospace',96,900,364))
function freightPack(b,detail=false){
let p=new T.Group(),{w,h,d,tone,kind}=b,a=kind==='case',u=kind==='wood',m=a?caseTones[tone]:u?(tone%2?wood:oak):paperTones[tone],edge=a?steel2:u?pine:packing,lids=[]
let y0=a?.79:.94
if(!detail)(a?soft:box)(p,m,0,h/2,0,w-.014,h-.006,d-.018,.028)
else{box(p,m,0,.019,0,w,.037,d)
for(let t of [-1,1]){box(p,m,t*(w-.028)/2,h*y0/2,0,.028,h*y0,d);box(p,m,0,h*y0/2,t*(d-.027)/2,w-.045,h*y0,.027)}
if(a||u){let f=group(p,0,h*y0,-d/2);lids.push([f,1,0]);soft(f,m,0,h*(1-y0)/2,d/2,w,h*(1-y0),d,.012);box(f,a?velvet:wood,0,-.002,d/2,w-.038,.012,d-.049)
if(a)for(let j=0;j<12;j++)soft(f,velvet,0,-.019,.058+j*(d-.119)/11,w-.066,.035,(d-.081)/12,.014)}
else for(let s of [-1,1]){
let f=group(p,s*w/2,h*y0,0);lids.push([f,s,2]);box(f,m,-s*w*.249,0,0,w*.496,.009,d)
let k=group(p,0,h*y0-.01,s*d/2);lids.push([k,-s,0]);box(k,paperTones[(tone+1)%5],0,0,-s*d*.168,w-.04,.009,d*.334)}
}
if(a||u){
for(let t of [-1,1]){
box(p,edge,t*(w/2-.032),h*y0*.5,d/2-.005,.053,h*y0,.032)
if(!detail){box(p,edge,0,h*.5+t*(h*.5-.023),d/2-.002,w,.046,.032);box(p,edge,t*(w*.5-.031),h-.012,0,.056,.026,d)
if(u)box(p,steel2,t*w*.272,h/2,0,.021,h+.002,d+.011)
else{box(p,steel2,0,h*.799,0,w+.001,.014,d+.019);soft(p,steel,t*w*.306,h*.781,d/2+.015,.057,.098,.025,.005);box(p,dark,t*w*.306,h*.751,d/2+.029,.029,.03,.006)}
for(let j of [-1,1])cyl(p,steel2,t*(w/2-.039),h*.5+j*(h*.5-.023),d/2+.021,.009,.015,'z',6)}
}
if(!detail){if(a)tube(p,dark,[[-.096,h*.53,d/2],[-.092,h*.44,d/2+.044],[.094,h*.44,d/2+.044],[.096,h*.53,d/2]],.013)
else for(let i=1;i<4;i++)box(p,tea,0,h*i/4,d/2-.008,w-.13,.005,.002)}
}else if(!detail){
box(p,packing,0,h-.001,0,.067,.006,d);for(let t of [-1,1]){box(p,packing,0,h-.074,t*(d/2-.006),.067,.138,.009);if(tone%2===0)box(p,strap,t*w*.328,h*.5,0,.013,h+.001,d+.001)}
box(p,tea,0,h+.001,0,.002,.002,d)
}
if(!detail){
if(!a&&!u){for(let s of [-1,1])box(p,packing,0,h*.5+s*(h*.5-.022),d*.5-.007,w-.008,.026,.006)
sticker(p,stamps[3],.11*w,h+.0025,-.22*d,.183,.09,.0,-PI/2)}
sticker(p,stamps[(b.num+tone)%5],(a?-.226:-.131)*w,h*(a?.331:.56),d/2+.019,Math.min(.234,w*.32),Math.min(.117,w*.16)).rotation.z=(tone-2)*.038
sticker(p,numbers[b.num-1],w*.258,h*.24,d/2+.023,.108,.048)
if(!u&&!a)sticker(p,stencil,w*.19,h*.803,d/2+.009,.175,.047)
}
return {p,lids}}
const packages=new Map()
function makePile(b){
let p=new T.Group();if(b.kind==='loose'){
let o=actual(b.items[0]);o.position.y=o.userData.dim[1]/2;o.rotation.y=0;p.add(o);if(b.cover)p.add(cloak(b))
}else{
if(!packages.has(b.num)){let k=compact(freightPack(b).p);packages.set(b.num,k)}p.add(packages.get(b.num).clone())}
ao(p,0,.002,0,b.w*1.44,b.d*1.4,.85);p.position.set(b.x,b.y,b.z);p.userData.pack=b;return p}
let facePile=[],tray=[],lidParts=[],bench,benchItems,hovered,outline=null,displayLot=0
function paintLot(l){
makeHarbor(l.port);scaleShell(l);if(displayLot===l.id)return
displayLot=l.id;doorPaint.color.setHex(shades[l.color]);scaleShell(l)
for(let [a,tex] of [[lotSticker,label(pad(l.id,3),'#f8ecd5','Arial',114,900,256)],[serialSticker,label('BPTU '+pad(l.id*100+14,6)+'  4','#fff4d8','monospace',60,900,512)],[seal.children[2],label(pad(l.id,3),'#1c2122','Arial',94,900,234)]]){
a.material.map.dispose();a.material.map=tex}
clearCache()
}
function clearCache(){for(let k of packages.values())k.traverse(o=>{if(o.geometry)o.geometry.dispose()});packages.clear();bay.clear();facePile=[]}
function stack(){for(let f of bay.children)for(let a of f.children)if(a.userData.original)a.geometry.dispose();bay.clear();facePile=[];let ls=current().pack.filter(b=>b.items.length||b.empty&&!b.checked),first=front()[0]?.row,offset=front()[0]?.front??(first||0)*1.15
for(let b of ls){if(b.row<first)continue;let p=makePile(b);bay.add(p);if(b.row===first)facePile.push(p)}
lamp.position.z=-.71-offset;fill.position.z=-1.56-offset;renderer.shadowMap.needsUpdate=true;dirty=true}
let partition=null,sliding=false
function makeBench(b){
partition=null;sliding=false
if(bench){bench.traverse(o=>{if(o.geometry&&o.geometry!==unit&&o.geometry!==flat)o.geometry.dispose()});desk.remove(bench,benchItems)}
let data=freightPack(b,true);bench=data.p;lidParts=data.lids;desk.add(bench);benchItems=group(desk);tray=[]
let {w,h,d}=b,n=b.items.length,zSpace=(d-.082)/n,r=rng(b.num*83)
let depths=b.items.map(it=>itemModel(it.kind).userData.dim[1])
let high=Math.max(...depths),base=Math.max(.029,h*(b.kind=='case'?.78:.92)-high-.009)
let m=b.kind=='case'?velvet:b.kind==='wood'?paperFill:cork
box(bench,m,0,base-.012,0,w-.047,.023,d-.043)
for(let i=0;i<n;i++){
let it=b.items[i],p=actual(it),[sx,sy,sz]=p.userData.dim,z=zSpace*(i-(n-1)/2)
let turnFlat=sy>sz&&sy<zSpace-.004
if(!turnFlat&&sy>sx&&sy<w-.066){p.rotation.z=PI/2;[sx,sy]=[sy,sx]}
if(turnFlat){p.rotation.x=-PI/2;[sy,sz]=[sz,sy]}
let lift=Math.max(base+.001,h*(b.kind=='case'?.765:.907)-sy-.016)
if(lift>base+.008)soft(bench,m,0,(base+lift)*.5,z,w-.061,lift-base,zSpace-.019,.01)
p.position.set(0,lift+sy/2,z);p.userData.uid=it.uid;p.userData.rest=p.position.y;p.userData.home=p.quaternion.toArray();tray.push(p);benchItems.add(p);let dims=duplicates(p,it,sy,sx,sz,z,w,zSpace);if(dims)[sx,sz]=dims;ao(bench,0,lift+.0017,z,sx*1.49,sz*1.59)
for(let s of [-1,1]){
let gap=(w-.084-sx)*.5;if(gap>.018){let hh=Math.max(.013,lift-base+sy*.51)
soft(bench,m,s*((w-.065+sx)*.25),base+hh/2,z,gap,hh,zSpace-.01,.011)
if(b.kind!=='case')for(let j=0;j<48;j++){let chip=box(bench,j%2?cork:packing,s*(sx*.5+.026+r()*(gap-.007)),base+hh+r()*.012,z+(r()-.5)*(zSpace-.052),.012+r()*.034,.007,.016);chip.rotation.set(r()*.63,r()*PI,r()*.53)}}
if((zSpace-sz)>.05)soft(bench,m,0,(lift+base+sy*.47)*.5,z+s*(zSpace+sz)*.25,sx+.016,lift-base+sy*.47,(zSpace-sz)*.5-.019,.007)}
}
if(b.secret){
partition=group(bench,0,b.h*.777,0)
soft(partition,navy,0,0,0,w-.057,.013,d-.058,.006)
for(let a of sides){
box(partition,brass,a*(w/2-.046),.009,0,.009,.006,d-.083)
box(partition,brass,0,.009,a*(d/2-.046),w-.083,.006,.009)
for(let t of sides)cyl(partition,steel,a*(w/2-.047),.014,t*(d/2-.047),.007,.007)}
cyl(partition,black,0,.007,0,.045,.005)
ring(partition,gold,0,.016,0,.035,.006,'y')
soft(partition,brass,0,.014,-.035,.035,.014,.019,.005)
for(let i=0;i<3;i++)for(let a of sides)pipe(partition,ivory,[a*.018,.012,.052+i*.009],[0,.012,.061+i*.009],.0019)
}
bench.rotation.y=benchItems.rotation.y=.11
deskFit(b);dirty=true}
function deskFit(b){dcam.aspect=W/H;let R=Math.max(b.d*1.86,b.w*(portrait?1.29:1.65)/(W/H),b.h*1.31,.454);dcam.position.set(0,b.h+R*1.71,R*1.07);dcam.lookAt(0,b.h*.85,-.064);dcam.updateProjectionMatrix();dcam.updateMatrixWorld()}
const lightPad=new T.PointLight(0xffffff,0,1.35,2);desk.add(lightPad)
function animateLid(t){
if(slot&&tray.length&&slot.items.length===1){
let b=slot,p=tray[0],it=b.items[0],tier=tierOf(it),r=Math.max(b.d,b.w,.363),s=b.secret?0:smooth((t-.49)/.51)
if(partition&&sliding){let u=smooth(t/.691);partition.position.y=b.h*.777+r*.28*Math.sin(u*PI);partition.position.x=u*r*1.7;partition.rotation.z=u*1.211;partition.visible=u<.987}
let tilt=.08*Math.sin(s*PI),base=p.userData.rest
let rise=Math.max(.025,b.h*.92-base)+Math.min(.172,r*.24)
p.position.y=base+s*rise+tilt*r;p.position.z=r*.175*s
p.quaternion.fromArray(p.userData.home);if(s>0)p.quaternion.slerp(Q(-.68,-.26,.048),s)
lightPad.position.set(-r*.16,b.h+.124,r*.043)
lightPad.color.set(gradeInk[tier]);lightPad.intensity=r*r*(tier+1)*.175*Math.sin(s*PI)
}
for(let [p,s,i] of lidParts)p.rotation[['x','y','z'][i]]=-s*(i===0&&lidParts.length===1?1.92:2.22)*(sliding?1:smooth(t*1.52))}
function doorsAt(t){let a=smooth((t-.04)/.119);seal.rotation.z=.16-3*a;seal.position.y=2.02-a*a*2.9;seal.visible=a<.99
handles.forEach(([h,s])=>h.rotation.z=-s*smooth((t-.05)/.176)*1.2)
doors[0].rotation.y=-2.15*smooth((t-.204)/.497);doors[1].rotation.y=2.15*smooth((t-.14)/.51);dirty=true;renderer.shadowMap.needsUpdate=true}

