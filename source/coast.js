// Miniature waterfronts around the working quay. Each landmark is built in world space.
const portsArt=[
['港未来','MINATO MIRAI','日落时分','巨轮、帆形酒店与港湾游乐场',0x304f79,0xffc096,0x395b6c,0xf9bf70,0x68f9e2],
['陆家嘴','PUDONG','华灯初上','东方明珠、环球金融中心与旋转塔楼',0x101f46,0xf391a4,0x172d50,0xffb889,0xff4e92],
['滨海湾','MARINA BAY','热带暮色','空中花园、莲花展馆和海岸林',0x233d58,0xdda2a8,0x185965,0xfad994,0x63f2cf],
['马斯河','NIEUWE MAAS','阴天','天鹅桥、斜拉索和临河方屋',0x41657e,0xcfe4de,0x355969,0xfce4b1,0xffb22d],
['帆船湾','JUMEIRAH','沙金午后','海上风帆酒店与阶梯尖塔',0x8e8c84,0xffd4a2,0x16717c,0xffcc83,0xfff2cb],
['旧港','PORTO ANTICO','斜阳','山坡彩屋、防波堤和港口灯塔',0x396b89,0xfdd09d,0x336577,0xffb66e,0xffce96],
['泰晤士河','THAMES','雾晨','双塔吊桥与南岸玻璃尖顶',0x465e70,0xd3d2c8,0x364d57,0xc5c7c3,0xf4dcad],
['广安里','GWANGALLI','夜航','双层悬索桥与海边高楼',0x0a1740,0x7760a3,0x0c224a,0xffbd92,0x46e4ff],
['维多利亚港','VICTORIA HARBOUR','蓝调时刻','太平山、高楼霓虹与红帆船',0x091e38,0xe78883,0x102c42,0xffcd97,0x4cddec],
['下湾','LOWER BAY','破晓','自由女神、火炬和曼哈顿天际线',0x304972,0xffba8c,0x304563,0xf19867,0xffd492],
['环形码头','CIRCULAR QUAY','晴午','歌剧院屋面和钢拱桥',0x286da7,0xc0e6ed,0x136585,0xffe5b6,0xfffbdb],
['煤港','COAL HARBOUR','初雪','雪山、白帆码头与水上飞机',0x4e7793,0xf3d2cb,0x2a505c,0xffdfb7,0xe2f8ff]]
let harborID=-1,harborRoot=null,portMode=false,portYaw=0,portHeight=5.1,waterMat,harborBackdrop=null,portDrag=null
const quayGround=world.children.find(o=>o.material?.map===ground)
quayGround.scale.set(24,22,1);quayGround.position.z=-3.5
const colorCSS=c=>'#'+c.toString(16).padStart(6,'0')
function makeHarbor(id){
if(id===harborID)return
harborID=id
let [cn,en,time,land,high,low,sea,light,neon]=portsArt[id],r=rng(7343*id+6181),night=[1,2,7,8].includes(id),cloud=[3,6,11].includes(id)
if(harborRoot){world.remove(harborRoot);harborRoot.traverse(o=>{if(o.geometry&&o.geometry!==flat&&o.geometry.attributes.position.array.length>12&&o.parent!==harborRoot.children[1])o.geometry.dispose();if(o.material?.userData?.port){o.material.map?.dispose();o.material.dispose()}});harborBackdrop.dispose()}
let paintPort=m=>(m.userData.port=true,m),M=(c,b=false)=>paintPort(b?plain(c):mat(c,.19,.59))
let backdrop=texture(1536,1024,(c,w,h)=>{
let grad=c.createLinearGradient(0,0,0,h*.68)
grad.addColorStop(0,colorCSS(high));grad.addColorStop(.49,colorCSS(low));grad.addColorStop(1,'#eee3da')
rect(c,grad,0,0,w,h)
if(!cloud){let a=c.createRadialGradient(343,251,9,343,251,265);a.addColorStop(0,'#fffbcf9e');a.addColorStop(1,'#ffd49700');rect(c,a,0,0,w,h);circle(c,343,251,night?23:36,'#fff4cae4')}
if(night)for(let j=0;j<150;j++)circle(c,r()*w,r()*197,.3+r(), '#fffbdfb0')
for(let j=0;j<(cloud?113:45);j++){c.save();c.translate(r()*w,r()*403);c.scale(1,.039+r()*.128);let a=c.createRadialGradient(0,0,0,0,0,68+r()*272);a.addColorStop(0,night?'#ffccbb12':j%3?'#fffbee30':'#64779731');a.addColorStop(1,'#ffffff00');rect(c,a,-391,-391,782,782);c.restore()}
grain(c,w,h,.024)})
world.background=harborBackdrop=backdrop;skyRatio();world.fog=new T.FogExp2(low,night?.0081:cloud?.014:.0097)
key.color.setHex(light);key.intensity=night?1.92:cloud?2.1:2.8
world.children.find(o=>o.isHemisphereLight).color.setHex(night?0x99bdff:0xcee4ff)
world.environmentIntensity=night?.51:.67
let city=new T.Group(),deep=M(night?0x0c1c30:0x324556),steelBlue=M(0x426277),alabaster=M(0xf8eee2),mist=M(0x9eb5b9),golden=M(0xcba367),lit=M(neon,true),warm=M(0xffd49a,true),rose=M(0xbe3937),redLight=M(0xff634f,true),leaf=M(0x1a5145),hill=M(night?0x172f44:0x43636a),green=M(0x60a99a),brick=M(0x9d5236)
let roof=[deep,steelBlue,mist,deep,steelBlue],town=[M(0xc67f57),M(0xd2a26f),M(0xa85a47),M(0xe5cd99),M(0xf3dfb0)]
let A=city,B=(m,x,y,z,w,h,d)=>box(A,m,x,y,z,w,h,d),C=(m,x,y,z,rad,h,rt=rad,seg=16)=>cyl(A,m,x,y,z,rad,h,'y',seg,rt),
S=(m,x,y,z,a,b=a,c=a)=>{let f=mesh(A,pebbles,m,x,y,z);f.scale.set(a,b,c);return f},
L=(m,x,y,z,x1,y1,z1,k=.11)=>beam(A,m,V(x,y,z),V(x1,y1,z1),k),
N=(n,f)=>{for(let k=0;k<n;k++)f(k,TAU*k/n)},both=f=>{f(-1);f(1)},
F=(m,pts)=>{let a=facePoly(A,m,pts);a.material=m;m.side=T.DoubleSide},
lane=(x,z,w,h,m,cols=4)=>{B(m,x,h*.5,z,w,h,w*.81);B(deep,x,h+.07,z,w*.84,.14,w*.67)
let levels=Math.max(2,Math.floor(h/.79));for(let k=0;k<levels;k++){let y=(k+.55)*h/levels;B(deep,x,y,z+w*.41,w*.94,.246,.042);for(let j=1;j<cols;j++)B(m,x+(j/cols-.5)*w*.91,y,z+w*.411+.026,.049,.279,.043)
for(let b=0;b<cols;b++)if(r()<(night?.56:.13))B(r()<.61?warm:lit,x+((b+.5)/cols-.5)*w*.87,y,z+w*.411+.041,w*.47/cols,.159,.042)}
if(h>10&&r()<.48){C(steelBlue,x,h+.74,z,.059,1.48);S(redLight,x,h+1.51,z,.108)}},
winch=(x,z,y,m)=>{both(s=>L(m,x+s*1.9,0,z,x+s*.74,6*y,z,.31));B(m,x,6*y,z,1.8,2,.91);L(m,x,6*y,z,x+5,9*y,z,.32);L(deep,x+5,9*y,z,x-1,8*y,z,.063);B(deep,x+5,6.5*y,z,.046,5*y,.046);C(golden,x+5,4*y,z,.21,.438)},
palm=(x,z,h)=>{L(brick,x,0,z,x-.186,h,z,.114);N(9,(k,a)=>{L(leaf,x-.186,h,z,x+1.55*Math.cos(a),h+.3*Math.sin(k*4),z+1.55*Math.sin(a),.21);F(leaf,[[x-.2,h,z],[x+Math.cos(a)*1.8,h-.67,z+1.84*Math.sin(a)],[x+Math.cos(a+.45),h+.431,z+Math.sin(a+.45)]])})},
mountains=(snow,hgt=14)=>{N(19,j=>{let x=j*6-55,h=hgt*(.55+r()*.65),q=7+r()*16,z=-58+r()*6
F(hill,[[x-q,-1,z],[x,h,z-1],[x+q,-1,z]])
F(deep,[[x-q,-1,z],[x,h,z-1],[x+3,-1,z+.22]])
if(snow)F(alabaster,[[x,h,z-.91],[x-q*.26,h*.73,z],[x-.78,h*.784,z],[x+.63,h*.656,z],[x+q*.194,h*.81,z]])})},
ferry=(x,z,w,red=false)=>{B(deep,x,-.229,z,w,.454,1.37);B(red?rose:alabaster,x,.073,z,w*.94,.229,1.23);B(alabaster,x+.217,.427,z,w*.678,.577,1.1);B(deep,x+.217,.516,z+.561,w*.641,.221,.044);N(9,k=>B(warm,x+.217+(k-4)*w*.061,.54,z+.591,.118,.116,.025));C(rose,x+.839,.928,z,.179,.746);C(mist,x-.732,1.292,z,.032,1.522);B(redLight,x-.731,2.034,z,.097,.101,.081);N(13,j=>{let u=x+(j-6)*w*.071;C(mist,u,.302,z+.611,.017,.251);if(j%3===0)ring(A,deep,u,.051,z+.64,.113,.035)});B(mist,x,.429,z+.62,.861*w,.032,.034);B(alabaster,x-.33,.894,z,1.24,.344,.871);B(steelBlue,x-.33,.927,z+.437,1.197,.156,.041);B(deep,x-.33,1.059,z,1.403,.059,.984)}
// Shelter, dock edge and the distant inhabited waterfront
B(deep,0,-.654,-68,166,1.25,68);B(hill,0,.094,-62,159,1.372,39);N(45,j=>{let h=1.677+1.579*Math.sin(j*4.4)+1.383*Math.cos(j*1.81)**2;B(steelBlue,-72+j*3.44,h*.5,-52+Math.cos(j*5.4)*2.53,4.32,h,6.02)});B(mist,0,.042,-34.1,109,.156,.33)
if([5,7,8,11].includes(id))mountains(id===11,id===11?21:15.5)
N(40,j=>{let x=j*2.91-56,h=1.71+r()*(id===5?3.4:id===8||id===9?12:id===1||id===7?9:5.7)
if(Math.abs(x+4.3)<7&&id!==8&&id!==9)h*=.416
lane(x,-39-r()*3,1.46+r()*1.65,h,roof[j%5],4)})
if(id===0){let x=-5.9,y=5.7,z=-29
for(let q of [4.46,4.29])ring(A,q>4.4?lit:rose,x,y,z,q,.065)
N(30,(j,a)=>{let u=x+4.43*Math.cos(a),v=y+4.43*Math.sin(a);L(alabaster,x,y,z,u,v,z,.04);B(j%4===0?warm:j%2?rose:lit,u,v,z,.423,.492,.47);B(deep,u,v+.06,z+.229,.334,.17,.035)})
both(t=>L(rose,x,y,z+.48,x+t*2.2,0,z+.61,.249));Dhub()
function Dhub(){cyl(A,deep,x,y,z,.893,1.31,'z');paintPort(sticker(A,label('18:27','#caffdb','monospace',88),x,y,z+.67,1.491,.611).material)}
N(18,k=>{let v=.2+.514*k,a=5.3*Math.sqrt(1-(k/18)**1.6);B(alabaster,3-a/2,v,-33,a,.541,2.6);B(steelBlue,3-a/2,v,-31.67,a*.921,.222,.071)});lane(-15,-36,4.21,13.93,mist);ferry(6,-24,6)}
if(id===1){let x=-5.8,z=-33
for(let t of [-1,0,1]){L(mist,x+t*2.78,0,z,x+.43*t,5,z,.418);C(alabaster,x+.362*t,7.7,z,.158,9.5)}
for(let [y,b] of [[4.8,1.71],[11.3,1.22],[14.11,.47]]){S(rose,x,y,z,b);for(let h of [-.37,0,.37])C(lit,x,y+h*b,z,b*(h?.944:1.02),.157);C(mist,x,y-b*.697,z,b*.758,.243)}
C(mist,x,13.936,z,.14,5.027,.028);S(redLight,x,16.465,z,.112)
N(24,k=>{let t=k/24,o=B(k%4===3?mist:steelBlue,2.479+.302*t,.305+k*.61,-37,4.146-t*1.961,.611,2.446);o.rotation.y=1.721*t})
N(22,j=>{B(mist,-12.4,.231+.475*j,-37.78,2.989,.079,.04);N(4,k=>{if((j+k)%3===0)B(warm,-13.6+k*.75,.395+.475*j,-37.78,.383,.119,.04)})})
B(steelBlue,-12.4,5.3,-39,3.189,10.6,2.4);both(t=>L(mist,-12.4+t*1.284,10.566,-39,-12.4+t*1.51,13.247,-39,.573));B(mist,-12.4,13.36,-39,3.48,.34,2.46);ferry(-11,-25,7,true)}
if(id===2){N(3,k=>{let x=-10+k*4.367;B(deep,x,4.88,-34,3.259,9.76,2.387)
N(19,j=>B(j===18?lit:mist,x,j*.506+.339,-32.77,3.29,.11,.14))
both(t=>L(alabaster,x+t*1.984,0,-32.73,x+t*1.491,9.755,-32.73,.216))})
B(mist,-5.4,9.862,-34,15.836,.684,3.33);S(alabaster,-5.4,9.982,-34,8.929,.578,1.79);B(lit,-5.4,10.25,-32.54,16,.127,.244);N(24,k=>S(leaf,-12+.602*k,10.497,-33.98,.399,.404+r()*.371,.378))
N(9,(k,t)=>{let f=S(alabaster,5+1.347*Math.sin(t),1.977,-29+1.347*Math.cos(t),.707,2.163,.611);f.rotation.set(.67*Math.cos(t),0,-.67*Math.sin(t))});N(6,j=>palm(j*3-17,-31,2+r()*2))}
if(id===3){let x=-6,z=-30
L(alabaster,x+3,0,z,x-1.26,12.1,z,.662);L(alabaster,x-1.26,12.1,z,x-5.1,.25,z,.314)
B(mist,0,2.154,z,43,.516,1.49);N(17,j=>L(alabaster,x-1.23+j*.095,12.02-j*.23,z+.312,x+.779*j,2.422,z+.312,.037))
N(6,j=>{let x=j*2.86-4.11;C(mist,x,1.44,-25,.293,2.93);B(golden,x,3.11,-25,2.2,2.2,2.2).rotation.z=.785;B(deep,x,3.63,-23.86,.74,.51,.051)});winch(-19,-32,.85,rose)}
if(id===4){C(mist,-5.5,4.68,-33,.649,9.386)
N(21,k=>{let x=4.4*Math.sin(PI*(k+3)/26),y=.54*k;B(k%2?alabaster:mist,-5.23-x*.5,y,-33,x,.554,2);B(steelBlue,-5.42-x*.476,y,-31.926,x*.829,.16,.047)})
L(alabaster,-5.41,.17,-31.94,-4.983,13.327,-31.94,.343);C(alabaster,-4.367,9.681,-32.91,1.34,.313)
N(9,k=>{let x=2.5+.119*k,y=k*1.56,rad=2.353-.236*k;C(steelBlue,x,y+.78,-38,rad,1.564,rad-.114,10);N(4,j=>C(j===3?alabaster:mist,x,y+j*.376+.31,-38,rad+.015-j*.023,.08,rad+.01-j*.023,10))});C(mist,3.452,14.86,-38,.177,2.81,.038);S(warm,3.45,16.294,-38,.098)
N(12,j=>palm(-18+2.395*j,-31.4,2.6+.79*r()));ferry(2,-23,5)}
if(id===5){N(3,k=>N(16,j=>{let x=j*2.4-19,h=2.71+r()*2.52+k*2.5;lane(x,-31-3*k,2.22,h,town[(k+j)%5],3);C(brick,x,h+.31,-31-k*3,1.51,.61,.018,4).rotation.y=.785}))
let x=-7;B(mist,x,3,-24,2,6,2);B(alabaster,x,7,-24,1.372,5.211,1.39);B(deep,x,9.612,-24,2.17,.452,2.17);C(warm,x,10.329,-24,.62,1.173);C(rose,x,11.152,-24,.867,.574,.052)
for(let y of [1.343,6,9.573])B(golden,x,y,-24,2.255,.279,2.22);ferry(3,-21,5.4,true)}

if(id===6){let z=-28
B(steelBlue,-3,1.69,z,46,.47,1.81);B(steelBlue,-4,7.338,z,12,.821,1.61)
N(2,k=>{let x=-10+k*12
B(town[3],x,3.982,z,2.578,8.442,2.886)
for(let y of [1.873,5,6.997,8.22])B(alabaster,x,y,z,2.84,.26,3.054)
for(let t of [-1,1])for(let u of [-1,1]){C(mist,x+t*1.12,5.71,z+u*1.124,.445,6.42,.445,8);C(deep,x+t*1.12,9.591,z+u*1.124,.512,1.42,.02,8)}
C(steelBlue,x,9.38,z,1.45,2.512,.044,4).rotation.y=.785;N(3,j=>B(deep,x+.472*(j-1),6,z+1.482,.283,1.23,.096))
let s=k?1:-1;N(15,j=>{let h=i=>1.99+5.892*(1-i/15)**2;L(green,x+s*j,h(j),z+.911,x+s*(j+1),h(j+1),z+.911,.177);L(steelBlue,x+s*j,h(j),z+.911,x+s*j,1.831,z+.911,.065)})})
N(11,j=>{B(town[3],-9+j,7.373,z+.814,.71,.511,.18);L(mist,-9.35+j,7.18,z+.914,-8.68+j,7.57,z+.914,.065);L(mist,-9.35+j,7.57,z+.914,-8.68+j,7.18,z+.914,.065)})
for(let x of [-10,2]){
for(let k=0;k<3;k++){B(steelBlue,x+(k-1)*.521,3.772,z+1.473,.265,1.518,.099);B(deep,x+(k-1)*.521,7.617,z+1.476,.293,.564,.09)}
for(let t of [-1,1]){for(let y of [2.5,4.88,7.09,8.38])C(alabaster,x+t*1.124,y,z+1.124,.503,.135,.503,8);C(golden,x+t*1.124,10.342,z+1.124,.036,.331)}
}
N(37,j=>C(steelBlue,-13+j*.5,2.098,z+.859,.036,.429));B(mist,-4,2.307,z+.859,18,.083,.096)
C(steelBlue,9,7.2,-38,3.503,14.4,.017,5);ferry(-3,-21,6,true)}
if(id===7){let z=-26;both(t=>{let x=-3+9*t
both(s=>{B(mist,x+s*.731,5.25,z,.436,10.9,1.01);B(lit,x+s*.731,5.25,z+.523,.084,10.9,.081);S(redLight,x+s*.731,10.77,z,.129)})
for(let y of [4.76,7.5,9.94])B(mist,x,y,z,1.36,.458,.838)})
for(let y of [2.22,3.1]){B(steelBlue,0,y,z,54,.38,1.056);B(lit,0,y+.118,z+.544,54,.075,.053)}
N(60,j=>{let f=k=>4.32+5.836*(1-Math.abs(Math.abs(k-30)-10)/10)**2,x=-3+(j-30)*.9
L(lit,x,f(j),z+.562,x+.9,f(j+1),z+.562,.102);L(mist,x,f(j),z+.522,x,3.242,z+.522,.045);B(j%3?warm:redLight,x,3.46,z+.47,.232,.095,.087)})
N(6,k=>C(mist,8+k*2.54,4.2+.556*k,-33,1.21,8.4+1.112*k,1.007));ferry(-7,-20,4)}
if(id===8){let x=-6,z=-31;N(4,k=>{let h=9+k*1.36;B(deep,x+k*.946,h*.5,z,.95,h,2.2);B(lit,x+k*.946-.458,h*.5,z+1.121,.097,h,.084)})
N(3,k=>both(t=>L(alabaster,x+1.386-t*1.816,.11+3.55*k,z+1.16,x+1.386+t*1.816,3.65+3.55*k,z+1.16,.109)))
both(t=>C(mist,x+2.68+.193*t,14,z,.052,2.8));C(steelBlue,3.61,8,-37,2.077,16,1.513,14)
N(28,j=>C(j%6===0?lit:deep,3.61,.279+j*.551,-37,2.108-.019*j,.111))
let b=-21;S(brick,-5,-.11,b,3.42,.493,.803);B(deep,-5,.21,b,4.978,.366,1.241);B(town[1],-5,.412,b,5.428,.082,1.421)
N(10,k=>{C(brick,-7.52+k*.547,.547,b+.682,.031,.276);if(k%3===0)S(redLight,-7.52+k*.547,.685,b+.682,.076,.12,.076)})
L(mist,-7.61,.662,b+.69,-2.54,.662,b+.69,.037);L(brick,-7,4.393,b,-8.241,.128,b,.032);L(brick,-4.18,3.219,b,-1.814,.281,b,.032)

N(2,k=>{let x=-7+k*2.812,h=4.72-k*1.42;C(brick,x,h*.5,b,.065,h)
N(6,j=>{let y=.36+h*.146*j,a=x+1.81+.45*Math.sin(j*.76),c=x+1.81+.45*Math.sin((j+1)*.76)
F(rose,[[x,y,b],[a,y-.23,b],[c,y+h*.146-.24,b],[x,y+h*.146,b]]);L(brick,x,y,b+.02,a,y-.23,b+.02,.053)})})}
if(id===9){let x=-6,z=-25
B(town[3],x,1.09,z,2.72,2.96,2.3);for(let y of [.56,2,2.59])B(mist,x,y,z,3,.281,2.66)
C(green,x,5.313,z,1.191,5.323,.595,11)
N(12,(j,a)=>L(green,x+Math.sin(a)*1.174,2.761,z+Math.cos(a)*1.174,x+.55*Math.sin(a+.78),7.645,z+.55*Math.cos(a+.78),.112))
S(green,x,8.351,z,.612,.808,.566);C(green,x,8.73,z,.829,.202);N(7,(j,a)=>L(green,x+.513*Math.cos(a),8.781,z+.513*Math.sin(a),x+1.17*Math.cos(a),9.15,z+1.17*Math.sin(a),.093))
L(green,x-.277,7.29,z,x-1.49,10.657,z,.42);L(green,x+.38,7.55,z,x+.919,6.32,z+.267,.418);B(green,x+.904,6.878,z+.458,.679,1.45,.577).rotation.z=-.33
C(green,x-1.49,10.678,z,.283,.561,.647);S(warm,x-1.49,11.48,z,.306,.571,.332)
N(5,j=>{let w=4.3-.81*j;B(mist,4.2,3.25+j*2.14,-35,w,6.5,w);N(4,k=>B(deep,4.2+w*(k-1.5)*.199,3.25+j*2.14,-35+w*.51,.087,6.495,.041))});C(mist,4.2,16.17,-35,.126,2.573);ferry(2,-23,6)}
if(id===10){B(town[3],-6,.276,-27,13,1.29,6)
B(deep,-6,1.341,-26,11.676,1.01,4.688)
N(31,j=>B(mist,-11.69+j*.378,1.336,-23.61,.059,.89,.033))
N(3,k=>{let x=-11.21+3.22*k,h=[4.56,6.16,4.11][k],z=-26.66
both(t=>{let v=(a,b)=>[x+4.395*a*a+(1-a)*2.02*b,1.807+h*(1-(1-a)**2.13)*(1-.816*b*b),z+2.56*b*t*(1-.08*a)]
N(10,j=>N(6,f=>{let a=j/10,b=f/6;F(j%5===0?alabaster:town[4],[v(a,b),v(a+.1,b),v(a+.1,b+.167),v(a,b+.167)])}))
N(10,j=>{let a=v(1,j/10),b=v(1,(j+1)/10),u=[x+2.377,1.78,z+1.867*t]
F(deep,[u,a,b]);L(mist,...u,...a,.05);L(alabaster,...a,...b,.11)})
N(6,j=>{let a=v(j/6,1),b=v((j+1)/6,1);F(steelBlue,[[x+2.377,1.78,z+1.867*t],a,b]);L(alabaster,...a,...b,.097)})})})
B(steelBlue,9,3,-32,31,.616,2.245)
N(28,k=>{let y=a=>10.48-.039*a*a,x=k-14;for(let h of [0,1.37])L(deep,x+10,y(x)+h,-32,x+11,y(x+1)+h,-32,.237)
L(deep,x+10,y(x),-32,x+11,y(x+1)+1.37,-32,.094);L(deep,x+10,3,-32,x+10,y(x),-32,.047)})
both(t=>B(mist,10+13.64*t,3,-32,1.872,6.21,2.654));ferry(3,-21,5)}
if(id===11){B(steelBlue,-5,.831,-28,17,2.19,4.186)
N(5,j=>{let x=-13+j*3.184,h=7.6-j*.54
L(alabaster,x,1,-27,x+.809,h,-27,.158)
F(alabaster,[[x,1.92,-25.88],[x+.825,h,-27],[x+2.94,2.15,-25.88]])
F(mist,[[x+.825,h,-27],[x+2.94,2.15,-25.88],[x+3.16,2.15,-30.2]])
B(lit,x+1.6,1.815,-25.847,3.2,.161,.081)})
let x=-2,z=-19;S(alabaster,x,1.189,z,2.021,.553,.493);S(rose,x+1.74,1.19,z,.37,.435,.446)
B(rose,x,1.658,z,.907,.106,6.65);B(steelBlue,x+.66,1.361,z+.431,1.244,.285,.18)
both(t=>{S(mist,x,.081,z+t*1.17,1.972,.225,.245);L(mist,x,1.14,z,x,.113,z+t*1.17,.089);L(deep,x,.827,z,x,1.658,z+t*2.5,.05)})
F(rose,[[x-1.68,1,z],[x-2.61,2.49,z],[x-1.914,2.493,z],[x-.946,1.1,z]])}
let form=compact(city)
form.rotation.y=-.665;form.position.z=-3;harborRoot=group(world);harborRoot.add(form)
let pier=group(harborRoot)
box(pier,deep,0,-.685,-3.5,24,1.25,22)
for(let i=0;i<16;i++){let x=(i-7.5)*1.49
box(pier,i%2?golden:deep,x,.013,-14.429,1.473,.082,.143)
if(i%3===0){cyl(pier,deep,x,.13,-14,.152,.367);cyl(pier,golden,x,.319,-14,.203,.073)}}
waterMat=paintPort(new T.ShaderMaterial({uniforms:{water:{value:new T.Color(sea)},light:{value:new T.Color(low)},t:{value:0}},vertexShader:'varying vec3 w;void main(){vec4 wp=modelMatrix*vec4(position,1.);w=wp.xyz;gl_Position=projectionMatrix*viewMatrix*wp;}',fragmentShader:`
varying vec3 w;
uniform vec3 water,light;
uniform float t;
void main(){
vec2 v=vec2(.787*w.x+.617*w.z,.787*w.z-.617*w.x);
float a=sin(v.x*3.1+v.y*44.+sin(v.x*1.81+v.y*7.5+t)+t);
float b=sin(v.x*1.8+v.y*26.+1.4*sin(v.x*1.7+v.y*6.5-t)-t);
float col=sin(1.4*v.x+.19*a+.12*b)+sin(v.x*4.32+.46*b);float g=.084+.048*a+.022*b+.043*sin(v.y*14.+v.x+.6*t)+.09*max(col,0.);
float flare=smoothstep(1.24,1.94,a+b)*(.085+.53*exp(-abs(v.x+8.)*.29)+.14*max(col,0.));
gl_FragColor=vec4(mix(water,light,g+flare),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}))
panel(harborRoot,waterMat,0,-.382,0,172,172,0,-PI/2)
renderer.shadowMap.needsUpdate=true;dirty=true
}
const coastCam=new T.PerspectiveCamera(41,1,.05,180)
function coastAction(k,i){
if(k==='ports'||k==='portNext'||k==='portPrev'){
if(G.bid||estateOpen||G.haul)return true
let id=k==='ports'?current().port:(harborID+(k==='portNext'?1:11))%12
portMode=true;portYaw=0;portHeight=4.8;makeHarbor(id)
cast.visible=bay.visible=yard.visible=steelBox.visible=quayGround.visible=false;harborRoot.children[1].visible=false
let [cn,en,time,land]=portsArt[id]
$('hud').innerHTML=`<div class="vista"><div><small>PORTS OF CALL　/　${pad(id+1)}　　${en}</small><h1>${ports[id][0]} · ${cn}</h1><b>${time}　/　${land}</b></div>${btn('portBack','返回拍卖','small')}</div><div class="vista vistaNav">${btn('portPrev','‹　上一港')}<span>拖动环视</span>${btn('portNext','下一港　›')}</div>`
return true}
if(k==='portBack'){portMode=false;portDrag=null;harborRoot.children[1].visible=true;yard.visible=quayGround.visible=steelBox.visible=true;activate();return true}
return false}
function skyRatio(){
if(!harborBackdrop)return
let w=Math.min(1,(W/H)/1.5),h=Math.min(1,1.5*H/W)
harborBackdrop.repeat.set(w,h);harborBackdrop.offset.set(.22*(1-w),.5*(1-h));harborBackdrop.updateMatrix()}
function renderCoast(ms){skyRatio();
waterMat.uniforms.t.value=ms*.00059
coastCam.aspect=W/H;coastCam.fov=portrait?62:43
let a=-.665+portYaw,d=portrait?5:0
coastCam.position.set(d*Math.sin(a),portHeight,-3+d*Math.cos(a))
coastCam.lookAt(-Math.sin(a)*32,5.2,-3-Math.cos(a)*32);coastCam.updateProjectionMatrix();renderer.render(world,coastCam)}
for(let evt of ['pointerdown','pointermove','pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(evt,e=>{
if(!portMode)return;e.stopImmediatePropagation();if(evt==='pointerdown'){portDrag=[e.clientX,e.clientY,portYaw,portHeight];canvas.setPointerCapture(e.pointerId)}
if(evt==='pointermove'&&portDrag){portYaw=clamp(portDrag[2]-(e.clientX-portDrag[0])*1.21/W,-.547,.547);portHeight=clamp(portDrag[3]+(e.clientY-portDrag[1])*14/H,1,12)}
if(!['pointermove','pointerdown'].includes(evt))portDrag=null},true)
window.addEventListener('keydown',e=>{if(portMode){e.stopImmediatePropagation();if(e.key==='Escape')coastAction('portBack')}},true)

