const fs=require('fs'),pw=require('playwright'),url=require('url'),path=require('path')
let game=fs.readFileSync('outputs/Blind-Port-07.html','utf8')
game=game.slice(0,game.indexOf('const patina=new Map()'))+`
const turn=group(studio);renderer.setPixelRatio(1);renderer.setSize(400,290,false);eye.aspect=400/290;eye.updateProjectionMatrix();eye.position.z=5.5
studio.background=new T.Color(0x32444e)
window.drawSet=(ids,yaw,alt)=>ids.map(i=>{
let m=itemModel(i);turn.clear();turn.add(m);turn.scale.setScalar((cars.has(i)?3.15:2.47)/goods[i][2]);turn.rotation.set(alt,yaw,0);renderer.render(studio,eye);let t=canvas.toDataURL("image/webp",.94);models.delete(i);return [t,i,goods[i][0]]})
})();</script></body></html>`
fs.writeFileSync('work/render-temp.html',game)
;(async()=>{let b=await pw.chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader']})
try{let p=await b.newPage();p.on('pageerror',e=>console.log(e.stack.slice(0,440)));p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,290))});await p.goto(url.pathToFileURL(path.resolve('work/render-temp.html')).href)
let [name,ids,yaw,alt]=process.argv.slice(2),list=ids.split(',').map(Number)
let ar=await p.evaluate(args=>window.drawSet(...args),[list,+yaw,+alt])
await p.setViewportSize({width:1200,height:290*Math.ceil(list.length/3)})
await p.setContent('<body style="margin:0;background:#202c33;display:flex;flex-wrap:wrap;">'+ar.map(([src,i,n])=>'<div style="position:relative"><img width=400 src="'+src+'"><span style="position:absolute;bottom:4px;left:12px;color:white">'+i+' · '+n+'</span></div>').join(''));await p.screenshot({path:'work/'+name+'.jpg',quality:94,fullPage:true})
}finally{await b.close()}})()
