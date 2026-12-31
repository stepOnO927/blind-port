module.exports=async({p,view,read,assert,click,start,win,wait,reset,reload,snap,log,unload})=>{
await reset(44)
await p.locator('[data-a="hub10"]').click()
await snap('folio');await click('go10:0','survey','startSurvey','peek10')
await p.mouse.move(370,360);await p.mouse.down();await p.mouse.move(477,410,{steps:3});await p.mouse.up()
await snap('slit');await click('endpeek10')
log('Linked manifest and drag inspection')
await win(0);await unload()
assert((await read()).port10.files[0].known)
await click('file10:1');await snap('clue');await click('go10:1','bid','skipIntro')
assert.equal((await view()).bid,'view10')
await snap('fifteen');await wait("bp.view().bid==='ready'");log('Timed viewing ends in 15 seconds')
await click('raise','next','next','pass')
let g=await read(),l=g.lots[1],j=l.spectator.who,m=g.cash,t=g.port10.roster[j]
assert(t.heat>0);assert(t.stock.length===1);assert.equal(l.status,-1)
await click('spectate10');await wait("bp.view().screen==='hold'");await snap('rival');await click('results10')
assert.equal((await read()).cash,m);await click('close','hub10','roster10','bio10:'+j);await snap('rivalBook');await click('close')
await reload();assert.equal((await read()).port10.roster[j].heat,t.heat)
log('Outbid, overpay, grudge, spectator without payment, reload')
await win(2);await unload();await click('file10:1');await snap('offer')
assert((await p.locator('[data-a="counter:1"]').count())===1);let before=(await read()).cash
await click('counter:1');if(!(await read()).port10.files[0].closed)await click('accept:1')
assert((await read()).cash>before);assert(!(await read()).stock.some(x=>x.link?.slot===2))
log('Matching serial, buyer message and counteroffer, no double-sale')
await reset(55);await win(1);await unload();await click('close');await win(2);await unload();await click('file10:1','assemble10:1')
g=await read();assert(g.stock[0].complete&&g.stock[0].fixed&&g.stock.length===1)
await click('business10','show10:'+g.stock[0].uid);assert((await read()).stock[0].entered)
log('Restore 17 and enter concours')
await click('close','day','tomorrow')
for(let n=2;n<=8;n++){
g=await read();assert.equal(g.port10.files[0].route,n-1);await win(0);await unload();await click('file10:'+n);await snap('route'+n);await click('close');if(n<8)await click('day','tomorrow')
}
log('Opened files and collected evidence across all eight voyages')
}


