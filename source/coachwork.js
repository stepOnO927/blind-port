
// Studio softboxes, polished finishes and parametric sheet metal. All measurements in metres.
const finish06=(c,metal=.6,rough=.26,clear=.6)=>new T.MeshPhysicalMaterial({color:c,metalness:metal,roughness:rough,clearcoat:clear,clearcoatRoughness:.107,side:T.DoubleSide})
const chrome06=finish06(0xe6ecf0,.965,.164),rim06=finish06(0x9ea3aa,.86,.218),tread06=mat(0x17191c,.025,.64),wall06=mat(0x0c0e11,.014,.51),trim06=finish06(0x1c2029,.64,.31),brake06=finish06(0xb51f13,.41,.31),glazing06=mat(0x283940,.36,.078,{transparent:true,opacity:.55,side:T.DoubleSide,depthWrite:false}),lamp06=mat(0xe2efff,.34,.105,{emissive:0xe2f4ff,emissiveIntensity:1.07}),tail06=mat(0xb40009,.31,.166,{emissive:0xd90908,emissiveIntensity:.51}),carbon06=mat(0x11151a,.214,.52,{side:T.DoubleSide}),silk06=mat(0xebddc6,.05,.58),bronze06=finish06(0xca8a41,.81,.22),calf06=mat(0x8e4521,.05,.43)
const loop06=(n,f)=>{for(let j=0;j<n;j++)f(j,TAU*j/n)},twice06=f=>{f(-1);f(1)}
function skinMesh(p,m,nu,nv,fn,flip=false){
let vert=[],uv=[],ix=[]
for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){let u=i/nu,v=j/nv
vert.push(...fn(u,v));uv.push(u,v)
let a=(nu+1)*j+i,b=a+nu+1;if(i<nu&&j<nv)ix.push(...(flip?[a,b,a+1,b,b+1,a+1]:[a,a+1,b,b,a+1,b+1]))}
let g=new T.BufferGeometry();g.setIndex(ix);g.setAttribute('position',new T.Float32BufferAttribute(vert,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals()
return mesh(p,g,m,0,0,0)}
function sweep06(p,m,pts,r,closed=false){
if(pts.length<3)return pipe(p,m,pts[0],pts[1],r)
return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(q=>V(...q)),closed),Math.max(28,pts.length*2),r,7,closed),m)}
function curve06(p,m,n,fn,r){return sweep06(p,m,Array.from({length:n+1},(_,j)=>fn(j/n)),r)}
function studioLight06(){
const w=768,h=384,buf=new Float32Array(w*h*4)
for(let j=0;j<h;j++)for(let i=0;i<w;i++){
let x=i/w,y=1-j/h,k=4*(j*w+i),g=.029+.094*Math.pow(Math.abs(y-.51)*2,1.25)
let a=g,b=g,c=g*1.13
for(let [u,v,l,t,glow,warm] of lightBanks06){let dx=Math.abs(x-u)/l,dy=Math.abs(y-v)/t
let s=glow/(1+dx**18+dy**16);a+=s*(1+warm);b+=s;c+=s*(1-warm)}
buf[k]=a;buf[k+1]=b;buf[k+2]=c;buf[k+3]=1}
let t=new T.DataTexture(buf,w,h,T.RGBAFormat,T.FloatType);t.mapping=T.EquirectangularReflectionMapping;t.needsUpdate=true;return t}
const lightBanks06=[[.128,.25,.094,.026,6.2,.06],[.186,.41,.039,.071,2.4,.17],[.298,.31,.012,.174,5.82,-.13],[.476,.19,.129,.115,2.85,-.061],[.729,.418,.087,.019,3.5,.088],[.863,.38,.012,.156,8.7,-.11],[.92,.31,.024,.14,4,-.06],[.352,.648,.248,.022,1.03,.07],[.567,.47,.069,.022,3.17,0],[.697,.86,.297,.074,.455,.09]]
const lightbox06=studioLight06()
studio.environment=lightbox06;studio.environmentIntensity=.89
for(let l of studio.children)if(l.isLight)l.intensity*=l.isHemisphereLight?.61:.81
const wheelSet06=new Map()
function spokeWheel06(p,x,y,z,r,width,style,s){
let key=[style,r,width].join('-')
if(!wheelSet06.has(key)){
let w=base(),t=width/2,old=[0,12].includes(style),rally=[4,6,13].includes(style),formula=style===7,d=old?.581:rally?.546:formula?.677:style===3?.812:.722
let mass=r*d,h=t*.904,darkWheel=[2,3,7,13].includes(style),alloy=old?chrome06:style===2?bronze06:darkWheel?trim06:rim06
let tire=lathe(w,tread06,[[mass,-t*.88],[r*.873,-t],[r*.966,-t*.949],[r*.994,-t*.758],[r,-t*.58],[r,t*.58],[r*.994,t*.758],[r*.966,t*.949],[r*.911,t],[mass,t*.914],[mass,-t*.88]])
tire.rotation.z=-PI/2;tire.material.side=T.DoubleSide
for(let a of [-.57,-.22,.22,.57])if(!formula)hoop(w,wall06,a*t,0,0,r,.003)
if(!formula)loop06(rally?46:72,(k,a)=>{
let c=Math.cos(a),b=Math.sin(a),lug=box(w,rally?tread06:wall06,t*.59,r*.991*c,r*.991*b,t*(rally?.88:.49),rally?.018:.006,rally?.038:.008);lug.rotation.set(a,(k%2?.24:-.24),0)})
hoop(w,old?ivory:formula?mustard:wall06,t*.984,0,0,r*(old?.786:.894),r*(old?.072:.008))
hoop(w,wall06,t*.976,0,0,r*.939,.002)
cyl(w,carbon06,-t*.186,0,0,mass,1.42*t,'x',48)
cyl(w,rim06,h*.535,0,0,mass*.843,.021,'x',48)
hoop(w,chrome06,h,0,0,mass-.006,.009);hoop(w,alloy,h,0,0,mass*.947,.013)
loop06(24,(k,a)=>{let R=mass*(k%2?.681:.759);cyl(w,carbon06,h*.535+.011,R*Math.cos(a),R*Math.sin(a),.005,.003,'x',8)})
soft(w,[1,5,9,11].includes(style)?trim06:brake06,h*.725,.016,-mass*.679,.028,mass*.746,mass*.198,.007)
let n=[28,11,6,5,6,18,5,10,5,4,8,6,30,5,15][style]
loop06(n,(k,a)=>{let c=Math.cos(a),b=Math.sin(a)
for(let side of (n===5||style===10?[1,-1]:[1])){
let M=group(w);M.rotation.x=a;skinMesh(M,alloy,6,3,(u,v)=>[h*(.852+.145*u+.038*Math.sin(u*PI))+(v===0||v===1?-.009:0),mass*(.126+.83*u),mass*((v-.5)*(old?.052:style===9?.42:n>=10?.119:.172)+side*(n===5||style===10?.201*u*u:.022*u))])
}})
cyl(w,alloy,h*.878,0,0,mass*.281,.044,'x',36)
cyl(w,old?chrome06:carbon06,h*1.09,0,0,mass*.127,.023,'x',24)
loop06(5,(k,a)=>cyl(w,chrome06,h*1.084,mass*.195*Math.sin(a),mass*.195*Math.cos(a),.008,.016,'x',6))
if(style===14){
hoop(w,chrome06,t,0,0,mass*.84,.007)
loop06(15,(k,a)=>{let h=group(w);h.rotation.x=a;pipe(h,chrome06,[t*.78,.084,0],[t,.215,.071],.007)
cyl(h,trim06,t*1.02,.222,0,.006,.011,'x',8)})
cyl(w,brake06,t*1.08,0,0,.023,.027,'x')}
if(style===3){
hoop(w,bronze06,t,0,0,mass*.947,.004)
cyl(w,bronze06,t*1.06,0,0,.045,.026,'x',6)
cyl(w,trim06,t*1.14,0,0,.022,.027,'x',10)}
if(old)blob(w,chrome06,h*1.05,0,0,.066,mass*.444,mass*.444)
wheelSet06.set(key,compact(w))}
let q=wheelSet06.get(key).clone();q.position.set(x,y,z);if(s<0)q.rotation.y=PI;p.add(q);return q}
const autoSpec06=[
 // length, half-beam, tyre radius, wheelbase / 2, shoulder, roof, cowl, rear bulkhead, front glass rake, rear glass rake, paint
 [4.26,.87,.335,1.322,.785,1.26,.408,-.992,.494,.16,0x09625e],
 [4.91,.914,.352,1.50,.891,1.457,.909,-1.482,.58,.45,0x101923],
 [4.16,.886,.336,1.34,.884,1.388,.743,-1.832,.636,.285,0xeee8d4],
 [4.57,.996,.348,1.427,.707,1.127,1.027,-1.494,.884,.764,0xfb7008],
 [5.38,.973,.427,1.678,1.114,1.872,1.102,-1.08,.49,.127,0x164583],
 [7.79,.949,.365,2.909,.948,1.558,2.393,-2.912,.613,.47,0xf8f3e5],
 [4.69,.966,.456,1.487,1.137,1.926,1.034,-2.128,.254,.15,0x3e513a],
 [4.54,.946,.346,1.549,.656,.966,.592,-.667,.41,.29,0xb40b11],
 [4.16,.914,.34,1.342,.814,1.327,.786,-1.452,.56,.417,0xa86b46],
 [2.65,.779,.28,.936,.81,1.538,.714,-1.172,.41,.227,0x78bacc],
 [4.8,.925,.361,1.477,.943,1.426,.958,-2.144,.691,.541,0x174856],
 [5.3,.992,.41,1.643,1.055,1.983,2.107,.704,.326,.064,0x20417d],
 [4.01,.837,.386,1.385,.985,1.58,.296,-1.332,.127,.107,0x640d1b],
 [2.44,.777,.343,.872,.676,1.31,.505,-.749,.29,.207,0xe96a10],
 [4.38,.933,.354,1.378,.78,1.289,.75,-1.53,.667,.719,0x990509]]
