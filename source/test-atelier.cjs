const qaPage = require('./qa-page.cjs')
// Test hooks are injected into an in-memory copy only.
const fs=require('node:fs'),path=require('node:path'),{chromium}=require('playwright'),assert=require('node:assert/strict')
const file=path.resolve('outputs/Blind-Port-11.html')
let html=fs.readFileSync(file,'utf8')
let cut=html.lastIndexOf('})()</script>')
assert(cut>0)
html=html.slice(0,cut)+`
window.runStudioAudit=()=>{
 let ids=allIDs,jointsTested=0,gemCount=0,tested=0,seen=new Set(),tickers=0
 for(let id of allIDs){let matches=matching06(id)
 if(!matches.includes(id)||!matches.some(j=>j!==id&&category(j)===category(id)))throw Error('Pair menu '+id)}
 for(let kind of ids){
  let it={kind,uid:203,q:1,hp:100,qty:1}
  let m=inspectorMesh(it),scan=()=>new T.Box3().setFromObject(m,true).getSize(V()).toArray(),d=scan()
  if(!d.every(x=>Number.isFinite(x)&&x>0)||Math.abs(Math.max(...d)-goods[kind][2])>.00001)throw Error('Bounds '+kind+' '+JSON.stringify([d,goods[kind][2]]))
  if(!dimensions[kind].every((x,k)=>Math.abs(d[k]-x)<.002))throw Error('Stale atlas '+kind)
  let n=0
  m.traverse(c=>{
   if(!c.isMesh)return
   let a=c.geometry.attributes
   if(c.material.vertexColors){
    if(!a.color||a.color.count!==a.position.count||!a.color.array.some(x=>x>.1))throw Error('Color lost '+kind)
    gemCount++
   }
   if(!a.position.array.every(Number.isFinite)||!a.normal.array.every(Number.isFinite))throw Error('Invalid vertex '+kind)
   n+=a.position.count
  })
  seen.add([...d,n].join('/'))
  let states=joints.slice()
  if(cars.has(kind)&&!states.length)throw Error('No hinge '+kind)
  if(kind===113&&!['发动机舱','前备箱'].every(s=>states.some(x=>x.userData.joint.name===s)))throw Error('Mid engine')
  for(let j of states){let u=j.userData.joint;if(!j.children.length)throw Error('Empty hinge '+kind)
   j.rotation[u.axis]=u.angle;j.userData.open=true;jointsTested++
  }
  if(!scan().every(Number.isFinite))throw Error('Pivot '+kind)
  if(states.length){inspectorMesh(it);if(joints.some(j=>j.userData.open||j.rotation[j.userData.joint.axis]!==0))throw Error('Leaked open state '+kind)}
  if(timepieces06.includes(kind)&&kind!==192){
   const hands=moving06.filter(([o])=>o.userData.spin06)
   if(hands.length<3)throw Error('Missing hands '+kind)
   animateModel(1400)
   if(hands.some(([o,angle])=>!Number.isFinite(o.rotation.z)||angle===o.rotation.z))throw Error('Frozen hands '+kind)
   tickers++
  }
  tested++;models.delete(kind)
 }
 return {tested,jointsTested,gemCount,unique:seen.size,tickers}
}
`+html.slice(cut)
;(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader']})
try{
 const p=await qaPage(b),errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.route('**/*',r=>r.fulfill({contentType:'text/html',body:html}))
 await p.goto('http://localhost/test')
 let a=await p.evaluate(()=>window.runStudioAudit())
 console.log(a)
 assert.equal(a.tested,601);assert.equal(a.unique,601);assert.equal(a.tickers,9);assert(a.gemCount>0);assert.deepEqual(errors,[])
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
