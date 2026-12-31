
// Crown, girdle and pavilion with individually angled facets. +Z is the table.
const brilliant06=finish06(0xffffff,.361,.137,.66)
brilliant06.vertexColors=true;brilliant06.flatShading=true;brilliant06.envMapIntensity=1.52
brilliant06.ior=2.41;brilliant06.iridescence=.237
const nacre06=new T.MeshPhysicalMaterial({color:0xf7e8d2,metalness:.172,roughness:.247,clearcoat:.624,iridescence:.39,iridescenceIOR:1.43})
const jewels06=[
[0xf7ffff,0x7088ab,0xf6fbff,0x8594cc,0xb3dfff,0xfbf4ed,0x536578,0xe9d9f2],
[0x002c25,0x005638,0x0cbf88,0x22f3ba,0x007445,0x003c3a,0x60ffcd,0x0b7c69],
[0x080e42,0x313bb1,0x1a50a8,0x253ede,0x658fff,0x0b1d74,0x869afd,0x193097],
[0x640317,0x90143e,0xb90024,0xe31339,0xff8e87,0x980020,0xd71949,0x8f113a],
[0x031e27,0x083341,0x0d879e,0x162858,0x47e7d4,0x0f2888,0x00b4d1,0x093d62]]
const cuts06=new Map()
function facet06(p,col,shape,x,y,z,a,b=a,d=a){
let id=[col,shape].join('.')
if(!cuts06.has(id)){
let step=shape==='step',n=step?8:shape==='pear'?24:16,pos=[],cols=[]
let chain=(r,z,shift=0)=>Array.from({length:n},(_,j)=>{
let q=(j+shift)*TAU/n,X=Math.sin(q),Y=Math.cos(q)
if(step){[X,Y]=[[.69,1],[1,.69],[1,-.69],[.69,-1],[-.69,-1],[-1,-.69],[-1,.69],[-.69,1]][j]}
if(shape==='pear')X*=.846-.431*Y
if(shape==='leaf')X*=Math.abs(Math.sin(q))**.55
return[X*r,Y*r,z]})
let bands=step?[[.017,-.69],[.587,-.398],[.832,-.186],[.993,-.058],[1,0],[.981,.071],[.849,.189],[.686,.279]]:
[[.007,-.824],[.386,-.52,.5],[.842,-.153],[1,-.042,.5],[1,.022,.5],[.811,.198],[.571,.327,.5]]
let f=bands.map(s=>chain(...s))
let tri=(u,v,w,k)=>{pos.push(...u,...v,...w);let c=new T.Color(jewels06[col][k%8]);for(let i=0;i<3;i++)cols.push(...c.toArray())}
for(let k=1;k<f.length;k++)for(let j=0;j<n;j++){
let i=(j+1)%n,a=f[k-1],b=f[k],m=(j*5+k*3+Math.floor(j/3))%8
tri(a[j],b[j],b[i],m);tri(a[j],b[i],a[i],step?m:m+3)}
let b0=f.at(-1)
for(let j=0;j<n;j++)tri([0,0,b0[0][2]+(step?.011:.119)],b0[j],b0[(j+1)%n],(j*5+Math.floor(j/2))%8)
let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(cols,3));g.computeVertexNormals();cuts06.set(id,g)}
let o=mesh(p,cuts06.get(id),brilliant06,x,y,z);o.scale.set(a,b,d);return o}
function bead06(p,m,x,y,z,r){let f=mesh(p,pebbles,m,x,y,z);f.scale.setScalar(r);return f}
function chain06(p,metal,n,fn,rad){
for(let k=0;k<n;k++){
let q=fn(k/n),b=fn((k+1)/n),v=V(...b).sub(V(...q)),h=group(p,...q)
h.quaternion.setFromUnitVectors(V(1,0,0),v.clone().normalize())
let a=mesh(h,new T.TorusGeometry(rad,.216*rad,6,18),metal,0,0,0)
a.rotation.x=k%2?.94:-.38;a.scale.x=Math.max(1,v.length()/(1.635*rad))}}
function precious06(i){
let p=base(),r=gold,w=platinum06,n=loop06,both=twice06
if(i===71){
for(let a of [-.019,0,.019])ring(p,a?aurum06:bronze06,0,0,a,.258,a?.02:.028)
both(s=>{curve06(p,aurum06,18,u=>[s*(.24-.169*u),.086+.223*u,.007],.019)
n(8,k=>{let a=.417+k*.118;let t=group(p,s*.267*Math.cos(a),.267*Math.sin(a),0);t.rotation.z=-s*(PI/2-a);facet06(t,0,'round',0,.017,.022,.014,.015,.014)})
for(let d of sides){pipe(p,aurum06,[s*.042,.255,d*.026],[s*.114,.37,d*.132],.009);bead06(p,w,s*.114,.377,d*.132,.012)}})
let q=group(p,0,.355,0);q.rotation.x=-PI*.5
facet06(q,1,'step',0,0,0,.128,.144,.145)
n(28,(k,t)=>facet06(q,0,'round',.167*Math.cos(t),.181*Math.sin(t),.006,.016))
ring(q,w,0,0,-.006,.168,.012).scale.y=1.078
}
if(i===198){facet06(p,0,'pear',0,0,0,.421,.523,.53)}
if(i===199){
let f=t=>[Math.sin(t)*.446,.498*Math.cos(t),.037*Math.cos(t*2)]
n(44,(k,a)=>{let t=group(p,...f(a)),size=.029+.008*(1-Math.cos(a));blob(t,nacre06,0,0,0,size,size*.989,size);bead06(t,aurum06,.033*Math.cos(a),-.036*Math.sin(a),0,.007)})
ring(p,aurum06,0,-.536,.04,.031,.006)
ring(p,aurum06,0,-.64,.04,.084,.009)
facet06(p,1,'round',0,-.64,.046,.078)
n(16,(k,a)=>facet06(p,0,'round',.091*Math.sin(a),-.64+.091*Math.cos(a),.046,.009))}
if(i===200||i===222){
let royal=i===222,s=royal?w:aurum06,Y=royal?.376:.307,X=royal?.269:.263
let pt=t=>[X*Math.sin(t)*(royal?.846-.431*Math.cos(t):1),Y*Math.cos(t),0]
facet06(p,royal?4:2,royal?'pear':'round',0,0,0,X,Y,.276)
sweep06(p,s,Array.from({length:40},(_,k)=>pt(TAU*k/40)),.023,true)
for(let layer=1;layer<=(royal?2:1);layer++){
let count=royal?38:31
n(count,(k,a)=>{let [x,y]=pt(a);x+=.048*layer*Math.sin(a);y+=.048*layer*Math.cos(a)
bead06(p,s,x,y,0,.032);facet06(p,0,'round',x,y,.025,.026)})}
for(let a of [.54,2.38,3.88,5.76]){
let [x,y]=pt(a);pipe(p,s,[x,y,0],[x*.85,y*.85,.068],.011);bead06(p,s,x*.85,y*.85,.069,.017)}
let y=Y+(royal?.141:.087)
ring(p,s,0,y,0,.069,.015)
if(royal){
n(7,k=>facet06(p,0,'round',.039*Math.sin(k),y-.042+.014*k,.072,.012))
both(t=>{curve06(p,s,24,u=>[t*(.29+.071*Math.sin(u*PI)),.342-.671*u,.016],.012)
n(7,k=>{let a=group(p,t*(.282+.063*Math.sin(k*PI/6)),.322-.106*k,.023);a.rotation.z=t*.666;facet06(a,0,'leaf',0,0,.012,.032,.062,.034)})})
ring(p,w,0,-.498,0,.03,.008);blob(p,nacre06,0,-.589,0,.046,.077,.052)}
both(t=>chain06(p,s,14,u=>[t*(.012+.407*u),y+.057+.431*u,-.032],.029))}
if(i===201){
for(let y of [0,.047,.137,.166])ring(p,aurum06,0,y,0,.454,.014,'y')
n(12,(j,a)=>{let q=group(p,0,0,0);q.rotation.y=a
let h=j%2?.435:.561
facet06(q,j%3?3:2,'round',0,.093,.454,.051,.052,.067)
for(let s of sides){
sweep06(q,aurum06,[[s*.117,.161,.44],[s*.084,.217,.442],[s*.033,h-.149,.424],[0,h-.037,.406]],.014)
n(5,k=>facet06(q,0,'round',s*(.107-.018*k),.174+(h-.224)*k/5,.453-.008*k,.013))}
facet06(q,j%2?1:3,'pear',0,h-.074,.419,.047,.071,.049)
bead06(q,nacre06,0,h+.013,.401,.02)
ring(q,aurum06,0,.24,.423,.046,.01)})
n(64,(j,a)=>{let q=group(p);q.rotation.y=a;facet06(q,0,'round',0,.022,.466,.019)})}
if(i===202||i===204){
both(t=>{let q=group(p,t*.256,0,0)
if(i===202){
soft(q,w,0,.108,0,.315,.284,.074,.032)
soft(q,blued06,0,.108,.043,.282,.252,.029,.013)
facet06(q,2,'step',0,.108,.064,.099,.085,.071)
for(let t of sides)for(let s of sides)facet06(q,0,'round',t*.117,.108+s*.103,.068,.016)
cyl(q,w,0,.108,-.103,.029,.167,'z');cyl(q,w,0,.108,-.192,.043,.23,'y')}
else{
ring(q,aurum06,0,.208,0,.077,.014);facet06(q,0,'round',0,.205,.008,.064)
cyl(q,aurum06,0,.215,-.086,.008,.171,'z')
chain06(q,aurum06,4,u=>[0,.114-u*.126,0],.023)
facet06(q,1,'pear',0,-.138,0,.11,.155,.134)
n(20,(k,a)=>{let x=.127*Math.sin(a)*(.89-.435*Math.cos(a)),y=-.138+.173*Math.cos(a)
bead06(q,aurum06,x,y,0,.02);facet06(q,0,'round',x,y,.013,.016)})
blob(q,nacre06,0,-.357,0,.046,.056,.046)}})}
return p}
for(let i of [71,198,199,200,201,202,204,222])goods[i][5]=()=>precious06(i)

