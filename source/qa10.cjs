const qaPage = require('./qa-page.cjs')
// Browser regression. Only the test copy exposes save setup and read-only state inspection.
const fs=require('node:fs'), assert=require('node:assert/strict'), {chromium}=require('playwright')
const path=require('node:path'),url=require('node:url')
fs.mkdirSync('work',{recursive:true});let mode=process.argv[2]||'story',errors=[],marks=[],clicks=0
const file=path.resolve('outputs/Blind-Port-11.html'),dir='work/'+mode+'-'
let html=fs.readFileSync(file,'utf8'),insert=html.lastIndexOf('})()</script>')
assert(insert>0)
html=html.slice(0,insert)+`window.bp={
 state:()=>G, reset:(key,day=1,amount=500000,fill=[])=>{
 G=fresh(key,2);G.cash=amount;G.day=day;populate(G);for(let obj of fill){let it=Object.assign(newCargo(G.lots[4],obj.kind,1,66,2,701+G.stock.length),obj);G.stock.push(it);G.found[it.kind]=1}
 filter=-1;save();activate(true)},
 seedFor:k=>{for(let n=1;n<600;n++){let d=fresh(n,2);populate(d);if(d.lots[3].pack[0].items[0].kind===k)return n}},
 view:()=>({screen,modal,estateOpen,peeking10,openedAt,focus:focus?.kind,rule:current().rule,bid:G.bid?.state,clock:!!revealFX}),
 leak:()=>{let l=G.lots[3];let hints=[];for(let round=1;round<=65;round++){let q=clue(l,{round,clues:hints});hints.push(q)}
 return [...speechFor(l),...hints.map(x=>x.label+x.info),titleOf(l)].join(' ')},
 icon:()=>{let model=itemModel(600),s=new T.Scene(),c=new T.PerspectiveCamera(31,1,.01,20);s.environment=env;s.environmentIntensity=1.26;s.add(new T.HemisphereLight(0xffffff,0x775533,1.6));sun(s,0xfff2dd,2,2,4,3);s.add(model);c.position.set(.92,.71,1.21);c.lookAt(0,0,0);renderer.setSize(216,216,false);renderer.render(s,c);let ret=canvas.toDataURL('image/webp',.92);adjust();return ret}
};`+html.slice(insert)
;(async()=>{
const chrome=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader','--disable-background-timer-throttling','--no-first-run']})
let p=await qaPage(chrome,{width:1152,height:708},35000)
p.on('pageerror',e=>{errors.push(e.stack);console.log('ERROR '+e.stack)})
let log=(s)=>{marks.push(s);console.log('OK',s)}
let snap=async name=>{await p.screenshot({path:dir+name+'.jpg',quality:82,timeout:40000})}
let read=()=>p.evaluate(()=>bp.state())
let view=()=>p.evaluate(()=>bp.view())
let wait=async expr=>p.waitForFunction(expr,null,{timeout:42000})
let click=async (...keys)=>{keys=keys.flatMap(k=>k==='bid'?[k,'level11:2','startRound11']:[k])
 clicks+=keys.length
 await p.evaluate(keys=>{for(let key of keys){let node=[...document.querySelectorAll('[data-a]')].find(x=>x.dataset.a===key&&!x.disabled&&(x.closest('#cover')||!document.querySelector('#cover').childElementCount))
 if(!node)throw Error('missing '+key+' '+document.body.innerText.slice(-370))
 node.click()}},keys)
 if(errors.length)throw Error(errors[0])}
let reset=async (...a)=>p.evaluate(a=>bp.reset(...a),a)
let start=async i=>{await click('lot:'+i,'bid','skipIntro');if((await view()).bid==='view10')await click('endpeek10')}
let win=async i=>{await start(i);await p.evaluate(()=>{
 for(let m=0;m<120;m++){
 let b=bp.state().bid;if(!b||b.state==='hammer')break
 let el=document.querySelector('[data-a="'+(b.state==='clue'?'next':'jump')+'"]')
 if(!el||el.disabled)throw Error('unable to bid '+b.state)
 el.click()}
 });await wait("bp.view().screen==='sealed'");assert.equal((await read()).lots[i].status,1)}
let unload=async (quick=false)=>{await click('unseal');await wait("bp.view().screen==='hold'");await click('batch',...(quick?['quickAsk','quick']:['all']));assert.equal((await view()).modal,'complete')}
let reload=async()=>{await p.reload({timeout:90000});await wait('window.bp');await click('resume11')}
try{
 await p.route('**/*',r=>r.fulfill({contentType:'text/html',body:html}))
 await p.goto('http://localhost/port10',{timeout:90000});await wait('window.bp');await click('resume11')
 console.log('loaded',mode)
 if(mode==='icon'){let data=await p.evaluate(()=>bp.icon());fs.writeFileSync('work/thumb10.txt',data);log('rendered original porcelain item')}
 else {let task=require('./qa-'+mode+'.cjs');await task({p,view,read,assert,click,start,win,wait,reset,reload,snap,log,unload})}
 assert.deepEqual(errors,[]);fs.writeFileSync(dir+'test.json',JSON.stringify({mode,clicks,marks,errors},null,2));console.log('PASS',mode,clicks)
}catch(e){console.error(e.stack);console.error(await view().catch(()=>''));await snap('failure').catch(()=>{});process.exitCode=1}finally{await chrome.close()}
})()
