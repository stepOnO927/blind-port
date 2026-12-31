const fs = require('fs'), assert = require('node:assert/strict')
const read = name => fs.readFileSync(__dirname+'/'+name,'utf8')
const before=JSON.parse(read('previous06.json')),now=JSON.parse(read('update.json'))
const dims=JSON.parse(read('dims.js').replace(/^[^=]*=/,'').trim().replace(/;$/,''))
const thumbs=JSON.parse(read('thumbs.js').replace(/^[^=]*=/,'').trim().replace(/;$/,''))
assert.equal(before.length,350)
for(const rows of [now,dims,thumbs])assert.equal(rows.length,600)
const changed=new Set(JSON.parse(read("refit.js").match(/refurbished07=(\[.*?\])/)[1]))
assert.equal(changed.size,50)
for(let i=0;i<600;i++){
 const m=now[i]
 assert.equal(m.n,i)
 if(i<350)assert.equal(m.name,before[i].name)
 assert.ok(m.parts>0 && Number.isFinite(m.tris) && m.tris>0,m.name)
 if(changed.has(i)) assert.ok(m.tris!==before[i].tris||m.parts!==before[i].parts,m.name)
 assert.ok(m.ar.length===6 && m.ar.every(Number.isFinite),m.name)
 for(let k=0;k<3;k++){
   assert.ok(Number.isFinite(m.ar[k]) && m.ar[k+3]>m.ar[k],m.name)
   assert.ok(Number.isFinite(dims[i][k]) && dims[i][k]>0,m.name)
 }
 assert.ok(thumbs[i].startsWith('data:image/webp;base64,') && thumbs[i].length>450,m.name)
}
for(let rows of [now.map(m=>m.name),now.map(m=>[...m.ar,m.tris,m.parts].join(',')),thumbs])assert.equal(new Set(rows).size,600)
for(const key of ['parts','tris'])console.log(key,...[before,now].map(rows=>rows.reduce((s,m)=>s+m[key],0)))
console.log('600 models passed metadata, bounds and thumbnail checks, 250 additions, 50 geometry changes verified')