function hide06(color,shine=.46,seed=87){
let pr=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
let tex=texture(512,512,(c,w,h)=>{rect(c,'#b5b5b5',0,0,w,h);for(let j=0;j<13542;j++){let x=pr()*w,y=pr()*h;c.save();c.translate(x,y);c.rotate(pr()*3.14);c.scale(1,.42+.53*pr());circle(c,0,0,1+pr()*3.69,pr()>.546?'#00000068':'#ffffff82');c.restore()}})
tex.colorSpace=T.NoColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping
return new T.MeshPhysicalMaterial({color,metalness:.053,roughness:shine,clearcoat:shine<.317?.53:.08,clearcoatRoughness:shine,side:T.DoubleSide,bumpMap:tex,bumpScale:.0038})}
const hides06=[hide06(0x822336,.394),hide06(0x1d1716,.504,610),hide06(0x161824,.238,182),hide06(0x994428,.417,452),hide06(0x53301f,.482,667)]
function leatherGoods06(i){
let p=base(),n=loop06,both=twice06,m=hides06[[78,79,206,207,208].indexOf(i)],pin=i===206?platinum06:aurum06
let seam=(root,pts,size=.002,count=50)=>{
let c=new T.CatmullRomCurve3(pts.map(a=>V(...a)))
n(count,k=>pipe(root,thread,c.getPoint(k/count).toArray(),c.getPoint((k+.547)/count).toArray(),size))}
if(i===79){
soft(p,m,0,0,0,.789,.483,.096,.042)
for(let t of sides){
let q=group(p);q.rotation.y=t>0?0:PI;soft(q,hides06[0],0,0,.047,.784,.478,.033,.016)
for(let s of sides){seam(q,[[-.369,.217*s,.066],[0,.217*s,.066],[.369,.217*s,.066]],.0018,43);seam(q,[[.368*s,-.201,.066],[.368*s,0,.066],[.368*s,.201,.066]],.0018,21)}}
soft(p,m,.291,-.031,.076,.229,.116,.048,.02);cyl(p,pin,.241,-.031,.104,.035,.012,'z')
for(let k=0;k<3;k++)soft(p,[wine,blued06,steel][k],.096,.237,-.021+.016*k,.447,.02+.008*k,.012,.004)
titlePlate(p,'ATELIER',-.237,-.158,.071,.181,.037,'#e4bc75')
return p}
if(i===206){
let a=soft(p,m,0,0,0,1,.646,.204,.055)
for(let t of sides){let q=group(p);q.rotation.y=t>0?0:PI
for(let s of sides){seam(q,[[-.431,s*.273,.105],[0,s*.273,.105],[.431,s*.273,.105]],.0016,54);seam(q,[[.45*s,-.255,.105],[.45*s,0,.105],[.45*s,.255,.105]],.0017,33)}
soft(q,black,0,.19,.11,.946,.195,.035,.017);seam(q,[[-.445,.123,.129],[0,.112,.129],[.445,.123,.129]],.002,59)}
both(t=>{let x=t*.329
soft(p,pin,x,.084,.141,.109,.131,.021,.01);soft(p,trim06,x,.103,.156,.077,.051,.015,.006)
n(3,j=>cyl(p,chrome06,x-.022+j*.022,.098,.159,.013,.017,'x',12))
for(let s of sides)soft(p,pin,x,s*.326,0,.097,.021,.076,.01)
soft(p,chrome06,.495*t,0,0,.032,.582,.039,.01)
ring(p,pin,t*.153,.342,0,.039,.008)
})
sweep06(p,m,[[-.155,.373,0],[-.138,.437,0],[0,.46,0],[.138,.437,0],[.155,.373,0]],.026)
titlePlate(p,'BERLIN',0,.205,.134,.172,.031)
return p}
if(i===208){
let sh=(u,v)=>{let a=TAU*u,x=(v-.5)*1.152,edge=Math.abs(2*v-1)**9
let q=(1-.218*edge)*(1+.033*Math.cos(7*a+2*v)+.019*Math.sin(19*v+1.2*a))
return [x,(.284*Math.cos(a)+.031*Math.cos(2*a))*q-.053,.304*q*Math.sin(a)]}
skinMesh(p,m,52,50,sh)
for(let t of sides){
let side=t>0?1:0
skinMesh(p,m,48,13,(u,v)=>{let [x,y,z]=sh(u,side);return [x+.019*t*v,y*(1-v)-.037*v,z*(1-v)]})
curve06(p,hides06[1],36,u=>sh(u,side),.012)
for(let s of sides){
let strap=(u,v)=>{let a=lerp(.55,2.74,u)*t,[x,y,z]=sh((a+TAU)%TAU,.5+.206*s+(v-.5)*.062)
return [x,y*1.027,z*1.03]}
skinMesh(p,hides06[1],28,4,strap)
for(let u of [.07,.93])seam(p,Array.from({length:13},(_,j)=>{let a=strap(j/12,u);a[2]*=1.014;return a}),.0016,38)
ring(p,pin,t*.236,.239,s*.179,.045,.008)}
sweep06(p,hides06[1],[[-.235,.24,.18*t],[-.18,.424,.19*t],[0,.486,.184*t],[.18,.424,.19*t],[.235,.24,.18*t]],.026)
curve06(p,pin,20,u=>{let q=sh(t*.006,u);q[1]+=.009;return q},.005)
}
n(38,k=>{let c=sh(0,(k+1)/40);box(p,pin,c[0],c[1]+.011,0,.011,.008,.021)})
soft(p,calf06,0,-.034,.317,.23,.105,.027,.013);titlePlate(p,'CARRYALL',0,-.034,.332,.176,.03)
return p}
let saddle=i===207
let shell=(u,v,t)=>{let X=2*u-1,wx=(saddle?.492:.452)+v*(saddle?-.031:-.081),Y=saddle?-.388+.19*Math.pow(Math.abs(X),3):-.297
return[X*wx,lerp(Y,.311+.016*X*X,v),t*((saddle?.131:.183)+Math.sin(v*PI)*.043-.043*X*X-.021*Math.cos(6*v+3*X)*X**8)]}
for(let t of sides){
skinMesh(p,m,41,17,(u,v)=>shell(u,v,t))
skinMesh(p,m,11,18,(u,v)=>shell((t+1)*.5,v,u*2-1))
curve06(p,m,24,u=>shell(u,0,t),.014)
let pts=[...Array.from({length:11},(_,k)=>shell(.019,1-k*.098,t)),...Array.from({length:24},(_,k)=>shell(.021+.958*k/23,.02,t)),...Array.from({length:12},(_,k)=>shell(.981,k/11,t))]
seam(p,pts.map(([x,y,z])=>[x,y,z+.007*t]),.0016,124)
curve06(p,hides06[1],24,u=>shell(u,1,t),.012)
let x=saddle?.438:.231
ring(p,pin,t*x,.326,.005,.048,.009)
if(!saddle){let z=.129*t
sweep06(p,m,[[-x,.277,z],[-x,.437,z],[-.132,.571,z],[.128,.571,z],[x,.437,z],[x,.277,z]],.026)
for(let u of sides)soft(p,pin,x*u,.283,z,.068,.089,.052,.009)
}}
for(let y of [0,1])skinMesh(p,y?carbon06:m,25,5,(u,v)=>shell(u,y,v*2-1))
let flap=(u,v)=>{let x=(2*u-1)*.441
return[x,lerp(saddle?-.128+.185*Math.abs(x/.442)**3:.064,.327,v),(saddle?.191:.233)-.022*v-.043*x*x]}
skinMesh(p,m,30,11,flap)
curve06(p,hides06[1],30,u=>flap(u,0),.009)
seam(p,Array.from({length:26},(_,k)=>{let v=flap(k/25,.035);v[2]+=.003;return v}),.0017,63)
if(saddle){
sweep06(p,m,[[-.451,.36,0],[-.581,.813,-.13],[-.26,.974,-.114],[.343,.636,-.14],[.457,.328,.003]],.023)
soft(p,hides06[1],0,-.083,.208,.108,.296,.019,.009);ring(p,pin,0,-.127,.228,.079,.012)
cyl(p,pin,0,-.127,.226,.023,.051,'z')
}else{soft(p,pin,0,.059,.245,.136,.086,.018,.006);soft(p,bronze06,0,.058,.26,.056,.019,.019,.007)
titlePlate(p,'R I V I È R E',0,.139,.238,.217,.037)
for(let s of sides)for(let t of sides)cyl(p,aurum06,s*.354,-.313,t*.136,.021,.025)}
return p}
for(let i of [78,79,206,207,208])goods[i][5]=()=>leatherGoods06(i)

