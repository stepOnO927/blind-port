const skinTones=[0xd09369,0xf1ba8d,0x90543d,0xe7a277].map(c=>mat(c,.02,.71)),suitFabric=[navy,teal,wine,inkBlack,denim,oxblood],mop=[inkBlack,tea,nickel,black],bronz=mat(0xd9983a,.69,.26)
const cast=group(world),pedestal=group(world),previewBay=group(world),crowd=[],faces=[],railGold=group(outer),sweepLight=new T.PointLight(0xffedc1,0,5,1.4)
world.add(sweepLight)
let auctioneer,banner,board,hostClock=0,speechKey='',eventClock=0,peekKey='',peekKind='',modelStage=null,bidStamp='',bidScreen=null
const plaque=texture(1024,320,c=>{for(let k=0;k<2;k++){c.strokeStyle='#efca7d';c.lineWidth=3;c.strokeRect(8+7*k,8+7*k,1008-14*k,304-14*k)}txt(c,'✦   A U R E A   ✦',512,135,108,'#ffdf96','Georgia');txt(c,'PRIVATE   •   AUCTION    /    N° 04',512,245,32,'#e8bf77')})
let normalSign=outer.children.filter(o=>o.geometry===flat&&o.material.map&&o.position.y>3)
for(let s of sides){
for(let y of [.195,.409,5.22,5.417])box(railGold,bronz,3.389*s,y,-4,.035,.06,7.93)
for(let z of [-.143,-7.861])box(railGold,bronz,3.379*s,2.84,z,.05,5.44,.079)
box(railGold,inkBlack,s*3.378,3.269,-4,.024,2.461,5.766)
sticker(railGold,plaque,s*3.399,3.269,-4,5.752,2.429,s*PI/2)
for(let j=0;j<9;j++)box(railGold,bronz,s*3.396,.846,-.488-j*.875,.042,.222,.222).rotation.x=.785}
for(let y of [.101,5.578])box(railGold,gold,0,y,.205,6.565,.094,.109)
for(let s of sides)box(railGold,bronz,3.159*s,2.819,.191,.085,5.503,.115)
function scaleShell(l){
steelBox.scale.set(.398,.449*l.H/2.34,.738*l.L/5.89);railGold.visible=l.vip
doorPaint.roughness=l.vip?.292:.61;doorPaint.metalness=l.vip?.476:.186
trim.color.setHex(l.vip?0xd29d55:shades[l.color]);doorPaint.color.setHex(shades[l.color])
}
function person(n,speaker=false){
let p=group(cast),f=group(p),v=n%4,skin=skinTones[v],coat=suitFabric[n%6],hair=mop[v],trousers=speaker?inkBlack:navy
let e=group(f,0,1.553,0),arms=[],legs=[],eyes=[],lips
let oval=(m,x,y,z,a,b,d)=>blob(e,m,x,y,z,a,b,d)
cyl(f,skin,0,1.363,0,.081,.156)
oval(skin,0,.013,0,.166,.207,.161);oval(skin,0,-.076,.029,.145,.121,.135)
oval(hair,0,.121,-.033,.184,.137,.17)
let sheen=[mat(0x302823,.19,.42),mat(0x713426,.15,.48),mat(0xd1c8b5,.13,.48),mat(0x38232c,.17,.41)][v]
for(let j=0;j<7;j++){let t=j/6-.5
let tuft=oval(hair,t*.282,.165-.141*t*t+Math.sin(v*1.98)*.022,.098-t*t*.079,.058,.072+v*.004,.083)
tuft.rotation.set(-.42,t,-.66+.451*v);if(speaker)pipe(e,sheen,[t*.282,.174,.175-t*t*.081],[t*.263+.017,.22-.094*t*t,.143],.002)}
if(v===0)oval(hair,.033,.176,-.002,.164,.103,.154).rotation.z=.186
if(v===3){oval(hair,-.102,.152,.104,.106,.092,.079).rotation.z=.61;pipe(e,gold,[-.145,.177,.173],[-.081,.118,.192],.004)}
if(!speaker&&n>=4){if(n<8){cyl(e,coat,0,.213,0,.191,.12,'y',24,.153);oval(coat,0,.174,.154,.183,.015,.123)}else{oval(trousers,0,.215,0,.203,.127,.195);oval(denim,0,.166,0,.213,.073,.214)}}
if(v===1){oval(hair,0,.057,-.127,.189,.232,.142);oval(hair,-.079,.22,-.125,.122,.128,.114);bothFace(x=>oval(hair,x*.145,-.097,-.072,.041,.199,.083))}
if(v===2){oval(hair,0,-.127,.054,.141,.087,.115);bothFace(x=>oval(hair,x*.146,.018,.001,.031,.125,.089))}
if(v===3){oval(hair,0,.121,0,.203,.127,.19);bothFace(x=>oval(hair,x*.159,-.036,-.055,.051,.179,.123))}
function bothFace(g){g(-1);g(1)}
for(let s of sides){
oval(skin,s*.157,0,-.004,.03,.053,.031);oval(tea,s*.17,.006,.019,.009,.021,.006)
if(v===1||v===3)oval(gold,s*.168,-.052,.014,.013,.02,.012)
let a=group(e,s*.064,.008,.147)
blob(a,ivory,0,0,0,.032,.018,.011);blob(a,inkBlack,.002,.002,.007,.014,.018,.011);blob(a,white,.006,.008,.017,.004,.005,.005);eyes.push(a)
oval(hair,s*.065,.047,.146,.043,.009,.013).rotation.z=s*(v===2?.17:-.086)
if(v===2||v===0){ring(e,v?inkBlack:gold,s*.065,.005,.168,.048,.005);pipe(e,brass,[s*.107,.009,.147],[s*.161,.028,0],.004)}
}
if(v===2||v===0)box(e,brass,0,.016,.168,.041,.005,.007)
oval(skin,0,-.029,.157,.023,.026,.024);lips=oval(garnet,0,-.095,.161,.041,.008,.007)
soft(f,coat,0,1.109,0,.426,.512,.264,.093)
soft(f,trousers,0,.844,0,.365,.159,.24,.065)
facePoly(f,chalk,[[-.114,1.358,.099],[.107,1.358,.099],[0,1.044,.148]])
for(let s of sides){
facePoly(f,coat,[[s*.101,1.364,.112],[s*.181,1.286,.143],[s*.114,1.24,.148],[s*.145,1.205,.145],[0,1.034,.151]])
let l=group(f,s*.105,.849,0);legs.push(l)
cyl(l,trousers,0,-.357,0,.102,.75,'y',24,.076);soft(l,leather,0,-.775,.047,.175,.141,.293,.058)
let a=group(f,s*.227,1.253,0);arms.push(a)
blob(a,coat,0,0,0,.088,.091,.103);cyl(a,coat,0,-.135,0,.079,.269,'y',18,.061)
let fore=group(a,0,-.253,0);a.fore=fore;blob(fore,coat,0,0,0,.067,.065,.071);cyl(fore,coat,0,-.104,0,.061,.209,'y',18,.051)
cyl(fore,cream,0,-.218,0,.052,.044);blob(fore,skin,0,-.295,0,.056,.081,.049)
for(let j=0;j<4;j++)blob(fore,skin,s*.028,-.272-j*.019,.019,.032,.014,.029)
blob(fore,skin,-s*.02,-.266,.035,.022,.05,.021)
}
if(speaker){
for(let s of sides){
let a=arms[s<0?0:1].fore,l=legs[s<0?0:1]
pipe(f,bronz,[.13*s,1.189,.149],[.015*s,1.055,.153],.0024)
pipe(f,black,[.07*s,.967,.136],[.191*s,.983,.126],.008)
facePoly(f,ivory,[[.029*s,1.326,.146],[.093*s,1.363,.126],[.066*s,1.242,.161]])
cyl(a,bronz,0,-.218,.051,.008,.006,'z');for(let j=0;j<3;j++)cyl(a,bronz,0,-.189+.02*j,.057,.005,.006,'z')
soft(l,inkBlack,0,-.831,.047,.178,.041,.295,.019)
for(let j=0;j<3;j++)pipe(l,tea,[-.049,-.719,.083+j*.017],[.049,-.719,.083+j*.017],.004)
}
if(v===1||v===3){for(let s of sides)blob(f,v===1?cardinal:teal,.039*s,1.295,.157,.049,.038,.017).rotation.z=.4*s;blob(f,gold,0,1.29,.176,.018,.022,.013)}
if(v===2){for(let s of sides)oval(hair,.042*s,-.067,.163,.05,.018,.016).rotation.z=-s*.21}
if(v===0)facePoly(f,ivory,[[.103,1.17,.151],[.131,1.194,.151],[.168,1.168,.151]])
}
for(let j=0;j<2;j++)cyl(f,brass,0,1.025-j*.077,.138,.013,.016,'z')
if(v%2===0)facePoly(f,v===0?cardinal:gold,[[0,1.372,.119],[-.034,1.214,.145],[0,1.105,.155],[.034,1.214,.145]])
box(f,brass,-.128,1.201,.149,.062,.023,.006)
let left=arms[0].fore,right=arms[1].fore
if(speaker){let page=group(left,0,-.3,.01);page.rotation.x=1.08;soft(page,leather,0,0,0,.242,.317,.019);box(page,cream,0,0,-.012,.211,.282,.01);for(let j=0;j<6;j++)box(page,inkBlack,0,.075-j*.022,-.018,.164,.003,.002)
box(page,brass,0,.131,0,.089,.03,.044);cyl(right,black,0,-.307,.049,.026,.275,'z');blob(right,steel,0,-.309,.192,.051,.051,.06);for(let j=-3;j<=3;j++)ring(right,inkBlack,0,-.309,.192+j*.013,.052*Math.sqrt(1-(j*.216)**2),.002);cyl(right,bronz,0,-.307,.139,.034,.018,'z')}
else{cyl(right,oak,0,-.438,0,.014,.342);cyl(right,chalk,0,-.696,0,.139,.03,'z');titlePlate(right,String(n+11),0,-.696,-.021,.19,.104,'#202622',PI).rotation.z=PI}
ao(p,0,.001,0,.88,.65)
return {p,f,e,lips,eyes,arms,legs,v}}
for(let j=0;j<4;j++)faces.push(person(j,true))
for(let j=0;j<12;j++)crowd.push(person(j))
function auctionFrame(ms){
let l=current(),b=G.bid,s=screen==='yard'&&!estateOpen
if(!s&&l.resold&&screen==='hold'){witnessSale(ms,l);return}
if(!s){cast.visible=pedestal.visible=previewBay.visible=false;sweepLight.intensity=0;return}
if(peeking10){viewSlit10(ms);return}
let intro=b?.state==='intro',cluing=b?.state==='clue',q=cluing?b.clues.at(-1):null,t=(ms-eventClock)*.001
let key=b?[l.id,b.state,b.round,b.part].join('.'):'yard'+l.id
if(key!==bidStamp){bidStamp=key;eventClock=ms;t=0;resetCamera(l,b,q);if(intro||b)talkNow(bidWords(l,b),bidCue(l,b));else stopTalk()}
let cinematic=q&&q.kind&&t<(q.kind==='open'?3.94:3.17)
let cut=cinematic&&['open','half','slit','torch'].includes(q.kind)
if(!cinematic&&peekKind){resetCamera(l,b,null);dirty=true}
cast.visible=!!b&&!cut;pedestal.visible=!!b&&!intro&&!cinematic;previewBay.visible=!!cinematic&&['detail','item','unbox'].includes(q?.kind)
if(!b)return
if(b.state==='view10'){viewSlit10(ms);return}
if(intro&&b.part===0&&l.myth>=0){
let u=smooth(t/2.1),hue=[0xffc165,0xed6389,0xfcb148,0x72eafb,0xc2ddff,0xddefff,0xaf89ff,0x66ffdc][l.myth]
sweepLight.color.setHex(hue);sweepLight.intensity=6*(1-u);sweepLight.position.set(lerp(-1.46,1.04,u),1.63+.41*Math.sin(PI*u),1.04)
cam.position.x=lerp(.346,-.873,u);cam.position.z=lerp(3.56,5.02,u);cam.lookAt(V(-.423,1.289,0))
}
if(cut){let v=smooth(t/.46)*smooth(((q.kind==='open'?3.94:3.17)-t)/.46)
doorsAt(.211+.504*v);if(q.kind==='slit'){doors[0].rotation.y=-.158*v;doors[1].rotation.y=.16*v}
if(q.kind==='half')doors[0].rotation.y=0
if(q.kind==='torch'){sweepLight.intensity=4;sweepLight.position.set(Math.sin(t*3)*.783,.881+.493*Math.cos(t*4),.044)}
}
let speaker=faces[l.host];for(let a of faces)a.p.visible=a===speaker
let walk=intro&&!b.part?1-smooth(t/.946):0,speakerX=portrait?-.84:-1.59
speaker.p.position.set(speakerX-walk*1.41,Math.abs(Math.sin(t*8))*walk*.036,intro?.764:.623);speaker.p.rotation.y=.23+.82*walk
let sec=ms*.001
let reading=intro&&b.part>0?.193*(1-smooth(t/2.45)):0
speaker.e.rotation.set(reading+.044+.081*Math.sin(sec*2),Math.sin(sec)*.26-reading*1.23,-.068+speaker.v*.022)
speaker.f.rotation.y=Math.sin(sec*.932)*.056+(cluing?.115:0)
speaker.lips.scale.y=.008+Math.abs(Math.sin(sec*14))*(t<3?.017:.003)
speaker.eyes.forEach(o=>o.scale.y=sec%3.9>.131?1:.09)
speaker.arms[0].rotation.set(-.42,.243,-.05);speaker.arms[1].rotation.set(-.307,-.353,.061)
speaker.arms[0].fore.rotation.x=-1.223+.122*Math.cos(sec*2);speaker.arms[1].fore.rotation.x=-1.631+.124*Math.sin(sec*3)
speaker.arms[0].rotation.z-=cluing?.245*Math.sin(PI*clamp(t/1.62)):0
speaker.arms[1].rotation.x+=b.state==='hammer'?.39*Math.sin(PI*clamp(t/1.72)):0
speaker.legs.forEach((o,j)=>o.rotation.x=walk*.5*Math.sin(t*8+j*PI))
for(let a of crowd)a.p.visible=false
if(!intro&&!cinematic&&!portrait)l.rivals.forEach((a,j)=>{let o=crowd[a.j],up=a.j===b.leader;o.p.visible=true
o.p.position.set(-2.571+j*1.02,0,2.779+(j%2)*.179);o.p.rotation.y=PI-j*.11+.206;o.p.scale.setScalar(.932+(a.j%4)*.023)
o.arms[1].rotation.x=up?-2.89+.106*Math.sin(sec*6):-.213;o.arms[1].rotation.z=up?.321:.073;o.arms[0].rotation.set(-.116,0,0);o.arms[0].fore.rotation.x=0; o.e.rotation.y=.174*Math.cos(j+sec)})
if(previewBay.visible)previewBay.rotation.y=.26*Math.sin(sec*1.671)
if(intro&&t>Math.max(3.6,bidWords(l,b).length*.113)&&(!G.voice||!voiceSource&&!window.speechSynthesis?.speaking||t>14)){nextIntro();return}
if(!intro&&!q&&t>9&&b.state==='ready'&&!b.idle){b.idle=true;let el=$('auctionLine');if(el&&G.sub)el.textContent=sayAt(l,0);talkNow(sayAt(l,0),2)}
if(b.state==='hammer'){let v=clamp(t/1.91);if($('clock'))$('clock').style.width=(1-v)*100+'%';if(v===1){let words=sayAt(l,6);finishBid(true);fx(187,51,.38,.29);fx(1902,92,.18,.341,0,true);save();activate();toast(words);talkNow(words,4,l.host);return}}
dirty=true}
const pricePost=group(pedestal,1.73,0,.22)
box(pricePost,black,0,.932,0,.087,1.864,.089);soft(pricePost,inkBlack,0,1.786,0,1.534,.592,.074)
board=sticker(pricePost,label('BID'),0,1.758,.039,1.41,.476)
function resetCamera(l,b,q){
peekKind=q?.kind||'';sweepLight.color.setHex(0xffedc1);sweepLight.intensity=0;doorsAt(0);bay.visible=false;previewBay.clear();layout()
if(!b)return
let cut=['open','slit','half','torch'].includes(peekKind),intro=b.state==='intro'
if(cut){stack();bay.visible=true}
let spot=['item','unbox','detail'].includes(peekKind)
if(spot){
let box=peekKind==='unbox'?l.pack.find(x=>x.kind!=='loose'&&x.items.length):null,ar=content(l),it=box?box.items[0]:ar[l.slip%ar.length]
let m=actual(it);m.scale.multiplyScalar((peekKind==='detail'?2.09:.885)/goods[it.kind][2]);previewBay.add(m)
if(box){let a=freightPack(box,true);a.p.scale.setScalar(1/box.w);a.p.position.y=-box.h/box.w-.281;for(let [o,sign,idx] of a.lids)o.rotation[['x','y','z'][idx]]=-sign*1.986;previewBay.add(a.p)}
previewBay.position.set(-.163,1.426,1.612)}
let focusSeal=intro&&b.part===2&&!portrait
cam.position.set(focusSeal?-.743:spot?-.113:cut?0:-.873,spot?1.71:cut?1.498:2.004,focusSeal?2.79:spot?3.728:cut?3.142:intro?5.02:6.79)
cam.lookAt(focusSeal?V(0,1.128,0):spot?V(-.12,1.293,1.612):V(intro?-.423:0,cut?1.18:1.289,0))
cam.fov=portrait?2*Math.atan((cut?.49:.451)/(W/H))*180/PI:spot?35:cut?51:intro?39:41;cam.updateProjectionMatrix()
board.material.map.dispose();board.material.map=label(money(b.price||l.start),'#ffc355','monospace',100,900,512)
}
function nextIntro(){if(!G.bid||G.bid.state!=='intro')return;if(++G.bid.part>3)stepBid('skipIntro');save();drawHUD();dirty=true}
function bidWords(l,b){if(b.state==='sealed10')return '写下唯一一次报价，封标后一起公布。';if(b.state==='dutch10')return '喊停即成交，等一轮会降价，也可能被人截走。';if(b.state==='view10')return '开门十五秒，拖动视角观察。';return b.state==='intro'?speechFor(l)[b.part]:b.state==='hammer'?sayAt(l,0):b.state==='clue'?b.leadLine+' '+b.clues.at(-1).label+'，'+b.clues.at(-1).info:b.price?'现在是'+money(b.price)+'。还有谁？':'起拍价'+money(l.start)+'，有人举牌吗？'}

