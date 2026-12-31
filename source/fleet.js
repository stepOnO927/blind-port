// Model workshop. Local +Z faces the viewer. Scene scale is applied only once in itemModel.
const enamel=c=>new T.MeshPhysicalMaterial({color:c,metalness:.29,roughness:.21,clearcoat:.95,clearcoatRoughness:.12})
const cardinal=enamel(0xb41515),lagoon=enamel(0x097b82),sand=enamel(0xd3bf95),mustard=enamel(0xe49c17),chalk=enamel(0xefe6d5),copper=mat(0xc17a4a,.79,.29),oxblood=mat(0x633122,.12,.51),teal=mat(0x14545c,.13,.43),windowMat=mat(0x152b38,.56,.115),headlight=mat(0xeeece2,.32,.17,{emissive:0xffcf85,emissiveIntensity:.56}),tail=mat(0xce0f07,.28,.21,{emissive:0xb00600,emissiveIntensity:.33})
const sides=[-1,1],base=()=>new T.Group(),ballGeo=new T.SphereGeometry(1,32,20)
function blob(p,m,x,y,z,a,b,d){let o=mesh(p,ballGeo,m,x,y,z);o.scale.set(a,b,d);return o}
function pipe(p,m,a,b,w){let v=V(...a),u=V(...b),l=u.distanceTo(v);if(l<.0001)return
let f=cyl(p,m,...v.clone().lerp(u,.5).toArray(),w,l,'y',14);f.quaternion.setFromUnitVectors(V(0,1,0),u.sub(v).normalize());return f}
function hoop(p,m,x,y,z,r,w){let o=ring(p,m,x,y,z,r,w);o.rotation.y=PI/2;return o}
function lathe(p,m,pts,x=0,y=0,z=0){let g=new T.LatheGeometry(pts.map(v=>new T.Vector2(...v)),64);return mesh(p,g,m,x,y,z)}
function titlePlate(p,s,x,y,z,w,h,col='#f5e3bb',rot=0){return sticker(p,label(s,col,'Arial',Math.min(105,773/s.length),800),x,y,z,w,h,rot)}
function facePoly(p,m,vs){
let g=new T.BufferGeometry().setFromPoints(vs.map(a=>V(...a))),idx=[]
for(let i=1;i<vs.length-1;i++)idx.push(0,i,i+1)
g.setIndex(idx);g.computeVertexNormals();let a=m.clone();a.side=T.DoubleSide;return mesh(p,g,a)}
function loft(p,m,rows){let v=[],tri=[],N=14
for(let [z,x,y,t] of rows){let h=t-y;for(let [k,b] of [[0,0],[.8,0],[.95,.062],[1,.25],[1,.72],[.948,.924],[.7,.985],[0,1],[-.7,.985],[-.948,.924],[-1,.72],[-1,.25],[-.95,.062],[-.8,0]])v.push(k*x,y+b*h,z)}
for(let i=1;i<rows.length;i++)for(let j=0;j<N;j++){let a=N*(i-1)+j,b=N*(i-1)+(j+1)%N;tri.push(a,b,b+N,a,b+N,a+N)}
let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(tri);g.computeVertexNormals();mesh(p,g,m)
for(let i of [0,rows.length-1])facePoly(p,m,Array.from({length:N},(_,j)=>v.slice(3*(N*i+j),3*(N*i+j)+3)))}
function boltedWheel(p,x,y,z,r,width,spokes=7,bike=false){
let k=group(p,x,y,z);k.scale.setScalar(r)
let h=width/r
if(bike){hoop(k,rubber,0,0,0,.85,.148).scale.z=h/.296;hoop(k,steel,0,0,0,.72,.038);hoop(k,black,0,0,0,.685,.018)}
else{cyl(k,rubber,0,0,0,.985,h*.73,'x',64);for(let t of sides){hoop(k,rubber,t*h*.36,0,0,.869,.121);hoop(k,dark,t*h*.46,0,0,.811,.009)}
for(let n=0;n<44;n++){let a=n*TAU/44;let part=group(k);part.rotation.x=a;box(part,dark,0,.982,0,h*.687,.023,.055).rotation.y=.32}}
for(let s of sides){
let f=group(k,s*h*.502,0,0);f.rotation.y=PI/2*s
if(!bike){cyl(f,inkBlack,0,0,0,.713,.028,'z');cyl(f,nickel,0,0,.022,.54,.014,'z');ring(f,chrome,0,0,.047,.681,.042);ring(f,alum,0,0,.051,.612,.016)
soft(f,cardinal,.422,0,.039,.11,.357,.066,.03)}
for(let j=0;j<spokes;j++){let t=j*TAU/spokes
if(bike)pipe(f,steel,[.135*Math.sin(t-.34),.135*Math.cos(t-.34),.025],[.715*Math.sin(t),.715*Math.cos(t),-h*.48],.008)
else for(let a of sides){let g=group(f);g.rotation.z=t;box(g,alum,.059*a,.372,.074,.065,.579,.049).rotation.z=-a*.236}}
cyl(f,steel,0,0,.084,.179,.059,'z');cyl(f,black,0,0,.117,.101,.026,'z');cyl(f,brass,0,0,.137,.059,.021,'z')
for(let n=0;n<5;n++)cyl(f,chrome,.135*Math.sin(n*TAU/5),.135*Math.cos(n*TAU/5),.123,.021,.026,'z',6)}}
function coupe(){let p=base(),m=cardinal
loft(p,m,[[-2.19,.745,.318,.784],[-2.125,.886,.263,.898],[-1.6,.943,.249,.944],[-1.23,.935,.243,.946],[-.82,.886,.22,.869],[.26,.878,.22,.859],[.94,.905,.21,.829],[1.33,.925,.198,.797],[1.77,.906,.192,.724],[2.071,.817,.189,.601],[2.147,.681,.214,.527]])
loft(p,windowMat,[[-1.633,.721,.806,.948],[-.737,.658,.833,1.322],[-.477,.661,.811,1.363],[.201,.65,.817,1.34],[.944,.783,.794,.835]])
loft(p,m,[[-.871,.604,1.245,1.316],[-.58,.652,1.292,1.387],[.165,.658,1.297,1.385],[.282,.636,1.288,1.326]])
for(let s of sides){
for(let z of [-1.361,1.354]){
boltedWheel(p,.838*s,.353,z,.352,.254,6)
let path=[];for(let j=0;j<=18;j++){let a=-.254+j*3.65/18;path.push([s*.927,.35+.387*Math.sin(a),z+.399*Math.cos(a)])}
tube(p,m,path,.035)}
tube(p,m,[[s*.831,.851,-1.74],[s*.67,1.21,-.959],[s*.624,1.334,-.763],[s*.629,1.334,.203],[s*.784,.823,.948]],.033)
pipe(p,black,[s*.705,.83,-.56],[s*.643,1.351,-.448],.034)
tube(p,black,[[s*.9,.802,-1.56],[s*.876,.779,-.731],[s*.885,.797,.617],[s*.848,.766,1.22]],.01)
tube(p,rubber,[[s*.887,.831,-.664],[s*.894,.584,-.683],[s*.892,.311,-.514],[s*.894,.284,.662],[s*.906,.801,.794]],.009)
soft(p,black,s*.891,.247,0,.076,.078,1.95)
soft(p,chrome,s*.895,.718,-.531,.018,.038,.158)
pipe(p,m,[s*.827,.837,.64],[s*.984,.928,.577],.025);blob(p,m,s*.976,.933,.569,.107,.059,.092);blob(p,steel,s*.976,.933,.505,.088,.04,.043)
let a=group(p,s*.59,.597,2.007);a.rotation.set(-.48,s*.29,0,'YXZ')
soft(a,black,0,0,0,.364,.128,.081,.036);soft(a,steel,0,.004,.044,.314,.09,.016,.007);box(a,mustard,s*.16,0,.049,.039,.068,.017)
for(let i=0;i<3;i++){let x=s*(i*.095-.115);cyl(a,black,x,0,.052,.044,.013,'z');cyl(a,headlight,x,0,.058,.034,.016,'z');ring(a,chrome,x,0,.064,.034,.003)}
tube(p,oxblood,[[s*.382,.572,2.135],[s*.565,.758,1.715],[s*.598,.812,1.325],[s*.663,.842,.952]],.006)
pipe(p,rubber,[s*.261,.857,.904],[s*.565,.873,.887],.01);pipe(p,black,[s*.261,.857,.904],[s*.113,.886,.867],.012)
for(let j=0;j<3;j++)box(p,alum,s*.555,.313+j*.038,2.118,.213,.006,.013)
soft(p,ivory,s*.729,.376,2.083,.068,.044,.041,.019)
soft(p,inkBlack,s*.555,.687,-2.16,.47,.17,.081,.043)
for(let i of [-1,1]){cyl(p,tail,s*(.551+i*.1),.688,-2.21,.072,.031,'z');ring(p,chrome,s*(.551+i*.1),.688,-2.23,.058,.006)}
cyl(p,chrome,s*.612,.256,-2.166,.064,.123,'z');cyl(p,rubber,s*.612,.256,-2.229,.049,.016,'z')
soft(p,black,s*.552,.355,2.067,.269,.134,.099,.033)
soft(p,m,s*.551,.966,-1.885,.06,.165,.159)
for(let j=0;j<5;j++)box(p,nickel,s*.473,.853,1+j*.041,.194,.009,.014).rotation.x=.17
}
soft(p,m,0,1.055,-1.956,1.771,.064,.264,.03);soft(p,rubber,0,.343,2.124,.79,.152,.09,.028)
for(let j=-8;j<=8;j++)box(p,nickel,j*.043,.343,2.17,.008,.098,.009)
soft(p,black,0,.193,2.025,1.568,.047,.292,.023)
soft(p,ivory,0,.553,-2.193,.397,.133,.021,.01);titlePlate(p,'BP  •  027',0,.55,-2.206,.356,.101,'#212b2e',PI)
soft(p,brass,0,.558,2.125,.069,.043,.024);box(p,black,0,.202,-.074,1.42,.091,3.948)
return p}
function van(){let p=base()
soft(p,lagoon,0,.701,0,1.831,.981,4.178,.172);soft(p,chalk,0,1.536,-.017,1.779,1.044,4.076,.177)
soft(p,ivory,0,2.018,0,1.861,.152,4.085,.071)
for(let s of sides){
for(let z of [-1.285,1.347]){spokeWheel06(p,.853*s,.351,z,.354,.253,0,s);curve06(p,lagoon,21,u=>[s*.939,.351+.392*Math.sin(PI*u),z+.407*Math.cos(PI*u)],.035)}
for(let k=0;k<7;k++)box(p,trim06,s*.924,.634+k*.043,-1.634,.011,.018,.416)
pipe(p,trim06,[s*.13,1.242,2.069],[s*.495,1.503,2.067],.011)
pipe(p,carbon06,[s*.252,1.449,2.071],[s*.693,1.575,2.066],.014)
sweep06(p,chrome06,[[s*.868,1.12,2.031],[s*.539,1.052,2.091],[s*.122,.739,2.101],[0,.689,2.102]],.021)
if(s===1){cyl(p,chrome06,0,.961,2.105,.152,.063,'z');cyl(p,lagoon,0,.961,2.144,.127,.023,'z');ring(p,ivory,0,.962,2.162,.089,.014)}
for(let z of [-1.83,.467,1.811])box(p,trim06,s*.918,.813,z,.012,.601,.011)
soft(p,windowMat,.398*s,1.568,2.018,.771,.65,.038,.018)
for(let j=0;j<4;j++){let z=-1.45+j*.969;soft(p,windowMat,s*.887,1.576,z,.066,.651,.846,.032);box(p,chrome,s*.923,1.577,z,.014,.674,.015)}
box(p,chrome,s*.919,1.114,0,.015,.02,3.927)
soft(p,black,s*.55,1.56,-2.038,.536,.554,.03,.014)
cyl(p,steel,s*.656,.762,2.09,.144,.05,'z');cyl(p,headlight,s*.656,.762,2.124,.113,.048,'z')
cyl(p,orange,s*.654,1.013,2.09,.069,.05,'z');soft(p,tail,s*.736,.708,-2.088,.116,.393,.036)
pipe(p,chrome,[s*.87,1.339,1.72],[s*1.031,1.527,1.665],.014);soft(p,chrome,s*1.031,1.56,1.659,.114,.196,.066)
for(let z of [-1.36,.93])soft(p,chrome,s*.934,1.013,z,.039,.055,.21)
box(p,black,s*.738,2.154,0,.038,.122,2.881)}
for(let i=-5;i<=5;i++)box(p,oak,0,2.144,i*.272,1.53,.058,.184)
for(let i=0;i<6;i++)box(p,black,0,.571+i*.061,2.093,.746,.032,.022)
for(let s of sides)soft(p,chrome,0,.376,s*2.097,1.891,.143,.129,.058)
ring(p,chrome,0,.979,2.107,.109,.018);titlePlate(p,'V',0,.973,2.119,.466,.173);verso(p,'WEST COAST',-2.099,.78,.168,.838)
return p}
function cycle(motor=true){
let p=base(),m=motor?mustard:lagoon
for(let t of [-1,1]){
let z=t*.682;boltedWheel(p,0,.343,z,.342,motor?.131:.037,motor?26:24,true)
if(motor){let path=[];for(let i=-4;i<=5;i++){let a=i*.164;path.push([0,.343+.371*Math.cos(a),z+.371*Math.sin(a)])}
tube(p,m,path,.04);cyl(p,steel,0,.343,z,.134,.118,'x');for(let s of sides){hoop(p,nickel,s*.062,.343,z,.105,.009);for(let a=0;a<14;a++)cyl(p,black,s*.065,.343+.109*Math.cos(a*.449),z+.109*Math.sin(a*.449),.007,.006,'x',6)}}
}
for(let s of sides){
let t=motor?.108:.05
pipe(p,steel,[s*t,.34,.68],[s*t,.99,.411],motor?.026:.012)
if(motor){pipe(p,black,[s*t,.656,.551],[s*t,.95,.42],.039);pipe(p,brass,[s*t,.348,.675],[s*t,.614,.567],.034)}
pipe(p,black,[s*t,.34,-.68],[s*t,.277,-.071],.025)
pipe(p,m,[s*t,.343,-.68],[0,.779,-.29],.021)
tube(p,chrome,[[0,.97,.397],[s*.147,1.004,.407],[s*.234,1.045,.352],[s*.347,1.032,.334]],.013)
pipe(p,rubber,[s*.236,1.043,.356],[s*.369,1.031,.327],.021)
if(motor){pipe(p,chrome,[s*.243,1.039,.351],[s*.374,1.157,.345],.007);blob(p,black,s*.381,1.16,.35,.068,.038,.026)
tube(p,chrome,[[s*.082,.471,.224],[s*.127,.391,.321],[s*.164,.188,.127],[s*.177,.261,-.576]],.025)
pipe(p,steel,[s*.179,.21,-.296],[s*.179,.321,-.849],.053)
pipe(p,rubber,[s*.179,.32,-.849],[s*.179,.326,-.864],.038)
cyl(p,alum,s*.122,.351,0,.133,.057,'x');hoop(p,nickel,s*.149,.351,0,.101,.014)}
}
for(let [a,b] of [[[0,.8,-.278],[0,.913,.434]],[[0,.23,-.039],[0,.913,.434]],[[0,.23,-.039],[0,.855,-.291]]])pipe(p,m,a,b,.026)
soft(p,leather,0,.832,-.361,.22,.081,motor?.627:.264,.04)
if(motor){
blob(p,m,0,.818,.119,.199,.147,.323);cyl(p,chrome,0,.968,.107,.052,.014)
for(let s of sides){blob(p,ivory,s*.191,.818,.118,.013,.063,.124);titlePlate(p,'R / 7',s*.206,.82,.131,.186,.074,'#201719',s*PI/2)}
soft(p,nickel,0,.408,.027,.271,.283,.41,.064)
for(let s of sides){let f=group(p,0,.437,.021);f.rotation.x=.543*s;for(let i=0;i<8;i++)soft(f,i%2?black:steel,0,.064+i*.021,0,.278,.017,.178,.007)}
cyl(p,dark,0,.886,.557,.112,.133,'z');cyl(p,headlight,0,.886,.631,.085,.026,'z');ring(p,chrome,0,.886,.649,.092,.01)
soft(p,tail,0,.78,-.675,.138,.072,.064);soft(p,black,0,.692,-.702,.172,.114,.02);titlePlate(p,'MB 712',0,.69,-.714,.164,.087,'#fff',PI)
}else{cyl(p,steel,0,.252,-.049,.107,.046,'x');hoop(p,chrome,.044,.252,-.049,.112,.008)
for(let s of sides){pipe(p,chrome,[s*.04,.252,-.049],[s*.04,.252+s*.118,-.049],.009);box(p,rubber,s*.081,.252+s*.118,-.049,.092,.017,.057)}}
return p}

