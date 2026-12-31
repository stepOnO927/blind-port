const tea=mat(0x90603d,.22,.48),nickel=mat(0x666a70,.83,.23),brass=mat(0xbb8136,.79,.24),inkBlack=mat(0x070c11,.36,.38),ocean=mat(0x123e49,.43,.25),sage=mat(0x637054,.38,.48),wine=mat(0x752c1d,.3,.4),navy=mat(0x112136,.29,.53)
function tube(p,m,points,r,closed=false){return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(a=>V(...a)),closed),Math.max(20,points.length*6),r,10,closed),m)}
function band(p,m,x,y,z,w,h,d,ang){let a=soft(p,m,x,y,z,w,h,d,.012);a.rotation.z=ang;return a}
function face(p,map,z,r,x=0,y=0){return sticker(p,map,x,y,z,r*2,r*2)}
function verso(p,s,z,w,h,y=0,col='#eddeb7'){sticker(p,label(s,col,'monospace',46,700),0,y,z,w,h,PI)}
function dialArt(mode){return texture(1024,1024,(c,w,h)=>{
let is=mode==0,cp=mode==1,fg=is?'#e7c78f':'#251c19',bg=is?'#06383b':'#edd9a7'
circle(c,512,512,511,bg)
if(is){for(let i=0;i<2900;i++){c.save();c.translate(512,512);c.rotate(TAU*i/2900);rect(c,i%2?'#90ecc717':'#172f321f',0,0,rnd()*3,515);c.restore()}}
for(let r of [321,335,400,478,488])circle(c,512,512,r,fg,2)
for(let i=0;i<120;i++){c.save();c.translate(512,512);c.rotate(i*PI/60);rect(c,fg,-(i%10?1.6:5),-472,i%10?3:10,i%10?(i%2?16:36):60);c.restore()}
if(cp){for(let i=0;i<16;i++){c.save();c.translate(512,512);c.rotate(i*PI/8)
for(let s of [-1,1]){c.beginPath();c.moveTo(0,-(i%4?i%2?172:240:325));c.lineTo(45*s,-50);c.lineTo(0,0);c.fillStyle=s>0?'#352218':i==0?'#bd4628':'#b68749';c.fill()}c.restore()}
;[...'N   E   S   W   '].forEach((s,i)=>{let a=i*PI/8;txt(c,s,512+369*Math.sin(a),512-369*Math.cos(a),76,i?'#1f2322':'#972a15','Georgia')});circle(c,512,512,90,'#342619',3)
}else if(is){txt(c,'A  S  T  E  R',512,286,43,fg,'Georgia');txt(c,'GENÈVE',512,333,24,fg);txt(c,'AUTOMATIC',512,652,25,fg);txt(c,'300 m  /  1000 ft',512,685,23,fg);rect(c,fg,744,473,107,78);txt(c,'27',798,515,54,'#1d2824');for(let i=0;i<12;i++){let a=i*PI/6;txt(c,String(i*5).padStart(2,'0'),512+375*Math.sin(a),512-375*Math.cos(a),26,fg)}}
else for(let i=1;i<=12;i++)txt(c,i,512+367*Math.sin(i*PI/6),512-367*Math.cos(i*PI/6),82,fg,'Georgia')
grain(c,w,h,.075)})}
function pointer(p,m,a,size,z,w=.04){let f=group(p,0,0,z);f.rotation.z=a;band(f,m,0,size*.38,0,w,size*1.22,.013,0);return f}
function watchModel(deluxe=false){let p=new T.Group()
for(let s of [-1,1])for(let j=0;j<6;j++){let y=s*(.478+j*.148),z=-.132-j*j*.009;let t=group(p,0,y,z);t.rotation.x=-s*j*.115
for(let k of [-1,1]){soft(t,nickel,k*.173,0,0,.144,.151,.097,.023);soft(t,alum,k*.176,.003,.022,.133,.14,.067,.026);soft(t,gold,k*.092,.023,.021,.032,.145,.084,.013);cyl(t,steel,k*.244,0,0,.022,.015,'x',12)}
soft(t,chrome,0,.043,.023,.158,.15,.089,.024)}
for(let s of [-1,1])for(let k of [-1,1])soft(p,steel,s*.26,k*.368,-.077,.103,.324,.183,.037).rotation.z=s*k*.137
for(let [m,z,r,h] of [[nickel,-.1,.474,.17],[chrome,-.045,.481,.081],[gold,.015,.466,.065],[ocean,.063,.455,.052],[gold,.094,.407,.022]])cyl(p,m,0,0,z,r,h,'z',112)
for(let i=0;i<100;i++){let a=i*TAU/100;band(p,gold,.465*Math.sin(a),.465*Math.cos(a),.032,.014,.02,.045,-a)}
for(let i=0;i<60;i++){let a=i*TAU/60;band(p,gold,.431*Math.sin(a),.431*Math.cos(a),.092,i%5?.004:.012,i%5?.012:.032,.005,-a)}
face(p,dialArt(0),.107,.401)
for(let i=0;i<12;i++){let a=i*TAU/12
if(i==3)continue
band(p,gold,.276*Math.sin(a),.276*Math.cos(a),.114,.032,.076,.015,-a);band(p,ivory,.276*Math.sin(a),.276*Math.cos(a),.123,.021,.061,.006,-a)}
for(let [a,s,z] of [[1.01,.237,.139],[-1.07,.337,.157]]){let k=pointer(p,gold,a,s,z,.038);box(k,ivory,0,s*.607,.009,.017,s*.56,.005)}
pointer(p,orange,3.51,.345,.174,.008);cyl(p,gold,0,0,.185,.031,.022,'z');ring(p,chrome,0,0,.108,.4,.009)
cyl(p,gold,.518,0,-.05,.068,.11,'x');for(let i=0;i<16;i++)cyl(p,brass,.525,.068*Math.cos(i*PI/8),-.05+.068*Math.sin(i*PI/8),.007,.085,'x',6)
cyl(p,steel,0,0,-.19,.401,.057,'z',96);ring(p,gold,0,0,-.221,.34,.014);cyl(p,black,0,0,-.222,.308,.01,'z')
for(let [x,y,r] of [[-.082,.11,.113],[.133,.037,.092],[.012,-.126,.151],[-.163,-.077,.062]]){ring(p,brass,x,y,-.239,r,.014);cyl(p,gold,x,y,-.237,r*.25,.022,'z');for(let j=0;j<20;j++){let a=j*PI/10;band(p,gold,x+Math.sin(a)*r,y+Math.cos(a)*r,-.242,.012,.058,.013,-a);if(j%4==0)band(p,steel,x+.54*r*Math.sin(a),y+.54*r*Math.cos(a),-.244,.014,r,.009,-a)}}
for(let i=0;i<6;i++)screw(p,.37*Math.cos(i*PI/3),.37*Math.sin(i*PI/3),-.221,.017,-1)
soft(p,gold,0,-.08,-.261,.437,.081,.019,.013);verso(p,deluxe?'ROLEX   N° 7416':'ASTER   N° 028',-.272,.393,.069,-.08,'#29211a');return p}
function compassModel(){let p=new T.Group()
for(let [m,z,r,h] of [[brass,0,.51,.144],[gold,.072,.523,.042],[black,.099,.476,.018],[brass,-.072,.48,.055]])cyl(p,m,0,0,z,r,h,'z',96)
for(let i=0;i<72;i++){let a=i*TAU/72;band(p,brass,.508*Math.sin(a),.508*Math.cos(a),0,.019,.026,.087,-a)}
face(p,dialArt(1),.111,.455);ring(p,chrome,0,0,.113,.447,.009)
pointer(p,wine,-.42,.351,.134,.025);pointer(p,black,PI-.42,.35,.134,.025);cyl(p,gold,0,0,.16,.048,.039,'z')
cyl(p,brass,0,.55,0,.067,.115);ring(p,gold,0,.714,0,.14,.025)
ring(p,brass,0,0,-.102,.42,.016)
sticker(p,texture(512,512,c=>{circle(c,256,256,255,'#654023');arcText(c,'PACIFIC SURVEY',256,256,201,0,.198,35,'#edcc8c');txt(c,'⚓',256,222,144,'#edd9af','serif');txt(c,'1912',256,358,61,'#dfc083','Georgia');grain(c,512,512,.25)}),0,0,-.104,.786,.786,PI);return p}
function speakerModel(){let p=new T.Group();soft(p,wood,0,0,0,.655,1,.49,.037);soft(p,rubber,0,0,.24,.615,.956,.04,.019)
for(let [y,r] of [[-.15,.271],[.282,.139]]){
cyl(p,black,0,y,.272,r,.035,'z',64);ring(p,steel,0,y,.287,r,.009);ring(p,rubber,0,y,.287,r*.801,.027)
cyl(p,y>0?black:tea,0,y,.298,r*.74,.024,'z',64,r*.622)
for(let j=0;j<10;j++)ring(p,y>0?dark:brass,0,y,.31,r*(.32+j*.033),.002)
cyl(p,inkBlack,0,y,.315,r*.34,.031,'z');ring(p,black,0,y,.328,r*.34,.009)}
for(let s of [-1,1])for(let k of [-1,1])screw(p,s*.274,k*.437,.26,.014)
sticker(p,label('S O N A R','#eed19a','Arial',68),.186,.405,.263,.166,.043)
soft(p,black,0,0,-.251,.338,.41,.028,.02);for(let s of [-1,1])cyl(p,s==1?orange:rubber,s*.078,-.081,-.278,.043,.056,'z')
verso(p,'8 Ω   /   80 W',-.267,.283,.066,.08);return p}
function wheelModel(){let p=new T.Group();ring(p,rubber,0,0,0,.396,.107);cyl(p,dark,0,0,0,.49,.263,'z',72)
for(let j=0;j<56;j++)for(let s of [-1,1]){let a=j*TAU/56;let f=group(p);f.rotation.z=a;box(f,rubber,0,.487,s*.069,.042,.041,.154).rotation.y=s*.315}
for(let s of [-1,1]){let k=group(p);k.rotation.y=s==-1?PI:0;cyl(k,rubber,0,0,.119,.424,.069,'z',64);ring(k,black,0,0,.154,.42,.006);cyl(k,inkBlack,0,0,.151,.33,.023,'z');ring(k,chrome,0,0,.187,.318,.015);ring(k,nickel,0,0,.179,.278,.016);cyl(k,black,0,0,.18,.121,.05,'z')
for(let i=0;i<5;i++){let f=group(k);f.rotation.z=i*TAU/5;for(let t of [-1,1])band(f,s==1?alum:nickel,t*.048,.197,.189,.043,.245,.034,-t*.23);screw(f,0,.078,.211,.016)}
cyl(k,steel,0,0,.204,.055,.021,'z');cyl(k,brass,0,0,.22,.034,.015,'z')}
verso(p,'R17',-.231,.086,.027,0,'#211612');return p}
function canModel(){let p=new T.Group();soft(p,sage,0,-.055,0,.714,.823,.34,.063);soft(p,sage,0,.318,0,.696,.165,.335,.041).rotation.z=-.087
for(let t of [-1,0,1])tube(p,sage,[[-.17,.364,.107*t],[-.114,.478,.107*t],[.229,.476,.107*t],[.308,.34,.107*t]],.029)
cyl(p,black,-.268,.433,0,.085,.044);cyl(p,orange,-.268,.467,0,.08,.036)
for(let s of [-1,1]){for(let t of [-1,1])band(p,sage,0,-.063,s*.171,.047,.748,.025,.73*t)
soft(p,sage,0,-.052,s*.176,.255,.223,.027,.013)}
sticker(p,label('20 L','#f4e3a6','Arial',108,900,292),0,-.051,.192,.195,.083);verso(p,'JPN / 76',-.191,.227,.06,-.04)
return p}
function trunkModel(travel=false){let p=new T.Group(),m=travel?tea:navy;soft(p,m,0,0,0,1,.595,.501,.048);soft(p,travel?wine:charcoal,0,.194,0,1.012,.206,.517,.036)
box(p,travel?gold:steel,0,.105,0,1.017,.014,.522)
for(let s of [-1,1]){soft(p,travel?leather:steel,.349*s,0,0,.074,.613,.539,.021)
for(let t of [-1,1])for(let u of [-1,1]){soft(p,travel?brass:nickel,s*.455,t*.245,u*.211,.112,.115,.106,.022);screw(p,s*.458,t*.244,u*.266,.012,u)}
soft(p,travel?gold:alum,s*.342,.087,.28,.089,.139,.024,.012);box(p,dark,s*.342,.065,.296,.045,.053,.009)}
tube(p,black,[[-.135,.037,.255],[-.127,-.045,.337],[.127,-.045,.337],[.135,.037,.255]],.021)
sticker(p,label(travel?'PACIFIC':'HARDCASE','#e7c992','Arial',73),0,-.188,.254,.317,.077)
verso(p,travel?'GRAND HOTEL':'TYPE  04',-.256,.38,.081,-.085);return p}
function drumModel(){let p=new T.Group();cyl(p,blue,0,0,0,.335,.99,'y',64);for(let y of [-.48,-.19,.19,.484])ring(p,steel2,0,y,0,.338,.016,'y')
cyl(p,brass,.2,.509,0,.06,.034);cyl(p,black,-.24,.5,0,.039,.02)
sticker(p,freight,0,0,.342,.252,.131);verso(p,'ISO  46',-.341,.195,.049);return p}
function fanModel(){let p=new T.Group();cyl(p,ocean,0,-.55,0,.297,.083);cyl(p,brass,0,-.31,0,.047,.48);cyl(p,brass,0,0,-.068,.155,.275,'z');for(let j=0;j<4;j++){let f=group(p);f.rotation.z=j*PI/2+.416
let b=mesh(f,new T.SphereGeometry(1,22,12),ocean,.05,.225,.103);b.scale.set(.123,.189,.022);b.rotation.set(.09,.201,.411)}
for(let i=0;i<34;i++){let a=i*TAU/34;let f=group(p);f.rotation.z=a;tube(f,brass,[[0,.079,.245],[0,.395,.168],[0,.44,.058],[0,.401,-.049],[0,.125,-.127]],.0047)}
for(let [z,r] of [[.064,.44],[.167,.396],[.209,.24],[.244,.085],[-.044,.408]])ring(p,gold,0,0,z,r,.007)
cyl(p,ocean,0,0,.243,.095,.036,'z');sticker(p,label('BREEZE','#edd8a3','Georgia',78),0,0,.263,.152,.04);verso(p,'AC  100V',-.209,.22,.07);return p}