silk06.side=T.DoubleSide
const automotive06=autoSpec06.map(q=>finish06(q[10],.49,.255,.95))
function bespokeMotor(i){
let p=base(),j=i===19?14:i-110,[len,w,r,ax,y,roof,A,D,rake,slant]=autoSpec06[j],Z=len*.5,m=automotive06[j]
let vintage=j===0||j===12,sport=j===3||j===14,high=[4,6,11].includes(j),truck=j===11,open=j===0||j===8,damaged=j===8,hatch=[2,6,9,10].includes(j),sedan=j===1||j===5
let liner=vintage||j===5?calf06:sport?mat(0x351b18,.06,.48):carbon06
let contrast=high||j===2||j===9||sport?trim06:chrome06,tyreW=high?.287:sport?.299:.237
let radius=r+(high?.068:.038),low=high?.34:vintage?.246:sport?.146:.195
twice06(s=>twice06(d=>{
let z=d*ax,wide=j===7?d>0?.293:.392:j===13?.355:tyreW
let x=s*(w-wide*.5+(high||j===13?.024:-.003))
if(damaged&&d===1&&s>0){cyl(p,rim06,x,r,z,.173,.145,'x');hoop(p,tea,x+.077,r,z,.112,.016)}else spokeWheel06(p,x,r,z,r,wide,j,s)
cyl(p,carbon06,0,r,z,.059,w*1.84,'x')
}))
if([7,12,13].includes(j))return historic06(p,j,m,w,Z,r,ax)
let softNose=sport?.509:vintage?.608:high?.177:.331
let fall=z=>Math.max(0,(Math.abs(z)-(Z-softNose))/softNose)**2
let waist=z=>Math.exp(-(((Math.abs(z)-ax)/(.59+Number(high)*.16))**2))
let width=z=>w*(.972+(sport||vintage?.051:.019)*waist(z)-fall(z)*(sport?.126:high?.047:.085)-.027*(sport||vintage?1:0)*Math.cos(z/Z*3))
let peak=z=>y+(vintage?.056:sport?.115:.032)*waist(z)-fall(z)*(z>0?(high?.027:sport?.244:.137):.067)-Math.max(0,z/Z)*(sport?.069:.021)
let sill=z=>{
let t=Math.abs(Math.abs(z)-ax)
return t>=radius?low:r+Math.sqrt(radius*radius-t*t)}
let flap=truck?.591:sport?.57:vintage?.586:.728
let shoulder=(s,z,u)=>{
let arc=peak(z),bot=sill(z),envelope=Math.max(arc,bot+.019)
let a=width(z),top=arc+(sport?.018:.044)
let row=[[.907,bot],[.993,bot+.011],[1,(envelope-bot)*.21+bot],[.992,(envelope-bot)*.48+bot],[1.005,(envelope-bot)*.786+bot],[1,envelope-.012],[.967,envelope+.023],[.905,envelope+.046],[.807,Math.max(arc+.034,bot+.03)],[flap,top]]
let t=u*9,k=Math.min(8,Math.floor(t)),f=t-k
return [s*a*lerp(row[k][0],row[k+1][0],f),lerp(row[k][1],row[k+1][1],f),z]}
let crown=(x,z)=>[x*width(z)*flap,peak(z)+(sport?.018:.044)+(1-x*x)*(vintage?.047:sport?.017:.022),z]
soft(p,carbon06,0,low+.043,0,w*1.54,.087,len*.929,.029)
let from=Math.min(A-.027,ax-radius-.02),to=Math.max(from-(sedan?1.232:1.385),D+.045,-ax+radius+.016)
let B=A-rake,E=D+slant
let rail=(s,z)=>[s*width(z)*.888,peak(z)+.046,z],roofW=w*(high?.86:sport?.704:sedan?.794:.748)
let canopy=(x,z)=>[roofW*x*(1-.039*Math.cos((z-E)/(B-E)*TAU)),roof-.046*x*x+.037*Math.sin(PI*(z-E)/(B-E)),z]
let cuts=[-Z,-ax-radius,-ax,-ax+radius,to,from,ax-radius,ax,ax+radius,Z].sort((a,b)=>a-b)
let chromeTrim=sedan||vintage||j===10?chrome06:trim06
for(let s of sides){
let door=hinge(p,s*width(from)*.963,0,from,s<0?'左车门':'右车门','y',-s*1.104)
let abs=group(door,-door.position.x,0,-from)
for(let k=0;k<cuts.length-1;k++){
let z=cuts[k],end=cuts[k+1]
if(end-z<.0001||truck&&end<=D-.16)continue
let q=z>=to&&end<=from?abs:p
let arch=Math.abs(Math.abs((z+end)/2)-ax)<radius
let span=u=>arch?lerp(z,end,z===-ax||z===ax?Math.sin(u*PI/2):1-Math.cos(u*PI/2)):lerp(z,end,u)
skinMesh(q,m,arch?18:14,9,(u,v)=>shoulder(s,span(u),v),s>0)
if(arch){skinMesh(q,carbon06,20,1,(u,v)=>{let [a,b,c]=shoulder(s,span(u),0);return [a-s*v*.238,b-.004,c]})
curve06(q,high?trim06:m,19,u=>shoulder(s,span(u),1/9),high?.034:.012)}
if(!arch&&z>=-ax+radius&&end<=ax-radius){
curve06(q,contrast,11,u=>shoulder(s,span(u),.098),.019)
if(sedan||high||j===2||vintage)curve06(q,contrast,11,u=>shoulder(s,span(u),.538),high?.023:.009)}
}
for(let z of [from,to])curve06(abs,carbon06,13,u=>shoulder(s,z,.78*u+.069),.0058)
let handleZ=to+(from-to)*.189,attach=shoulder(s,handleZ,.638)
soft(abs,contrast,...attach,.037,.029,.156,.011)
soft(abs,liner,s*(w*.869),(y+low)*.5,(to+from)/2,.069,y-low-.038,from-to-.055,.026)
soft(abs,trim06,s*w*.825,y-.221,(to+from)/2,.066,.069,(from-to)*.541,.022)
// Recessed moving door card, sill, pull handle, stitching and speaker.
let cc=(from+to)*.5,dp=from-to,dy=y-low,tx=w*.831
soft(abs,liner,s*tx,low+dy*.647,cc,.038,dy*.491,dp*.82,.018)
let railMat=vintage?calf06:sport?brake06:chrome06
for(let end of [to,from]){
 let z=end===from?from-.023:to+.023
 soft(abs,m,s*w*.931,(low+y)*.5,z,.11,dy-.044,.04,.014)
 box(abs,trim06,s*w*.915,y-.163,z+(end===from?.02:-.02),.032,.046,.013)}
soft(abs,railMat,s*w*.811,y-.135,cc,.009,.014,dp*.806,.004)
let pull=cc+.179*dp
soft(abs,carbon06,s*w*.804,y-.178,pull,.027,.077,.213,.012)
pipe(abs,chrome06,[s*w*.792,y-.166,pull-.072],[s*w*.772,y-.173,pull+.043],.011)
for(let n=0;n<2;n++)box(abs,steel,s*w*.785,y-.209,pull-.223+n*.053,.018,.019,.026)
cyl(abs,carbon06,s*w*.82,low+.137,cc+dp*.263,.086,.043,'x',24)
hoop(abs,chrome06,s*w*.796,low+.137,cc+dp*.263,.083,.004)
loop06(6,k=>box(abs,trim06,s*w*.795,low+.087+.018*k,cc+dp*.263,.004,.006,.122))
soft(p,carbon06,s*w*.854,low+.017,cc,.147,.05,dp,.016)
if(j===3){let inlet=[[to+.053,.279],[to+.316,.454],[to+.496,.648],[to+.026,.668],[to+.038,.561]]
facePoly(abs,carbon06,inlet.map(([z,h])=>[s*(width(z)+.018),h,z]))
sweep06(abs,m,inlet.map(([z,h])=>[s*(width(z)+.03),h,z]),.021,true)}
if(high&&!truck){soft(p,trim06,s*w*.996,low-.025,0,.188,.087,(ax-radius)*2,.03);loop06(14,k=>box(p,rim06,s*w,low+.022,(k-6.5)*(ax-radius)/7.5,.148,.009,.021))}
let frame=(z,u)=>{let a=rail(s,z),b=canopy(s,clamp(z,E,B));return a.map((v,k)=>lerp(v,b[k],u))}
if(!damaged){
let a=rail(s,A),b=canopy(s,B)
pipe(p,m,a,b,high?.054:.038)
if(!open){
let sep=clamp(to,E+.08,B-.079)
let glassSpan=(q,start,stop,lower,upper)=>{
skinMesh(q,glazing06,12,4,(u,v)=>{let z=lerp(start,stop,u),top=lerp(lower,upper,u);return frame(z,v).map((k,i)=>i===2?lerp(z,top,v):k)})
curve06(q,chromeTrim,12,u=>rail(s,lerp(start,stop,u)),.017)
pipe(q,trim06,rail(s,start),canopy(s,lower),.026)}
glassSpan(abs,to,A,sep,B)
if(to-D>.087){
let pieces=j===5?4:to-D>1.13?2:1
loop06(pieces,k=>{let z=lerp(D,to,k/pieces),end=lerp(D,to,(k+1)/pieces)
glassSpan(p,z,end,lerp(E,sep,k/pieces),lerp(E,sep,(k+1)/pieces))
if(k>0)pipe(p,trim06,rail(s,z),canopy(s,lerp(E,sep,k/pieces)),.046)})
pipe(p,m,rail(s,D),canopy(s,E),high?.084:.07)}
if(sedan||j===2||j===10||j===4||j===6){
let t=Math.max(D+.236,-ax+.03)
soft(p,chromeTrim,s*width(t),peak(t)-.032,t,.042,.035,.175,.016)
curve06(p,carbon06,10,u=>shoulder(s,t,.7*u+.1),.005)}
curve06(p,chromeTrim,21,u=>canopy(s,lerp(E,B,u)),.018)}
let [xx,yy,zz]=rail(s,A-.139)
pipe(abs,trim06,[xx,yy,zz],[s*w*1.043,yy+.092,zz],.022)
blob(abs,vintage?chrome06:m,s*w*1.058,yy+.114,zz,.095,.064,.084)
blob(abs,windowMat,s*w*1.058,yy+.114,zz-.056,.087,.052,.023)}
}

let hood=hinge(p,0,peak(A)+.046,A,j===3?'前备箱':'引擎盖','x',-1.063),cap=group(hood,0,-hood.position.y,-A)
let bl=Z+D,hl=Z-A
if(!truck||hl>.26){
skinMesh(cap,m,20,32,(u,v)=>crown(u*2-1,lerp(A,Z,v)))
for(let s of sides)curve06(cap,carbon06,28,u=>crown(s,lerp(A,Z,u)),.0057)
if(hl>.581){
let h=y-(sport?.17:.111)
soft(p,carbon06,0,h-.039,A+hl*.437,flap*w*2,.106,hl*.834,.027)
let block=group(p,0,h,j===3?D-bl*.496:A+hl*.427)
block.scale.set(w,.94,(j===3?bl:hl)*.895)
if(j===3){soft(p,carbon06,0,h-.048,D-bl*.497,w*1.092,.102,bl*.907,.024)
soft(p,tread06,0,h-.057,A+hl*.437,flap*w*1.83,.141,hl*.732,.038)
for(let t of sides)soft(p,trim06,w*.505*t,h+.032,A+hl*.437,.063,.159,hl*.826,.031)}
soft(block,trim06,0,.072,0,.509,.137,.564,.029)
for(let t of sides){
soft(block,j===3||j===14?cardinal:rim06,t*.232,.089,0,.145,.091,.532,.017)
loop06(j===1||j===5?6:4,k=>{let z=-.192+k*(sedan?.081:.122)
sweep06(block,chrome06,[[t*.046,.108,z],[t*.096,.168,z],[t*.17,.163,z],[t*.195,.111,z]],.025)
sweep06(block,carbon06,[[t*.233,.086,z],[t*.31,.026,z],[t*.442,.054,z+.031],[t*.441,.054,.26]],.013)})
if(t===1)cyl(block,mustard,.326,.079,-.251,.043,.051)}
soft(block,carbon06,0,.178,0,.138,.028,.511,.008);loop06(5,k=>box(block,rim06,0,.195,.136-.047*k,.114,.004,.009))
for(let t of sides)curve06(cap,trim06,15,u=>{let [x,b,z]=crown(t*.72,lerp(A+.041,Z-.188,u));return[x,b-.024,z]},.018)
}}
function wind(a,b,front){
skinMesh(p,glazing06,22,8,(u,v)=>{
let x=2*u-1,foot=rail(x,a),top=canopy(x,b)
let delta=(front?1:-1)*.079*(1-x*x)
return [lerp(foot[0],top[0],v),lerp(foot[1]+.036*(1-x*x),top[1],v),lerp(a+delta,b,v)]})
curve06(p,trim06,19,u=>{let x=u*2-1,v=rail(x,a);return [v[0],v[1]+.036*(1-x*x),v[2]+(front?1:-1)*.079*(1-x*x)]},.013)
if(front)twice06(s=>{let x=s*w*.363;pipe(p,carbon06,[x-.194,y+.091,A+.057],[x-.074,y+.159,A-.014],.009);pipe(p,trim06,[x-.284,y+.116,A+.016],[x+.234,y+.156,A-.017],.012)})
}
if(!damaged)wind(A,B,true)
if(!open){
skinMesh(p,j===9?trim06:m,22,34,(u,v)=>canopy(2*u-1,lerp(E,B,v)))
if(!truck)wind(D,E,false)
for(let z of [E,B])curve06(p,m,20,u=>canopy(2*u-1,z),.028)
if([4,6,10].includes(j))twice06(s=>{let x=roofW*.844*s;pipe(p,trim06,[x,roof+.101,E+.166],[x,roof+.101,B-.196],.027)
for(let z of [E+.166,B-.196])pipe(p,trim06,[x,roof-.025,z],[x,roof+.101,z],.032)})
if(j===10){let a=(B+E)*.5;soft(p,trim06,0,roof+.163,a,.978,.106,1.918,.048);blob(p,trim06,0,roof+.211,a,.504,.154,.954)}
}else if(!damaged)curve06(p,chrome06,18,u=>canopy(2*u-1,B),.032)
let boot=hinge(p,0,hatch||truck?roof-.022:peak(D)+.047,hatch||truck?-Z:D,j===3?'发动机舱':'后备箱','x',1.09)
let deck=group(boot,0,-boot.position.y,-boot.position.z)
if(truck){
let h=2.198
soft(p,sand,0,(h+.889)/2,(D-Z)*.5,1.946,h-.889,bl-.054,.043)
twice06(s=>{loop06(24,k=>box(p,ivory,s*.978,1.52,D-.131-k*.128,.017,1.193,.04))
for(let v of [2.146,.905])box(p,chrome06,s*.98,v,(D-Z)*.5,.018,.067,bl-.076)
box(deck,cream,s*.464,1.365,-Z,.907,1.493,.056);pipe(deck,steel,[s*.264,.61,-Z-.045],[s*.264,2.092,-Z-.045],.038)
loop06(3,k=>box(deck,trim06,.883*s,.782+k*.521,-Z-.052,.146,.059,.053))})
}else if(hatch){
let anchor=group(boot,0,0,0)
let roofBase=canopy(1,E),floorY=low+.24
skinMesh(deck,m,16,12,(u,v)=>{let x=u*2-1;return [x*lerp(roofW,w*.855,v),lerp(roofBase[1],peak(-Z)+.045,v),lerp(E,-Z,v)-.046*(1-x*x)]})
skinMesh(deck,windowMat,18,12,(u,v)=>{let t=.099+v*.722,x=(u*2-1)*.89;return[x*lerp(roofW,w*.854,t),lerp(roofBase[1],peak(-Z)+.045,t),lerp(E,-Z,t)-.046*(1-x*x)-.021]})
soft(deck,m,0,(y+floorY)*.5,-Z-.029,w*1.386,y-floorY+.083,.068,.031)
soft(deck,trim06,0,y-.108,-Z-.078,.331,.038,.025,.011)
if(j===6){let spare=group(deck,0,y-.132,-Z-.175);spare.rotation.y=PI/2;spokeWheel06(spare,0,0,0,r*.883,.256,6,1)}
if(j===2||j===9||j===10)soft(deck,m,0,roof-.02,E-.041,w*1.663,.051,.243,.016)
}else if(j===4){
box(p,trim06,0,y-.127,D-bl*.497,w*1.735,.081,bl*.946)
loop06(17,k=>box(p,carbon06,(k-8)*.093,y-.075,D-bl*.5,.036,.041,bl*.929))
twice06(s=>soft(p,m,s*w*.883,y+.128,D-bl*.5,.162,.347,bl,.044))
soft(deck,m,0,y+.118,-Z,.954*w*1.93,.343,.118,.022)
soft(deck,trim06,0,y+.179,-Z-.064,.359,.067,.018,.009)
}else{
skinMesh(deck,m,20,18,(u,v)=>crown(u*2-1,lerp(-Z,D,v)))
for(let s of sides)curve06(deck,carbon06,16,u=>crown(s,lerp(-Z,D,u)),.005)
soft(p,liner,0,y-.253,D-bl*.484,flap*w*1.975,.048,bl*.929,.018)
if(sport){let h=y+(j===3?.312:.142)
twice06(s=>soft(deck,trim06,s*.477,(y+h)*.5,-Z+.222,.042,h-y,.131,.019))
soft(deck,j===3?carbon06:m,0,h,-Z+.22,1.602,.058,.176,.022).rotation.x=.107
if(j===3)loop06(7,k=>box(deck,trim06,0,y+.062,D-.105-k*.133,.814,.031,.072).rotation.x=.13)}
}
// Passenger cell. Door panels move independently from the seats and dashboard.
soft(p,carbon06,0,low+.058,(A+D)*.5,w*1.69,.105,A-D,.043)
soft(p,liner,0,y-.05,A-.087,1.578*w,.191,.279,.057)
soft(p,carbon06,0,y-.041,A-.234,.327,.144,.028,.013)
soft(p,glazing06,0,y-.033,A-.253,.29,.111,.012,.005)
loop06(3,k=>{cyl(p,chrome06,.087*(k-1),y-.137,A-.214,.029,.056,'z');cyl(p,trim06,.087*(k-1),y-.137,A-.248,.019,.016,'z')})
soft(p,liner,0,y-.268,D+.087,1.54*w,(y-low)*.92,.114,.041)
let cockpit=group(p,-.386*w,y+.01,A-.398)
ring(cockpit,vintage?calf06:carbon06,0,0,0,.164,.017)
cyl(cockpit,trim06,0,0,0,.056,.053,'z')
loop06(3,(k,a)=>pipe(cockpit,chrome06,[0,0,0],[.153*Math.cos(a+.436),.153*Math.sin(a+.436),0],.011))
loop06(3,k=>{let x=(k-1)*.114;cyl(cockpit,chrome06,x,.036,.163,.054,.034,'z');cyl(cockpit,carbon06,x,.036,.143,.048,.011,'z');pipe(cockpit,tail06,[x,.036,.136],[x-.014,.068,.136],.003)})
soft(p,trim06,0,low+.123,A-.613,.207,.219,.922,.027)
pipe(p,steel,[0,low+.189,A-.617],[0,low+.423,A-.632],.014);blob(p,liner,0,low+.421,A-.633,.042,.048,.039)
pipe(p,trim06,[-.386*w,y-.014,A-.179],[-.386*w,y+.01,A-.397],.031)
let seatz=A-(truck?.788:j===9?.673:.943)
for(let z of [seatz,...(sedan||[2,4,6,10].includes(j)?[D+.348]:[])]){
twice06(s=>{let q=group(p,s*w*.441,low+.179,z)
soft(q,liner,0,0,.127,.483,.145,.474,.064)
let back=group(q,0,.017,-.046);back.rotation.x=-.196
let height=y-low-.028
soft(back,liner,0,height*.5,0,.469,height,.138,.065)
for(let d of sides){pipe(back,chrome06,[d*.068,height-.054,0],[d*.068,height+.112,0],.009)
soft(back,liner,d*.211,height*.454,.059,.098,height*.781,.132,.045)}
soft(back,liner,0,height+.11,0,.282,.162,.122,.056)
for(let d of sides){
pipe(back,trim06,[d*.18,.05,-.073],[d*.18,height*.878,-.073],.007)
soft(q,liner,d*.2,.063,.135,.076,.094,.423,.037)
if(sport)pipe(back,j===14?calf06:brake06,[d*.12,.069,-.076],[d*.116,height*.903,-.077],.009)}
soft(q,brake06,-s*.252,.079,.106,.038,.031,.069,.009)
loop06(6,k=>box(back,vintage?tea:trim06,(k-2.5)*.053,height*.456,.071,.005,height*.737,.005))
})}
// Front masks and lamps
let nose=peak(Z),grill=high?.841:vintage?.636:sport?.525:.674
soft(p,m,0,(low+nose+.035)/2,Z-.045,1.811*width(Z),nose-low+.03,.107,.048)
soft(p,trim06,0,low+.025,Z-.008,1.853*width(Z),.081,.151,.034)
if(j!==9){
soft(p,carbon06,0,lerp(low,nose,.526),Z+.026,w*grill,(nose-low)*.678,.062,.026)
let g=high?7:sedan?16:vintage?12:6
loop06(g,k=>{
if(sedan||vintage||j===6)box(p,sedan||vintage?chrome06:trim06,w*grill*((k+.5)/g-.5),lerp(low,nose,.526),Z+.061,.012,(nose-low)*.609,.012)
else box(p,high?steel:trim06,0,low+(nose-low)*(.26+.52*k/g),Z+.059,w*grill*.978,.01,.012)})
if(sedan){twice06(s=>box(p,chrome06,s*w*grill*.5,lerp(low,nose,.536),Z+.061,.022,.367,.021));box(p,chrome06,0,nose-.06,Z+.061,w*grill,.031,.024)}
if(sport)soft(p,carbon06,0,low+.021,Z+.058,1.674*w,.037,.133,.012)
}
let endY=peak(-Z)
if(!truck&&!hatch)soft(p,m,0,(low+endY)/2,-Z+.017,width(-Z)*1.885,endY-low+.017,.081,.038)
soft(p,contrast,0,low+.052,-Z,1.798*width(-Z),.113,.134,.041)
twice06(s=>{
let x=s*w*(high?.665:.616),h=nose-(sport?.033:high?.136:.079)
if(vintage||j===9||j===14){
let light=group(p,x,h+.01,Z-.019);light.rotation.x=j===14?-.609:-.27
for(let [m,rr,d] of [[chrome06,.139,.001],[carbon06,.125,.018],[lamp06,.108,.037]])cyl(light,m,0,0,d,rr,.047,'z')
ring(light,chrome06,0,0,.06,.096,.005);loop06(7,k=>box(light,steel,(k-3)*.021,0,.061,.004,.121,.004))
}else if(sport){
let L=group(p,x,h+.054,Z-.014);L.rotation.x=-.813;L.rotation.y=s*.18
soft(L,carbon06,0,0,0,.363,.197,.128,.052)
loop06(j===3?3:2,k=>{let dx=(k-(j===3?1:.5))*s*.104;cyl(L,rim06,dx,0,.056,.043,.021,'z');cyl(L,lamp06,dx,0,.068,.03,.008,'z')})
sweep06(L,lamp06,[[-.136*s,-.039,.062],[.046*s,-.044,.062],[.131*s,.046,.062]],.009)
soft(p,carbon06,s*.574*w,low+.121,Z+.021,.287,.135,.048,.018)
}else{
let L=group(p,x,h,Z+.013)
soft(L,contrast,0,0,0,high?.37:.383,high?.214:.151,.088,.031)
if(sedan){for(let t of sides){cyl(L,chrome06,t*.076,0,.04,.073,.038,'z');cyl(L,lamp06,t*.076,0,.061,.058,.021,'z');ring(L,chrome06,t*.076,0,.073,.04,.004)}}
else{soft(L,lamp06,0,.009,.05,.286,high?.139:.087,.018,.008);loop06(8,k=>box(L,rim06,(k-3.5)*.031,0,.061,.003,.079,.004))}
box(L,orange,s*.161,0,.046,.035,.104,.025)}
if(!truck){
if(j===3){soft(p,carbon06,s*w*.422,endY-.103,-Z-.045,.841,.106,.059,.024)
soft(p,tail06,s*w*.42,endY-.077,-Z-.077,.826,.024,.015,.006)
for(let k=0;k<4;k++)box(p,trim06,s*(.131+k*.066),low+.126,-Z-.074,.019,.186,.102)
}else{
soft(p,carbon06,s*w*.656,endY-.087,-Z-.037,.33,.144,.07,.029)
loop06(3,k=>soft(p,tail06,s*w*.656+.094*(k-1),endY-.087,-Z-.069,.084,.091,.028,.011))}
for(let k=0;k<(sport?2:1);k++){
let x=s*w*(.588+.127*k);cyl(p,chrome06,x,low+.011,-Z-.024,.051,.169,'z');cyl(p,carbon06,x,low+.011,-Z-.112,.041,.009,'z')}
}})
if(sedan||vintage){soft(p,chrome06,0,low+.127,Z+.057,width(Z)*1.869,.066,.112,.028)
pipe(p,chrome06,[0,nose+.009,Z-.087],[0,nose+.113,Z-.087],.006);ring(p,chrome06,0,nose+.125,Z-.087,.032,.005)}
if(j===8){loop06(4,k=>{let x=(k-1.5)*.221;pipe(p,tea,[x,y-.087,A],[x+.17,y+.148,Z-.121],.032)})
sweep06(p,tread06,[[-.714,low+.131,Z+.096],[-.33,.073,Z+.17],[.11,.026,Z+.089],[.516,low+.041,Z+.186]],.024)}
if(j===14){
for(let s of sides)skinMesh(cap,silk06,3,38,(u,v)=>{let q=crown(s*(.079+.196*u),lerp(A+.016,Z-.006,v));q[1]+=.003;return q});
soft(p,carbon06,0,.26,Z+.029,.933,.157,.094,.041);loop06(7,k=>box(p,trim06,0,.203+.018*k,Z+.08,.87,.006,.006))}
if(j===3){
for(let s of sides){
let inlet=group(p,s*.523,low+.119,Z+.057)
facePoly(inlet,carbon06,[[-s*.203,-.072,0],[-s*.127,.092,0],[s*.231,.129,-.006],[s*.189,-.084,0]])
loop06(3,k=>pipe(inlet,trim06,[-s*.149,.065-k*.051,.009],[s*.202,.092-k*.063,.006],.009))
sweep06(inlet,m,[[-s*.193,-.099,.011],[-s*.107,.091,.009],[s*.186,.137,-.009]],.014)
soft(p,trim06,s*.524,low+.013,Z+.086,.546,.029,.124,.013)
soft(p,trim06,s*.943,low+.012,.009,.125,.062,2.101,.028)

let pt=(u,v)=>{let z=Z-.104-u*(j===3?.431:.287),q=shoulder(s,z,.79+.209*v);q[1]+=.016+.031*Math.sin(Math.PI*v);return q}
skinMesh(p,carbon06,16,6,pt)
curve06(p,lamp06,16,u=>{let q=pt(u,.08);q[1]+=.009;return q},.009)
for(let t of [.22,.52,.78])curve06(p,trim06,5,v=>{let q=pt(t,v);q[1]+=.009;return q},.01)
}}
if(j===4){
soft(p,chrome06,0,nose-.083,Z+.05,1.671,.059,.084,.023)
soft(p,chrome06,0,low+.123,Z+.077,1.769,.122,.155,.045)
soft(p,trim06,0,(low+nose)*.5,Z+.067,.828,.283,.044,.02)
loop06(4,k=>box(p,rim06,0,(low+nose)*.5-.107+.071*k,Z+.092,.813,.011,.024))
soft(p,chrome06,0,(low+nose)*.5,Z+.096,.139,.091,.018,.008)
twice06(s=>soft(p,lamp06,s*.727,low+.126,Z+.156,.176,.045,.016,.007))}
if(j===6){
sweep06(p,trim06,[[-.707,low+.019,Z+.148],[-.526,nose-.024,Z+.119],[.519,nose-.024,Z+.119],[.708,low+.019,Z+.148]],.033)
for(let s of sides){cyl(p,trim06,s*.366,low+.242,Z+.121,.104,.111,'z');cyl(p,headlight,s*.366,low+.242,Z+.18,.086,.012,'z')}
}
if(j===9){soft(p,chrome06,0,nose-.086,Z+.031,.339,.027,.042,.013);cyl(p,trim06,0,nose-.086,Z+.053,.044,.037,'z')}
if(!truck&&j!==6){
let Q=hatch?deck:p
soft(Q,silk06,0,low+.264,-Z-.079,.446,.12,.018,.008)
titlePlate(Q,'BP • '+(i*17),0,low+.264,-Z-.089,.398,.094,'#202830',PI)}
return p}