function witnessSale(ms,l){
let o=crowd[l.buyer],tag='sold'+l.id
let reaction=bidStamp!==tag
if(reaction){
bidStamp=tag;eventClock=ms;previewBay.clear();sweepLight.intensity=0;cast.visible=true;pedestal.visible=false
for(let p of [...crowd,...faces])p.p.visible=p===o
let prize=content(l).sort((a,b)=>intrinsic(b)-intrinsic(a))[0]
o.lifeSize=prize&&facePile.find(p=>p.userData.pack.kind==='loose'&&p.userData.pack.items[0]===prize&&goods[prize.kind][2]>1.15);previewBay.visible=!!prize&&!o.lifeSize
if(prize){
if(!o.lifeSize){let m=actual(prize);m.scale.multiplyScalar(.80/goods[prize.kind][2]);previewBay.add(m)}
o.delighted=l.spectator?l.spectator.value>l.spectator.cost:sum(content(l),intrinsic)>l.buyback*2
if(!o.delighted&&l.spectator&&l.spectator.value<l.spectator.cost)talkNow('这一次我认了。七号，下次再见。');if(o.delighted){fx(640,490,.14,.04,.42);fx(740,415,.18,.044,.61);talkNow('哈哈，捡到宝了！')}
}else{o.delighted=false;talkNow(sayAt(l,5),5,l.host)}
}
let t=(ms-eventClock)/1000,v=smooth(t/.859),laugh=o.delighted?Math.sin(t*18)*smooth(t/.52)*(1-smooth((t-1.49)/.54)):0
cam.clearViewOffset();cam.position.set(0,1.51,portrait?4.34:3.863);cam.lookAt(0,portrait?.746:1.13,0)
cam.fov=portrait?2*Math.atan(.443/(W/H))*180/PI:42;cam.updateProjectionMatrix()
if(o.lifeSize){let sheet=o.lifeSize.children.find(a=>a.userData.original);if(sheet)sheet.visible=t<.31;o.lifeSize.children[0].position.z=.66*smooth((t-.32)/1.65);cam.position.set(-.41,1.593,portrait?4.96:4.278);cam.lookAt(.164,portrait?.67:1.099,0);cam.updateProjectionMatrix()}
o.p.position.set(lerp(1.51,o.lifeSize?1.215:.679,v),.018+Math.abs(laugh)*.028,.981);o.p.rotation.y=-.54+.23*v
o.e.rotation.set(-.076-.16*Math.abs(laugh),-.143,-.081);o.lips.scale.y=.006+Math.abs(laugh)*.027
o.arms[1].rotation.x=-.19;o.arms[0].rotation.set(-v*1.331,0,-v*.521);o.arms[0].fore.rotation.x=-v*.41
previewBay.position.set(-.233,1.088+.166*v,.037+v*1.194);previewBay.rotation.set(.179,.52*Math.sin(t*1.55)-.524,0)
if(t<3.8||reaction)dirty=true
}

