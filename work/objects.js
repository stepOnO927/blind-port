const garnet=mat(0x7b2524,.05,.48),jade=mat(0x10907b,.11,.38),linen=mapped(surface('#e1d7b9','floor'),0,.94),denim=mapped(surface('#375766','floor'),0,.9),velour=mapped(surface('#994731','leather'),.03,.69),wool=mapped(surface('#c5a88f','floor')),feld=mat(0x155444,.03,.87)
function legs(p,w,d,h,r=.041,m=oak){for(let x of sides)for(let z of sides)cyl(p,m,x*w,h/2,z*d,r,h,'y',16,r*1.24)}
function bed(){let p=base();legs(p,.72,.937,.246,.059)
soft(p,oak,0,.264,0,1.645,.249,2.084,.059)
soft(p,wood,0,.674,-1.029,1.715,1.197,.097,.04)
soft(p,teal,0,.806,-.964,1.599,.798,.105,.041)
for(let x=-3;x<=3;x++)for(let j=0;j<3;j++){blob(p,brass,.212*x,.622+.224*j,-.909,.014,.016,.014)}
soft(p,linen,0,.484,0,1.58,.282,2.009,.118)
soft(p,denim,0,.552,.319,1.67,.31,1.466,.143)
soft(p,wool,0,.679,-.303,1.664,.113,.238,.055)
for(let s of sides){soft(p,linen,s*.393,.731,-.701,.759,.223,.423,.111).rotation.set(.19,-s*.086,.02*s)
for(let j=0;j<3;j++)tube(p,linen,[[s*(.587+j*.036),.688,-.244],[s*(.595+j*.036),.713,.818],[s*(.595+j*.036),.674,1.01],[s*(.595+j*.036),.537,1.054]],.009)}
for(let x=-3;x<=3;x++)tube(p,teal,[[x*.137,.703,-.211],[x*.137,.711,.365],[x*.137,.702,.915]],.003)
soft(p,wood,0,.272,1.036,1.697,.251,.117,.039);return p}
function sofa(single){let p=base(),n=single?1:3,w=n*.634+.298,m=single?teal:velour;legs(p,w/2-.145,.327,.191)
soft(p,m,0,.242,0,w,.246,.973,.111);soft(p,m,0,.594,-.36,w,.761,.302,.134).rotation.x=-.103
for(let j=0;j<n;j++){let x=(j-(n-1)/2)*.624;soft(p,m,x,.411,.119,.621,.189,.761,.082);soft(p,m,x,.714,-.249,.612,.562,.215,.105).rotation.x=-.165
for(let s of sides)for(let t of sides)blob(p,oxblood,x+s*.132,.71+t*.092,-.14-t*.015,.017,.017,.011)}
for(let s of sides){soft(p,m,s*(w/2-.071),.488,.021,.227,.48,.932,.103);cyl(p,m,s*(w/2-.072),.685,.024,.125,.915,'z')
for(let i=0;i<14;i++){let a=TAU*i/14;cyl(p,brass,s*(w/2-.071)+.102*Math.sin(a),.686+.105*Math.cos(a),.486,.008,.01,'z',12)}}
if(!single)soft(p,linen,-.673,.718,.097,.384,.362,.153,.072).rotation.set(-.295,.27,.244);return p}
function keyboard(p,n,w,y,z,d){
let step=w/n;for(let i=0;i<n;i++){
box(p,ivory,(i+.5)*step-w*.5,y,z,step*.952,.039,d)
if(![2,6].includes(i%7)&&i<n-1)box(p,inkBlack,(i+1)*step-w*.5,y+.031,z-.189*d,.625*step,.044,d*.617)}}
function piano(){let p=base()
soft(p,inkBlack,0,.669,-.128,1.464,1.242,.478,.034);soft(p,black,0,1.302,-.122,1.527,.065,.528)
soft(p,black,0,.748,.214,1.531,.156,.409)
keyboard(p,52,1.412,.849,.232,.249)
for(let s of sides){cyl(p,black,s*.679,.373,.306,.048,.716);cyl(p,gold,s*.679,.085,.306,.049,.045);box(p,gold,0,.768+s*.471,.12,1.433,.008,.017);soft(p,black,s*.732,.808,.205,.065,.143,.392)}
for(let x of [-1,0,1])soft(p,brass,x*.085,.078,.193,.049,.039,.197,.015)
titlePlate(p,'HAUSMANN',0,1.021,.114,.363,.086);return p}
function snooker(){let p=base();legs(p,.523,1.043,.718,.098,oak);soft(p,wood,0,.705,0,1.327,.207,2.48,.062);box(p,feld,0,.814,0,1.19,.033,2.351)
for(let s of sides){box(p,oak,s*.607,.839,0,.078,.069,2.42);box(p,oak,0,.841,s*1.181,1.24,.069,.078)
for(let t of [-1,0,1])cyl(p,black,s*.562,.858,t*1.114,.052,.04)}
for(let j=0;j<5;j++)for(let i=0;i<=j;i++)blob(p,[mustard,lagoon,cardinal,ivory,black][(j+i)%5],.064*(i-j*.5),.858,-.288-j*.058,.031,.031,.031)
blob(p,chalk,-.082,.859,.671,.031,.031,.031);pipe(p,pine,[-.46,.851,-.742],[-.228,.851,.84],.012);return p}
function cabinet(mode){
let p=base(),w=[.97,1.19,.94,.57][mode],h=[.92,1.932,1.794,.566][mode],d=[.52,.562,.343,.429][mode],m=mode===1?teal:oak
legs(p,w*.415,d*.357,.129,.033);box(p,m,0,h*.52,-d*.45,w,h*.94,.069)
for(let s of sides){box(p,m,s*(w-.055)*.5,h*.532,0,.053,h*.91,d);soft(p,wood,0,h*.532+s*h*.45,0,w+.044,.074,d+.044)}
if(mode===2){for(let i=0;i<5;i++){box(p,wood,0,.159+i*.312,0,w-.03,.038,d)
for(let j=0;j<(i%2?11:9);j++){let z=.183+((i*65+j*17)%9)*.011;box(p,[teal,garnet,leather,oak,inkBlack,linen][(i+j)%6],-.379+j*.073,.18+.312*i+z*.5,.019,.069,z,.213);for(let h of [.201,.213,.137+z])box(p,gold,-.379+j*.073,h+.312*i,.127,.055,.005,.004)}}}
else if(mode===1)for(let s of sides){soft(p,teal,s*.271,.999,d/2,.529,1.631,.053);for(let dy of [.59,1.39]){box(p,navy,s*.269,dy,.31,.451,.704,.019);box(p,teal,s*.269,dy,.327,.419,.671,.02)}
blob(p,brass,s*.059,1,.358,.029,.029,.026)}
else{let n=mode?2:4,step=(h*.89-.076)/n
for(let i=0;i<n;i++){let y=h*.09+.043+(i+.5)*step;soft(p,wood,0,y,d*.5,w-.092,step-.009,.067);for(let s of sides){blob(p,brass,s*.23*w,y,d*.5+.06,.029,.029,.027)}}}
return p}
function furniture(k){let p=base()
if(k===0){legs(p,.236,.204,.456,.028);soft(p,wood,0,.461,0,.574,.073,.507);soft(p,teal,0,.507,0,.521,.09,.478,.042);for(let x=-2;x<=2;x++)pipe(p,oak,[.113*x,.466,-.181],[.118*x,.967,-.281],.02);soft(p,wood,0,.928,-.272,.582,.115,.071)}
if(k===1){legs(p,.592,.251,.732);soft(p,wood,0,.762,0,1.373,.088,.657);for(let s of sides){box(p,oak,s*.311,.631,0,.61,.165,.548);box(p,brass,s*.311,.633,.303,.169,.032,.059)}}
if(k===2){soft(p,oak,0,.946,0,.488,1.847,.328);soft(p,wood,0,1.936,0,.59,.101,.426);soft(p,wood,0,.131,0,.625,.262,.447);box(p,inkBlack,0,.805,.169,.336,.991,.015);cyl(p,brass,0,1.561,.183,.209,.049,'z');face(p,dialArt(2),.211,.183,0,1.561);pointer(group(p,0,1.561,.225),black,.82,.15,0,.011);pointer(group(p,0,1.561,.225),black,-1.76,.11,.005,.013);box(p,brass,0,.928,.186,.01,.731,.014);cyl(p,gold,0,.546,.2,.106,.028,'z')}
if(k===3){cyl(p,black,0,.033,0,.235,.065);cyl(p,gold,0,.789,0,.023,1.512);cyl(p,linen,0,1.614,0,.314,.439,'y',48,.196);for(let i=0;i<42;i++){let a=TAU*i/42;pipe(p,ivory,[.314*Math.sin(a),1.395,.314*Math.cos(a)],[.196*Math.sin(a),1.835,.196*Math.cos(a)],.004)}tube(p,gold,[[.096,1.433,0],[.103,1.216,0]],.003)}
if(k===4){cyl(p,wood,0,.895,0,.038,1.741);blob(p,oak,0,1.778,0,.069,.08,.069);for(let i=0;i<6;i++){let f=group(p);f.rotation.y=i*PI/3;tube(f,wood,[[0,.261,0],[.13,.093,0],[.328,.046,0]],.027);tube(f,wood,[[.01,1.433,0],[.212,1.538,0],[.286,1.792,0]],.022);blob(f,brass,.286,1.792,0,.034,.034,.034)}}
if(k===5){legs(p,.353,.241,.459,.027,steel);soft(p,alum,0,.455,0,.96,.07,.743,.034);soft(p,windowMat,0,.51,0,.924,.028,.71,.01);for(let j=0;j<3;j++)box(p,[wine,pine,teal][j],.168,.546+j*.043,0,.279,.04,.376).rotation.y=j*.135}
if(k===6){cyl(p,wood,0,.026,0,.294,.059);cyl(p,gold,0,.254,0,.047,.462);cyl(p,black,0,.503,0,.307,.078);blob(p,leather,0,.571,0,.318,.107,.318);ring(p,chrome,0,.189,0,.224,.015,'y')}
return p}
function appliance(k){let p=base(),m=[ivory,chalk,steel,mustard,lagoon,white,black][k],w=[.727,.611,.661,.516,.308,.345,.521][k],h=[1.768,.856,.885,.328,.417,.241,.751][k],d=[.679,.625,.648,.397,.381,.282,.531][k];soft(p,m,0,h/2,0,w,h,d,.039)
let z=d/2
if(k===0){for(let [y,size] of [[.6,1.149],[1.467,.55]]){soft(p,chalk,0,y,z,.712,size,.081,.04);soft(p,chrome,-.277,y,z+.076,.032,size*.56,.041,.014)}titlePlate(p,'N O R D',.144,1.625,z+.047,.224,.074,'#36312f')}
if(k===1){for(let [i,r] of [.231,.205,.16].entries())cyl(p,[black,chrome,windowMat][i],0,.38,z+.028*i,r,.054,'z');ring(p,nickel,0,.38,z+.088,.152,.009);box(p,dark,.124,.748,z+.006,.231,.068,.008);cyl(p,alum,-.077,.747,z+.03,.046,.053,'z');titlePlate(p,'45 : 09',.148,.748,z+.016,.124,.048,'#90ffab')}
if(k===2){for(let s of sides)for(let t of sides){cyl(p,black,s*.159,h,t*.156,.132,.039);for(let j=1;j<=4;j++)ring(p,copper,s*.159,h+.021,t*.156,j*.027,.003,'y')}
soft(p,black,0,.383,z,.572,.543,.036);soft(p,windowMat,0,.361,z+.017,.496,.376,.031)
for(let i=-2;i<=2;i++)cyl(p,black,i*.122,.775,z+.012,.034,.052,'z')
box(p,chrome,0,.635,z+.05,.544,.03,.057)}
if(k===3){soft(p,dark,-.048,.155,z,.366,.253,.021);box(p,glass,-.051,.156,z+.011,.311,.185,.01);for(let i of sides)cyl(p,cream,.181,.164+i*.063,z+.023,.038,.046,'z')}
if(k===4){soft(p,black,0,.16,z,.263,.256,.068);cyl(p,chrome,0,.318,z+.011,.067,.059,'z');cyl(p,ivory,0,.134,z+.068,.059,.101);ring(p,ivory,.065,.13,z+.068,.027,.006);box(p,steel,0,.068,z+.076,.279,.017,.124)}
if(k===5){
soft(p,chrome,0,h-.008,0,w-.028,.024,d-.018,.012)
soft(p,dark,0,.021,0,w-.021,.044,d-.018,.017)
for(let x of sides){soft(p,black,x*.071,h+.005,0,.055,.007,.215,.003)
for(let t of sides)box(p,steel,x*.071+t*.022,h+.009,0,.003,.002,.198)
soft(p,black,x*.124,.006,0,.033,.018,.19,.006)}
soft(p,nickel,.122,.137,z,.019,.147,.015,.007);box(p,black,.122,.137,z+.008,.007,.126,.007);soft(p,orange,.122,.188,z+.019,.043,.022,.036,.008)
cyl(p,steel,.041,.094,z+.011,.03,.023,'z');box(p,black,.041,.111,z+.024,.003,.017,.002)
titlePlate(p,'D A W N',-.064,.158,z+.002,.1,.028,'#563827')
for(let j=0;j<3;j++)cyl(p,j?steel:cardinal,-.102+.035*j,.074,z+.002,.01,.011,'z')}
if(k===6){for(let j=0;j<14;j++)box(p,nickel,0,.137+j*.034,z,.381,.016,.034);cyl(p,steel,-.121,.675,z,.034,.06,'z');titlePlate(p,'DRY  /  380',.054,.679,z+.002,.23,.053,'#efebe4')}
for(let j=0;j<7;j++)box(p,black,0,h*.127+j*.018,-z,w*.601,.006,.005)
for(let t of sides)for(let u of sides)screw(p,w*.404*t,h*(.5+.381*u),-z-.002,Math.min(.009,.011*w),-1)
if(k<3){soft(p,black,0,.014,0,w*.93,.029,d*.91,.012)
for(let t of sides)for(let u of sides)cyl(p,rubber,t*w*.391,.009,u*d*.378,.033,.04)
let m=group(p,0,h*.624,-z);m.rotation.y=PI
box(m,nickel,0,0,0,w*.385,.134,.006)
titlePlate(m,['NORD  II','SPIN 9','CHEF 4'][k],0,.036,.004,w*.294,.038,'#142425')
for(let t=0;t<34;t++)box(m,black,(t-17)*.004,-.021,.004,.001*(1+(t*5%3)),.046,.003)}
if(k===0){for(let i=0;i<15;i++)pipe(p,black,[-.24,.458+.051*i,-z-.014],[.24,.458+.051*i,-z-.014],.007);for(let t of sides)pipe(p,dark,[t*.236,.433,-z-.014],[t*.236,1.208,-z-.014],.011)}
if(k===1){soft(p,steel,-.217,.753,z+.003,.132,.061,.011,.005);box(p,dark,-.217,.759,z+.01,.093,.012,.004);for(let i=0;i<10;i++){let a=(i-1)*TAU/12;box(p,black,-.077+.061*Math.sin(a),.747+.061*Math.cos(a),z+.004,.004,.01,.003).rotation.z=-a}}
if(k===3){soft(p,chrome,.098,.157,z+.028,.018,.19,.032,.007);for(let i=0;i<8;i++)box(p,steel,-.225+i*.025,.033,z+.011,.018,.003,.003)}
if(k===4){cyl(p,chrome,0,.236,z+.064,.022,.05);cyl(p,tea,0,.185,z+.068,.052,.004);for(let j=-4;j<5;j++)box(p,dark,.027*j,.078,z+.083,.01,.004,.079)}
return p}

