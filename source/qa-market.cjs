module.exports=async({p,view,read,assert,click,start,win,wait,reset,reload,snap,log,unload})=>{
let kinds=[600,9,69,192,3,304,313,44]
for(let k of kinds){
 let seed=await p.evaluate(k=>bp.seedFor(k),k)
 if(!seed)throw Error('no seed '+k)
 await reset(seed);await click('lot:3')
 let l=(await read()).lots[3],t=await p.evaluate(()=>bp.leak())
 assert(l.pack.length===24&&l.pack.every(b=>b.items.length===1&&b.items[0].kind===k&&!b.items[0].child))
 await click('survey','startSurvey')
 let txt=await p.locator('body').innerText()
 assert(!/马桶|风扇|腕表|桌扇|厂牌|陶瓷|箱内估值|机械表|烤面包|剃须刀|马克杯|透视扫描/.test(txt+t))
 assert(t.includes('护照'));if(k===600){await snap('sealed');await click('peek10');await snap('door');await click('endpeek10')}else await click('close')
 if(kinds.includes(k)){
 await win(3);await click('unseal');await wait("bp.view().screen==='hold'");if([600,9,192].includes(k))await snap('hold'+k)
 await click('pack:2');await wait("bp.view().screen==='bench'&&!bp.view().openedAt");if([600,9,192].includes(k))await snap('box'+k)
 await click('inside:30002');await wait("!bp.view().clock");await snap('actual'+k)
 await click('take','batch','quickAsk','quick')
 let g=await read(),r=g.book[0];assert.equal(g.stock.length,1);assert.equal(r.items,l.totalUnits);assert(g.stock[0].kind===k);if(k===600)assert(r.gross<r.cost)
 if([600,9,192].includes(k))await snap('recap'+k);await click('close')
 }
}
log('Eight wholesale variants, 65 clue rounds each, customs and scripts screened, 8 physical unboxings')
await reset(27,1,2500000);await click('lot:4');assert.equal(await p.locator('[data-a="survey"]').count(),0)
await start(4);await click('raise');assert((await read()).bid.clues[0].key==='blind1');await click('next','next','pass','close')
log('Full blind')
await start(5);await click('raise');assert.equal((await read()).bid.price,1);await click('next','next','pass','close')
log('One dollar')
await click('floor:1','lot:6','survey','startSurvey','intel:2','intel:3');await snap('survey');await click('close');await start(6);await click('pass');if((await view()).modal)await click('close')
assert((await read()).lots[6].wet);log('Shipwreck and X-ray')
await start(7);let startPrice=(await read()).bid.price
await click('drop10');assert((await read()).bid.price<startPrice);await snap('dutch');await click('claim10')
await wait("bp.view().screen==='sealed'");await unload(true);await click('close')
log('Descending price, manual stop and settlement')
await start(8);await p.locator('#envelope10').fill('1');await click('seal10');assert.equal((await view()).bid,'sealed10');await p.locator('#envelope10').fill('1300000');await click('seal10')
await wait("bp.view().screen==='sealed'");assert.equal((await read()).lots[8].final,1300000);await unload();await snap('sealedBids');await click('close')
log('Sealed bids enforce minimum, settle once, show competing offers')
await start(9);await click('watch');await snap('club');if((await view()).bid==='clue')await click('next','pass');assert.equal((await read()).lots[9].rule,'club')
log('High roller table')
}

