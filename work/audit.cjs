const fs=require('fs'),pw=require('playwright'),url=require('url'),path=require('path')
let game=fs.readFileSync('outputs/Blind-Port-07.html','utf8')
game=game.slice(0,game.indexOf("const patina=new Map()"))+`
window.stats=(n)=>{let o=goods[n][5](),b=new T.Box3().setFromObject(o,true),ar=[...b.min.toArray(),...b.max.toArray()].map(x=>+x.toFixed(3)),tris=0,parts=0
o.traverse(c=>{if(c.isMesh){parts++;tris+=(c.geometry.index?.count||c.geometry.attributes.position.count)/3}})
return {n,name:goods[n][0],ar,parts,tris,added:o.userData.added}}
})();</script></body></html>`
fs.writeFileSync('work/raw.html',game)
;(async()=>{let b=await pw.chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader']});try{
let p=await b.newPage();p.on('pageerror',e=>console.log(e.stack));await p.goto(url.pathToFileURL(path.resolve('work/raw.html')).href)
let s=await p.evaluate(()=>Array.from({length:600},(_,i)=>window.stats(i)));fs.writeFileSync('work/'+(process.argv[2]||'base')+'.json',JSON.stringify(s));console.log(s.length,s.reduce((k,a)=>k+a.parts,0),s.reduce((k,a)=>k+a.tris,0))
}finally{await b.close()}})()
