const qaPage = require('./qa-page.cjs')
// Reproduce the 0.7 first-lot certificate using only player actions in an isolated browser.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
const uri=f=>require('node:url').pathToFileURL(path.resolve(f)).href
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader','--no-first-run']})
 const p=await qaPage(b,{width:1330,height:800},18000),errors=[]
 p.on('dialog',d=>d.accept());p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)})
 const el=k=>p.locator('[data-a="'+k+'"]:visible').last(),c=k=>el(k).click(),d=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('blind.port.career.v5')))
 const send=async data=>{await c('import');await p.locator('#importer').setInputFiles({name:'certificate.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(data))})}
 const download=async()=>{const f=p.waitForEvent('download');await c('export');return JSON.parse(fs.readFileSync(await(await f).path(),'utf8'))}
 fs.mkdirSync('work',{recursive:true})
 try{
 await p.goto(uri(process.env.V07),{timeout:90000})
 await c('bid');await qaPage.advanceTimed(p,'skipIntro','[data-a="maxBid"]')
 for(let k of ['maxBid','max','next','unseal','batch','all','close','settings'])await c(k)
 const x=await download(),item=x.stock.find(u=>u.paper&&Number.isInteger(u.link))
 assert(item);assert.equal(item.paper.uid,item.link);assert.equal(item.uid,item.paper.certifies)
 console.log('0.7 original certificate',item.kind,item.link,x.stock.length,x.cash)
 fs.writeFileSync('work/cert-original.json',JSON.stringify(x))
 await p.goto(uri('outputs/Blind-Port-11.html'),{timeout:90000})
 await c('slots11');await send(x);await p.locator('#launch11').waitFor({state:'hidden'})
 await c('stock');await p.screenshot({path:'work/cert-stock.jpg',quality:84})
 assert.deepEqual(errors,[]);await c('close');await c('settings');await c('slots11');await c('writeSlot11:1')
 await p.reload({timeout:90000});await c('resume11')
 let y=await d(),jewel=y.stock.find(t=>t.uid===item.uid)
 assert.equal(y.cash,x.cash);assert.equal(y.stock.length,x.stock.length)
 assert.deepEqual(jewel.paper,item.paper);assert.equal(jewel.certificateUid,item.link);assert(!jewel.link)
 assert.equal(y.archive[item.kind].certificateUid,item.link)
 await c('stock');await c('close');await c('settings');await c('slots11');await c('readSlot11:1')
 assert.deepEqual((await d()).stock,y.stock)
 assert.deepEqual(errors,[]);console.log('PASS real purchase, unseal, unload, stock, save, reboot and manual restore')
 }catch(e){console.error(e.message,(await p.locator('body').innerText()).slice(-400));await p.screenshot({path:'work/cert-fail.jpg'});throw e}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
