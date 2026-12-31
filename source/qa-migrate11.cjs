const qaPage = require('./qa-page.cjs')
const fs=require('fs'),assert=require('node:assert/strict'),{chromium}=require('playwright')
const uri=n=>require('node:url').pathToFileURL(require('node:path').resolve(n)).href
;(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader']})
try{
for(let [version,old] of [[7,process.env.V07],[10,process.env.V10]]){
 assert(fs.existsSync(old),'Set V07 and V10 to the matching archived offline HTML files.')
 let p=await qaPage(browser,{width:1280,height:780}),errors=[]
 p.on('pageerror',x=>errors.push(x.message));p.on('dialog',d=>d.accept())
 const c=k=>p.locator('[data-a="'+k+'"]:visible').last().click()
 const state=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('blind.port.career.v5')))
 await p.goto(uri(old));await c('settings');let dl=p.waitForEvent('download');await c('export')
 let x=JSON.parse(fs.readFileSync(await(await dl).path(),'utf8'))
 // Populate the conflicting ID in the fixture's inventory, catalog and transaction record.
 let item={kind:350,lot:11,uid:11001,hp:75,q:2,qty:1,seen:true,cert:false,kit:0}
 x.stock.push(item);x.found[350]=1;x.archive[350]=item
 x.book=[{id:11,cost:30,items:1,day:1,deal:30,gross:0,port:0,finds:[{k:350,t:1,v:40}]}]
 let expected=version===10?600:350
 // Cover the complete 0.7 expansion, already-unloaded items and sealed inner boxes.
 if(version===7)for(let i=351;i<=599;i++){
  x.found[i]=1;x.archive[i]={...item,kind:i,uid:item.uid+i}
 }
 let gem={...item,uid:11997,kind:192,link:11998,cert:true,kit:7,paper:{...item,kind:282,uid:11998,document:true,certifies:11997,target:192}}
 x.stock.unshift(gem)
 x.order={kind:350,bonus:1.7}
 let nested={...item,uid:11991,kind:18,child:{...item,uid:11992,kind:350}}
 x.lots[4].pack[0].items=[nested]
 if(x.port10){
  x.port10.roster[1].stock.push({id:'S1',day:1,k:350,value:350})
  x.port10.roster[1].heat=3
 }
 // Preserve a previous run before importing an unrelated legacy file.
 await p.goto(uri('outputs/Blind-Port-11.html'),{timeout:90000});await c('resume11');await c('menu11');await c('slots11')
 let before=await state()
 await c('writeSlot11:2');await c('import')
 await p.locator('#importer').setInputFiles({name:'fixture.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(x))})
 await p.locator('[data-a="bid"]:visible').waitFor()
 await p.reload();await c('resume11')
 let y=await state()
 assert.equal(y.cash,x.cash);assert.equal(y.day,x.day)
 assert.equal(y.stock.at(-1).kind,expected);assert(y.found[expected]);assert.equal(y.archive[expected].kind,expected)
 assert.equal(y.book[0].finds[0].k,expected);assert.equal(y.lots.length,x.lots.length)
 assert.equal(y.order.kind,expected)
 assert.equal(y.stock[0].certificateUid,11998);assert.equal(y.stock[0].paper.certifies,11997)
 assert.equal(y.lots[4].pack[0].items[0].child.kind,expected)
 assert.deepEqual(y.exhibits,x.exhibits)
 if(version===10){
  let ref=structuredClone(x.port10);ref.roster[1].stock.at(-1).k=600
  assert.deepEqual(y.port10,ref);assert(!y.found[350]&&!y.archive[350])
 }else for(let i=350;i<=599;i++){assert(y.found[i]);assert.equal(y.archive[i].kind,i)}
 await c('stock');assert((await p.locator('#cover').innerText()).includes(version===10?'陶瓷马桶':'酒吧推车'))
 await c('close');await c('menu11');await c('slots11');await c('readSlot11:0')
 assert.equal((await state()).key,before.key);assert.deepEqual((await state()).lots,before.lots)
 assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('blind.port.career.v5.slot2')).key),before.key)
 // Browser automatic upgrade, including recovery of 1.1 saves containing a numeric certificate link.
 await p.evaluate(x=>localStorage.setItem('blind.port.career.v5',JSON.stringify(x)),x)
 await p.reload({timeout:90000});await c('resume11')
 let auto=await state();assert.equal(auto.key,x.key);assert.deepEqual(auto.stock,y.stock)
 assert.deepEqual(auto.archive,y.archive);assert.deepEqual(auto.lots,y.lots)
 auto.revision11=1;auto.stock[0]=gem
 await p.evaluate(x=>localStorage.setItem('blind.port.career.v5',JSON.stringify(x)),auto)
 await p.reload({timeout:90000});await c('resume11')
 assert.deepEqual((await state()).stock,y.stock)
 assert.deepEqual(errors,[]);await p.close()
 console.log('PASS imported original',version,'export with test inventory. ID 350 ->',expected)
}
}finally{await browser.close()}
})()
