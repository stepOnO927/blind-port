
// Mechanical and electronic movements. Local watch front is +Z.
const aurum06=finish06(0xe4ac4c,.876,.198,.53),rose06=finish06(0xce8563,.849,.223),platinum06=finish06(0xe5e7e8,.894,.152),blued06=finish06(0x092338,.57,.227),enamel06=finish06(0x004539,.35,.186),ruby06=finish06(0x990820,.48,.129)
const timepieces06=[3,69,70,80,192,193,194,195,196,197],faces06=new Map()
function dialArt06(i){
if(!faces06.has(i))faces06.set(i,texture(1024,1024,(c,w,h)=>{
let ix=timepieces06.indexOf(i),light=[69,80,194,195,196].includes(i),fg=light?'#292328':'#faf4d6',golden=light?'#8d5b1c':'#e2b668',paper=['#122c3b','#efdec0','#054b36','#e5d8b7','#152631','#132c59','#e8e4d6','#cec2aa','#f2e9d7','#072734'][ix]
rect(c,paper,0,0,w,h)
let print=(s,x,y,size,col,font='Georgia')=>txt(c,s,x,y,size,col,font,600)
if(i===192){rect(c,'#141925',0,0,w,h);rect(c,'#88a094',81,272,862,531);rect(c,'#9bad9c',98,288,823,498);print('CASIO',251,144,104,'#f1f2ec','Arial');print('QUARTZ',756,157,63,'#dfce8b','Arial');print('TH     12-31',511,377,84,'#273125','monospace');print('10:09:27',508,619,162,'#1b2b23','monospace');print('WATER RESIST',512,918,64,'#ce944b','Arial');return}
for(let j=0;j<850;j++){c.save();c.translate(512,512);c.rotate(j*TAU/850);rect(c,'rgba(255,255,255,'+(.027+.018*Math.sin(j*17.39))+')',0,0,1.4,521);c.restore()}
let shade=c.createLinearGradient(177,109,861,914);shade.addColorStop(0,'#0003');shade.addColorStop(.4,'#ffffff18');shade.addColorStop(.6,'#fff0');shade.addColorStop(1,'#08080d54');rect(c,shade,0,0,w,h)
let rim=(x,y,r,col,width)=>{c.strokeStyle=col;c.lineWidth=width;c.beginPath();c.arc(x,y,r,0,TAU);c.stroke()}
if(i!==69)for(let v of [497,461,456])rim(512,512,v,golden,2)
let roman=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI']
function ticks(x,y,r,r2,n,d){loop06(n,(k,a)=>{c.save();c.translate(x,y);c.rotate(a);rect(c,fg,k%5?-1.2:-2.5,-r,k%5?2.4:5,k%5?r-r2:d);c.restore()})}
ticks(512,512,491,474,60,34)
if([69,80,194,196,197].includes(i))loop06(12,(k,a)=>{
let x=512+396*Math.sin(a),y=512-396*Math.cos(a);print(i===80?String(k||12):roman[k],x,y,69,fg)})
if(i===70){rect(c,'#d6ba78',316,119,392,72);rect(c,'#ffffef',321,124,382,62);print('THURSDAY',512,157,47,'#1a1719');rect(c,'#fffdec',803,454,139,117);print('31',869,516,93,'#14191d','Arial')}
if([3,193].includes(i)){print('AUTOMATIC',512,707,39,fg,'Arial');print('DIVER   /   200 m',512,762,32,fg,'Arial')}
if([194,195,197,80].includes(i)){
let sub=(x,y,k)=>{circle(c,x,y,139,golden);circle(c,x,y,131,light?'#f3eada':'#122430');ticks(x,y,125,113,30,21);print(k,x,y-57,29,fg,'Arial');rim(x,y,92,golden,1.3);c.save();c.translate(x,y);c.rotate(x*.087);rect(c,golden,-3,-96,6,124);c.restore();circle(c,x,y,11,golden)}
if(i===195||i===197){sub(314,505,'24');sub(707,505,'30')}
if(i===80)sub(512,732,'60')
else{circle(c,512,721,112,golden);circle(c,512,721,105,'#122035');circle(c,511,699,51,'#ebbd67');circle(c,489,681,42,'#172539')
for(let j=0;j<17;j++){let a=TAU*j/17;circle(c,512+Math.cos(a)*76,721+Math.sin(a)*76,3,'#eacca2')}
print('☼',512,779,28,golden)}
}
if(i===196){for(let q=0;q<33;q++)rim(512,512,q*6+31,'#94714a55',1.5);print('ROYAL   1897',512,733,43,golden)}
let title=['ASTER','NORD','ROLEX','CALIBRE  XII','CASIO','SEIKO','LONGINES','PATEK  PHILIPPE','REGAL','THE LAST MERIDIAN'][ix]
print(title,512,307,i===197?35:i===195?45:57,fg);print(['PROFESSIONAL','QUARTZ','OYSTER PERPETUAL','17 JEWELS','','AUTOMATIC','MOONPHASE','GENÈVE','N° 146','Nº 001 / 001'][ix],512,359,24,fg,'Arial')
if(i===70){print('DAY-DATE',512,729,35,'#fcdd8e');print('SUPERLATIVE CHRONOMETER',512,765,20,fg,'Arial')}
if(i===195){rect(c,'#23202a',362,383,294,56);print('THU   DEC',512,411,37,'#fffdeb','monospace')}
}))
return faces06.get(i)}
function clockGear06(p,x,y,z,r,metal,n){
let q=group(p,x,y,z);q.userData.spin06=(x<0?1:-1)*TAU/(n*1.9)
ring(q,metal,0,0,0,r*.829,r*.069)
loop06(n,(k,a)=>{box(q,metal,r*.896*Math.sin(a),r*.896*Math.cos(a),0,r*3.02/n,r*.19,.012).rotation.z=-a})
loop06(6,(k,a)=>pipe(q,metal,[0,0,0],[r*.8*Math.sin(a),r*.8*Math.cos(a),0],r*.037))
cyl(q,chrome06,0,0,0,r*.19,.032,'z',16);cyl(q,ruby06,0,0,-.019,r*.08,.006,'z',10)}
function atelierTime06(i){
let p=base(),ix=timepieces06.indexOf(i),pocket=[80,196,197].includes(i),dive=i===3||i===193,day=i===70,rectangular=i===69||i===192,resin=i===192,bracelet=i===3||day,metal=[rim06,platinum06,aurum06,platinum06,trim06,rim06,rose06,platinum06,aurum06,aurum06][ix],dark=[69,80,194,195,196].includes(i),strap=i===194?calf06:i===195?mat(0x352528,.075,.339):resin?wall06:carbon06
let radius=dive?.504:day?.476:.45,face=dive?.368:day?.396:.405
const D=(m,r,z,h,x=0,y=0)=>cyl(p,m,x,y,z,r,h,'z',80)
if(rectangular){
let x=resin?1.06:.726
soft(p,metal,0,0,0,x,.942,.212,.095);soft(p,resin?rim06:trim06,0,0,.08,x*.934,.866,.086,.038)
soft(p,resin?blued06:metal,0,0,.116,x*.913,.829,.038,.017)
sticker(p,dialArt06(i),0,0,.139,x*.854,.764)
if(resin)twice06(s=>twice06(t=>cyl(p,rim06,s*.539,t*.248,0,.046,.105,'x')))
else cyl(p,metal,x*.5+.024,0,0,.066,.082,'x')
}else{
D(metal,radius,.001,.186);D(trim06,radius*.981,.093,.019)
ring(p,metal,0,0,.091,radius*.958,.024);D(metal,radius*.943,.108,.037)
D(dive?blued06:metal,face+.059,.133,.016)
ring(p,metal,0,0,.14,face+.007,.008)
let label06=dialArt06(i),matFace=mapped(label06,.182,.48)
mesh(p,new T.CircleGeometry(face,96),matFace,0,0,.147)
if(day||i===196||i===197){
loop06(day?100:76,(k,a)=>{let r=face+.037;let o=box(p,k%2?metal:bronze06,r*Math.sin(a),r*Math.cos(a),.144,day?.013:.011,.048,.015);o.rotation.z=-a;o.rotateY(.45)})}
if(dive){
loop06(60,(k,a)=>{let r=.426
let q=box(p,ivory,r*Math.sin(a),r*Math.cos(a),.151,k%5?.006:.011,k%5?.021:.052,.009);q.rotation.z=-a
let f=box(p,rim06,.503*Math.sin(a),.503*Math.cos(a),.044,.023,.017,.087);f.rotation.z=-a})
if(i===193){cyl(p,trim06,.357,-.359,.041,.08,.169,'x').rotation.z=-2.28;let g=mesh(p,new T.RingGeometry(.379,.428,60,1,0,2.03),ruby06,0,0,.143)}
loop06(5,(k,a)=>{let x=(k+1)*PI/3;titlePlate(p,String((k+1)*10),.425*Math.sin(x),.425*Math.cos(x),.161,.055,.034,'#fff').rotation.z=-x})
}
if(dive||day||i===195)loop06(12,(k,a)=>{
if(day&&(k===3||k===0))return
let q=group(p,.318*Math.sin(a),.318*Math.cos(a),.158);q.rotation.z=-a
if(dive&&k%3){cyl(q,metal,0,0,0,.024,.013,'z',20);cyl(q,silk06,0,0,.01,.018,.009,'z',18)}
else{box(q,metal,0,0,0,.027,.069,.014);box(q,dive?silk06:dark?blued06:cream,0,0,.008,.011,.056,.006)}
})
if(pocket){cyl(p,metal,0,.505,0,.067,.131);loop06(12,k=>ring(p,metal,0,.503+.0057*k,0,.065,.0025,'y'));ring(p,metal,0,.626,0,.091,.017)}
else{cyl(p,metal,radius+.029,0,0,.076,.143,'x',40)
loop06(20,(k,a)=>box(p,metal,radius+.066,.077*Math.sin(a),.077*Math.cos(a),.07,.006,.008).rotation.x=-a)
cyl(p,i===194?blued06:metal,radius+.104,0,0,.05,.023,'x')
if(i===195||i===3)twice06(s=>cyl(p,metal,radius,s*.174,0,.048,.142,'x'))}
}
if(!resin)for(let [a,L,b,z,alloy] of [[1.03,.218,.038,.179,dark?blued06:metal],[-.908,.309,.024,.198,dark?blued06:metal],[3.43,.332,.006,.211,i===197?aurum06:ruby06]]){
let q=group(p,0,0,z);q.rotation.z=a;q.userData.spin06=-TAU/(z>.21?60:z>.19?3600:43200)
facePoly(q,alloy,[[0,-.064,0],[-b*.52,.071,0],[-b*.39,L*.84,0],[0,L,0],[b*.39,L*.84,0],[b*.52,.071,0]])
if(b>.009)box(q,dark?platinum06:ivory,0,L*.549,.004,b*.34,L*.608,.003)}
if(!resin){D(metal,.026,.218,.013);D(blued06,.014,.229,.006)}
if(!rectangular){
let shield=mat(0x93bad5,.021,.055,{transparent:true,opacity:.079,depthWrite:false})
D(shield,face+.006,.239,.005)
ring(p,metal,0,0,.155,face+.002,.007)}
if(!pocket){
twice06(t=>{
let span=rectangular?.243:day?.231:.218
twice06(s=>{let lug=soft(p,metal,s*span,t*.436,-.008,.093,.226,.144,.041);lug.rotation.z=-t*s*.145})
let bend=v=>[t*(.439+.561*Math.sin(v*1.919)),.012-.692*(1-Math.cos(v*1.919))]
if(bracelet){
let strapPivot=group(p,0,.445*t,0);strapPivot.userData.strap06=t
let bandHalf=group(strapPivot,0,-.445*t,0)
let n=day?13:11
loop06(n,k=>{
let v=(k+.52)/n,[y,z]=bend(v),a=group(bandHalf,0,y,z),size=1-.167*v
a.rotation.x=-t*Math.atan2(.692*Math.sin(v*1.919),.561*Math.cos(v*1.919))
for(let s of sides){
soft(a,metal,s*.165*size,0,0,.121*size,1.162/n,.101,.026)
cyl(a,trim06,s*.222*size,0,0,.013,.009,'x',12)}
if(day){soft(a,metal,0,.026*t,.018,.207*size,.084,.102,.034);for(let s of sides)box(a,bronze06,s*.102*size,0,.049,.004,.063,.013)}
else{soft(a,i===3?trim06:chrome06,0,.029*t,.007,.197*size,.107,.097,.018)
for(let s of sides)soft(a,chrome06,s*.089*size,.016*t,.022,.023,.089,.077,.008)}
})
soft(bandHalf,metal,0,.221*t,-.949,.359,.438,.076,.027)
for(let k=0;k<6;k++){
 let z=.481+k*.088,c=group(bandHalf,0,z*t,-.925)
 for(let s of sides)soft(c,metal,s*.127,0,0,.095,.084,.086,.016)
 soft(c,day?aurum06:rim06,0,.021*t,-.017,.167,.085,.083,.019)}
for(let s of sides)box(bandHalf,day?bronze06:trim06,s*.139,.221*t,-.988,.006,.373,.006)
if(t>0){soft(bandHalf,metal,0,.041,-1.002,.311,.126,.04,.015);titlePlate(bandHalf,day?'ROLEX':'300 M',0,.18,-.991,.22,.056,'#502f14',PI)}
}
else{
let pt=(x,v,d)=>{let [y,z]=bend(v);return[x*(1-.113*v),y+t*d*Math.sin(v*1.919),z+d*Math.cos(v*1.919)]}
for(let d of [-.029,.029]){let b=skinMesh(p,strap,6,44,(u,v)=>pt((u-.5)*span*1.76,v,d+.008*Math.sin(u*PI)));b.material.side=T.DoubleSide}
twice06(s=>{
skinMesh(p,strap,1,33,(u,v)=>pt(s*span*.88,v,(u-.5)*.061))
loop06(24,k=>pipe(p,resin?trim06:thread,pt(s*span*.762,k/24,.033),pt(s*span*.762,(k+.571)/24,.033),.0032))})
if(resin||i===193)loop06(14,k=>pipe(p,trim06,pt(-.183,k/15,.038),pt(.183,k/15,.038),.013))
else loop06(10,k=>{let a=(k+.256)/11;pipe(p,tea,pt(-.136,a,.036),pt(.136,a,.036),.002)})
if(t>0)for(let v of [.16,.282]){let [y,z]=bend(v);let band=soft(p,strap,0,y,z,span*1.993,.079,.114,.021);band.rotation.x=-v*2.12}
else loop06(6,k=>{let v=.241+k*.113,[x,y,z]=pt(0,v,.039);let a=cyl(p,wall06,x,y,z,.018,.007,'z',16);a.rotation.x+=v*1.919})
}
})

}

if(i===195){for(let t of sides)soft(p,metal,.293*t,.003,-.023,.302,.713,.204,.092)}
if(!resin&&!rectangular){
D(trim06,.403,-.098,.022)
if(!dive&&i!==80){
D(blued06,.356,-.116,.017)
ring(p,metal,0,0,-.125,.374,.023)
for(let [x,y,r,k] of [[-.133,.112,.159,26],[.096,.148,.089,16],[.155,-.033,.118,21],[-.016,-.145,.123,19],[-.236,-.083,.083,16]])clockGear06(p,x,y,-.142,r,k%2?rose06:aurum06,k)
for(let a of [-.68,.048,1.01]){let g=group(p,0,0,-.174);g.rotation.z=a;soft(g,metal,.076,.207,0,.141,.191,.024,.009);cyl(g,ruby06,.061,.213,-.013,.029,.017,'z')}
let rotor=group(p,0,0,-.198);rotor.rotation.z=-.39;rotor.userData.rotor06=true
mesh(rotor,new T.RingGeometry(.207,.333,48,1,PI,PI),metal,0,0,0)
for(let s of sides)pipe(rotor,metal,[0,0,0],[s*.219,-.151,0],.034)
cyl(rotor,chrome06,0,0,0,.055,.033,'z');cyl(rotor,blued06,0,0,-.021,.031,.023,'z')
titlePlate(rotor,i===197?'001 / 001':'CAL. '+(i*17),0,-.26,-.009,.212,.054,'#120e0b',PI)
}else{D(rim06,.373,-.119,.041);ring(p,metal,0,0,-.144,.324,.006);titlePlate(p,goods[i][1],0,.003,-.144,.465,.081,'#21242a',PI)}
loop06(8,(k,a)=>{let x=.377*Math.sin(a),y=.377*Math.cos(a)
cyl(p,chrome06,x,y,-.157,.014,.016,'z',16);box(p,carbon06,x,y,-.168,.019,.003,.003).rotation.z=-a})}
if(i===196||i===197){
let pivot=hinge(p,-.47,0,.25,'表盖','y',-2.929)
let lid=group(pivot,.47,0,0)
cyl(lid,metal,0,0,.019,.457,.044,'z',96)
ring(lid,metal,0,0,.039,.424,.027)
cyl(lid,i===197?enamel06:platinum06,0,0,.046,.396,.008,'z',84)
ring(lid,metal,0,0,.052,.286,.007)
if(i===196){
for(let k=0;k<4;k++)ring(lid,aurum06,0,0,.052,.214+k*.019,.005)
loop06(16,(k,a)=>{let q=group(lid,0,0,.058);q.rotation.z=a;let gem=blob(q,k%4===0?ruby06:aurum06,0,.332,0,.031,.061,.014)
ring(q,aurum06,0,.321,0,.042,.006).scale.y=1.65})
titlePlate(lid,'VIII',0,.002,.071,.289,.146,'#2e1810')
sweep06(p,aurum06,[[-.214,.404,0],[-.16,.514,0],[0,.603,0],[.16,.514,0],[.214,.404,0]],.02)
loop06(6,(k,a)=>{let q=ring(p,metal,.119+k*.083,.64-.022*k,-k*.068,.052,.011);q.rotation.set(0,.546,k%2?.937:-.294);q.scale.x=1.383})
}else{
loop06(24,(j,t)=>{let len=j%6===0?.261:j%2?.136:.199;let f=group(lid,0,0,.057);f.rotation.z=t
facePoly(f,metal,[[-.022,.064,0],[0,len,.003],[.022,.064,0]])
cyl(f,j%3?aurum06:platinum06,0,.362,0,.01,.019,'z',12)})
ring(lid,metal,0,0,.071,.063,.012);cyl(lid,blued06,0,0,.073,.047,.017,'z')
}
for(let r of [.441,.397,.259])ring(lid,bronze06,0,0,-.006,r,.005)
loop06(60,(k,a)=>{box(lid,k%5?bronze06:rose06,.363*Math.sin(a),.363*Math.cos(a),-.006,.006,k%5?.019:.043,.005).rotation.z=-a})
titlePlate(lid,i===196?'ROYAL  1897':'THE OBSERVATORY',0,.073,-.008,.414,.056,'#332313',PI)
titlePlate(lid,i===196?'R   VIII':'Nº 001 / 001',0,-.076,-.008,.298,.044,'#31200d',PI)
for(let k=-1;k<=1;k++)cyl(p,metal,-.449,k*.067,.201,.031,.062)
}
return p}
for(let i of timepieces06){goods[i][5]=()=>atelierTime06(i);if(![80,196,197].includes(i))goods[i][2]=i===69?.077:i===192?.086:.096}

