const {chromium}=require('playwright'),path=require('path'),assert=require('assert'),fs=require('fs')
;(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader','--no-first-run']})
try{
const p=await b.newPage({viewport:{width:1280,height:780}})
p.setDefaultTimeout(32000)
let errors=[]
p.on('pageerror',e=>{console.error(e.stack.slice(0,650));errors.push(e.message)})
p.on('console',e=>{if(e.type()==='error'){errors.push(e.text());console.log(e.text().slice(0,250))}})
let wait=n=>p.waitForTimeout(n),sel=a=>p.locator('[data-a="'+a+'"]').last(),click=async a=>{console.log(a);await sel(a).click()},D=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('blind.port.career.v5'))),snap=async n=>{await wait(400);await p.screenshot({path:'work/v'+n+'.jpg',quality:88});console.log(n)},load=async()=>{await p.goto(require('url').pathToFileURL(path.resolve('outputs/Blind-Port-07.html')).href);await wait(500)},skip=async()=>{await wait(460);if(await sel('skipFX').isVisible())await sel('skipFX').click().catch(()=>{});await wait(100)}
async function enter(n){
await click('lot:'+n);await click('bid');await sel('skipIntro').waitFor();await click('skipIntro')}
async function win(){
let shot=false
for(let k=0;k<60;k++){let d=await D(),a=d.bid;if(!a||a.state==='hammer')break
if(a.state==='clue'){if(!shot){await snap('clue');shot=true}await click('next')}else await click('jump')}
await sel('unseal').waitFor()}
try{await load()
if(process.argv[2]==='rival07'){
 await enter(0);let before=await D()
 await click('pass')
 let finished=await D()
 assert.equal(finished.cash,before.cash)
 assert(!finished.bid && finished.lots[0].final>0 && finished.lots[0].hints.length>0)
 await click('rival07');await wait(1700);await snap('miss07');await click('close')
 await click('gallery')
 for(let [k,n] of [[0,250],[1,50],[-1,600]]){
 await click('edition:'+k)
 assert.equal(await p.locator('[data-a^="preview:"]').count(),n)
 if(k===0){await wait(1700);await snap('manifest07')}
 }
}
if(process.argv[2]==='live07'){
 const inject=async d=>{await p.evaluate(d=>localStorage.setItem('blind.port.career.v5',JSON.stringify(d)),d);await p.reload();await wait(340)}
 let orig=await D(),d=structuredClone(orig)
 d.cash=500000;d.lots[0].rivals=[0,1,2].map(j=>({j,budget:40000,temper:.72,rank:.9}))
 await inject(d)
 await enter(0);await click('raise');await click('next')
 if((await D()).bid.state==='clue')await click('next')
 await click('probe:0');await snap('probe07');await p.reload();await click('raise')
 let a=(await D()).bid
 assert(a.spentProbe && a.clues.at(-1).ordered && a.clues.at(-1).key==='max')
 assert.equal(a.clues.at(-1).reactions.length,3)
 await snap('intel07')
 await click('next');if((await D()).bid?.state==='clue')await click('next')
 assert.equal(await sel('probe:0').count(),0)
 d=structuredClone(orig);d.chosen=1;d.haul={index:1,opened:true};d.bid=null
 let l=d.lots[1],first=l.pack[0]
 l.pack=[first];l.rivals[0].j=1;l.status=1;l.final=2500
 first.items[0].q=1;first.items[0].seen=false;first.cover=false
 d.book=[{id:l.id,cost:2500,gross:0,buyback:2000,items:0,day:1,port:l.port,deal:2200}]
 await inject(d)
 await click('pack:1');await skip()
 await click('flip')
 await sel('specialSale').waitFor();await snap('special07')
 await click('specialSale');await click('specialOK');await snap('bonus07')
 let end=await D(),earned=end.lots[1].direct.amount
 assert.equal(end.cash-d.cash,earned);assert.equal(end.book[0].gross,earned)
 assert(!end.haul);assert.equal(end.lots[1].pack[0].items.length,0)
 await p.reload();await wait(300)
 assert.equal((await D()).cash,end.cash)
 await click('gallery');await click('preview:449');await snap('new07');await click('compare:449');await snap('pair07')
}
if(process.argv[2]==='from05'||process.argv[2]==='from06'){
assert(process.env.PREVIOUS,'Set PREVIOUS to the 0.5 game')
await p.goto(require('url').pathToFileURL(path.resolve(process.env.PREVIOUS)).href)
await click('settings');await click('restart');await click('start:2');await click('new:2')
await click('lot:3');await click('settings')
let downloaded=p.waitForEvent('download');await click('export')
let file=await (await downloaded).path(),before=JSON.parse(fs.readFileSync(file,'utf8'))
assert.equal(before.cash,500000)
await load();await click('settings');p.once('dialog',d=>d.accept())
await p.locator('#importer').setInputFiles({name:'day1.json',mimeType:'application/json',buffer:fs.readFileSync(file)})
await p.waitForFunction(()=>document.querySelector('#cover').children.length===0)
await p.reload();await sel('gallery').waitFor()
let after=await D()
for(let k of ['day','cash','mode','exhibits','stock','lots','owners'])assert.deepEqual(after[k],before[k],k)
await click('gallery');await click('compare:19');await click('pairExit');await click('close')
}
if(process.argv[2]==='compare'){
let state=await D()
await click('gallery');await click('compare:19')
const pick=n=>p.locator('.pairLabel select').nth(n)
assert.equal(await pick(1).inputValue(),'113');await snap('pair')
await p.mouse.move(290,330);await p.mouse.down();await p.mouse.move(395,371,{steps:4});await p.mouse.up()
await p.mouse.wheel(0,-124);await snap('dragged')
await pick(0).selectOption('115');await pick(1).selectOption('119');await click('pairReset');await click('pairScale');await snap('scale')
await click('pairScale');await click('compare:70');await snap('watches')
await click('pairFlip');await snap('reverse');await click('compare:78');await snap('bags')
await click('compare:72');await click('compare:73');await click('compare:200')
await p.setViewportSize({width:390,height:844});await wait(450);await snap('phonePair')
assert(await p.evaluate(()=>[...document.querySelectorAll('.pairView')].every(d=>d.clientHeight>170&&d.clientWidth<391)))
await click('pairInspect:1');await click('compare:222');await p.keyboard.press('Escape');await sel('compare:222').waitFor()
await p.setViewportSize({width:1280,height:780});await click('back');await click('preview:19')
for(let i=0;i<4;i++)await click('joint:'+i)
await wait(1100);await snap('doors')
await click('back');await click('preview:19');assert((await sel('joint:0').innerText()).includes('开'))
await click('back');await click('preview:113')
assert.equal(await sel('joint:2').innerText(),'开前备箱')
await click('joint:3');await wait(1080);await snap('midEngine')
await click('back');await click('preview:70');await click('flip');await wait(1050);await snap('movement')
await click('back');await click('preview:197');await click('joint:0');await wait(1200);await snap('cover')
await click('back');await click('close');assert.deepEqual(await D(),state)
}

if(process.argv[2]==='rooms'){
let state=await D();state.cash=1000000;await p.evaluate(s=>localStorage.setItem('blind.port.career.v5',JSON.stringify(s)),state);await p.reload()
for(let i=0;i<8;i++){await click('estate');await click('room:'+i);await click('lights');await snap('hall'+i);await click('arrange');await click('sample');await click('loan:-1000114');await click('doneEdit');await click('leave');assert.equal((await D()).exhibits.length,0);assert.equal((await D()).stock.length,0)}
assert.equal((await D()).estates.length,8)}
if(process.argv[2]==='studio'){
let state=await D();state.stock=[113,21,23,70,3,24,8,0,43,123,281,258].map((kind,n)=>({kind,hp:100,qty:1,q:1,uid:78000+n,seen:true,lot:27}))
state.exhibits=[{room:0,slot:4,uid:78000,yaw:0}]
await p.evaluate(s=>{localStorage.clear();localStorage.setItem('blind.port.career.v4',JSON.stringify(s))},state)
await p.reload();await click('estate');await click('room:0');await click('arrange');await snap('studio')
let moved=async(x,y,X,Y)=>{await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(X,Y,{steps:4});await p.mouse.up();await wait(150)}
await moved(500,365,336,206);let d=await D(),a=d.exhibits[0];console.log(a);assert(a.x<-3&&a.z<-3)
await click('rotateProp');await click('grow');await click('baseProp')
await click('addProp');await click('display:78001');let c=(await D()).exhibits[1];await moved(500,390,336,230);assert.deepEqual((await D()).exhibits[1],c)
await click('sample');await click('loan:-1000024');await snap('edited')
await click('undoPlan');await click('shelve');assert.equal((await D()).exhibits.length,1);await click('undoPlan')
for(let i=2;i<12;i++){await click('addProp');await click('display:'+(78000+i))}
await snap('full');let after=await D();assert.equal(after.exhibits.length,12);await click('jumpProp');await snap('visitor');await p.mouse.click(640,390);await click('back');await click('arrange');await click('hangProp');assert.equal((await D()).exhibits.at(-1).hung,1);await click('undoPlan')
await p.reload();await click('estate');await click('room:0');await click('arrange')
assert.deepEqual((await D()).exhibits,after.exhibits)
await p.setViewportSize({width:390,height:844});await wait(550);await snap('studioPhone');await click('rotateProp');await click('doneEdit');await click('leave')
}
if(process.argv[2]==='voice'){
await click('settings');await click('speaker');assert.equal(await p.locator('[data-a^="audioFile:"]').count(),4)
// Muted timing fixture exercises decoding, persistence and removal only.
let length=30500*8,buf=Buffer.alloc(44+length)
buf.write('RIFF');buf.writeUInt32LE(length+36,4);buf.write('WAVEfmt ',8);buf.writeUInt32LE(16,16);buf.writeUInt16LE(1,20);buf.writeUInt16LE(1,22);buf.writeUInt32LE(8000,24);buf.writeUInt32LE(8000,28);buf.writeUInt16LE(1,32);buf.writeUInt16LE(8,34);buf.write('data',36);buf.writeUInt32LE(length,40);buf.fill(128,44)
const fc=p.waitForEvent('filechooser');await click('audioFile:1');await (await fc).setFiles({name:'silent-test.wav',mimeType:'audio/wav',buffer:buf})
await sel('clearVoice:1').waitFor()
const lines=new Set()
for(let k=0;k<8;k++){
await click('cue:'+k)
let t=await p.locator('.voiceText').allTextContents()
assert.equal(t.length,4);lines.add(t.join('/'));await click('audition:1')
}
assert.equal(lines.size,8);await snap('audio');await click('voiceStop');await wait(550);await p.reload();await wait(500);await click('settings');await click('speaker');await click('clearVoice:1');assert.equal(await sel('clearVoice:1').count(),0);await click('settings');await click('close')}
if(process.argv[2]==='ports'){
await snap('main');await click('ports')
for(let k=0;k<12;k++){await snap('coast'+k);await click('portNext')}
await click('portBack');await p.setViewportSize({width:390,height:844});await snap('coastPhone');await click('ports');await snap('portPhone');await click('portBack')}
if(!process.argv[2]){
await snap('home');await click('floor:1');await snap('vip');await click('bid');await wait(500);await snap('host');await click('skipIntro');await snap('live')
await click('raise');await snap('peek');await click('next');await snap('ai');let a=await D();await p.reload();assert.equal((await D()).bid.round,a.bid.round)
if((await D()).bid?.state==='clue')await click('next');if((await D()).bid?.state==='ready')await click('pass')
await click('gallery');assert.equal(await p.locator('.specimen').count(),600);await snap('catalog')
await click('preview:197');await click('joint:0');await wait(700);await snap('watch');await click('replay');await wait(3310);await snap('fx');await skip();await click('back');await click('close')
}
if(process.argv[2]==='chain'){
await click('settings');await click('restart');await click('start:2');await click('new:2')
await click('lot:5');await click('cover');await click('policy:0');assert.equal((await D()).lots[5].status,-2)
await enter(0);await win();await snap('sell');await click('unseal');await sel('pack:1').waitFor();await snap('hold');await click('pack:1');await sel('dive').waitFor();await skip();await click('dive');await wait(1000);await snap('boot');for(let j=0;j<4;j++){await click('dive');await skip()}
await snap('cert');await click('take');await wait(400);assert.equal((await D()).stock.length,4)
await p.reload();assert.equal((await D()).stock.length,4);let q=await D();assert(q.stock.some(a=>a.kit===7&&a.paper&&a.cert));let top=q.lots[0].pack.find(b=>b.secret)
assert(top);await click('pack:'+top.num);await wait(1500);await snap('secret');await click('pullTab');await wait(1500);await snap('box')
await click('inside:'+top.items[0].uid);await skip();await click('back');await click('closeBox');await click('batch');await click('all');await snap('result');await click('close')
await click('estate');await click('room:0');await click('arrange');await click('addProp');await click('display:27000');await click('rotateProp');await click('doneEdit');await p.keyboard.down('w');await wait(230);await p.keyboard.up('w');await snap('estate');await click('leave');await click('stock');await snap('stock');await click('sellAll');await click('sellOK');await click('close');assert.equal((await D()).stock.length,1)
await click('day');await click('tomorrow');assert.equal((await D()).day,2)
}
if(process.argv[2]==='survey'){
await click('settings');await click('restart');await click('start:2');await click('new:2')
await click('floor:1');await click('lot:9');await click('survey');await click('startSurvey');await click('intel:3');await click('scanView:0');await snap('scan');await click('close')
assert(await sel('cover').isDisabled());await click('bid');await wait(820);await snap('myth');await click('skipIntro');await click('pass')
await click('floor:0');await click('lot:5');await click('survey');await click('startSurvey');await click('intel:0');await click('intel:2');assert(!(await p.locator('body').innerText()).includes('NaN'));await click('close')
}
if(process.argv[2]==='legacy'){
const old=process.env.PREVIOUS||'../outputs/Blind-Port-03.html'
await p.goto(require('url').pathToFileURL(path.resolve(old)).href)
await wait(530);let prev=await p.evaluate(()=>JSON.parse(localStorage.getItem('blind.port.career.v3')))
assert.equal(prev.v,3);await load()
await click('settings');p.once('dialog',d=>d.accept());await p.locator('#importer').setInputFiles({name:'old.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(prev))});await wait(850)
let ng=await D();assert.equal(ng.lots.length,6);assert.equal(ng.cash,prev.cash);assert.equal(ng.day,prev.day);assert.equal(ng.v,4)
await click('bid');await click('skipIntro');await click('raise');await click('next');if((await D()).bid?.state==='clue')await click('next')
if((await D()).bid?.state==='ready')await click('pass')
if((await D()).bid?.state==='hammer'){await sel('unseal').waitFor();await click('unseal');await click('batch');await click('all');await click('close')}
await click('day');await click('tomorrow');assert.equal((await D()).lots.length,10)
}
if(process.argv[2]==='private'){
// Seed an NPC holder and sufficient funds so the private auction is reproducible.
let d=await D();d.cash=50000000;d.owners[197]={first:1,port:8,lot:2,price:3500,j:3,it:{kind:197,q:4,hp:85,qty:1,uid:2000,lot:2,cert:true},ask:15000000}
await p.evaluate(d=>localStorage.setItem('blind.port.career.v5',JSON.stringify(d)),d);await p.reload()
await click('estate');await click('room:0');await click('estate');await click('unique');await click('private:197');await click('privateBid:197')
await snap('private');await p.reload();await click('gallery');await click('unique');await click('private:197')
for(let j=0;j<8&&(await D()).owners[197].j>=0;j++)await click('privateBid:197')
let ng=await D();assert.equal(ng.owners[197].j,-1);assert.equal(ng.stock.filter(x=>x.kind===197).length,1)
await click('close');await click('estate');await click('room:0');await click('arrange');await click('addProp');await click('display:-198');await click('rotateProp');assert((await D()).exhibits.some(e=>e.uid===-198))
await p.reload();await click('estate');await click('room:0');await click('arrange');await click('shelve');assert(!(await D()).exhibits.some(e=>e.uid===-198));await click('doneEdit');await click('leave');await click('stock');await click('sell:-198');await click('close');assert((await D()).owners[197].j>=0)
await click('day');await click('tomorrow');await click('gallery');await click('unique');await click('buyUnique:197');await click('confirmUnique:197')
assert.equal((await D()).owners[197].j,-1);assert.equal((await D()).stock.length,1)
}
if(process.argv[2]==='sale'){
await click('settings');await click('restart');await click('start:2');await click('new:2');assert.equal((await D()).cash,500000)
await enter(5);await win();await click('unseal');await sel('seeSold').waitFor();await snap('empty');await click('seeSold')
assert.equal((await D()).haul,null);await enter(0);await win();let claim=await D(),lot=claim.lots[0];await click('resale');await click('resell');await sel('seeSold').waitFor();await wait(1080);await snap('sold')
let paid=await D();assert.equal(paid.cash,claim.cash+lot.buyback);assert.deepEqual(paid.lots[0].pack,lot.pack);await p.reload()
await click('seeSold');await snap('buyer');await click('close');assert.equal((await D()).stock.length,0);assert.equal((await D()).haul,null)
await click('settings');let download=p.waitForEvent('download');await click('export');let a=await download,file=await a.path()
await click('close');await click('day');await click('tomorrow');await click('settings');p.once('dialog',d=>d.accept());await p.locator('#importer').setInputFiles(file);await wait(1200)
assert.equal((await D()).day,1);assert.equal((await D()).cash,paid.cash)
await p.evaluate(()=>localStorage.setItem('blind.port.career.v5','invalid'));await p.reload();assert.equal((await D()).cash,paid.cash)
}
if(process.argv[2]==='mobile'){
await p.setViewportSize({width:390,height:844});await snap('phone');await click('floor:1');await snap('phoneVip');await click('bid');await snap('phoneHost');await click('skipIntro');await click('raise');await snap('phoneClue')}
assert(!errors.length);console.log('PASS')
}catch(e){await snap('error'+(process.argv[2]||''));throw e}
}finally{await b.close()}})().catch(e=>{console.error(e.stack.slice(0,900));process.exitCode=1})
