const qaPage = require('./qa-page.cjs')
// Exercise the shipped HTML through the same controls a player uses.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('path'),fs=require('fs')
fs.mkdirSync('work',{recursive:true});const target=process.argv[2]||require('url').pathToFileURL(path.resolve('outputs/Blind-Port-11.html')).href
;(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader','--no-first-run']})
let p=await qaPage(b,{width:1320,height:806},25000),errors=[]

p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
p.on('dialog',d=>d.accept())
const el=k=>p.locator('[data-a="'+k+'"]:visible').last()
const click=async k=>{await el(k).click();if(errors.length)throw Error(errors.join())}
const snap=async k=>{await p.waitForTimeout(340);await p.screenshot({path:'work/ui-'+k+'.jpg',quality:87})}
const d=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('blind.port.career.v5')))
const content=()=>p.locator('body').innerText()
// A legal first bid can win immediately. Never try to pass after the hammer falls.
async function finishRound(first){
 await click('next')
 const g=await d()
 if(g.haul||g.bid?.state==='hammer'){
  await click('unseal');await click('batch');await click('all')
  assert.equal((await d()).haul,null)
 }else{
  if(g.bid?.state==='clue')await click('next')
  await click('pass')
  if(first)await click('rival07')
 }
 if(first)await snap('after')
 await click('close')
}
try{
 await p.goto(target,{timeout:100000});await el('resume11').waitFor();await snap('home');await click('resume11')
 await click('gallery');assert.equal(await p.locator('[data-a^="preview:"]').count(),601)
 await p.locator('#query11').fill('陶瓷马桶');await click('search11');assert(await el('preview:600').isVisible())
 await click('preview:600');await click('flip');await click('back');await click('close')
 await click('bid');await snap('levels');await click('level11:1');await click('startRound11');await qaPage.advanceTimed(p,'skipIntro','[data-a="raise"]')
 await click('raise');await snap('advice')
 let s=await d(),key=s.bid.clues[0].sample
 assert(key!=null);assert((await content()).includes('$64'));assert.equal(s.bid.level,1)
 await click('lookup11:'+key);await click('preview:'+key);await click('flip');await snap('preview');await click('back');await click('close')
 assert.deepEqual((await d()).bid,s.bid);console.log('PASS 601, price advice, preview, resume in same round')
 await click('settings');await click('slots11');await click('writeSlot11:1');await snap('slots');await click('close')
 // A rival may counter or the player's first offer may buy the lot. Check
 // the exact live state before advancing, then verify the resulting save.
 await p.reload();await click('resume11')
 assert.deepEqual((await d()).bid,s.bid)
 await click('next')
 const advanced=await d()
 await p.reload();await click('resume11')
 if(advanced.haul||advanced.bid?.state==='hammer'){
  await el('unseal').waitFor()
  const won=await d(),receipt=won.book[0]
  assert.equal(won.bid,null)
  assert.deepEqual(won.haul,{index:s.chosen,opened:false})
  assert.equal(won.lots[s.chosen].status,1)
  assert.equal(receipt.id,s.lots[s.chosen].id)
  assert.equal(receipt.deal,s.bid.price)
  assert.equal(won.cash,s.cash-receipt.cost)
  assert.equal(won.book.length,s.book.length+1)
  console.log('PASS first offer won, sealed lot and single charge after reload')
 }else{
  assert(advanced.bid.round>s.bid.round && advanced.bid.leader>=0)
  const continued=await d()
  assert.deepEqual(continued.bid,advanced.bid)
  assert.equal(continued.cash,s.cash)
  assert.equal(continued.haul,null)
  console.log('PASS counterbid and balance after reload')
 }
 await click('menu11');await click('slots11');await click('readSlot11:1')
 const restored=await d()
 assert.deepEqual(restored.bid,s.bid);assert.deepEqual(restored.book,s.book)
 assert.equal(restored.cash,s.cash);assert.equal(restored.haul,null)
 console.log('PASS autosave and manual in-auction restore')
 await finishRound(true)
 for(let [level,index] of [[2,1],[3,2],[4,3]]){
 await click('lot:'+index);await click('bid');await click('level11:'+level);await click('startRound11');await qaPage.advanceTimed(p,'skipIntro',index===1?'[data-a="endpeek10"]':'[data-a="raise"]')
 if(index===1){await click('gallery');await p.waitForTimeout(400);await click('close');await qaPage.advanceTimed(p,'endpeek10','[data-a="raise"]')}
 await click('raise')
 let g=await d();assert.equal(g.bid.level,level);assert.equal(await p.locator('.tip11').count(),level<=2?1:0)
 assert.equal(g.lots[index].rivals.length,level+1)
 await finishRound(false)
 }
 assert.equal((await d()).history11.length,4);console.log('PASS four matches, roster, advisor gating, postmatch history')
 // A random VIP reserve plus freight can exceed the starter budget.
 // Use the public free-play option for the sealed-bid and mobile checks.
 await click('menu11');await click('newGame11');await click('start:2');await click('new:2')
 assert.equal((await d()).mode,2)
 await click('floor:1');await click('lot:8');await click('bid');await click('level11:2');await click('startRound11');await qaPage.advanceTimed(p,'skipIntro','#envelope10')
 await p.locator('#envelope10').fill('12345');await click('gallery');await click('close')
 assert.equal(await p.locator('#envelope10').inputValue(),'12345')
 await click('leave10');await click('close')
 await click('menu11');await p.setViewportSize({width:390,height:844});await snap('phone')
 await click('resume11');await click('floor:0');await click('lot:5');await click('bid');await click('startRound11');await qaPage.advanceTimed(p,'skipIntro','[data-a="raise"]');await click('raise');await snap('phoneClue')
 await click('gallery');await click('close');await click('next')
 assert.deepEqual(errors,[]);console.log('PASS phone, sealed draft, gallery, no JS errors')
}catch(e){console.log(e.stack, (await content()).slice(-510));await snap('fail');process.exitCode=1}finally{await b.close()}
})()
