const fs=require('fs'),assert=require('node:assert/strict'),{chromium}=require('playwright')
const uri=n=>require('node:url').pathToFileURL(require('node:path').resolve(n)).href
;(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader']})
try{
for(let [version,old] of [[7,process.env.V07],[10,process.env.V10]]){
 assert(fs.existsSync(old),'Set V07 and V10 to the matching archived offline HTML files.')
 let p=await browser.newPage({viewport:{width:1280,height:780}}),errors=[]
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
 await p.goto(uri('outputs/Blind-Port-11.html'));await c('slots11');await c('import')
 await p.locator('#importer').setInputFiles({name:'fixture.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(x))})
 await p.locator('[data-a="bid"]:visible').waitFor()
 await p.reload();await c('resume11')
 let y=await state()
 assert.equal(y.cash,x.cash);assert.equal(y.day,x.day)
 assert.equal(y.stock.at(-1).kind,expected);assert(y.found[expected]);assert.equal(y.archive[expected].kind,expected)
 assert.equal(y.book[0].finds[0].k,expected);assert.equal(y.lots.length,x.lots.length)
 assert.deepEqual(y.exhibits,x.exhibits);if(version===10)assert.deepEqual(y.port10,x.port10)
 await c('stock');assert((await p.locator('#cover').innerText()).includes(version===10?'陶瓷马桶':'酒吧推车'))
 assert.deepEqual(errors,[]);await p.close()
 console.log('PASS imported original',version,'export with test inventory. ID 350 ->',expected)
}
}finally{await browser.close()}
})()
