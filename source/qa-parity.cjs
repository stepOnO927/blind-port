const qaPage = require('./qa-page.cjs')
// Compare the original and current game engines in isolated pages. Never ship these hooks.
const fs=require('node:fs'),assert=require('node:assert/strict'),{chromium}=require('playwright')
async function catalog(browser,file){
 const src=fs.readFileSync(file,'utf8'),cut=src.lastIndexOf('})()</script>')
 assert(cut>0)
 const html=src.slice(0,cut)+ 'window.inspectCatalog=('+probe.toString()+');'+src.slice(cut)
 let p=await qaPage(browser,{width:960,height:600}),errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 try{
  await p.route('**/*',r=>r.fulfill({contentType:'text/html',body:html}))
  await p.goto('http://localhost/atlas',{timeout:90000})
  let data=await p.evaluate(()=>window.inspectCatalog());assert.deepEqual(errors,[])
  return data
 }finally{await p.close()}
}
function probe(){
 let list=[]
 const ids=goods.length===351?[350]:[...refurbished07,...Array.from({length:250},(_,i)=>350+i),...(goods.length===601?[600]:[])]
 for(const kind of ids){
  const it={kind,uid:203,q:1,hp:100,qty:1},m=inspectorMesh(it)
  m.updateMatrixWorld(true)
  let meshes=[],vcount=0,layout=0
  m.traverse(o=>{
   if(!o.isMesh)return
   const geo=o.geometry,xyz=geo.attributes.position
   vcount+=xyz.count
   for(let x of xyz.array){if(!Number.isFinite(x))throw Error('Bad vertex at '+kind);layout=(Math.imul(layout,31)+Math.round(x*1000000))|0}
   meshes.push([xyz.count,geo.index?.count||0,o.matrixWorld.elements.map(x=>Math.round(x*10000)),o.material.color?.getHex()])
  })
  const g=goods[kind]
  list.push([g[0],g[1],g[2],g[3],g[8],g[9],category(kind),vcount,layout,meshes,thumbnails[kind]?.length])
  models.delete(kind)
 }
 return list
}
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader','--no-first-run']})
 try{
  const original=await catalog(browser,process.env.V07),toilet=await catalog(browser,process.env.V10),merged=await catalog(browser,'outputs/Blind-Port-11.html')
  assert.equal(original.length,300);assert.equal(merged.length,301)
  const diff=original.map((x,i)=>x.map((entry,k)=>JSON.stringify(entry)===JSON.stringify(merged[i][k])?null:[i,x[0],k]).filter(Boolean)).flat()
  assert.deepEqual(diff.slice(0,8),[])
  assert(original.every(x=>x[7]>0&&x[9].length>0&&x[10]>0))
  assert.deepEqual(merged.at(-1).slice(0,10),toilet[0].slice(0,10))
  console.log('PASS 250 new + 50 refits vs 0.7, toilet vs 1.0 (metadata, vertex layout, transforms and colors)')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
