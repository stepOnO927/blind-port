// Close inspection additions to the earlier catalogue, in each model's native coordinates.
const refurbished07=[21,22,23,24,25,26,27,28,29,30,31,32,33,39,40,41,43,48,53,54,55,56,57,58,83,84,89,92,124,126,128,129,130,131,132,165,172,173,178,189,252,254,258,259,267,269,276,281,286,316]
function renew07(id,p){
const W=oak,F=calf06,G=aurum06,S=rim06,K=trim06,I=ivory,D=denim,N=loop06,TW=twice06
let box3=new T.Box3().setFromObject(p,true),dim=box3.getSize(V()),center=box3.getCenter(V())
let B=(m,...a)=>soft(p,m,...a),C=(m,...a)=>cyl(p,m,...a),E=(m,...a)=>blob(p,m,...a),L=(m,...a)=>pipe(p,m,...a),A=(m,...a)=>curve06(p,m,...a)
if([21,22,124,126].includes(id)){
TW(s=>{
 let z=s*.682
 for(let t of sides){
 let x=t*(id===22?.028:.087)
 hoop(p,S,x,.343,z,.139,.006)
 N(18,(k,a)=>C(K,x,.343+.121*Math.sin(a),z+.121*Math.cos(a),.005,.009,'x',8))
 if(id===126)N(36,(k,a)=>B(tread06,t*.04,.343+.337*Math.cos(a),z+.337*Math.sin(a),.069,.031,.041,.005).rotation.x=a)
 }
 A(id===126?brake06:S,26,u=>[0,.343+.373*Math.sin(PI*(.147+.68*u)),z+.373*Math.cos(PI*(.147+.68*u))],.016)
 if(id===22)return
 A(K,22,u=>[s*(.282-.243*u),1.028-.436*u+.061*Math.sin(PI*u),.361+.267*u*u],.007)
 N(11,j=>C(S,s*(.278+j*.008),1.036,.332,.024,.004,'x',12))
 L(S,[s*.119,.577,-.483],[s*.119,.776,-.237],.023)
 B(K,s*.142,.33,-.131,.128,.03,.064,.01)
})
if(id===21||id===124){
 TW(s=>{B(F,s*.207,.585,-.573,.19,.281,.394,.039);B(calf06,s*.207,.699,-.572,.217,.098,.407,.021)
 for(let u of [-.093,.093]){B(K,s*.313,.578,-.577+u,.012,.241,.04,.005);B(G,s*.322,.576,-.577+u,.014,.052,.047,.006)}})}
if(id===126){B(I,0,.994,.51,.264,.224,.038,.018).rotation.x=-.224;titlePlate(p,'62',0,.984,.544,.184,.119,'#1c2233')}
if(id===22){let x=.042;for(let z of [-.67,-.043])hoop(p,S,x,.318,z,.088,.006)
 for(let v of [-1,1])L(K,[x,.318+v*.087,-.67],[x,.318+v*.087,-.043],.004)}
}
if(id===23){
 B(D,0,.62,.711,1.651,.078,.551,.037)
 for(let t of sides){
 for(let a of [-.136,-.109,.108,.136])B(linen,0,.66,.711+a,1.59,.004,.013,.001)
 let q=B(D,t*.821,.491,.711,.041,.264,.54,.017);q.rotation.z=t*.035
 let g=group(p,t*.437,.821,-.644);g.rotation.x=-.28;g.rotation.z=.14*t
 soft(g,linen,0,0,0,.521,.438,.172,.08);blob(g,F,0,0,.083,.023,.023,.01)
 }
 N(21,k=>L(linen,[-.74+.073*k,.655,.976],[-.74+.073*k,.601,1.033],.006))
}
if(id===24||id===25){
 TW(s=>{
 let g=group(p,s*(id===24?.765:.241),.631,-.088);g.rotation.set(-.283,.364*s,.12*s)
 let m=id===24?linen:denim
 soft(g,m,0,0,0,.391,.368,.162,.069)
 N(16,(k,a)=>{let x=.174*Math.sign(Math.sin(a))*Math.abs(Math.sin(a))**.35,y=.161*Math.sign(Math.cos(a))*Math.abs(Math.cos(a))**.35
 blob(g,F,x,y,.074,.008,.008,.005)})
 blob(g,G,0,0,.083,.018,.018,.008)
 })
}
if(id===27){let q=group(p,.218,.906,-.205);q.rotation.y=.435;C(G,-.413,.884,.233,.013,.022)
 for(let k=0;k<5;k++)for(let j=0;j<=k;j++){
 let m=[I,brake06,jade,K,mustard,denim][(k*4+j)%6]
 blob(q,m,(j-k*.5)*.062,0,.054*k,.03,.03,.03)}
 pipe(q,W,[-.51,.044,-.677],[.162,.044,.427],.008)}
if([28,29,30,31,32,33].includes(id)){
 for(let s of sides)for(let t of sides){
 let x=center.x+s*dim.x*.402,z=center.z+t*dim.z*.371
 C(G,x,box3.min.y+.011,z,.029,.036);C(K,x,box3.min.y-.014,z,.026,.022)}
 if(id===30||id===33||id===31){
 let x=center.x-dim.x*.153,y=box3.max.y
 for(let k=0;k<3;k++){let h=group(p,x,y+.021+k*.043,center.z);h.rotation.y=k*.123
 soft(h,[F,D,K][k],0,0,0,.273,.041,.174,.006);box(h,linen,0,0,.003,.268,.031,.174)}
 C(cream,x,y+.163,center.z,.06,.066,'y');ring(p,G,x,y+.196,center.z,.056,.003,'y')}
}
if([39,40,41,43,48,172,173,178,189,267,269,276,316].includes(id)){
 // Folding rear service panels with separate fasteners, grille and serial plate.
 let g=group(p,center.x,center.y,box3.min.z+.017*dim.z);g.scale.set(dim.x,dim.y,dim.z);g.rotation.y=PI
 soft(g,id===316?F:K,0,-.137,0,.693,.416,.074,.017)
 for(let t of sides)for(let s of sides)cyl(g,S,t*.311,-.137+s*.172,.041,.012,.013,'z',8)
 N(11,k=>box(g,id===316?W:S,-.103,-.284+k*.029,.042,.332,.009,.018))
 soft(g,id===316?G:ivory,.17,-.132,.041,.179,.122,.011,.002)
 titlePlate(g,'SN '+(17641+id*69),.17,-.114,.051,.147,.026,'#262625')
 N(22,k=>box(g,K,.103+k*.0063,-.152,.05,k%3?.003:.005,.034,.005))
 if(id===39)for(let i=0;i<3;i++){let a=group(p,-.257+i*.196,1.28-.086*i,.392);a.rotation.z=.115*(i-1)
 box(a,ivory,0,0,0,.137,.16,.005);box(a,[D,brake06,jade][i],0,.01,.004,.119,.109,.003);cyl(a,S,.023,.074,.007,.016,.014,'z')}
}
if([26,53,54,55,56,57,58,252,258,259].includes(id)){
 let x=box3.min.x+dim.x*.25,z=box3.min.z,y=center.y-dim.y*.203,r=Math.min(dim.x*.029,dim.y*.092)
 B(K,x,y,z,.39*dim.x,r*3.2,r,.007)
 N(5,k=>{let t=x+(k-2)*dim.x*.069;C(k%2?brake06:G,t,y,z-r*.678,r*.762,r*.52,'z',22)
 C(K,t,y,z-r*.987,r*.487,r*.122,'z',18)})
 A(K,29,t=>[x-dim.x*.138+dim.x*.187*t,y-.125*dim.y*Math.sin(PI*t),z-r-.089*dim.z*Math.sin(PI*t)],r*.167)
 if(id===258||id===259)TW(s=>{B(W,s*.504,0,.029,.033,.69,.175,.012);TW(t=>C(G,s*.502,t*.309,.117,.009,.007,'z'))})
 if(id===53||id===54)N(10,k=>B(k<6?jade:k<8?mustard:cardinal,.062+.016*k,box3.min.y+dim.y*.415,box3.max.z-.004,.009,.011,.012,.002))
}
if([83,84,286].includes(id)){
 TW(s=>{let x=s*(id===83?.131:.06)
 let g=group(p,x,dim.y*.301,box3.min.z);g.scale.set(.089,dim.y*.186,.012);g.rotation.y=PI
 box(g,id===286?jade:K,0,0,0,.911,1,.21)
 for(let j=0;j<7;j++)box(g,j<3?mustard:ivory,0,.35-.077*j,.126,.722-.062*j,.041,.03).rotation.z=.221
 titlePlate(g,'07',0,-.263,.162,.711,.179)})
}
if([89,92,254].includes(id)){
 let z=box3.min.z,x=center.x
 B(K,x,.002,z+.007,.044,.883,.026,.012).rotation.z=.087
 C(G,x,-.186,z,.052,.016,'z',32);N(8,(k,a)=>C(K,x+.038*Math.sin(a),-.186+.038*Math.cos(a),z-.008,.0025,.006,'z'))
}
if([128,129,130,131,132].includes(id)){
 let wood=id===130, b=id===132,water=id!==128
 TW(s=>{
 let w=id===131?.312:b?.362:.333
 let m=wood?chrome06:b?linen:trim06
 A(m,26,t=>[s*w*(.88+.132*Math.sin(t*PI)-.54*t**6),.21+.049*t,-.933+t*1.789],wood?.012:.018)
 N(6,k=>L(m,[s*w*.89,.093,-.851+.23*k],[s*w*.94,.214,-.851+.23*k],.008))
 if(wood||b){B(K,.186*s,.21,-.856,.019,.033,.206,.008);L(S,[s*.181,.214,-.928],[s*.181,.29,-.928],.012)}
 })
 if(water&&id!==131){
 let q=group(p,0,.053,-1.032)
 cyl(q,K,0,0,0,.074,.138,'z');N(3,(k,a)=>{let g=group(q,0,0,-.094);g.rotation.z=a;blob(g,G,.032,.063,0,.037,.071,.018).rotation.y=.516})}
 if(wood){for(let i=0;i<9;i++)B(W,(i-4)*.062,.226,.476,.058,.018,.563-.032*Math.abs(i-4),.006)
 for(let s of sides)L(S,[s*.336,.192,.211],[s*.276,.446,.103],.009)
 B(glazing06,0,.331,.154,.577,.229,.018,.006).rotation.x=-.382}
 if(id===128){TW(s=>{B(brake06,s*.328,-.01,.719,.141,.041,.927,.021);A(brake06,16,u=>[s*.328,-.01+.17*u*u,1.124+.186*u],.036)})}
}
if(id===165){B(S,0,-.12,.209,.264,.125,.12,.018);C(K,0,-.126,.29,.081,.081,'z');C(glass,0,-.126,.338,.071,.019,'z');ring(p,S,0,-.126,.351,.069,.007)}
if(id===281){for(let s of sides){B(G,s*.477,.124,.091,.112,.044,.013,.005).rotation.z=s*.333
 N(24,k=>box(p,ivory,s*.269,-.409+k*.026,.091,.004,.013,.006))}
 titlePlate(p,'FINAL     /     10',0,-.357,.101,.321,.038,'#dfb969')}
return p}
for(let i of refurbished07){let previous=goods[i][5];goods[i][5]=()=>renew07(i,previous().clone())}