function binocularModel(){let p=new T.Group();for(let s of [-1,1]){
let f=group(p,s*.245);cyl(f,leather,0,0,-.14,.216,.52,'z',56,.161);cyl(f,black,0,0,-.393,.221,.091,'z');cyl(f,glass,0,0,-.449,.177,.03,'z');ring(f,steel,0,0,-.465,.191,.013)
soft(f,black,0,0,.147,.402,.41,.288,.079);cyl(f,brass,-s*.027,0,.307,.124,.071,'z');cyl(f,rubber,-s*.027,0,.388,.132,.105,'z');cyl(f,glass,-s*.027,0,.444,.1,.022,'z');ring(f,chrome,-s*.027,0,.454,.097,.009);ring(f,brass,0,0,-.321,.211,.009)}
cyl(p,black,0,0,0,.101,.425,'z');cyl(p,gold,0,0,.224,.078,.039,'z');box(p,black,0,0,-.178,.26,.098,.08);verso(p,'8 × 40',-.221,.151,.048);return p}
function lpModel(){let p=new T.Group();cyl(p,inkBlack,0,0,0,.5,.012,'z',100)
for(let s of [-1,1]){let f=group(p);f.rotation.y=s==1?0:PI;let art=texture(1024,1024,c=>{circle(c,512,512,510,'#101014');for(let i=171;i<506;i+=3)circle(c,512,512,i,i%21?'#383438':'#070707',1.5)
for(let i=0;i<6;i++){c.save();c.translate(512,512);c.rotate(i*PI/3);for(let j=0;j<50;j++){c.rotate(.006);rect(c,'#bbbfff15',0,173,2,330)}c.restore()}
circle(c,512,512,161,s==1?'#c8542d':'#187977');arcText(c,'WEST   PIER',512,512,128,0,.187,27,'#fff2bf');txt(c,s==1?'A':'B',512,449,39,'#fff2bf');txt(c,'NOCTURNE',512,585,26,'#fff2bf');txt(c,'33 ⅓  •  LP 27',512,616,17,'#fff2bf');circle(c,512,512,13,'#15151e')});face(f,art,.007,.5)}
return p}
function lampModel(){let p=new T.Group();cyl(p,brass,0,-.422,0,.257,.116,'y',64,.218);cyl(p,black,0,-.342,0,.224,.05);cyl(p,cream,0,-.101,0,.185,.417,'y',48,.152)
for(let i=0;i<8;i++){let a=i*PI/4;tube(p,brass,[[.199*Math.sin(a),-.323,.199*Math.cos(a)],[.179*Math.sin(a),.125,.179*Math.cos(a)]],.009)}
for(let y of [-.212,-.11,0,.099])ring(p,brass,0,y,0,.198-y*.06,.009,'y')
cyl(p,ocean,0,.174,0,.28,.124,'y',48,.127);cyl(p,brass,0,.268,0,.126,.102);ring(p,brass,0,.415,0,.099,.013);verso(p,'W-91',-.25,.196,.057,-.429)
return p}
function reelModel(){let p=new T.Group()
for(let s of [-1,1]){cyl(p,wood,0,s*.417,0,.5,.069);ring(p,steel2,0,s*.452,0,.425,.009,'y');cyl(p,black,0,s*.459,0,.105,.025);cyl(p,oak,0,s*.47,0,.071,.011)}
for(let i=0;i<24;i++)ring(p,i%5?brass:tea,0,-.364+i*.031,0,.413,.0175,'y');sticker(p,freight,0,-.479,0,.269,.134,0,PI/2);return p}
function filmModel(){let p=new T.Group();cyl(p,yellow,0,0,0,.349,.914);for(let s of [-1,1])cyl(p,black,0,s*.446,0,.381,.075);cyl(p,rubber,0,.538,0,.171,.121);cyl(p,steel,0,.594,0,.118,.012);box(p,rubber,.348,0,0,.097,.873,.139);box(p,wine,.504,0,0,.275,.835,.015)
for(let s of [-1,1])for(let i=0;i<4;i++)box(p,cream,.43+i*.057,s*.372,.009,.03,.045,.012)
for(let [y,t] of [[0,'400'],[-.209,'36 EXP'],[.23,'KŌYO']])sticker(p,label(t,'#22180e','Arial',96,900,386),0,y,.354,.474,.169)
verso(p,'C-41',-.353,.365,.117);return p}
function tapeModel(){let p=new T.Group();soft(p,black,0,0,0,1,.64,.136,.031);for(let s of [-1,1]){let f=group(p);f.rotation.y=s>0?0:PI;soft(f,ivory,0,.051,.068,.91,.441,.019,.009);box(f,orange,0,-.05,.081,.89,.089,.012);soft(f,inkBlack,0,.044,.093,.63,.192,.024,.01)
for(let u of [-1,1]){ring(f,cream,.204*u,.04,.106,.065,.011);for(let i=0;i<6;i++){let a=i*PI/3;band(f,cream,.204*u+.048*Math.sin(a),.04+.048*Math.cos(a),.108,.018,.027,.008,-a)}}
sticker(f,label(s>0?'A    /    C90     STEREO':'B    /   1984.07.16','#181920','monospace',44),0,.202,.081,.775,.104);for(let u of [-1,1])for(let j of [-1,1])screw(f,.456*u,.274*j,.071,.019)}
return p}
function statueModel(){let p=new T.Group();let pts=[[.29,-.5],[.309,-.466],[.303,-.412],[.272,-.39],[.27,-.352],[.224,-.311],[.169,-.235],[.151,-.027],[.185,.111],[.251,.172],[.258,.201],[.244,.229],[.209,.26],[.244,.306],[.241,.418],[.2,.435],[.001,.435]].map(a=>new T.Vector2(...a))
mesh(p,new T.LatheGeometry(pts,64),ocean);for(let i=0;i<8;i++){let f=group(p);f.rotation.y=i*TAU/8;soft(f,brass,0,.451,.191,.089,.105,.085,.014)}
for(let [y,r] of [[-.461,.305],[-.377,.27],[-.292,.221],[.182,.255],[.251,.22],[.304,.244]])ring(p,gold,0,y,0,r,.009,'y')
cyl(p,leather,0,-.5,0,.284,.006);sticker(p,label('IV / XII','#efd192','Georgia',76),0,-.505,0,.408,.107,0,PI/2);return p}
const goods=[
['旁轴胶片相机','KŌYO K-35',.148,295,0,()=>camera,'记者铭牌','背板'],
['青花山水瓶','有田 · 染付',.314,234,1,()=>bottle,'釉下方印','底部'],
['便携收音机','SEABIRD T-77',.254,79,2,()=>radio,'旧船员的姓名贴','背板'],
['潜航机械腕表','ASTER 300',.128,1460,1,watchModel,'透底机芯与序号','表背'],
['黄铜航海罗盘','PACIFIC 1912',.125,426,1,compassModel,'航测局锚印','背壳'],
['胡桃木音箱','SONAR 80',.424,185,2,speakerModel,'阻抗与功率标','背板'],
['五辐汽车轮组','R17',.65,114,3,wheelModel,'轮毂钢印','背面'],
['钢制油桶','20 L · 空桶',.475,18,3,canModel,'年份压印','背面'],
['铝框设备箱','TYPE 04',.587,64,3,()=>trunkModel(false),'型号标记','背面'],
['铁艺桌扇','BREEZE 100',.425,93,2,fanModel,'交流电压铭牌','电机背面'],
['润滑油桶','ISO 46 · 空桶',.877,26,3,drumModel,'黏度等级','背面'],
['航海双筒望远镜','8 × 40',.173,278,0,binocularModel,'倍率刻字','物镜侧'],
['黑胶唱片','WEST PIER 027',.304,92,2,lpModel,'B 面厂标','背面'],
['船用提灯','W-91',.325,124,1,lampModel,'底座编号','背面'],
['漆包铜线盘','CU / 0.8',.468,102,3,reelModel,'原厂条码','底部'],
['彩色负片','KŌYO 400',.052,16,0,filmModel,'冲洗工艺','背面'],
['录音带','STEREO C90',.102,12,2,tapeModel,'手写日期','背面'],
['珐琅城堡摆件','开局系列 · IV',.146,351,1,statueModel,'限量刻字','底部'],
['牛皮旅行箱','GRAND HOTEL',.594,139,1,()=>trunkModel(true),'旅店烫金标','背面']
]
const models=new Map(),cats=['光学','藏品','音响','工业']
function compact(root){
root.updateMatrixWorld(true)
let bins=new Map(),out=new T.Group()
root.traverse(o=>{if(!o.isMesh)return;let key=o.material.uuid+(o.castShadow?'1':'0');if(!bins.has(key))bins.set(key,{m:o.material,cast:o.castShadow,receive:o.receiveShadow,parts:[]});bins.get(key).parts.push(o)})
for(let {m,cast,receive,parts} of bins.values()){
let vs=0,ix=0
for(let o of parts){let g=o.geometry;vs+=g.attributes.position.count;ix+=g.index?g.index.count:g.attributes.position.count}
let g=new T.BufferGeometry(),pos=new Float32Array(vs*3),norm=new Float32Array(vs*3),rgb=m.vertexColors?new Float32Array(vs*3).fill(1):null,uv=new Float32Array(vs*2),idx=vs>65535?new Uint32Array(ix):new Uint16Array(ix),offset=0,n=0,v=V(),normal=new T.Matrix3()
for(let o of parts){let a=o.geometry.attributes,t=o.geometry.index,N=a.position.count;normal.getNormalMatrix(o.matrixWorld)
for(let j=0;j<N;j++){v.fromBufferAttribute(a.position,j).applyMatrix4(o.matrixWorld).toArray(pos,(offset+j)*3);v.fromBufferAttribute(a.normal,j).applyNormalMatrix(normal).toArray(norm,(offset+j)*3);if(rgb&&a.color)v.fromBufferAttribute(a.color,j).toArray(rgb,(offset+j)*3);if(a.uv){uv[(offset+j)*2]=a.uv.getX(j);uv[(offset+j)*2+1]=a.uv.getY(j)}}
for(let j=0;j<(t?t.count:N);j++)idx[n++]=offset+(t?t.getX(j):j);offset+=N}
for(let [key,arr,k] of [['position',pos,3],['normal',norm,3],['uv',uv,2]])g.setAttribute(key,new T.BufferAttribute(arr,k))
if(rgb)g.setAttribute('color',new T.BufferAttribute(rgb,3));g.setIndex(new T.BufferAttribute(idx,1));let f=mesh(out,g,m);f.castShadow=cast;f.receiveShadow=receive}
return out}
function itemModel(id){if(!models.has(id)){let spec=goods[id],m=compact(spec[5]()),b=new T.Box3().setFromObject(m),dim=b.getSize(V()),l=Math.max(dim.x,dim.y,dim.z),p=new T.Group()
m.position.copy(b.getCenter(V())).negate();p.add(m);p.scale.setScalar(spec[2]/l);p.userData.dim=dim.multiplyScalar(spec[2]/l).toArray();models.set(id,p)}
return models.get(id).clone()}

