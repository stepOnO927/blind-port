const fs=require('fs'),pw=require('playwright'),url=require('url'),path=require('path')
let game=fs.readFileSync('outputs/Blind-Port-07.html','utf8')
game=game.slice(0,game.indexOf("const patina=new Map()"))+`
const turn=group(studio);renderer.setPixelRatio(1);renderer.setSize(240,208,false);eye.aspect=240/208;eye.updateProjectionMatrix();eye.position.z=5.5;
window.drawSet=(a,end)=>Array.from({length:end-a},(_,k)=>{
let i=a+k;try{let m=itemModel(i);turn.clear();turn.add(m);turn.scale.setScalar(2.57/goods[i][2]);turn.rotation.set(i===71?.75:i>=252||i===244?.37:.231,category(i)===0?-.97:i===23?-.65:-.395,0);renderer.render(studio,eye);if(!m.userData.dim.every(x=>x>0&&isFinite(x)))throw Error('dimensions')
let t=canvas.toDataURL("image/webp",.89);if(t.length<460)console.log('check',i,t.length);m.traverse(o=>{if(o.geometry)o.geometry.dispose()});models.delete(i);return [t,m.userData.dim]}catch(e){console.error(i,e.stack);throw e}})
})();</script></body></html>`
fs.writeFileSync('work/atlas-temp.html',game)
;(async()=>{let b=await pw.chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader']});try{
let p=await b.newPage();p.on('pageerror',e=>console.log(e.stack));p.on("console",m=>{if(m.type()!='warning')console.log(m.text().slice(0,320))});await p.goto(url.pathToFileURL(path.resolve('work/atlas-temp.html')).href)
let ar=[];for(let i=0;i<600;i+=25){ar.push(...await p.evaluate(n=>window.drawSet(n,n+25),i));console.log(ar.length)}
fs.writeFileSync("work/dims.js","const dimensions="+JSON.stringify(ar.map(v=>v[1]))+";");fs.writeFileSync("work/thumbs.js",'const thumbnails='+JSON.stringify(ar.map(v=>v[0]))+';')
await p.setViewportSize({width:1100,height:955});for(let n=0;n<6;n++){await p.setContent('<body style="margin:0;background:#243642">'+ar.slice(n*100,n*100+100).map(v=>'<img width=110 src="'+v[0]+'">').join(''));await p.screenshot({path:'work/contact'+n+'.jpg',quality:91,fullPage:true})}
}finally{await b.close()}})()