function badge(p,x,y,z,w,h,s,color='#fff'){titlePlate(p,s,x,y,z,w,h,color)}
const displayTex=texture(512,384,c=>{let g=c.createLinearGradient(0,0,0,384);g.addColorStop(0,'#082b45');g.addColorStop(.77,'#e97e49');g.addColorStop(1,'#171530');rect(c,g,0,0,512,384);circle(c,325,180,87,'#ffd47c')
for(let j=0;j<3;j++){c.beginPath();c.moveTo(0,384);for(let i=0;i<=512;i+=4)c.lineTo(i,205+41*j+49*Math.sin(i*.016+j)+15*Math.cos(i*.054+j)+8*rnd());c.lineTo(512,384);c.fillStyle=['#714051','#39273e','#141728'][j];c.fill()}
for(let j=0;j<384;j+=4)rect(c,'#0003',0,j,512,1)})
const signalArt=texture(512,384,c=>{
rect(c,'#172337',0,0,512,384);['#f4ebd0','#faf074','#4adbd8','#74ce76','#ce479d','#d24c34','#455ed1'].forEach((a,i)=>rect(c,a,i*74,0,75,254));rect(c,'#070f19',0,238,512,104);txt(c,'B P T   /   CH. 09',256,290,37,'#f6efd2','monospace');for(let i=0;i<16;i++)rect(c,'hsl(210,7%,'+i*6+'%)',32*i,353,32,31);for(let i=0;i<384;i+=4)rect(c,'#0018203d',0,i,512,2)})
const orbitArt=texture(512,384,c=>{
rect(c,'#110e28',0,0,512,384);for(let i=0;i<92;i++)rect(c,'#fff8c69c',i*373%511,i*271%384,3,3);txt(c,'SCORE  017650',122,27,27,'#ffed99','monospace')
for(let n=0;n<24;n++){let i=n%8,j=Math.floor(n/8);let s=['#ffd042','#fa647a','#38eddb'][j];if([12,18,21,22].includes(n))continue
for(let [y,b] of ['0010100','0111110','1101011','1111111','1011101','0100010'].entries())for(let x=0;x<7;x++)if(b[x]==='1')rect(c,s,36+i*58+6*x,72+j*55+6*y,6,6)}
for(let j=0;j<4;j++)rect(c,'#7eeaff',236-j*9,294+j*10,10+j*18,11);rect(c,'#ffc852',239,217,5,34);rect(c,'#f04071',177,248,5,19);rect(c,'#f04071',376,212,5,19);rect(c,'#59d4d0',0,358,512,4)})
const pocketArt=texture(420,334,c=>{
rect(c,'#9ba865',0,0,420,334);for(let i=0;i<22;i++){let n=2+Math.floor(1.9*Math.sin(i/2));for(let j=0;j<n;j++)rect(c,'#39472b',i*20,318-j*20,18,18)}
for(let i=0;i<3;i++){let x=160+i*95,y=186-41*i;rect(c,'#39472b',x,y,60,14);circle(c,x+30,y-30,10,'#526331')}
for(let [y,b] of ['001100','011110','010111','011110','011111','110010'].entries())for(let x=0;x<6;x++)if(b[x]==='1')rect(c,'#182e20',90+8*x,190+8*y,8,8)
txt(c,'02   •   0440',133,34,31,'#263c28','monospace')})
const benchArt=texture(640,400,c=>{
rect(c,'#122738',0,0,640,400);rect(c,'#366077',0,0,640,34);for(let i=0;i<3;i++)circle(c,21+i*24,17,7,['#ff705a','#f7be45','#5ecfba'][i]);for(let i=0;i<8;i++){rect(c,'#87b4c944',0,55+42*i,640,1);rect(c,'#5097b5',27,50+i*42,94,23)
for(let j=0;j<6;j++)if((i+j)%4)rect(c,['#ff9352','#81e2cf','#72bbfd','#ed7294'][i%4],146+j*81,52+i*42,77,22)}
rect(c,'#edfaff',277,34,3,354)})
const scanArt=texture(512,240,c=>{rect(c,'#03262b',0,0,512,240);for(let i=0;i<17;i++){rect(c,'#88eeb73b',0,32*i,512,2);rect(c,'#88eeb73b',32*i,0,2,240)}c.beginPath();for(let x=0;x<512;x++)c.lineTo(x,126+66*Math.sin(x*.043)+20*Math.sin(x*.136));c.strokeStyle='#63ffb4';c.lineWidth=6;c.stroke();txt(c,'13.6 MHz',400,30,26,'#eafdbc','monospace')})
const lockArt=texture(256,512,c=>{let g=c.createLinearGradient(0,0,256,512);g.addColorStop(0,'#242949');g.addColorStop(1,'#944261');rect(c,g,0,0,256,512);for(let i=8;i>=0;i--)circle(c,60,381,40+i*22,'hsl('+(12+3*i)+',90%,'+(73-i*4)+'%)');txt(c,'09  27',128,116,63,'#fff9f0','Arial',400);rect(c,'#fffafa',86,490,84,5)})
function screenArt(p,x,y,z,w,h){soft(p,black,x,y,z,w*1.1,h*1.14,.04);sticker(p,w===.627?orbitArt:w===.48?pocketArt:w===.896?benchArt:w===.813?signalArt:displayTex,x,y,z+.022,w,h)}
function deck(k){let p=base()
if(k===0){soft(p,wood,0,.45,0,1.24,.9,.7,.066);soft(p,dark,0,.451,.341,1.185,.824,.04);screenArt(p,-.113,.45,.38,.813,.643);for(let j=0;j<8;j++)box(p,alum,.446,.168+j*.034,.382,.168,.015,.022);for(let j of sides)cyl(p,steel,.438,.625+j*.093,.401,.061,.091,'z');for(let s of sides)pipe(p,chrome,[0,.883,0],[s*.423,1.367,0],.009)}
if(k===1){soft(p,black,0,.51,0,1.589,.927,.07);screenArt(p,0,.51,.038,1.425,.784);for(let s of sides)pipe(p,alum,[s*.59,.132,0],[s*.688,0,.127],.021)}
if(k===2){soft(p,navy,0,.736,0,.772,1.47,.758,.056);soft(p,cardinal,0,1.524,.051,.813,.214,.879);badge(p,0,1.536,.494,.726,.163,'ORBIT  81');screenArt(p,0,1.111,.392,.627,.477);box(p,black,0,.731,.461,.821,.097,.329)
for(let s of sides){cyl(p,steel,.19*s,.817,.503,.013,.11);blob(p,cardinal,.19*s,.869,.503,.036,.036,.036);for(let j=0;j<3;j++)cyl(p,[lagoon,mustard,cardinal][j],.19*s+.06*(j+1),.795,.506,.023,.036)}
box(p,black,0,.454,.392,.216,.221,.056);box(p,orange,0,.478,.423,.084,.021,.018)}
if(k===3){soft(p,chrome,0,.024,0,1,.052,.649);for(let i=0;i<6;i++)for(let j=0;j<14;j++)box(p,black,(j-6.5)*.066,.057,-.266+i*.059,.057,.011,.05)
box(p,nickel,0,.052,.175,.335,.006,.192);let f=group(p,0,.351,-.364);f.rotation.x=-.194;soft(f,alum,0,0,0,1,.632,.039);screenArt(f,0,0,.011,.896,.537)}
if(k===4){soft(p,ivory,0,0,0,.604,1,.197,.06);screenArt(p,0,.193,.1,.48,.38)
for(let i of [0,PI/2])box(p,black,-.151,-.181,.117,.201,.065,.031).rotation.z=i;for(let s of sides)cyl(p,wine,.166+s*.054,-.167-s*.035,.119,.049,.04,'z');for(let i=0;i<6;i++)box(p,nickel,.09+i*.027,-.406,.101,.013,.081,.008).rotation.z=.312}
if(k===5){soft(p,black,0,.101,0,1,.203,.728,.041);soft(p,steel,0,.195,0,.987,.082,.714);soft(p,dark,0,.228,0,.539,.031,.282);box(p,black,0,.247,0,.493,.014,.073);box(p,tail,-.311,.104,.37,.07,.028,.008);for(let s of sides)box(p,inkBlack,s*.093,.122,.368,.124,.063,.015)}
if(k===6){soft(p,steel,0,.113,0,1,.226,.623);box(p,black,0,.119,.312,.957,.162,.021);soft(p,nickel,-.107,.128,.328,.573,.073,.014);badge(p,.289,.127,.33,.208,.072,'02 : 27','#adffda');for(let j=0;j<6;j++)box(p,alum,-.308+j*.074,.056,.334,.064,.023,.018)}
if(k===7){soft(p,oak,0,.081,0,1,.156,.82);cyl(p,steel,-.082,.179,0,.372,.056);let f=group(p,-.082,.213,0);f.rotation.x=-PI/2;let a=lpModel();a.scale.setScalar(.719);f.add(a)
cyl(p,chrome,.386,.213,-.26,.069,.114);tube(p,chrome,[[.386,.265,-.26],[.312,.256,.095],[.201,.249,.182]],.013);box(p,black,.191,.246,.192,.066,.034,.039);cyl(p,black,.396,.174,.291,.042,.066)}
if(k===8){soft(p,black,0,.064,0,1.41,.124,.479);keyboard(p,32,1.206,.128,.086,.262);for(let s of sides)box(p,wood,s*.694,.068,0,.061,.164,.49);for(let i=0;i<18;i++)cyl(p,i<8?cardinal:alum,-.581+i*.052,.155,-.131,.018,.071);box(p,glass,.474,.127,-.103,.235,.016,.111)}
if(k===9){soft(p,black,0,.117,0,.877,.232,.748)
for(let x=0;x<8;x++){let a=x*.101-.35
for(let j=0;j<4;j++)cyl(p,[ocean,mustard,orange,ivory][j],a,.245,-.307+j*.072,.022,.057);box(p,steel,a,.236,.155,.01,.012,.281);box(p,ivory,a,.264,.09+.134*Math.sin(x*1.8),.063,.056,.033)}}
if(k===10){soft(p,dark,0,.354,0,1.34,.709,.357,.047)
for(let s of sides){cyl(p,alum,s*.416,.346,.176,.227,.063,'z');cyl(p,black,s*.416,.346,.21,.211,.032,'z');ring(p,nickel,s*.416,.346,.237,.174,.016);cyl(p,chrome,s*.416,.346,.251,.066,.038,'z')}
box(p,silverMat(),0,.283,.19,.323,.229,.039);box(p,black,0,.284,.212,.235,.084,.005);badge(p,0,.52,.183,.34,.057,'FM 76 — 108');tube(p,steel,[[-.491,.674,0],[-.461,.848,0],[.461,.848,0],[.491,.674,0]],.031)}
if(k===11){for(let s of sides){tube(p,leather,[[s*.413,-.13,0],[s*.478,.234,0],[s*.264,.551,0],[0,.616,0]],.051)
cyl(p,black,s*.403,-.193,0,.223,.199,'x');cyl(p,leather,s*.291,-.191,0,.235,.096,'x');cyl(p,chrome,s*.511,-.192,0,.173,.046,'x');hoop(p,brass,s*.536,-.192,0,.126,.011)}}
if(k===12){cyl(p,black,0,.029,0,.268,.057);cyl(p,chrome,0,.247,0,.037,.411);soft(p,alum,0,.648,0,.348,.539,.279,.121)
for(let j=0;j<9;j++)soft(p,dark,0,.492+j*.04,.135,.276,.019,.034,.009);box(p,chrome,0,.646,.148,.035,.387,.023);tube(p,brass,[[-.238,.676,0],[-.224,.386,0],[0,.333,0],[.224,.386,0],[.238,.676,0]],.026)}
if(k===13){soft(p,ivory,0,.36,0,.93,.72,.612);cyl(p,black,0,.427,.322,.251,.104,'z');cyl(p,glass,0,.427,.391,.194,.045,'z');ring(p,chrome,0,.427,.419,.193,.015)
box(p,inkBlack,0,.109,.308,.749,.046,.031);for(let j=0;j<4;j++)box(p,[cardinal,mustard,jade,lagoon][j],-.055+.036*j,.205,.312,.033,.085,.011);box(p,dark,.311,.59,.316,.174,.119,.026)}
if(k===14){soft(p,dark,0,.256,0,.639,.517,.591)
for(let s of sides){cyl(p,nickel,s*.214,.59,-.113,.21,.061,'z');for(let i=0;i<6;i++)cyl(p,black,s*.214+.124*Math.sin(i*PI/3),.59+.124*Math.cos(i*PI/3),-.078,.048,.02,'z');cyl(p,chrome,s*.214,.589,-.077,.031,.029,'z')}
cyl(p,black,.083,.251,.411,.15,.289,'z');cyl(p,glass,.083,.251,.561,.126,.015,'z');ring(p,chrome,.083,.251,.577,.135,.012);for(let j=0;j<9;j++)box(p,steel,-.188,.131+j*.03,.297,.122,.01,.012)}
if(k===15){soft(p,wood,0,.136,0,.729,.252,.699)
cyl(p,gold,0,.266,0,.308,.032);cyl(p,black,0,.285,0,.289,.014)
tube(p,brass,[[.16,.265,-.211],[.291,.62,-.23],[.139,.761,-.24]],.034)
let h=group(p,.139,.755,-.232);h.rotation.set(1.019,-.751,.55);lathe(h,gold,[[.032,0],[.067,.136],[.124,.254],[.267,.39],[.42,.462],[.432,.47],[.41,.47],[.251,.401],[.11,.26],[.048,.112],[.018,0]]);ring(h,brass,0,.468,0,.42,.012,'y')}
return p}
function silverMat(){return alum}
function communication(k){let p=base()
if(!k){soft(p,cardinal,0,.151,0,.893,.302,.669,.096)
let f=group(p,0,.319,.081);f.rotation.x=-1.21;cyl(f,black,0,0,0,.211,.057,'z')
for(let j=0;j<10;j++)cyl(f,ivory,.154*Math.sin(j*.561),.154*Math.cos(j*.561),.039,.031,.022,'z')
tube(p,cardinal,[[-.42,.468,-.17],[-.315,.554,-.17],[.315,.554,-.17],[.42,.468,-.17]],.074)
for(let s of sides){cyl(p,cardinal,s*.411,.405,-.17,.123,.154);cyl(p,black,s*.411,.329,-.17,.099,.017)}}
if(k===1||k===2){soft(p,k==1?black:ivory,0,0,0,.411,.932,.214,.042)
cyl(p,dark,-.104,.621,0,.027,k==1?.671:.364)
if(k==1){cyl(p,black,.113,.496,0,.048,.085);for(let i=0;i<8;i++)box(p,nickel,0,.128+i*.036,.109,.297,.017,.011)}
box(p,windowMat,0,k==1?-.065:.24,.108,.335,.137,.009);badge(p,0,k==1?-.065:.24,.115,.247,.081,k==1?'CH  17':'09 : 27','#99efaa')
for(let j=0;j<(k==1?3:5);j++)for(let t=-1;t<=1;t++)soft(p,j?nickel:teal,t*.105,-.377+j*.099,.124,.091,.068,.037,.015)}
if(k===3){soft(p,nickel,0,0,0,.487,1,.077,.032);soft(p,black,0,0,.033,.476,.991,.022,.011);sticker(p,lockArt,0,0,.045,.443,.945);soft(p,black,0,.419,.047,.133,.037,.013);for(let j=0;j<3;j++)cyl(p,glass,.132+.057*Math.cos(j*TAU/3),.351+.058*Math.sin(j*TAU/3),-.049,.052,.044,'z')}
return p}
function analog(k){let p=base()
if(k===0){soft(p,ivory,0,.065,0,.79,.123,.624);soft(p,black,0,.269,-.145,.739,.369,.274)
for(let j=0;j<5;j++)for(let i=0;i<8;i++)cyl(p,cream,-.277+i*.081,.174+j*.023,.264-j*.066,.033,.064)
box(p,dark,0,.473,-.117,.716,.059,.055);box(p,linen,0,.645,-.129,.533,.341,.013);for(let i=0;i<10;i++)box(p,nickel,-.055,.572+.018*i,-.119,.321+.044*Math.sin(i),.005,.004)}
if(k===1){soft(p,wood,0,.045,0,.967,.098,.566);box(p,gold,0,.114,0,.844,.046,.427)
soft(p,black,.351,.339,0,.172,.518,.227,.068);soft(p,black,.069,.632,0,.759,.224,.241,.083);soft(p,black,-.287,.526,0,.146,.312,.173)
hoop(p,steel,.466,.603,0,.131,.021);pipe(p,chrome,[-.302,.149,0],[-.302,.422,0],.014);badge(p,.052,.62,.124,.381,.087,'L A R K')}
if(k===2){soft(p,black,0,.445,0,.772,.889,.213)
for(let j=0;j<12;j++)pipe(p,j%4?inkBlack:teal,[-.301,.13+j*.052,.117],[.307,.13+j*.052,.117],.016)
for(let j=0;j<6;j++)cyl(p,brass,-.249+j*.099,.804,.108,.032,.046,'z')
tube(p,leather,[[-.195,.877,0],[-.149,.95,0],[.149,.95,0],[.195,.877,0]],.022);badge(p,0,.452,.137,.413,.106,'T O N E')}
return p}
function heirloom(k){let p=base()
if(k===0){for(let s of sides){soft(p,leather,0,.339*s,0,.185,.291,.048,.021);for(let j=0;j<8;j++)box(p,nickel,s*.072,.211+j*.031,.025,.005,.018,.002)}
cyl(p,nickel,0,0,0,.213,.09,'z');ring(p,steel,0,0,.045,.192,.013);face(p,dialArt(2),.047,.179)
pointer(p,inkBlack,-1.1,.151,.065,.011);pointer(p,black,.86,.104,.077,.014);verso(p,'QUARTZ',-.046,.221,.063)}
if(k===1){p=watchModel(true);p.traverse(m=>{if([chrome,steel,alum,nickel].includes(m.material))m.material=gold;if(m.material===ocean)m.material=brass});for(let j=0;j<84;j++){let a=j*TAU/84;band(p,j%2?gold:brass,.432*Math.sin(a),.432*Math.cos(a),.097,.021,.05,.022,-a+.18)}
let token=texture(512,512,c=>{let s=c.createRadialGradient(210,195,0,256,256,246);s.addColorStop(0,'#46736b');s.addColorStop(.71,'#184843');s.addColorStop(1,'#062425');circle(c,256,256,253,s);for(let j=0;j<430;j++){c.save();c.translate(256,256);c.rotate(j*TAU/430);rect(c,'#ffeda512',0,0,1,246);c.restore()}rect(c,'#edc36a',397,226,79,56);rect(c,'#fdf7e4',402,231,69,46);txt(c,'31',437,256,36,'#233124','Georgia');for(let j=0;j<120;j++){let a=j*PI/60;c.save();c.translate(256,256);c.rotate(a);rect(c,'#ffe3a6',-1,-247,2,j%10?8:23);c.restore()}txt(c,'ROLEX',256,132,32,'#ffe9b7','Georgia');txt(c,'OYSTER',256,157,13,'#f4e4ca');txt(c,'PERPETUAL',256,336,13,'#efe0b8');txt(c,'SWISS MADE',256,408,12,'#ffe6aa')});face(p,token,.109,.4)}
if(k===2){ring(p,gold,0,-.051,0,.241,.028);ring(p,brass,.01,-.051,0,.228,.013);for(let i=0;i<6;i++){let a=i*TAU/6;pipe(p,gold,[0,.161,0],[.138*Math.sin(a),.287,.138*Math.cos(a)],.011)}
mesh(p,new T.OctahedronGeometry(.168,0),enamel(0x4dcbbd),0,.269,0).scale.y=.79}
if(k===3){soft(p,mat(0xb98844,.39,.159),0,0,0,.638,.748,.301,.087);soft(p,ivory,0,.016,.151,.485,.402,.013);badge(p,0,.042,.159,.44,.105,'ÉTOILE','#241813');badge(p,0,-.046,.159,.342,.057,'PARIS','#241813')
cyl(p,gold,0,.413,0,.13,.132);soft(p,inkBlack,0,.574,0,.349,.231,.271,.031)}
if(k===4){cyl(p,black,0,0,0,.056,.79);cyl(p,brass,0,-.429,0,.034,.133,'y',48,.049);cyl(p,gold,0,-.552,0,.003,.139,'y',6,.039);cyl(p,teal,0,.316,0,.074,.431);for(let s of sides)cyl(p,brass,0,.321+.193*s,0,.076,.03);soft(p,gold,0,.338,.076,.039,.328,.027,.013)}
if(k===5){lathe(p,steel,[[.212,0],[.211,.034],[.124,.073],[.047,.135],[.03,.415],[.086,.493],[.201,.555],[.218,.849],[.204,.877],[.19,.854],[.165,.616],[.009,.539]])
ring(p,gold,0,.865,0,.212,.01,'y');ring(p,gold,0,.056,0,.15,.009,'y')}
if(k===6){soft(p,oak,0,.054,0,.479,.102,.347);cyl(p,black,0,.158,0,.178,.139)
lathe(p,gold,[[.181,.201],[.18,.243],[.061,.304],[.041,.467],[.156,.566],[.272,.692],[.299,.984],[.276,.982],[.224,.702],[.001,.562]])
for(let s of sides)tube(p,gold,[[s*.258,.933,0],[s*.437,.91,0],[s*.399,.66,0],[s*.155,.58,0]],.026)
badge(p,0,.149,.19,.236,.09,'1987')}
if(k===7){cyl(p,oak,0,.044,0,.272,.076);cyl(p,brass,0,.145,0,.034,.213);ring(p,gold,0,.614,0,.428,.014);let f=group(p,0,.616,0);f.rotation.z=-.41
blob(f,lagoon,0,0,0,.37,.37,.37)
for(let i=-3;i<=3;i++)ring(f,brass,0,i*.106,0,Math.sqrt(.37**2-(i*.106)**2),.003,'y')
for(let i=0;i<8;i++)ring(f,gold,0,0,0,.371,.002).rotation.y=PI*i/8
for(let [x,y,z,a,b,c] of [[-.21,.135,.252,.134,.13,.064],[-.136,-.133,.311,.079,.166,.045],[.114,.031,.327,.114,.157,.057],[.179,.186,.223,.174,.089,.101],[.21,-.203,.234,.06,.044,.03]])blob(f,sand,x,y,z,a,b,c)}
if(k===8){box(p,wood,0,0,0,.942,.768,.068);box(p,linen,0,0,.033,.87,.695,.011);sticker(p,displayTex,0,0,.041,.727,.546);for(let s of sides){box(p,brass,s*.45,0,.045,.037,.77,.037);box(p,gold,0,s*.369,.046,.924,.037,.036)}}
if(k===9){soft(p,garnet,0,0,0,.637,.711,.279,.069);box(p,gold,0,.161,0,.643,.02,.29);soft(p,brass,0,.122,.152,.104,.108,.021)
for(let s of sides)tube(p,oxblood,[[.216*s,.298,0],[.187*s,.542,0],[0,.611,0]],.028)}
if(k===10){soft(p,leather,0,0,0,.791,.481,.106,.039);soft(p,wine,.0,.027,.047,.767,.409,.026);for(let i=0;i<20;i++)box(p,tea,-.336+i*.036,.192,.061,.02,.007,.002);soft(p,leather,.307,0,.056,.239,.112,.031);cyl(p,brass,.239,0,.076,.024,.014,'z')}
if(k===11){p=watchModel();let f=base();for(let a of p.children.slice())if(Math.abs(a.position.y)<.503)f.add(a);p=f;ring(p,gold,0,.633,0,.109,.019);cyl(p,brass,0,.481,0,.054,.118);face(p,dialArt(2),.129,.408)}
return p}
function sports(k){let p=base()
if(k===0){blob(p,orange,0,0,0,.499,.499,.499);for(let i=0;i<3;i++)ring(p,rubber,0,0,0,.496,.009).rotation.set(i==1?PI/2:0,i==2?PI/2:0,0)
for(let s of sides)ring(p,rubber,0,.288*s,0,.407,.009,'y');badge(p,0,.124,.495,.296,.088,'COURT','#26190e')}
if(k===1)return stitchedBall()
if(k===2){for(let s of sides){let f=group(p,.084*s,0,0);f.rotation.z=s*-.066;soft(f,cardinal,0,0,0,.137,1.683,.029,.014);blob(f,black,0,.848,.01,.068,.078,.041);for(let j of [-1,1])soft(f,alum,0,.193*j,.051,.108,.117,.091,.025);for(let j=0;j<6;j++)box(f,ivory,0,.512+j*.025,.019,.131,.011,.008).rotation.z=.32
badge(f,0,-.619,.018,.122,.054,'GS')}}
if(k===3){soft(p,teal,0,0,0,.338,1.244,.043);for(let s of sides){blob(p,teal,0,s*.595,0,.168,.164,.029);soft(p,mustard,0,s*.232,.051,.229,.168,.071,.03).rotation.z=.39*s;soft(p,rubber,-.099,s*.232,.119,.046,.174,.163).rotation.z=.31*s}
badge(p,0,.526,.034,.314,.106,'HEIGHTS')}
if(k===4){soft(p,wood,0,0,0,.269,.784,.027,.013);for(let s of sides){blob(p,wood,0,s*.366,0,.133,.113,.018);cyl(p,steel,0,s*.275,.067,.019,.308,'x');for(let t of sides)cyl(p,orange,.13*t,s*.275,.065,.057,.045,'x')}badge(p,0,0,.019,.213,.092,'RIDE','#162626')}
if(k===5){let f=group(p,0,.23,0);ring(f,cardinal,0,0,0,.25,.014).scale.y=1.278;for(let i=-8;i<=8;i++){let len=Math.sqrt(.241**2-(i*.028)**2);box(f,ivory,i*.028,0,0,.003,len*2.51,.003);box(f,ivory,0,i*.035,0,len*2,.003,.003)}
for(let s of sides)pipe(p,steel,[s*.139,-.037,0],[0,-.31,0],.012);cyl(p,rubber,0,-.423,0,.034,.302)}
if(k===6){cyl(p,steel,0,0,0,.041,.968,'x');for(let s of sides){for(let j=0;j<3;j++)cyl(p,black,s*(.24+.077*j),0,0,.244-j*.035,.073,'x',12);cyl(p,chrome,.447*s,0,0,.067,.074,'x')}}
if(k===7){let x=new T.SphereGeometry(.43,48,24,0,TAU,0,PI*.63);mesh(p,x,mustard);cyl(p,rubber,0,-.175,0,.393,.026);soft(p,windowMat,0,.009,.338,.621,.223,.186,.084);for(let s of sides)cyl(p,nickel,s*.406,.04,0,.067,.048,'x');soft(p,mustard,0,-.173,.291,.613,.091,.259,.039)}
if(k===8)return luthier(false)
if(k===9){cyl(p,wine,0,0,0,.402,.399);for(let s of sides){cyl(p,chrome,0,s*.212,0,.418,.044);cyl(p,linen,0,s*.233,0,.392,.021)}
for(let i=0;i<10;i++){let f=group(p);f.rotation.y=i*PI/5;cyl(f,steel,0,0,.405,.016,.429);box(f,chrome,0,0,.413,.031,.083,.017)}for(let s of sides)pipe(p,pine,[-.335,.258,s*.284],[.331,.265,-s*.241],.015)}
if(k===10){soft(p,garnet,0,0,0,.768,.684,.314,.034);for(let j=0;j<14;j++)box(p,j%2?black:tea,-.243+j*.036,0,.174,.025,.623,.041)
for(let j=0;j<14;j++){box(p,ivory,-.333,-.299+j*.046,.181,.134,.043,.032);if(j%3)box(p,rubber,-.298,-.279+j*.046,.205,.08,.022,.025);for(let i=0;i<3;i++)cyl(p,ivory,.292+i*.033,-.292+j*.044,.172,.008,.036,'z',8)}}
if(k===11)return luthier(true)
return p}
function utility(k){let p=base()
if(k===0){soft(p,mustard,0,.154,0,.544,.244,.306,.058);soft(p,rubber,-.021,-.138,0,.171,.444,.236,.06).rotation.z=-.2;soft(p,black,0,-.382,0,.307,.14,.268);cyl(p,black,.322,.159,0,.105,.176,'x');cyl(p,chrome,.477,.159,0,.016,.166,'x');for(let i=0;i<5;i++)box(p,black,-.194+i*.025,.189,.154,.01,.096,.018)}
if(k===1){cyl(p,wood,0,-.018,0,.034,.862);soft(p,steel,0,.347,0,.466,.154,.172);cyl(p,chrome,.224,.341,0,.093,.084,'x');cyl(p,leather,0,-.302,0,.045,.324)}
if(k===2){cyl(p,steel,0,0,0,.032,.936);soft(p,black,0,0,0,.125,.431,.086);for(let s of sides){cyl(p,steel,0,s*.451,0,.104,.097,'z');cyl(p,rubber,0,s*.451,0,.063,.111,'z',6)}}
if(k===3){soft(p,teal,0,.264,0,.97,.483,.615,.037);box(p,alum,0,.355,0,.993,.023,.637);for(let s of sides)box(p,chrome,s*.276,.346,.329,.1,.15,.022);tube(p,black,[[-.178,.496,0],[-.159,.585,0],[.159,.585,0],[.178,.496,0]],.025);badge(p,0,.176,.31,.469,.125,'IRONWORKS')}
if(k===4){cyl(p,cardinal,0,0,0,.173,.68);blob(p,cardinal,0,.317,0,.171,.116,.17);cyl(p,brass,0,.454,0,.047,.12);box(p,black,.072,.509,0,.229,.02,.053);soft(p,ivory,0,.094,.176,.193,.261,.009);badge(p,0,.102,.183,.145,.072,'ABC','#ba2811');tube(p,rubber,[[-.009,.479,0],[-.22,.399,0],[-.209,-.179,0]],.017)}
if(k===5){for(let s of sides){box(p,steel,s*.255,0,0,.061,1.979,.066);box(p,rubber,s*.255,-.975,0,.08,.081,.087)}for(let i=0;i<7;i++)box(p,alum,0,-.831+.268*i,0,.478,.046,.095)}
if(k===6){soft(p,black,0,.369,0,.892,.664,.733,.06);box(p,black,0,.664,0,.918,.101,.754);for(let s of sides)cyl(p,s>0?cardinal:steel,s*.292,.756,0,.056,.114);box(p,orange,0,.384,.37,.592,.255,.016);badge(p,0,.402,.384,.443,.154,'12 V','#151718')}
if(k===7){cyl(p,cardinal,0,.347,0,.219,.891,'x');for(let s of sides){blob(p,cardinal,.448*s,.347,0,.14,.217,.217);cyl(p,rubber,s*.32,.125,.062,.123,.337,'z')}
soft(p,black,0,.682,0,.541,.244,.331);for(let j=0;j<7;j++)box(p,alum,-.203+j*.068,.683,.173,.031,.179,.012);ring(p,chrome,.37,.75,0,.103,.017)}
if(k===8){for(let s of sides){cyl(p,rubber,s*.231,.076,0,.075,.043,'x');pipe(p,steel,[s*.231,0,0],[s*.231,1.158,.154],.024)}
for(let i=0;i<4;i++)box(p,teal,0,.323+i*.231,.043+i*.033,.464,.064,.039);box(p,alum,0,.063,.15,.522,.039,.378)}
if(k===9){legs(p,.309,.202,.138,.03);soft(p,navy,0,.464,0,.867,.782,.663,.043);soft(p,nickel,0,.458,.337,.746,.694,.039);soft(p,charcoal,0,.452,.374,.687,.621,.047);cyl(p,steel,-.106,.487,.409,.118,.061,'z');face(p,dialArt(2),.448,.095,-.106,.487);box(p,chrome,.168,.423,.438,.051,.236,.076)}
if(k===10){soft(p,orange,0,.273,0,.654,.481,.406,.049);tube(p,black,[[-.213,.489,0],[-.151,.644,0],[.15,.644,0],[.231,.489,0]],.031);soft(p,black,0,.278,.222,.561,.382,.036);sticker(p,scanArt,0,.324,.241,.47,.21);for(let i=0;i<4;i++)cyl(p,i?chrome:jade,-.18+i*.119,.166,.245,.031,.035,'z')}
if(k===11){cyl(p,dark,0,0,0,.092,.644);cyl(p,black,0,.356,0,.105,.201,'y',48,.176);cyl(p,headlight,0,.465,0,.157,.021);ring(p,steel,0,.476,0,.169,.012,'y');for(let i=0;i<7;i++)ring(p,rubber,0,.017+i*.035,0,.094,.008,'y');cyl(p,orange,0,-.201,.091,.03,.026,'z')}
return p}
function maritime(k){let p=base()
if(k===0){blob(p,copper,0,.095,0,.41,.437,.414);cyl(p,brass,0,-.258,0,.351,.147)
lathe(p,copper,[[.51,-.508],[.52,-.482],[.416,-.38],[.36,-.289],[.317,-.293],[.318,-.481],[.506,-.508]])
for(let a of [-1.45,0,1.45]){let f=group(p,0,.085,0);f.rotation.y=a;let r=a===0?.236:.169
cyl(f,brass,0,0,.368,r,.132,'z');cyl(f,windowMat,0,0,.441,r*.809,.025,'z');ring(f,gold,0,0,.445,r*.89,.013)
for(let j=0;j<12;j++)cyl(f,nickel,r*.924*Math.sin(j*PI/6),r*.924*Math.cos(j*PI/6),.454,.01,.013,'z',6)
for(let j=-2;j<=2;j++){let x=j*r*.244;box(f,brass,x,0,.461,.013,1.61*Math.sqrt(r*r-x*x),.013)}
box(f,brass,0,0,.468,1.614*r,.016,.014)}
for(let j=0;j<18;j++)cyl(p,gold,.493*Math.sin(j*PI/9),-.479,.493*Math.cos(j*PI/9),.012,.034,'y',6)
ring(p,brass,0,.558,0,.06,.013);badge(p,0,-.269,.359,.268,.078,'DEEP  09')}
if(k===1){ring(p,wood,0,0,0,.391,.042);ring(p,brass,0,0,.04,.391,.006);cyl(p,brass,0,0,0,.115,.144,'z');for(let j=0;j<8;j++){let f=group(p);f.rotation.z=j*PI/4;cyl(f,oak,0,.282,0,.022,.493);blob(f,wood,0,.52,0,.032,.088,.032);cyl(f,gold,0,.46,0,.037,.036)}}
if(k===2){ring(p,steel,0,.539,0,.106,.026);cyl(p,nickel,0,.057,0,.036,.812);cyl(p,steel,0,.298,0,.037,.746,'x')
for(let s of sides){tube(p,nickel,[[0,-.346,0],[s*.227,-.289,0],[s*.381,-.098,0]],.036);cyl(p,black,.383*s,-.081,0,.097,.216,'y',3,0).rotation.z=-.385*s}}
if(k===3){for(let j=0;j<3;j++)pipe(p,wood,[0,.883,0],[.458*Math.sin(j*TAU/3),0,.458*Math.cos(j*TAU/3)],.024)
cyl(p,black,0,.944,0,.065,.163);let f=group(p,0,1.036,0);f.rotation.set(-.322,.658,0);cyl(f,brass,0,0,0,.085,.826,'z')
for(let s of sides)cyl(f,black,0,0,s*.396,.095,.061,'z')
cyl(f,glass,0,0,.43,.084,.025,'z');cyl(f,chrome,0,0,-.476,.035,.139,'z')}
if(k===4){soft(p,teal,0,.082,0,.442,.391,.246,.04);soft(p,steel,0,.443,0,.425,.277,.259,.043)
for(let s of sides){cyl(p,headlight,s*.099,.468,.148,.047,.046,'z');pipe(p,steel,[s*.121,-.091,0],[s*.139,-.303,0],.067);soft(p,teal,s*.143,-.323,.035,.16,.12,.233);cyl(p,chrome,s*.291,.039,0,.062,.318);blob(p,orange,s*.291,-.131,0,.071,.071,.071)}
pipe(p,alum,[0,.58,0],[0,.739,0],.009);blob(p,tail,0,.745,0,.031,.031,.031);for(let j=0;j<7;j++)box(p,brass,(j-3)*.04,.092,.125,.019,.122,.031)}
return p}
function addSet(fn,rows){for(let j=0;j<rows.length;j++){let [name,brand,length,price,cat,tier,kg]=rows[j];goods.push([name,brand,length,price,cat,()=>fn(j),'外观核验','背面',tier,kg])}}
;[2,3,1,3,2,1,1,0,1,1,0,2,1,2,1,0,0,2,2].forEach((v,i)=>{goods[i][8]=v;goods[i][9]=[.78,1.4,1.9,.12,.4,6.2,17,4,5,4.6,22,.9,.25,1.6,21,.04,.07,.78,3.6][i]})
addSet(j=>[coupe,van,cycle,()=>cycle(false)][j](),[
['双门跑车','ROSSO • S27',4.386,21600,3,4,1278],['复古露营车','WEST COAST 78',4.32,9700,3,3,1630],['复古摩托车','HAYATE • R7',2.06,4850,3,3,183],['公路自行车','VELO • TOUR',1.79,920,3,2,12]])
addSet(j=>[bed,()=>sofa(false),()=>sofa(true),piano,snooker][j](),[
['胡桃木双人床','MORI / NEST',2.18,1950,1,2,108],['三人皮沙发','BRERA 63',2.23,1610,1,2,95],['丝绒扶手椅','SALT • CLUB',.973,550,1,1,36],['立式钢琴','HAUSMANN 121',1.56,4100,2,3,231],['美式台球桌','CROWN 8',2.48,2340,1,3,300]])
addSet(cabinet,[['四斗柜','RIVA 40',1.036,525,1,1,38],['双门衣柜','ALPINE M2',1.988,1150,1,2,112],['实木书架','ORIEL',1.842,734,1,1,78],['床头柜','MORI 52',.61,189,1,0,14]])
addSet(furniture,[['餐椅','ASH • 58',1.01,164,1,0,6],['书桌','RIVA STUDY',1.373,720,1,1,42],['机械座钟','LINDEN 1897',1.996,3500,1,3,65],['落地灯','LUMI',1.834,435,1,1,7],['衣帽架','PINO',1.847,126,1,0,6],['玻璃茶几','LAGO',.96,369,1,1,24],['吧台凳','SIDE B',.691,125,1,0,9]])
addSet(appliance,[['双门冰箱','NORD',1.762,1190,3,2,81],['滚筒洗衣机','SPIN 9',.856,670,3,1,73],['烤箱灶台','CHEF 4',.93,888,3,1,55],['微波炉','SUN M2',.516,134,3,0,13],['浓缩咖啡机','VIA 9',.417,740,3,2,9],['烤面包机','DAWN',.345,59,3,0,2],['除湿机','DRY 380',.751,290,3,1,21]])
addSet(deck,[['显像管电视','KITA 21',.741,287,2,1,29],['平板电视','ORBIT 65',1.46,963,2,2,27],['街机柜','ORBIT 81',1.631,2800,2,3,126],['笔记本电脑','FRAME 14',.329,1250,0,2,1.6],['掌上游戏机','MONO POCKET',.152,186,2,1,.23],['卡带主机','VECTOR 16',.292,315,2,1,2.2],['录像机','REWIND',.446,154,2,0,6],['黑胶唱机','DUNE T1',.47,784,2,2,9],['电子合成器','ARC 32',.872,1620,2,3,9],['模拟调音台','WAVE MIX',.488,908,2,2,4],['双喇叭录音机','BLOCK 88',.655,427,2,1,5],['头戴式耳机','ECHO STUDIO',.245,339,2,2,.38],['电容麦克风','VOICE V9',.36,454,2,2,1],['拍立得相机','SNAP 66',.169,367,0,2,1.1],['胶片放映机','RIALTO 8',.595,1130,0,2,12],['铜喇叭留声机','LYRA 1908',1.47,6400,2,4,38]])
addSet(communication,[['拨盘电话','BELL 64',.265,135,0,1,2.1],['手持对讲机','DOCK 17',.317,88,0,0,.45],['老式手机','AIR 92',.231,218,0,1,.55],['智能手机','LENS 5',.156,831,0,2,.22]])
addSet(analog,[['机械打字机','LETTER 32',.403,648,1,2,11],['手摇缝纫机','LARK 1940',.555,754,3,2,19],['吉他音箱','TONE',.61,438,2,1,11]])
addSet(heirloom,[['石英腕表','NOMARK',.221,18,1,0,.06],['金壳自动腕表','Rolex',.135,24500,1,4,.16],['祖母绿戒指','VERDE',.024,8750,1,4,.012],['香水','ÉTOILE',.115,290,1,1,.29],['金尖钢笔','AZUR',.148,417,1,2,.035],['银高脚杯','SILVA',.224,384,1,2,.28],['冠军奖杯','CUP 1987',.482,1550,1,3,4],['黄铜地球仪','ATLAS',.486,725,1,2,3.9],['装框版画','DUSK 07',.973,1220,1,2,8],['手提皮包','SORRENTO',.429,1030,1,2,1.2],['短款钱包','CARRY',.121,69,1,0,.1],['机械怀表','BORDEAUX 1910',.078,3020,1,3,.09]])
addSet(sports,[['篮球','COURT',.244,55,1,0,.63],['足球','LEAGUE V',.223,131,1,1,.44],['高山双板','GS 168',1.686,1290,1,2,7.1],['滑雪单板','HEIGHTS',1.525,565,1,1,5],['滑板','RIDE',.827,162,1,1,2.4],['网球拍','ACE',.681,208,1,1,.35],['哑铃','IRON 12',.364,41,3,0,12],['摩托头盔','YELLOW 71',.344,439,1,1,1.54],['木吉他','ROSEWOOD',1.042,1250,2,2,2.1],['小军鼓','MARCH',.424,517,2,1,5],['手风琴','ALPINA',.497,1360,2,2,7.8],['小提琴','CREMONA',.591,3750,2,3,.51]])
addSet(utility,[['电钻','DRIVE 18',.302,207,3,1,1.8],['木柄锤','FORGE',.36,23,3,0,.86],['梅花扳手','BOLT',.259,17,3,0,.35],['铁皮工具箱','IRONWORKS',.534,135,3,0,6],['灭火器','ABC 4',.535,38,3,0,6],['铝梯','RISE',2.01,169,3,0,12],['铅酸蓄电池','12 V',.357,83,3,0,23],['空压机','PISTON 50',1.01,551,3,1,39],['手推车','TROLLEY',1.23,107,3,0,9],['机械保险柜','VAULT',.91,1770,3,2,153],['便携监视器','SCOPE',.365,345,0,1,3.7],['强光手电','BEAM',.213,70,3,0,.42]])
addSet(maritime,[['古董潜水盔','ABYSS 09',.601,5920,1,4,28],['船舵','MARINER',1.122,804,1,2,9],['铁锚','PORT 45',1.06,296,3,1,45],['黄铜天文望远镜','KEPLER',1.38,2840,0,3,17],['铁皮机器人','TIN 57',.291,1090,1,3,.8]])