function historic06(p,j,m,w,Z,r,ax){
let racer=j===7,old=j===12
if(racer){
soft(p,carbon06,0,.123,-.272,1.416,.077,2.876,.037)
loft(p,m,[[-Z+.218,.16,.168,.426],[-1.347,.286,.179,.628],[-.751,.211,.176,.925],[-.423,.284,.163,.898],[-.15,.319,.169,.582],[.571,.272,.157,.516],[1.943,.137,.204,.346],[Z-.115,.128,.163,.213]])
let cover=hinge(p,0,.571,.496,'引擎盖','x',-1.126)
loft(cover,m,[[0,.241,-.076,.009],[.911,.149,-.251,-.118],[1.353,.142,-.312,-.218]])
for(let s of sides){
let pod=group(p,.428*s,.149,-.257)
loft(pod,m,[[-.916,.087,0,.124],[-.541,.214,0,.259],[.434,.304,0,.402],[.531,.273,.016,.382]])
soft(pod,carbon06,0,.207,.519,.466,.252,.057,.025)
for(let z of [ax,-ax])for(let y of [.179,.421])for(let d of sides)pipe(p,trim06,[.133*s,y,z+.346*d],[s*.733,r,z],.019)
for(let z of [.203,-.54])pipe(p,chrome06,[.223*s,.438,z],[.611*s,.6,z],.014)
blob(p,trim06,s*.633,.61,.21,.094,.047,.074)
for(let z of [Z-.184,-Z+.192]){let front=z>0;let W=front?.858:.541
soft(p,m,s*W,front?.202:.726,z,.034,front?.283:.431,.467,.014)
if(s===1)loop06(3,k=>soft(p,k===0?trim06:m,0,(front?.105:.62)+k*.064,z-.099*k,W*2,.038,.222,.016).rotation.x=front?.136:-.161)
pipe(p,carbon06,[.076*s,.256,z],[s*.124,front?.131:.74,z-.053],.033)}
}
blob(p,carbon06,0,.557,-.008,.254,.147,.379)
sweep06(p,trim06,[[-.226,.655,-.24],[-.249,.83,.042],[0,.791,.379],[.249,.83,.042],[.226,.655,-.24]],.024)
pipe(p,trim06,[0,.791,.376],[0,.506,.408],.023)
titlePlate(p,'07',0,.366,Z-.576,.231,.246,'#ffffff').rotation.x=-1.403
ring(p,chrome06,0,.84,-.492,.103,.018);cyl(p,carbon06,0,.84,-.512,.095,.059,'z')
return p}
soft(p,trim06,0,.221,0,1.083,.144,Z*1.78,.061)
let f=old?.946:.607,front=old?.363:.491,back=old?-.956:-.514,h=old?1.581:1.272
soft(p,calf06,0,.371,(front+back)/2,1.054,.083,front-back,.026)
let hood=hinge(p,0,f,front,'引擎盖','x',-1.185)
let trunk=hinge(p,0,f,back,'后备箱','x',1.158)
let hl=Z-front-.119
loft(hood,m,[[0,.566,-.347,.067],[hl*.27,.454,-.371,.098],[hl,.363,-.389,.082]])
soft(p,m,0,f-.45,front+hl*.519,.706,.305,hl,.061)
soft(p,trim06,0,f-.282,front+hl*.519,.535,.231,hl*.741,.054)
loop06(6,k=>cyl(p,rim06,0,f-.119,front+.152+hl*k*.11,.052,.109))
soft(trunk,m,0,-.163,-(Z+back)*.5,1.08,.35,Z+back-.021,.157)
soft(p,m,0,.455,back-(Z+back)*.5,1.04,.269,Z+back,.114)
for(let s of sides){
let door=hinge(p,.536*s,0,front,s<0?'左车门':'右车门','y',-s*1.12)
if(old){
soft(door,m,0,.658,-.648,.11,.637,1.285,.047)
soft(door,calf06,-.064*s,.698,-.647,.052,.507,1.179,.024)
soft(door,chrome06,.065*s,.835,-1.023,.046,.045,.18,.022)
loop06(13,k=>box(hood,.0===k?chrome06:trim06,s*(.368+.071*k/12),-.134,hl-.126-k*.044,.024,.269,.015))
soft(p,trim06,s*.657,.208,0,.433,.082,1.84,.029)
soft(p,m,s*.427,.542,front+.299,.213,.554,.634,.061)
soft(p,chrome06,s*.549,.674,front+.271,.036,.035,.551,.014)
loop06(5,k=>box(p,rim06,s*(.549+.059*k),.252,0,.022,.012,1.395))
for(let d of sides){let z=ax*d
skinMesh(p,m,38,7,(u,v)=>{let a=lerp(-.231,3.372,u),rad=r+.083+.035*Math.sin(v*PI)
return [s*(.489+.384*v),r+rad*Math.sin(a),z+rad*Math.cos(a)]})
curve06(p,chrome06,39,u=>[s*.876,r+(r+.085)*Math.sin(lerp(-.231,3.372,u)),z+(r+.085)*Math.cos(lerp(-.231,3.372,u))],.013)}
pipe(p,chrome06,[s*.355,.56,Z-.154],[s*.546,.772,Z-.241],.033)
cyl(p,chrome06,s*.526,.756,Z-.209,.159,.229,'z');cyl(p,lamp06,s*.526,.756,Z-.088,.133,.022,'z')
}else{
pipe(door,trim06,[0,.66,0],[0,.39,-.872],.034);pipe(door,trim06,[0,.39,0],[0,.66,-.874],.034)
for(let z of [ax,-ax]){pipe(p,chrome06,[s*.444,.257,z-.102],[s*.715,.396,z],.021);pipe(p,m,[s*.379,.639,z*.643],[s*.633,.301,z],.031)}
}
for(let z of [front,back])pipe(p,old?m:trim06,[.527*s,f,z],[s*.472,h,z===front?front-.219:back],.037)
pipe(p,old?m:trim06,[.468*s,h,front-.22],[.468*s,h,back],.039)
soft(p,old?calf06:carbon06,.249*s,.67,back+.157,.413,.624,.196,.081)
soft(p,old?calf06:carbon06,.249*s,.469,back+.383,.414,.189,.489,.082)
cyl(p,tail06,.393*s,.614,-Z,.079,.079,'z')
}
soft(p,old?chrome06:trim06,0,f-.256,Z-.077,.653,.561,.135,.05)

soft(p,carbon06,0,f-.245,Z,.576,.497,.041,.019)
loop06(22,k=>box(p,chrome06,(k-10.5)*.024,f-.246,Z+.023,.009,.485,.009))
soft(p,chrome06,0,.26,Z+.017,1.52,.076,.083,.023)
ring(p,chrome06,-.251,f-.039,front-.304,.151,.014)
if(old){
soft(p,mat(0x2f2124,.07,.693),0,h,back+.53,1.072,.139,1.218,.061)
facePoly(p,glazing06,[[-.51,f,front],[.51,f,front],[.471,h,front-.22],[-.471,h,front-.22]])
soft(p,m,0,1.229,back,1.075,.611,.089,.036);soft(p,windowMat,0,1.245,back-.048,.76,.321,.032,.012)
cyl(p,chrome06,0,f+.136,Z-.123,.026,.114);ring(p,chrome06,0,f+.212,Z-.118,.052,.008)
}else{for(let z of [back,front-.217])pipe(p,carbon06,[-.474,h,z],[.474,h,z],.035);loop06(4,k=>{cyl(p,carbon06,(k-1.5)*.201,h+.082,-.042,.089,.109,'z');cyl(p,lamp06,(k-1.5)*.201,h+.082,.024,.07,.026,'z')})}
return p}
for(let i of cars)goods[i][5]=()=>bespokeMotor(i)

