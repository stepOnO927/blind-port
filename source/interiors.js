// Room trim sits outside the editable 19 m square.
const interiors=[]
const galleryNames=['BONDED STORE','MOTOR CLUB','MAISON','CABINET','SOUND STAGE','HALL OF FAME','VAULT','GALLERIA','CAPE HOUSE']
const roomColors=[0x326574,0xdb5226,0xce9969,0xb48452,0x8554cd,0x6caa59,0x50788a,0xefe0c9,0xc9a277]
let decorMade=-1
function furnish(r){
if(decorMade===r)return
decorMade=r
for(let group of interiors)if(group)group.visible=false
if(interiors[r]){interiors[r].visible=true;return}
let scene=new T.Group(),accent=mat(roomColors[r],.36,.34),trim=r===0||r===1||r===6?steel:bronz
let base=r===2||r===7?ivory:r===3?oak:plinth
let floor=mat([0x3e4a4a,0x494c53,0x988270,0x604530,0x272132,0x285139,0x2c3542,0xa39482,0x694c3c][r],.185,r===0?.74:.36)
for(let x=-9;x<=9;x+=2)for(let z=-9;z<=9;z+=2)box(scene,floor,x,.029,z,1.989,.011,1.989)
for(let t of sides){
for(let h of [.36,4.82,5.24]){
box(scene,trim,0,h,t*9.636,19.33,.044,.054);box(scene,trim,t*9.636,h,0,.054,.044,19.33)}
for(let j=0;j<6;j++){
let x=j*2.92-7.3
box(scene,base,x,.181,9.784*t,2.68,.322,.107)
box(scene,base,t*9.786,.181,x,.107,.322,2.68)
if([0,1].includes(r)){
for(let y of [1.62,3.61])for(let s of sides)beam(scene,trim,V(t*9.695,y-.952,x-1.266),V(t*9.695,y+.952,x+1.266),.034)
for(let b=0;b<5;b++)box(scene,r?accent:yellow,x+b*.371-.74,.539,t*9.666,.154,.261,.051).rotation.z=.456
}else if(r===4){
for(let k=0;k<13;k++)box(scene,k%3===0?accent:inkBlack,9.733*t,2.29,x+.17*(k-6),.089,1.41+2.19*Math.abs(Math.sin(j+k*1.41)),.125)
}else if(r===5){
let tp=sticker(scene,label(String(j+1+(t>0?6:0)).padStart(2,'0'),'#edf3d2','Arial',117,900,280),t*9.649,3.946,x,1.41,.746,-t*PI/2)
box(scene,accent,9.727*t,2.247,x,.056,3.313,1.82)
}else if(r===6){for(let k=0;k<5;k++){box(scene,steel,t*9.717,1.09+.675*k,x,.141,.65,2.44);cyl(scene,bronz,t*9.617,1.09+.675*k,x,.083,.105,'x')}}
else{for(let s of sides)box(scene,trim,9.681*t,2.63,x+1.261*s,.042,4.267,.041)
for(let y of [.512,4.75])box(scene,trim,9.681*t,y,x,.042,.041,2.556)}
}
for(let x of [-7,-3.5,0,3.5,7]){
let z=t*6.73;cyl(scene,inkBlack,x,5.617,z,.128,.326);cyl(scene,cream,x,5.427,z,.111,.051)
}
box(scene,accent,t*9.287,.036,0,.043,.002,18.62)
box(scene,accent,0,.036,t*9.287,18.62,.002,.043)
}
sticker(scene,label(galleryNames[r],'#ffdc9e','Georgia',84,600,1200),0,2.44,-9.655,5.872,.616)
for(let t of sides){box(scene,accent,t*3.911,2.44,-9.649,1.472,.032,.031);box(scene,accent,t*4.858,2.438,-9.633,.154,.154,.06).rotation.z=Math.PI*.25}
let merged=compact(scene);interior.add(merged);interiors[r]=merged}

