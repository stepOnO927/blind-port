// Additional geometry in the local coordinate system of each object.
const obsidian=mat(0x080e14,.2,.36),thread=mat(0xdab480,.09,.72),ruby=mat(0xa61227,.29,.18),ice=mat(0x92dedd,.45,.096),gemBlue=mat(0x1f619f,.38,.12),jadeite=mat(0x129d7d,.32,.147),satin=mat(0xd0b27a,.78,.31),luminous=mat(0x80ffdf,.3,.25,{emissive:0x007764})
const pebbles=new T.SphereGeometry(1,10,7)
function finishing(p,i){
let boundary=new T.Box3().setFromObject(p,true),[X,Y,Z]=boundary.max.toArray(),[x0,y0,z0]=boundary.min.toArray(),w=X-x0,h=Y-y0,d=Z-z0,
cx=(X+x0)/2,cy=(Y+y0)/2,cz=(Z+z0)/2,u=Math.max(w,h,d),g=group(p),s=Math.min(w,h,d)
g.name='Finish '+i
const n=(k,f)=>{for(let j=0;j<k;j++)f(j,TAU*j/k)},both=f=>sides.forEach(f),
B=(m,x,y,z,a,b,c,r)=>r?soft(g,m,x,y,z,a,b,c,r):box(g,m,x,y,z,a,b,c),
C=(m,x,y,z,r,k,a='y',seg=20,rt=r)=>cyl(g,m,x,y,z,r,k,a,seg,rt),
D=(m,x,y,z,r,k=.01,seg=28)=>C(m,x,y,z,r,k,'z',seg),
E=(m,x,y,z,r,k=r,l=r)=>{let a=mesh(g,pebbles,m,x,y,z);a.scale.set(r,k,l);return a},
R=(m,x,y,z,r,q,a='z',seg=40)=>{let o=mesh(g,new T.TorusGeometry(r,q,6,seg),m,x,y,z);if(a==='x')o.rotation.y=PI/2;if(a==='y')o.rotation.x=PI/2;return o},
P=(m,a,b,r=.009)=>pipe(g,m,a,b,r),Tt=(m,a,r=.009,closed=false)=>tube(g,m,a,r,closed),
tag=(t,x,y,z,a,b,col='#ffefcf',angle=0)=>titlePlate(g,t,x,y,z,a,b,col,angle),
stud=(x,y,z,r=.01,m=steel)=>{D(m,x,y,z,r,r*.46,10);B(black,x,y,z+r*.244,r*1.38,r*.24,r*.083).rotation.z=x*19},
corners=(x,y,z,a,b,r,m)=>both(k=>both(t=>stud(x+k*a/2,y+t*b/2,z,r,m))),
arch=(m,x,y,z,r,q,num=36,axis='z')=>n(num,(j,a)=>{let b=r*Math.cos(a),c=r*Math.sin(a);E(m,x+(axis==='x'?0:b),y+(axis==='y'?0:c),z+(axis==='y'?c:axis==='x'?b:0),q)}),
rim=(m,x,y,z,a,b,t=.006)=>both(k=>{B(m,x,y+b*k/2,z,a+t,t,t);B(m,x+a*k/2,y,z,t,b,t)}),
vent=(x,y,z,a,b,c=9,m=obsidian)=>n(c,j=>B(m,x,y+b*(j/(c-1)-.5),z,a,b/c*.45,.008)),
dial=(x,y,z,r,angle=1.1)=>{D(black,x,y,z,r,r*.18);R(chrome,x,y,z+r*.095,r*.91,r*.054);n(13,(j,a)=>{a=a*.81-.88;B(ivory,x+r*.68*Math.sin(a),y+r*.68*Math.cos(a),z+r*.11,.038*r,.17*r,.018*r).rotation.z=-a});P(cardinal,[x,y,z+.135*r],[x+Math.sin(angle)*r*.72,y+Math.cos(angle)*r*.72,z+.135*r],.037*r);E(steel,x,y,z+.14*r,r*.111)},
gear=(x,y,z,r,k=18)=>{R(brass,x,y,z,r,r*.106);n(k,(j,a)=>{B(gold,x+r*1.081*Math.cos(a),y+r*1.081*Math.sin(a),z,r*.227,r*.125,r*.134).rotation.z=a;if(j%3===0)P(satin,[x,y,z],[x+r*Math.cos(a),y+r*Math.sin(a),z],r*.041)});stud(x,y,z,r*.235)},
hem=(x,y,z,a,b,q=.004,m=thread)=>{both(k=>{n(19,j=>B(m,x+a*(j-9)/19,y+k*b/2,z,a/31,q,q));n(12,j=>B(m,x+k*a/2,y+b*(j-5.5)/12,z,q,b/20,q))})},
jewel=(m,x,y,z,r,prongs=6)=>{D(satin,x,y,z,r*1.15,r*.336,18);C(m,x,y,z+r*.36,r,.59*r,'z',9,r*.613);n(prongs,(j,a)=>E(gold,x+r*Math.cos(a),y+r*Math.sin(a),z+r*.343,r*.119,r*.119,r*.232))},
cord=(x,y,z,r=.028,k=8)=>n(k,j=>R(rubber,x,y-j*r*.377,z,r,.197*r,'y',20)),
ventSide=(m,x,y,z,k,a,b)=>both(t=>n(k,j=>B(m,x*t,y+b*(j/(k-1)-.5),z,.009,b/k*.48,a))),
pull=(x,y,z,a,m=brass)=>{both(t=>D(m,x+t*a/2,y,z,.014,.048));P(m,[x-a/2,y,z+.022],[x+a/2,y,z+.022],.011)},
groove=(x,y,z,r,k,m=nickel,axis='y',q=.0013)=>n(k,j=>R(m,x,y,z,r*(1-.592*j/k),q,axis,56)),
push=(x,y,z,r,m)=>{D(black,x,y,z,r,.017);D(m,x,y,z+.011,r*.77,.016);E(ivory,x-r*.182,y+r*.272,z+.02,r*.105)},
woodTrim=(a,b,c,m=brass)=>{both(t=>B(m,0,b+t*.014,c,a,.004,.009));n(14,j=>E(m,(j-6.5)*a/15,b,c,.005))},
clampRing=(y,r,k,m=brass)=>{for(let q of [-1,1])R(m,0,y+q*k,0,r,.005,'y');arch(m,0,y,0,r,.006,30,'y')},
chip=(x,y,z,a,b)=>{B(obsidian,x,y,z,a,b,.02);n(9,j=>both(q=>B(steel,x+a*.54*q,y+b*(j-4)*.102,z,a*.16,b*.045,.01)))},
strap=(x,y,z,a,b)=>{B(leather,x,y,z,a,b,.017,.007);hem(x,y,z+.009,a*.71,b*.935,.0026);rim(brass,x,y+b*.19,z+.015,a*1.17,a*1.16,.012);stud(x,y+b*.19,z+.019,.009,brass)},
lip=(x,y,z,r,m=chrome)=>{R(m,x,y,z,r,.007);arch(nickel,x,y,z,r*.86,.005,22)},
portsBack=(x,y,z,k,step=.072)=>n(k,j=>{let a=x+(j-(k-1)/2)*step;B(black,a,y,z,.053,.028,.021);B(steel,a,y,z-.012,.042,.018,.005);B(obsidian,a,y,z-.016,.035,.01,.005)}),
collar=(x,y,z,r,k=5,a='y')=>n(k,j=>R(j%2?nickel:chrome,x,y+(a==='y'?1:0)*j*r*.11,z+(a==='z'?1:0)*j*r*.11,r,.025*r,a)),
lace=(m,a,b,c,d,y,t=.006)=>both(k=>Tt(m,[[-a,y,c*k],[-a*.98,y,d*k],[0,y,d*k],[a*.98,y,d*k],[a,y,b*k]],t))
if(i===0){both(t=>{Tt(leather,[[.853*t,.843,0],[.97*t,.82,.038],[.905*t,.587,0]],.017);C(chrome,t*.904,.797,0,.053,.037,'x')});corners(0,.609,z0,.984,.52,.018);portsBack(.473,.316,z0,2)}
if(i===1){clampRing(.136,.347,.021);both(t=>R(satin,0,1.817+t*.018,0,.311+t*.011,.007,'y'));arch(gemBlue,0,1.817,0,.307,.009,42,'y')}
if(i===2){P(steel,[.79,1.212,-.198],[.572,1.892,-.175],.014);E(chrome,.572,1.892,-.175,.027);vent(0,.69,z0,1,.34,13);corners(0,.69,z0,1.49,.844,.021)}
if([3,70,80].includes(i)){n(60,(j,a)=>B(i===70?gold:steel,.42*Math.sin(a),.42*Math.cos(a),.119,.009,j%5?.019:.033,.009).rotation.z=-a);both(t=>jewel(ruby,.194*t,.142,-.251,.018));R(satin,0,0,-.236,.357,.005)}
if(i===4){n(16,(j,a)=>{let r=.392;E(gold,r*Math.sin(a),r*Math.cos(a),.127,.007)});arch(copper,0,0,-.106,.348,.008,36);R(brass,0,.55,0,.072,.008,'y')}
if(i===5){both(t=>corners(0,t*.219,.285,.532,.392,.011));vent(0,.217,z0,.38,.232);both(t=>D(t>0?ruby:black,t*.083,-.259,z0,.037,.062))}
if(i===6){R(steel,0,0,.204,.285,.012);n(30,(k,a)=>D(nickel,.259*Math.sin(a),.259*Math.cos(a),.207,.007));E(dark,.26,.092,.206,.018,.019,.03)}
if(i===7){both(t=>both(k=>P(sage,[.262*t,.327*k,.18],[.074*t,.082*k,.191],.013)));rim(steel,0,0,z0,.48,.49,.009);collar(.208,.422,0,.081);Tt(black,[[.224,.474,0],[.289,.398,.078],[.331,.259,.089]],.008)}
if(i===8||i===18){both(t=>{strap(t*.297,0,.279,.061,.591);corners(t*.421,0,.288,.079,.482,.01);both(k=>B(nickel,t*.257,k*.297,-.267,.115,.029,.044))});if(i===18)hem(0,0,.272,.889,.495);else ventSide(dark,.505,-.053,0,8,.303,.173)}
if(i===9){R(brass,0,0,.192,.39,.006);n(8,(j,a)=>stud(.439*Math.cos(a),.439*Math.sin(a),.12,.012));both(t=>E(nickel,t*.449,0,.016,.014,.037,.041))}
if(i===10){clampRing(.341,.334,.009,cream);R(rubber,.151,.504,0,.048,.009,'y');tag('LUBRICANT',0,.247,.337,.32,.063)}
if(i===11){both(t=>{collar(.245*t,0,.284,.208,5,'z');R(ice,.245*t,0,.451,.142,.006)});collar(0,.087,-.24,.087,6,'z')}
if(i===12){both(t=>groove(0,0,t*.0071,.49,46,nickel,'z',.00057));R(black,0,0,.008,.025,.002);D(inkBlack,0,0,.009,.016)}
if(i===13){Tt(brass,[[-.19,.26,0],[-.254,.45,0],[0,.689,0],[.254,.45,0],[.19,.26,0]],.012);clampRing(-.403,.237,.011)}
if(i===14){Tt(copper,[[.223,.311,.273],[.357,.103,.233],[.306,-.198,.287],[.146,-.37,.419]],.012);groove(0,.476,0,.446,9,satin);C(black,0,.483,0,.136,.011)}
if(i===15){n(5,j=>both(t=>B(cream,.429+.041*j,.388*t,.013,.022,.05,.013)));collar(0,.436,0,.355);R(nickel,0,.598,0,.16,.01,'y')}
if(i===16){corners(0,0,.114,.915,.527,.011);both(k=>{D(black,k*.206,-.238,.109,.023);arch(satin,k*.22,0,.119,.063,.006,8)});vent(0,-.19,.111,.256,.042,4)}
if(i===17){clampRing(-.375,.24,.019);n(8,(j,a)=>B(brass,.266*Math.cos(a),.342,.266*Math.sin(a),.03,.079,.027));C(jade,0,.27,0,.297,.018)}
// NEXT_detail_js

