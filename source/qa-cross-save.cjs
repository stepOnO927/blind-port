const qaPage = require('./qa-page.cjs')
// Separate contexts start with an actual 0.7 / 1.0 bid. No hooks in the released game.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
const {chromium}=require('playwright'),uri=f=>require('node:url').pathToFileURL(path.resolve(f)).href
const target=uri('outputs/Blind-Port-11.html'),key='blind.port.career.v5'
const buttons=p=>k=>p.locator('[data-a="'+k+'"]:visible').last()
const state=p=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key)
async function download(p){
 const dl=p.waitForEvent('download');await buttons(p)('export').click()
 return JSON.parse(fs.readFileSync(await(await dl).path(),'utf8'))
}
async function upload(p,x){
 await buttons(p)('import').click()
 await p.locator('#importer').setInputFiles({name:'port.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(x))})
}
async function suite(browser,version){
 const old=process.env[version],v7=version==='V07';assert(old,'Set V07 and V10 to the original 0.7 and 1.0 HTML files')
 const p=await qaPage(browser,{width:1320,height:780},12000),ctx=p.context(),errors=[],prompts=[]

 p.on('pageerror',e=>{errors.push(e.message); console.error(e.message)})
 p.on('dialog',d=>{prompts.push(d.message());return d.accept()})
 const el=buttons(p),click=async k=>{await el(k).click();assert.deepEqual(errors,[])},snap=async name=>p.screenshot({path:'work/'+version+'-'+name+'.jpg',quality:82})
 try{
 await p.goto(uri(old),{timeout:85000})
 await click('bid');await qaPage.advanceTimed(p,'skipIntro','[data-a="raise"]');await click('raise')
 await click('settings');let initial=await download(p)
 assert.equal(initial.bid.round,1);assert.equal(initial.bid.state,'clue')
 console.log(version,'original bid',initial.bid.price,initial.bid.clues[0].key)
 await p.goto(target,{timeout:85000});await click('slots11');await upload(p,initial)
 await el('next').waitFor()
 let x=await state(p)
 assert.equal(x.bid.price,initial.bid.price);assert.equal(x.bid.round,initial.bid.round)
 assert.equal(x.cash,initial.cash);assert.equal(x.day,initial.day)
 assert.deepEqual(x.bid.clues,initial.bid.clues)
 if(!v7)assert.deepEqual(x.port10,initial.port10)
 await snap('import');await p.reload({timeout:85000});await click('resume11')
 x=await state(p);assert.equal(x.bid.price,initial.bid.price)
 await click('gallery');await click('edition:0')
 assert.equal(await p.locator('[data-a^="preview:"]').count(),250)
 for(let n of [350,470,599]){await click('preview:'+n);await click('flip');await click('back')}
 await click('close');assert.deepEqual((await state(p)).bid,x.bid)
 await click('next');let updated=await state(p)
 assert(!updated.bid||updated.bid.state==='hammer'||updated.bid.round>x.bid.round)
 console.log(version,'PASS actual bid, restore, preview and continue')
 assert.deepEqual(errors,[])
 }catch(e){console.log(version,prompts,(await p.locator('body').innerText()).slice(-450));await snap('fail');throw e}finally{await ctx.close()}
}
;(async()=>{
 fs.mkdirSync('work',{recursive:true})
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader','--no-first-run']})
 try{for(let v of ['V07','V10'])await suite(browser,v)}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
