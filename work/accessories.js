
// Fragrance counter and small objects.
const parfumGlass06=new T.MeshPhysicalMaterial({color:0xffecd1,metalness:.073,roughness:.095,clearcoat:1,clearcoatRoughness:.04,opacity:.312,transparent:true,depthWrite:false,side:T.DoubleSide,ior:1.49})
const eau06=finish06(0xc76e27,.12,.29,.74),frost06=finish06(0x9fcabe,.25,.14,.92)
function fragrance06(i){
let p=base()
if(i===72){
soft(p,eau06,0,-.079,0,.529,.512,.244,.041)
soft(p,parfumGlass06,0,-.031,0,.632,.667,.353,.072)
soft(p,parfumGlass06,0,-.357,0,.614,.081,.334,.039)
let e=soft(p,silk06,0,-.023,.182,.381,.323,.014,.005)
titlePlate(p,'ÉTOILE',0,.027,.192,.298,.071,'#231709')
titlePlate(p,'PARIS',0,-.037,.192,.156,.032,'#1f1309')
titlePlate(p,'EAU DE PARFUM',0,-.123,.192,.242,.023,'#64462c')
for(let t of sides){box(p,aurum06,.179*t,-.023,.191,.003,.301,.003);box(p,aurum06,0,-.023+t*.149,.191,.358,.003,.003)}
cyl(p,aurum06,0,.351,0,.097,.142)
cyl(p,trim06,0,.504,0,.193,.191,'y',8)
cyl(p,aurum06,0,.436,0,.196,.017,'y',8)
cyl(p,aurum06,0,.601,0,.122,.008,'y',24)
}else{
let q=blob(p,blued06,0,-.027,0,.401,.412,.172);q.material=finish06(0x0b555f,.236,.158,.864)
blob(p,parfumGlass06,0,-.024,0,.428,.446,.196)
soft(p,parfumGlass06,0,-.415,0,.49,.073,.214,.032)
loop06(22,k=>{let t=(k-10.5)*.263
curve06(p,k%5?frost06:aurum06,19,u=>{let b=.279+u*2.517
return[.422*Math.sin(b)*Math.sin(t),.446*Math.cos(b)-.028,.193*Math.sin(b)*Math.cos(t)]},k%5?.0041:.0075)})
cyl(p,aurum06,0,.067,.19,.131,.031,'z',52);cyl(p,blued06,0,.067,.208,.114,.014,'z',48)
titlePlate(p,'LUMIÈRE',0,.071,.218,.204,.044,'#ffdb8b')
cyl(p,aurum06,0,.429,0,.117,.148);loop06(6,k=>ring(p,bronze06,0,.381+.021*k,0,.118,.006,'y'))
let a=group(p,0,.663,0);a.rotation.z=.785
facet06(a,1,'step',0,0,.022,.134,.134,.12)
soft(a,aurum06,0,0,0,.306,.306,.059,.02)
twice06(t=>{pipe(p,aurum06,[0,.457,0],[.236*t,.314,-.01],.008);bead06(p,aurum06,.236*t,.325,-.01,.018)})}
return p}
for(let i of [72,212])goods[i][5]=()=>fragrance06(i)
function smallMetal06(p,i){
let q=group(p),r=rose06,g=aurum06,w=platinum06,n=loop06,both=twice06
if(i===73){
let a=group(q,0,-.616,0)
for(let t of sides)facePoly(a,g,[[0,-.08,.026],[t*.045,.035,.051],[t*.03,.072,.046],[0,.085,.037]])
pipe(a,trim06,[0,-.077,.029],[0,.034,.056],.0017);cyl(a,trim06,0,.024,.052,.007,.013,'z',14);ring(a,bronze06,0,.021,.059,.019,.002)
n(15,k=>ring(q,g,0,-.441+k*.006,0,.053,.001,'y'))}
if(i===203){n(12,(j,a)=>{let f=group(q);f.rotation.z=a;ring(f,g,0,.424,0,.066,.005,'y');if(j%3===0){soft(f,g,0,.421,.058,.136,.086,.028,.013);facet06(f,1,'step',0,.421,.077,.05,.032,.017)}})}
if(i===205){pipe(q,w,[-.412,-.056,-.083],[.378,-.056,-.083],.024)
sweep06(q,g,[[.379,-.062,-.081],[.462,-.041,-.05],[.427,0,.034]],.014)
n(9,j=>facet06(q,0,'round',-.384+j*.061,0,.054,.016));facet06(q,3,'round',.298,0,.076,.053)}
if(i===209){both(t=>{pipe(q,g,[t*.046,.034,.028],[t*.071,-.084,.047],.005)
blob(q,parfumGlass06,t*.074,-.083,.047,.021,.039,.011)
curve06(q,trim06,18,u=>[t*(.447-.041*u),-.012-.108*u*u,-.567-u*.249],.016)
n(3,k=>cyl(q,w,t*.456,.02*k,-.019,.012,.034,'x',10))})}
if(i===210){n(8,(j,a)=>{let f=group(q);f.rotation.z=a
facet06(f,2,'leaf',0,.304,.074,.057,.119,.033)
n(7,k=>facet06(f,0,'round',.073,.181+.024*k,.052,.0105))});facet06(q,3,'round',0,0,.141,.091)
pipe(q,g,[-.294,.003,-.082],[.277,.003,-.082],.009);ring(q,g,.277,0,-.077,.024,.006,'x').rotation.y=PI/2}
if(i===211){both(t=>{n(15,k=>box(q,r,.033*(k-7),-.173,t*.244,.011,.541,.008));box(q,trim06,0,.176,t*.248,.612,.008,.008)})
cyl(q,g,0,-.182,.256,.101,.029,'z',36);titlePlate(q,'R',0,-.182,.272,.107,.104,'#6c2b13')}
if(i===213){n(22,(k,a)=>{let t=lerp(-1.12,1.12,k/21),x=Math.sin(t),y=Math.cos(t)
pipe(q,g,[.209*x,.209*y,.022],[.838*x,.838*y,.022],.005)
for(let b of [.47,.819])bead06(q,k%4?rose06:nacre06,b*x,b*y,.052,.009)})
sweep06(q,ruby06,[[0,0,0],[-.064,-.198,0],[-.138,-.266,.009]],.012)
n(14,k=>pipe(q,ruby06,[-.136,-.255,0],[-.226+k*.009,-.476+.013*Math.sin(k),.009],.006))}
if(i===214){both(t=>{n(11,k=>pipe(q,w,[-.329+k*.051,t*.119,-.192],[-.19+k*.051,t*.119,.196],.003))
soft(q,trim06,t*.397,0,0,.018,.122,.237,.009)})
cyl(q,rose06,0,.128,0,.089,.011);ring(q,g,0,.137,0,.084,.004,'y')}
if(i===215){for(let t of sides)curve06(q,g,18,u=>[t*.173*Math.sin(PI*u),.324+.418*u,0],.011)
facet06(q,3,'pear',0,.61,.118,.096,.136,.076);n(23,k=>{let a=k*TAU/23;bead06(q,w,.109*Math.sin(a),.613+.148*Math.cos(a),.135,.012)})}
if(i===216){n(6,k=>ring(q,calf06,0,.041+.003*k,0,.482-.014*k,.002,'y'))
let f=group(q,.288,.195,.113);f.rotation.z=-.353
curve06(f,g,15,u=>[.127*u*u,.341*u,0],.006)
n(16,k=>{let a=k/16;both(t=>pipe(f,ivory,[.126*a*a,.336*a,0],[.127*a*a+t*.064*(1-a),.336*a+.093,0],.006))})}
if(i===217){let f=lathe(q,w,[[.006,-.681],[.024,-.601],[.046,-.528]],0,0,0)
cyl(q,trim06,0,-.686,0,.006,.022)
n(34,k=>ring(q,trim06,0,-.442+k*.012,0,.049,.0016,'y'))
cyl(q,ruby06,0,.606,0,.036,.024);ring(q,w,0,.616,0,.039,.004,'y')}
if(i===218){n(10,k=>{let t=k/10,f=group(q,.105+.294*t,.147*Math.sin(t*PI),0);f.rotation.z=(k%2?-1:1)*.69
blob(f,g,0,0,.023,.023,.074,.016);facet06(f,1,'leaf',0,0,.039,.017,.063,.013)})
chain06(q,g,9,u=>[.39+.072*u,-.169*u,0],.012);blob(q,nacre06,.462,-.197,0,.031,.039,.034)}
if(i===219){n(15,k=>{let f=group(q);f.rotation.y=k*TAU/15;facet06(f,0,'round',0,.293,.083,.013).rotation.x=-PI*.5})
both(t=>{cyl(q,g,t*.212,.078,-.271,.017,.191,'x');soft(q,r,t*.403,.118,.004,.031,.126,.087,.009)})}
if(i===220){n(32,(k,a)=>{for(let y of [-.086,.086]){let f=group(q);f.rotation.y=a;box(f,thread,0,y,.421,.053,.004,.004)}})
both(t=>{box(q,w,t*.113,0,.48,.023,.162,.018);box(q,w,0,t*.076,.48,.246,.018,.017)})}
if(i===221){n(40,(k,a)=>{bead06(q,g,.388*Math.sin(a),.066,.388*Math.cos(a),.008);facet06(q,0,'round',.363*Math.sin(a),.408+.363*Math.cos(a),-.287,.014)})
soft(q,r,0,.034,.392,.147,.046,.053,.019)}
return p}
for(let i of [73,203,205,209,210,211,213,214,215,216,217,218,219,220,221]){let raw=goods[i][5];goods[i][5]=()=>smallMetal06(raw(),i)}

