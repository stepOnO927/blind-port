const patina=new Map()
function actual(it){
let m=itemModel(it.kind);return applyWear06(m,it)}
function applyWear06(m,it){let tier=it.hp<38?2:it.hp<69?1:0,variant=it.uid%4
m.traverse(o=>{
if(!o.isMesh)return
let old=o.material
if(!old.isMeshStandardMaterial||old.transparent||old===rubber||old===glass)return
let color=null
if(it.kind<19&&[ocean,orange,sage,navy,wine].includes(old)&&it.kind!==7&&it.kind!==3){
color=[null,0x924329,0x284c5e,0x70826a][variant]}
if(it.kind===3&&it.q===0&&old===gold)color=0xbc9b64
if(!color&&!tier)return
let k=old.uuid+'-'+color+'-'+tier
if(!patina.has(k)){
let a=old.clone();if(color)a.color.setHex(color)
if(tier){
a.roughness=Math.min(1,a.roughness+tier*.145);a.color.multiplyScalar(1-.084*tier)
a.onBeforeCompile=sh=>{
sh.vertexShader='varying vec3 partPos;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npartPos = position;')
sh.fragmentShader='varying vec3 partPos;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
vec3 wP = partPos * vec3(450.,520.,370.);
float dirt = fract(sin(dot(floor(wP),vec3(12.73,6.997,34.461)))*14312.135);
float scar = sin(wP.y*.79+wP.x*.195+wP.z*.23)+sin(wP.y*2.43+wP.z*.64+wP.x*.606);
diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.19,.093,.046),.24*step(.935,dirt));
diffuseColor.rgb += vec3(.083)*step(1.91,scar)*step(.4,dirt);
`)
}}
patina.set(k,a)}
o.material=patina.get(k)})
return m}
function duplicates(p,it,sy,sx,sz,z,w,zSpace){if(it.qty<2)return
let cols=Math.min(1+Math.floor(((w-.091)/2-sx*.5)/(sx+.017))*2,7)
let perRow=Math.min(cols,it.qty),rows=Math.ceil(it.qty/perRow)
if(rows*(sz+.013)>zSpace-.012)return
let x0=-(perRow-1)*.5*(sx+.017),z0=z-(rows-1)*.5*(sz+.013)
p.position.setX(x0);p.position.z=z0
for(let j=1;j<it.qty;j++){let q=p.clone();q.position.set(x0+(j%perRow)*(sx+.017),p.position.y,z0+Math.floor(j/perRow)*(sz+.013));benchItems.add(q);tray.push(q)}
return [perRow*(sx+.017)-.012,rows*(sz+.013)-.009]}
