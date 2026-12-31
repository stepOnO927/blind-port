function luthier(violin){
let p=base(),f=group(p);f.rotation.z=violin?.246:.17
let s=new T.Shape(),h=violin?.032:.051
s.moveTo(0,.005)
if(!violin){
s.bezierCurveTo(.15,.005,.191,-.079,.14,-.162);s.bezierCurveTo(.091,-.247,.211,-.231,.205,-.373);s.bezierCurveTo(.202,-.467,.12,-.52,0,-.52)
s.bezierCurveTo(-.12,-.52,-.202,-.467,-.205,-.373);s.bezierCurveTo(-.211,-.231,-.091,-.247,-.14,-.162);s.bezierCurveTo(-.191,-.079,-.15,.005,0,.005)
let hole=new T.Path();hole.absarc(0,-.171,.054,0,TAU,true);s.holes.push(hole)
}else{
s.bezierCurveTo(.113,0,.142,-.06,.115,-.129);s.lineTo(.138,-.142);s.bezierCurveTo(.067,-.141,.07,-.25,.153,-.264);s.lineTo(.126,-.271);s.bezierCurveTo(.199,-.419,.083,-.465,0,-.465)
s.bezierCurveTo(-.083,-.465,-.199,-.419,-.126,-.271);s.lineTo(-.153,-.264);s.bezierCurveTo(-.07,-.25,-.067,-.141,-.138,-.142);s.lineTo(-.115,-.129);s.bezierCurveTo(-.142,-.06,-.113,0,0,.005)
}
let ply=(mat,z,depth,bevel)=>mesh(f,new T.ExtrudeGeometry(s,{depth,bevelEnabled:true,bevelSegments:3,bevelThickness:bevel,bevelSize:bevel,curveSegments:17}),mat,0,0,z)
ply(wood,-h,2*h,.004);ply(violin?tea:pine,h,.005,.003)
let edge=s.getPoints(13).slice(0,-1);for(let a of sides)tube(f,violin?inkBlack:ivory,edge.map(o=>[o.x,o.y,a*(h+.007)]),.0025,true)
let top=h+.009
soft(f,wood,0,.189,h-.024,violin?.049:.065,.469,.052,.021)
soft(f,inkBlack,0,.135,top+.004,violin?.044:.058,.544,.014,.007)
box(f,ivory,0,.396,top+.012,violin?.046:.06,.009,.013)
if(violin){
for(let i of sides){
tube(f,inkBlack,[[.064*i,-.243,top],[.086*i,-.233,top],[.064*i,-.201,top],[.054*i,-.164,top],[.068*i,-.154,top]],.004)
for(let y of [-.243,-.154])cyl(f,inkBlack,.066*i,y,top,.008,.005,'z')
}
soft(f,leather,0,-.368,top+.011,.059,.153,.024,.009);blob(f,black,-.068,-.409,top+.019,.066,.042,.019)
soft(f,oak,0,.442,.025,.048,.123,.063);cyl(f,tea,0,.518,.018,.034,.061,'x');hoop(f,inkBlack,.033,.518,.018,.022,.002)
box(f,pine,0,-.251,top+.028,.081,.009,.056)
}else{
cyl(f,oxblood,0,-.171,-.043,.057,.009,'z')
for(let j=0;j<5;j++)ring(f,[oxblood,gold,leather,gold,inkBlack][j],0,-.171,top,.056+.003*j,.0015)
soft(f,wood,0,.483,.021,.092,.175,.039,.01);box(f,black,0,.481,.043,.085,.161,.012)
soft(f,inkBlack,0,-.323,top+.006,.161,.039,.013,.006);box(f,ivory,0,-.316,top+.016,.083,.005,.007)
blob(f,oxblood,.091,-.21,top+.001,.039,.068,.003)
for(let j=1;j<=19;j++){let y=.396-.712*(1-Math.pow(2,-j/12));box(f,alum,0,y,top+.012,.058,.002,.002)
if([3,5,7,9,12,15,17].includes(j))cyl(f,ivory,0,y+.011,top+.012,.004,.003,'z')}
}
let n=violin?2:3
for(let a of sides)for(let j=0;j<n;j++){
let v=.437+.049*j,y=violin?v-.017*a:v,x=(j+.5)*(violin?.011:.009)*a
cyl(f,violin?leather:chrome,a*.043,y,.025,.007,.049,'x');blob(f,violin?black:ivory,a*.069,y,.025,.008,.016,.012)
let start=violin?[x,-.302,top+.031]:[x,-.334,top+.016]
let b=[x,violin?-.251:-.316,top+(violin?.056:.02)]
pipe(f,steel,start,b,.001);pipe(f,a<0?gold:alum,b,[x*.84,.396,top+.019],.0011);pipe(f,alum,[x*.84,.396,top+.019],[a*.031,y,.055],.001)
cyl(f,chrome,a*.031,y,.051,.008,.024,'z');blob(f,ivory,...start,.003,.003,.003)
}
return p}
function stitchedBall(){
let p=base(),f=group(p);f.rotation.set(.13,.23,-.23)
mesh(f,new T.SphereGeometry(.498,96,64),ivory)
let phi=(1+Math.sqrt(5))/2,nodes=[]
for(let a of sides)for(let b of sides)for(let pt of [[0,a,phi*b],[a,phi*b,0],[phi*a,0,b]])nodes.push(V(...pt).normalize())
for(let [i,o] of nodes.entries()){
let x=V(0,1,0).cross(o).normalize(),y=o.clone().cross(x)
let order=v=>Math.atan2(v.dot(y),v.dot(x))
let near=nodes.filter(q=>Math.abs(q.dot(o)-.44721)<.005).sort((a,b)=>order(a)-order(b))
let ps=near.map(q=>o.clone().lerp(q,1/3).normalize())
for(let j=0;j<5;j++){
let a=ps[j],b=ps[(j+1)%5],q=near[j]
if(i<nodes.indexOf(q))tube(f,nickel,[a,a.clone().lerp(q,.25),q.clone().lerp(o,1/3)].map(pt=>pt.clone().normalize().multiplyScalar(.499).toArray()),.0019)
let vs=[],tris=[],N=9
for(let k=0;k<=N;k++)for(let r=0;r<=N;r++){let w=a.clone().lerp(b,r/N).lerp(o,k/N).normalize().multiplyScalar(.5);vs.push(...w.toArray());let t=k*(N+1)+r;if(k&&r)tris.push(t-N-2,t-N-1,t,t-N-2,t,t-1)}
let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vs,3));g.setIndex(tris);g.computeVertexNormals();mesh(f,g,navy)
tube(f,inkBlack,[a,a.clone().lerp(b,.5),b].map(pt=>pt.clone().normalize().multiplyScalar(.5).toArray()),.0028)
}
}
return p}
