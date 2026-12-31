const fs=require('fs'),r=n=>fs.readFileSync(__dirname+'/'+n,'utf8')
const prep="const fs=require('fs'),read=n=>fs.readFileSync(__dirname+'/'+n,'utf8'),g=read('goods.js'),objs=read('objects.js')\nlet table=g.slice(g.indexOf('const goods='),g.indexOf('function compact(')).replaceAll(/,([^,]+),'([^']+)','([^']+)'\\]/g,',null,\\'$2\\',\\'$3\\']')\nlet setup=objs.slice(objs.indexOf('function addSet')).replaceAll(/addSet\\((cabinet|furniture|appliance|deck|communication|analog|heirloom|sports|utility|maritime),/g,'addSet(null,')\n"
new Function('require','__dirname',prep+"return (code,assert)=>new Function('assert',\"'use strict';const localStorage=null,lerp=(a,b,s)=>a+(b-a)*s,clamp=(a,b,c)=>Math.max(b,Math.min(c,a));\"+table+setup+code)(assert)")(require,__dirname)(
['types','cargo-list','dims','trade','stories','market','economy','bidder07','hammer','persist'].map(n=>r(n+'.js')).join('\n')+`
console.log(goods.length,histories.length,remarks.flat().length,sections.map(x=>x.length),reports(G.lots[0]).length)
let kinds=new Set,issues=[],n=0,counts=[0,0],tiers=[Array(8).fill(0),Array(8).fill(0)],wins=0,rounds=0,policies=[0,0,0,0,0],transfers=0
assert.equal(new Set(goods.map(a=>a[0])).size,600);assert.equal(histories.length,80);assert(new Set(remarks.flat()).size>=200)
assert.equal(inside(G.lots[0].pack[0].items[0]).length,5)
for(let e=0;e<10000;e++){
G=fresh((e*14207693)>>>0,2);G.day=e%37+1;populate(G);let isolates=new Set()
for(let l of G.lots){
let seen=new Set
function check(x,label,...etc){if(!x&&issues.length<6)issues.push([l.id,label,...etc])}
for(let it of content(l)){
let k=it.kind;kinds.add(k);check(!seen.has(k),'duplicate',k);seen.add(k);if(!it.document)tiers[+l.vip][tierOf(it)]++;if(tierOf(it)===7){check(!isolates.has(k),'unique',k);isolates.add(k)}}
for(let b of l.pack){let id=b.items[0]?.kind
check(b.y+b.h<=l.H&&b.z-b.d/2>=-l.L&&b.z+b.d/2<0&&Math.abs(b.x)+b.w/2<=1.175,'outside',id,b.x,b.w,b.h,b.z,b.d)
if(id!=null&&b.kind!=='loose'){let [x,y,z]=dimensions[id];check(x<=b.w-.055&&y<=b.h*.79&&z<=b.d-.081,'box',id,x,y,z,b.w,b.h,b.d)}
for(let a of l.pack){if(a.num>=b.num)break;check(Math.abs(a.x-b.x)>=(a.w+b.w)/2-.000001||Math.abs(a.z-b.z)>=(a.d+b.d)/2-.000001||a.y+a.h<=b.y||b.y+b.h<=a.y,'overlap',id,a.num,b.num)}}
counts[+l.vip]++}
G.chosen=e%10;let l=current()
if(e%7<5){let j=e%7;assert(payCover(l,j));policies[j]++;assert(!payCover(l,j));if(!content(l).length&&covered(l,0))assert(l.status===-2)}
if(l.status){G.chosen=G.lots.findIndex(a=>!a.status);l=current()}
beginBid();assert(G.bid);stepBid('skipIntro')
for(let k=0;G.bid&&k<140;k++){let b=G.bid;assert(b.round===b.clues.length);assert(new Set(b.clues.map(t=>t.key)).size===b.round)
if(b.state==='hammer'){rounds+=b.round;finishBid(true);wins++;break}
if(b.state==='clue'){stepBid('next');continue}
if(nextBid(l)>G.cash-freightFee(l)||k>58||e%5===0&&k>3){stepBid('pass');rounds+=b.round;break}
stepBid(e%3===2?'jump':'raise')}
assert(!G.bid)
if(G.haul){if(e%4===1){resale();let money=G.cash;resale();assert.equal(G.cash,money);transfers++;G.haul=null}else if(content(l).length){storeItems(remaining().flatMap(b=>b.items));assert(!G.haul);income(G.stock.slice())}else G.haul=null}
assert(G.cash>=0);if(e%50===0)assert(valid(JSON.parse(JSON.stringify(G))))
n++}
console.log({counts,tiers,n,wins,transfers,rounds,policies,issues,missing:allIDs.filter(k=>!kinds.has(k))})
assert.equal(issues.length,0);assert.equal(kinds.size,600)
for(let m=0;m<3;m++){
G=fresh(887,m);populate(G);let before=G.cash
let x=current();x.surveyed=true;assert(!payCover(x,0));assert.equal(before,G.cash)
let seen=new Set()
for(let j=0;j<31&&!G.end;j++){for(let l of G.lots)for(let t of content(l))if(tierOf(t)===7){assert(!seen.has(t.kind));seen.add(t.kind)};advance();assert(valid(JSON.parse(JSON.stringify(G))))}
assert.equal(G.end,m===1?'lost':'')}
G=fresh(182,1);populate(G);G.day=30;G.cash=goal+daily();advance();assert.equal(G.end,'won')
console.log('Day rollover, policy cutoff, unique ledger and modes OK')
`,require('assert'))
