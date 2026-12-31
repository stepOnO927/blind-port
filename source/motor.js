function hinge(parent,x,y,z,name,axis,angle){let o=group(parent,x,y,z);o.userData.joint={name,axis,angle};return o}
const hingeMasters06=new Map()
function hingedModel(i){
if(hingeMasters06.has(i))return hingeMasters06.get(i).clone()
let o=goods[i][5](),bounds=new T.Box3().setFromObject(o,true),p=base(),l=bounds.getSize(V())
// Batch stationary geometry once. Preserve a separate local pivot for each moving component.
let pivots=o.children.filter(child=>child.userData.joint||child.userData.spin06||child.userData.rotor06||child.userData.strap06)
for(let q of pivots)o.remove(q)
let fixed=compact(o)
for(let q of pivots){
 let children=base()
 children.add(...q.children.slice())
 q.add(compact(children))
 fixed.add(q)}
fixed.position.sub(bounds.getCenter(V()));p.add(fixed);p.scale.setScalar(goods[i][2]/Math.max(...l.toArray()));hingeMasters06.set(i,p);return p.clone()}
function motor(i){
let p=base(),j=i==19?14:i-110
let [len,w,z1,z2,y,r,roof,back,open]=[
[4.3,.86,.65,-.86,.78,.342,1.31,-1.4,1],[4.9,.92,.93,-1.24,.87,.36,1.48,-1.76],[4.15,.88,.92,-1.14,.864,.34,1.4,-1.89],[4.6,.989,.64,-.79,.714,.339,1.16,-1.51],[5.4,.98,1.15,-.95,1.12,.431,1.89,-1.25],[7.8,.92,2.46,-2.42,.94,.36,1.55,-2.92],[4.75,.968,1.08,-1.41,1.183,.469,1.89,-2.12],[4.48,.628,.31,-.49,.542,.372,.931,-.795,1],[4.31,.91,.91,-.89,.833,.35,1.32,-1.48,1],[2.65,.79,.765,-.764,.72,.287,1.54,-1.14],[4.84,.924,1.11,-1.43,.984,.371,1.56,-2.1],[5.55,1.025,2.07,.691,1.04,.42,2.015,.53],[4,.81,.53,-.923,.959,.417,1.69,-1.31],[2.74,.778,.64,-.556,.72,.364,1.39,-.721,1],[4.386,.91,.83,-.91,.846,.352,1.345,-1.58]][j]
let m=[lagoon,inkBlack,sand,mustard,cobalt,ivory,sage,cardinal,copper,chalk,teal,navy,wine,orange,cardinal][j],Z=len/2,boxy=[4,6,9,11,12,13].includes(j),F=Z-(boxy?.175:.519),top=y+(boxy?-.018:-.102),front=y*(boxy?.96:.715),racing=j===7
if(racing)w=.496
let vx=racing?.843:w-.087,axle=Z-r-.317,low=r*.56
soft(p,black,0,low,0,1.75*w,.146,len*.954,.051)
loft(p,m,[[-Z,w*.84,low,y*.9],[-Z+.164,w,low,y], [z2,w,low,y],[z1,w,low,y],[F,w*.989,low,top],[Z,w*.846,low,front]])
let hood=hinge(p,0,y+.002,z1,'引擎盖','x',-1.08),hl=Z-z1
// Recessed engine bay under the hinged bonnet.
soft(p,black,0,y+.008,z1+hl*.443,w*1.3,.029,hl*.799,.014)
for(let u of sides)for(let k=0;k<5;k++){cyl(p,steel,u*.167*w,y+.043,z1+hl*(.248+k*.106),.054,.06);pipe(p,chrome,[u*.167*w,y+.067,z1+hl*(.248+k*.106)],[u*.49*w,y+.023,z1+hl*(.248+k*.106)],.017)}
soft(p,dark,0,y+.046,z1+hl*.46,.161,.09,hl*.66);box(p,brass,0,y+.094,z1+hl*.4,.043,.005,hl*.31)
loft(hood,m,[[0,w*.86,-.009,.129],[hl*.79,w*.836,-.026,.109],[hl*.965,w*.74,front-y-.032,front-y+.025]])
let boot=hinge(p,0,y,z2,'后备箱','x',1.12),bl=Z+z2
box(p,leather,0,y+.003,z2-bl*.5,w*1.45,.022,bl*.873)
for(let u of sides){box(p,black,u*.664*w,y+.04,z2-bl*.51,.043,.068,bl*.85);box(p,chrome,u*.485*w,y+.023,z2-bl*.53,.022,.017,bl*.746)}
if(j===4){for(let u of sides)soft(p,m,w*.927*u,1.254,z2-bl*.49,.127,.32,bl);soft(boot,m,0,.12,-bl+.055,1.87*w,.31,.116)}
else soft(boot,m,0,.057,-bl*.484,w*1.741,.121,bl*.947,.044)
let tint=mat(0x244457,.37,.091,{transparent:true,opacity:.58,depthWrite:false,side:T.DoubleSide}),h=roof-y,upright=boxy?.197:.53
if(!open){soft(p,m,0,roof,(z1+z2-upright)/2,w*1.508,.091,z1-z2-upright+.128,.043)
facePoly(p,tint,[[-w*.788,y+.11,back],[w*.788,y+.11,back],[w*.741,roof,z2],[-w*.741,roof,z2]])}
if(![7,8].includes(j))facePoly(p,tint,[[-w*.885,y+.13,z1],[w*.885,y+.13,z1],[w*.717,roof,z1-upright],[-w*.717,roof,z1-upright]])
for(let s of sides){
for(let z of [-axle,axle]){
if(j===8&&s===1&&z>0)cyl(p,steel,vx*s,r,z,.15,.218,'x')
else boltedWheel(p,vx*s,r,z,r,racing?.361:.235,j===12?16:j%5+4)
let curve=[];for(let k=0;k<=16;k++)curve.push([s*(vx+.095),r+(r+.041)*Math.sin(k*PI/16),z+(r+.06)*Math.cos(k*PI/16)])
tube(p,boxy?dark:m,curve,boxy?.048:.027)}
let a=hinge(p,s*w*.962,0,z1-.047,s<0?'左车门':'右车门','y',-s*1.14),len=Math.min(1.31,z1-z2-.03)
soft(a,m,0,(y+low)/2,-len/2,.111,y-low+.026,len-.025,.029)
soft(a,chrome,s*.067,y-.096,-len*.817,.021,.036,.133)
if(!open)facePoly(a,tint,[[0,y,-.008],[0,y,-len],[-s*.212*w,roof,-len],[-s*.212*w,roof,-upright]])
if(!open&&z1-len-z2>.13){
facePoly(p,tint,[[s*.945*w,y,z1-len],[s*.913*w,y,z2],[s*.727*w,roof,z2],[s*.745*w,roof,z1-len]])
for(let k=z1-len;k>=z2;k-=1)pipe(p,dark,[s*.935*w,y,k],[s*.746*w,roof,k],.038)}
if(!racing){pipe(p,m,[s*.916*w,y+.08,z1],[s*.736*w,roof,z1-upright],.032)
if(!open||j===13){pipe(p,m,[s*.919*w,y,back],[s*.736*w,roof,z2],.061)}
pipe(a,black,[0,y-.048,-.13],[s*.123,y+.097,-.14],.019);blob(a,m,s*.132,y+.118,-.14,.098,.054,.07)}
let seat=group(p,(racing?0:s*w*.449),y,z1-len*.77)
soft(seat,j===110||j===1?tea:leather,0,.127,0,.405,.319,.145,.06).rotation.x=-.21
soft(seat,leather,0,.337,-.061,.236,.138,.103,.048);for(let k=-2;k<=2;k++)box(seat,tea,k*.057,.155,.073,.006,.192,.006)
if(j===12||j===110||j===6||j===0){cyl(p,chrome,s*w*.65,front*.78,Z,.131,.069,'z');cyl(p,headlight,s*w*.65,front*.78,Z+.04,.096,.044,'z')}
else{soft(p,black,s*w*.618,front*.79,Z,.336,.133,.064,.031);for(let k=-1;k<=1;k++)cyl(p,headlight,s*w*.618+.096*k,front*.79,Z+.039,.039,.027,'z')}
soft(p,tail,s*w*.58,y*.704,-Z,.37,.116,.048,.026);cyl(p,chrome,s*w*.586,low,-Z,.049,.16,'z');cyl(p,rubber,s*w*.586,low,-Z-.08,.038,.009,'z')
soft(p,dark,s*w,low,0,.079,.076,axle*1.46)
if([2,3,7,14].includes(j)){soft(boot,m,s*.51,.193,-bl*.713,.083,.224,.127);if(s>0)soft(boot,m,0,.302,-bl*.713,vx*1.92,.05,.249)}
if(j===7){box(p,m,s*.741,.22,Z-.07,.571,.047,.337);box(p,m,s*.89,.308,Z-.071,.062,.193,.314)}
}
soft(p,leather,0,y+.066,z1-.078,w*1.709,.128,.227)
ring(p,black,-w*.385,y+.166,z1-.297,.124,.019);for(let k=0;k<3;k++){let x=-w*.385+.063*(k-1);cyl(p,steel,x,y+.108,z1-.205,.03,.03,'z');cyl(p,dark,x,y+.108,z1-.226,.024,.013,'z')}
soft(p,black,0,front*.62,Z,.625,front*.363,.06,.023)
for(let k=-7;k<=7;k++)box(p,j===12||j===5?chrome:steel,k*.039,front*.62,Z+.031,.009,front*.309,.013)
soft(p,chrome,0,low+.051,Z,.972*w*1.74,.071,.089,.03)
box(p,ivory,0,y*.475,-Z-.01,.351,.117,.034);titlePlate(p,'BP • '+i,0,y*.475,-Z-.028,.325,.093,'#141821',PI)
if(j===11){soft(p,sand,0,1.328,-1.124,1.99,1.76,3.27,.057);for(let s of sides)for(let k=0;k<15;k++)box(p,ivory,s*1,1.329,-2.68+.217*k,.012,1.69,.019)}
if(j===6){boltedWheel(p,0,1.11,-Z-.124,.398,.24,6);for(let u of sides)pipe(p,black,[u*.664,roof+.067,z2],[u*.664,roof+.067,z1-.382],.036)}
if(j===12)for(let s of sides)box(p,wood,.916*s,.25,0,.29,.06,1.61)
if(j===13)for(let s of sides)tube(p,steel,[[s*.65,.66,-1],[s*.62,1.42,-.5],[s*.62,1.42,.29],[s*.65,.64,.79]],.034)
return p}
