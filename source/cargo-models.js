// Local geometry components for the dock inventory. Every component is meshes, not a billboard.
const palette07={w:oak,k:trim06,g:aurum06,s:rim06,r:finish06(0xaf2a25,.24,.32),b:finish06(0x284563,.36,.32),p:ivory,e:linen,o:finish06(0xec8423,.32,.3),t:finish06(0x12756d,.31,.31),v:parfumGlass06}
function cargo07(id){
const parts=manifests07[id-350],p=base(),n=loop06,du=twice06,rad=PI/180
const B=(m,x,y,z,a,b,c,r=1)=>soft(p,m,x,y,z,a,b,c,r),E=(m,...a)=>blob(p,m,...a)
const C=(m,x,y,z,r,l,end=r,N=32,ax='y')=>cyl(p,m,x,y,z,r,l,ax,N,end)
const X=(...a)=>C(...a.slice(0,6),a[6]??a[4],32,'x'),Z=(...a)=>C(...a.slice(0,6),a[6]??a[4],40,'z')
const R=(...a)=>ring(p,...a,'y'),O=(...a)=>ring(p,...a),P=(m,a,b,r)=>pipe(p,m,a,b,r)
const K=trim06,G=aurum06,S=rim06,W=oak,I=ivory,thin=(m,...a)=>box(p,m,...a)
let line=(N,len,fn)=>n(N,i=>fn(len*((i+.5)/N-.5),i)),around=(N,r,fn)=>n(N,(k,t)=>fn(Math.sin(t)*r,Math.cos(t)*r,k,t))
let pair=f=>du(u=>du(v=>f(u,v))),bolt=(x,y,z)=>{Z(S,x,y,z,1.04,1.08);thin(K,x,y,z+.62,1.28,.21,.16)}
function surface07(m,x,y,a,b){B(m,x,y,0,a,4,b);pair((s,t)=>C(S,x+s*(a/2-3),y+2,t*(b/2-3),.8,.42))}
function frame07(m,a,b,c){
pair((s,t)=>P(m,[s*a/2,-c/2,t*b/2],[s*a/2,c/2,t*b/2],1.57))
du(s=>rack07(m,0,s*c/2,a,b))}
function rack07(m,x,y,a,b){du(s=>{B(m,x,y,s*b/2,a+2,3,3);B(m,x+s*a/2,y,0,3,3,b)})}
function feet07(m,a,y,b,c){pair((s,t)=>{B(m,a*s/2,y,b*t/2,4,c,4);C(K,a*s/2,y-c/2,b*t/2,2.18,1.4)})}
function bench07(m,a,b,c,y=0){surface07(m,0,y+b/2,a,c);feet07(m,a-8,y,c-8,b);rack07(m,0,y+b/2-4,a-8,c-8)}
function pad07(m,x,y,z,a,b,c){B(m,x,y,z,a,b,c,Math.min(a,b,c)*.37)
let upright=b>c
du(s=>{let q=upright?z+c/2:y+b/2
for(let j=0;j<2;j++){
let u=1-(j+1)*.116
if(upright)P(m,[-a*.39,y+s*b*.39,q],[a*.39,y+s*b*.39,q],.46)
else P(m,[x-a*.39,q,s*c*.37],[x+a*.39,q,s*c*.37],.38)}})}
function cabinet(m,a,b,c,d,e){
B(m,0,0,0,a,b,c,2)
let l=(a-4)/d,h=(b-4)/e
line(d,a-4,x=>line(e,b-4,y=>{B(m,x,y,c/2,l-1,h-1,3)
B(G,x,y,c/2+2,l*.45,Math.min(4,h*.53),1.4)
B(K,x,y,c/2+3,l*.28,1,1)}))
feet07(K,a-10,-b/2-2,c-9,4)}
function lens(m,x,y,z,r){Z(K,x,y,z,r,6);O(S,x,y,z+3,r*.9,.79);Z(m,x,y,z+3.4,r*.81,1.1);E(glazing06,x,y,z+4,r*.72,r*.72,2);E(I,x-r*.35,y+r*.34,z+6,r*.115,r*.069,.22)}
function bars(m,x,y,z,a,b,c){line(c,b,h=>thin(m,x,y+h,z,a,Math.min(1.4,b/c*.49),1))}
function screen07(m,x,y,z,a,b){B(K,x,y,z,a+2,b+2,2.8);B(m,x,y,z+1.46,a,b,1.8)
line(5,a*.81,(u,i)=>thin(i===1?lamp06:S,x+u,y-b*.17,z+2.49,a*.11,b*(.08+.09*(i%3)),.41))
thin(I,x,y+b*.201,z+2.48,a*.66,.61,.42)}
function fan07(m,N,r,y=0,z=0,u=false){n(N,(k,a)=>{
let q=group(p,0,y,z)
if(u)q.rotation.y=a;else q.rotation.z=a
soft(q,m,r*.52,0,0,r*.96,r*(u?.07:.23),r*(u?.23:.06),1.36).rotation.x=.18})
if(u)C(S,0,y,z,r*.18,7);else Z(S,0,y,z,r*.18,8)}
function flowers(m,N,l,d,y){n(N,(j,a)=>{let h=group(p,0,y,0);h.rotation.y=a
let o=blob(h,m,l*.39,0,0,l*.63,d*.46,d*.67);o.rotation.z=.32});C(G,0,y,0,d*.57,8)}
function leaf07(m,x,y,z,l){n(9,(k,t)=>{let g=group(p,x,y,z);g.rotation.y=t;blob(g,k%3?m:jade,l*.39,l*.42,0,l*.18,l*(.55+.1*(k%3)),l*.27).rotation.z=-.34-k*.073})}
function box07(m,a,b,c,y=0){B(m,0,y,0,a,b,c,2.4)
pair((s,t)=>bolt(s*(a*.5-3),y+t*(b*.5-3),c*.5))
feet07(K,a-9,y-b/2-1,c-8,2);du(s=>line(7,c*.48,z=>thin(K,s*a*.5,y,z,.51,b*.49,1.26)))}
function knob(m,x,y,z,r=3){Z(K,x,y,z,r+.47,2);Z(m,x,y,z+1.63,r,3);thin(I,x+.28*r,y+.47*r,z+3.25,.63,r*.66,.53)}
function gauge(m,x,y,z,r){Z(K,x,y,z,r*1.09,5);Z(m,x,y,z+3,r,2);O(G,x,y,z+4,r,.92)
around(24,r*.82,(u,v,k,t)=>thin(k%3?S:G,x+u,y+v,z+4.3,.63,k%3?r*.092:r*.179,.36).rotation.z=-t)
P(brake06,[x,y,z+5],[x-r*.42,y+r*.48,z+5],.82);Z(G,x,y,z+5,1.84,1)}
function keys07(m,a,b,y,z,w){line(a,a*w,(x,i)=>line(b,b*w,(v,j)=>B(i===a-1&&!j?brake06:m,x,y+j*w,z,w*.87,w*.79,3,.7)))}
function keysTop(m,a,b,x,y,z,w){line(a,a*w,(h,i)=>line(b,b*w,(v,j)=>B((i+j)%7?m:brake06,x+h,y,z+v,w*.86,3,w*.86,.74)))}
function strings07(m,N,l,w,t){
if(t===2){Z(m,0,0,0,w,12);Z(linen,0,0,6,w*.95,1);O(G,0,0,7,w-.5,.88)
around(18,w-.8,(x,y)=>bolt(x,y,7))}
else if(t===4)B(m,0,0,0,2*w,w*1.79,11,6)
else{
E(m,0,-w*.24,0,w,w*.92,7)
E(m,0,w*.49,0,w*(t===3?.57:.75),w*.77,6)
if(t===5||t===1)du(s=>E(m,s*w*.576,w*.81,0,w*.26,w*.88,4.5).rotation.z=-s*.28)
}
B(W,0,l*.53,-.24,9,l,6);B(K,0,l*.55,4.3,9,l*.83,2)
if(t!==5)B(m,0,l+3,0,13,17,8,2)
if(t===0||t===3){Z(K,0,4,6.7,5,2);O(G,0,4,8,5,.5)}
else{for(let y of [-4,5])B(t===1?S:W,0,y,7,14,3,2)}
B(W,0,-w*.62,7,18,4,4)
line(17,l*.687,y=>thin(S,0,l*.53+y,5.56,9,.31,.55))
line(N,7,(x,k)=>{P(S,[x,-w*.65,9],[x,l,7],.178);let s=k%2?1:-1;X(G,s*7,l-2+3*Math.floor(k/2),0,1.43,7)})
if(t===5||t===1)for(let j=0;j<3;j++)knob(G,w*.5,j*4-6,6,1.51)}
function pipes07(m,N,l,w){line(N,w,(x,i)=>{let a=l*(1-i*.64/N);C(m,x,a/2,0,w/N*.474,a);C(K,x,a,0,w/N*.37,.57);C(G,x,a-2,0,w/N*.492,1.16)})
for(let h of [5,14])X(W,0,h,w/N*.412,1.36,w)}
function hull07(m,l,w,h,x=0){
let q=group(p,x,0,0)
skinMesh(q,m,30,28,(u,v)=>{let a=u*TAU,z=(v-.5)*l,k=.063+.937*Math.pow(Math.max(0,Math.sin(v*PI)),.57)
return [w*.5*k*Math.sin(a),h*.5*k*Math.cos(a)+h*.16*(1-k),z]})
for(let s of sides)curve06(q,I,26,t=>[w*.48*s*(.063+.937*Math.sin(PI*t)**.57),h*.153,l*(t-.5)],.69)
}
function gem07(m,x,y,z,r){Z(G,x,y,z,r*1.09,3);O(G,x,y,z+2,r,.81);facet06(p,m===palette07.r?3:m===palette07.b?2:m===palette07.t?1:0,'round',x,y,z+3,r,r,r*.64)}
const parts07={
 triangle:(m,x,y,z)=>{C(m,x,y,z,32,4,32,3,'z');C(I,x,y,z+2,24,2,24,3,'z');B(K,x,y+3,z+4,3,14,1);Z(K,x,y-6,z+4,2,1)},
 floor:surface07,frame:frame07,rack:rack07,legs:feet07,feet:feet07,bench:bench07,cab:cabinet,pad:pad07,unit:box07,display:screen07,vents:bars,gauge,lens,strings:strings07,pipes:pipes07,keys:keys07,pads:keysTop,blades:fan07,hull:hull07,gem:gem07,bloom:flowers,
 B:(m,x,y,z,a,b,c,u=0,v=0,t=0,r=1.6)=>B(m,x,y,z,a,b,c,r).rotation.set(u*rad,v*rad,t*rad),C,X,Z,O,R,E,
 P:(m,x,y,z,a,b,c,r)=>P(m,[x,y,z],[a,b,c],r),
 twin:(m,x,y,z,a,b,c)=>du(s=>B(m,s*x,y,z,a,b,c,1.71)),
 wheels:(m,a,y,b,r)=>pair((s,t)=>{X(m,s*a/2,y,t*b/2,r,r*.61);X(S,s*(a/2+r*.34),y,t*b/2,r*.58,r*.14);X(K,s*(a/2+r*.4),y,t*b/2,r*.26,r*.2)}),
 cross:(m,a,b,c)=>pair((s,t)=>P(m,[s*a/2,-b/2,t*c/2],[s*a/2,b/2,-t*c/2],2.22)),
 slats:(m,x,y,a,b,N,h=4,z=0)=>line(N,a,k=>B(m,x+k,y,z,a/N*.792,h,b)),
 ladder:(m,N,a,b,c)=>n(N,i=>{let v=1-i,h=49+v*b;B(m,0,13+v*b,-v*c,a,4,c);du(s=>B(m,s*(a/2-4),13+v*b-h/2,-v*c,5,h,6))}),
 plant:(m,x,y,z,l)=>{C(m,x,y+l*.36,z,l*.45,l*.71,l*.61);R(m,x,y+l*.69,z,l*.6,1.5);leaf07(jade,x,y+l*.75,z,l*.89)},
 records:(m,x,y,z,a,b)=>line(29,a,(u,i)=>{let h=b*(.9+.1*Math.cos(i));B([K,m,S,linen,garnet,jade][i%6],x+u,y-(b-h)/2,z,a/31,h,11,.21);thin(I,x+u,y+h*.18,z+5.7,1,h*.21,.22)}),
 foot:(m,y,end,r,w)=>{C(m,0,y,0,r,5,r*.94);R(S,0,y-2,0,r*.922,1);C(m,0,(y+end)/2,0,w,end-y);C(S,0,y+5,0,w*1.4,6)},
 arms:(m,a,y,b)=>du(s=>{B(m,s*a/2,y,0,6,5,b);du(t=>C(S,s*a/2,y/2,t*b*.4,1.7,y))}),
 star:(m,N,y,r)=>around(N,r,(x,z)=>{P(m,[0,y+4,0],[x,y,z],2.4);E(K,x,y-3,z,3.6,3.7,3.6)}),
 basket:(m,a,b,h)=>{surface07(m,0,-h/2,a,b);rack07(m,0,h/2,a,b);du(s=>{line(12,a,x=>C(m,x,0,s*b/2,1,h));line(6,b,z=>C(m,s*a/2,0,z,1,h))})},
 rocker:(m,a,y,b)=>du(s=>curve06(p,m,26,t=>[(t-.5)*a*1.3,y+42*(t-.5)**2,s*b/2],3)),
 roof:(m,a,b,y,h)=>du(s=>B(m,s*a*.25,y+h*.46,0,a*.61,3,b+4).rotation.z=-s*Math.atan2(h,a*.5)),
 tiles:(m,N,y,r)=>du(s=>line(N,64,(x,i)=>{B(m,x,y,s*r,3,4,3);B(m,s*r,y,x,3,4,3)})),
 ladderbar:(m,x,y,z,a,b,N)=>line(N,b,u=>X(m,x,y+u,z,1.36,a)),
 bands:(m,x,y,z,r,h,N)=>line(N,h*2,v=>R(m,x,y+v,z,r,N>6?.51:1.76)),
 tripod:(m,y,h,r)=>{C(m,0,(y+h)*.5,0,2.54,h-y);around(3,r,(x,z)=>{P(m,[x,y,z],[0,y+(h-y)*.756,0],2.26);E(K,x,y,z,3,2,3)});C(K,0,h,0,6,4)},
 bowl:(m,x,y,z,r)=>{let q=lathe(p,m,[[.01,0],[r*.53,0],[r*.71,r*.093],[r*.91,.32*r],[r,r*.5],[r-1.8,r*.49],[r*.77,r*.21],[.01,2]],x,y,z);q.material.side=T.DoubleSide;R(m,x,y+r*.5,z,r,.91)},
 fan:(m,N,r)=>fan07(m,N,r,0,0,true),
 fins:(m,N,a,b,c,y=0)=>line(N,a,x=>B(m,x,y,0,a/N*.53,b,c)),
 controls:(m,x,y,z,N,d)=>line(N,N*d,u=>knob(m,x+u,y,z,Math.min(4,d*.31))),
 rollers:(m,N,w,l)=>line(N,l,z=>X(m,0,5,z,.462*l/N,w)),
 trays:(m,N,w,d)=>line(N,w,x=>B(m,x,6,0,w/N-2,8,d,3)),
 tubes:(m,N,y,z,w)=>line(N,w,x=>{C(m,x,y,z,w/N*.31,19);E(parfumGlass06,x,y+9,z,w/N*.31,6,w/N*.31);C(K,x,y-9,z,w/N*.36,5)}),
 horn:(m,x,y,z,r)=>{Z(m,x,y,z,r*.35,22,r);Z(K,x,y,z+11,r*.93,1);O(m,x,y,z+11,r,2);Z(m,x,y,z+13,r*.2,5)},
 trayslot:(m,N,U,z)=>line(N,N*10,y=>line(U,U===1?36:79,x=>{B(m,x,y,z,U===1?34:11,9,3);thin(K,x,y,z+1.64,U===1?26:8,1.63,1);Z(jade,x+3,y+3,z+2,.65,1)})),
 dots:(m,x,y,z,N,d)=>line(N,N*d,v=>Z(m,x,y+v,z,1.57,2)),
 wind:(m,w,l,N,r,x=0)=>{C(m,x,0,0,w,l);C(m,x,-l*.48,0,r,l*.184,w);C(K,x,l*.5,0,w*.78,9);line(N,l*.814,(v,i)=>{R(S,x,v,0,w,.61);Z(i%2?I:S,x+(i%3-1)*2,v,w,1.6,2)})},
 piano:(m,x,y,z,N)=>line(N,4*N,(u,i)=>{B(m,x+u,y,z,3.78,4,21);if(i%7!==2&&i%7!==6)B(K,x+u+2,y+3,z-4,2.3,3,13)}),
 bars:(m,N,w,l)=>line(N,w,(x,i)=>{let d=l*(1-x/w*.6);B(m,x,0,0,w/N*.89,7,d);du(s=>C(S,x,3.5,d*s*.34,.8,1))}),
 drum:(m,r,h,r2,y=0,x=0)=>{C(m,x,y,0,r,h,r2);C(linen,x,y+h/2,0,r2,2);du(s=>R(S,x,y+s*h*.47,0,s>0?r2:r,1.42));around(10,1,(u,v)=>P(G,[x+u*r,y-h*.48,v*r],[x+u*r2,y+h*.48,v*r2],.84))},
 rays:(m,N,r,w,y=0)=>around(N,r,(x,v,i,t)=>{let z=id===569?7:id===526?1:id===535?5:id===470?6:3;if(id===526)gem07(m,x,y+v,z,w);else B(m,x,y+v,z,w*1.61,w*2.31,w*1.75,1).rotation.z=-t}),
 reels:(m,N,y,z,r)=>line(N,r*N*2.2,x=>{Z(m,x,y,z,r,6);O(K,x,y,z+3,r-2,1);around(5,r*.52,(u,v)=>Z(K,x+u,y+v,z+3,r*.216,1));Z(G,x,y,z+3,r*.13,3)}),
 knobs:(m,N,x,y,z,d)=>line(N,d*N,u=>{C(m,x+u,y,z,3,5);C(K,x+u,y+3,z,1,1)}),
 panels:(m,N,h,z)=>line(N,114,x=>{B(m,x,0,z,17,h,3);du(s=>line(8,62,(v,j)=>knob(j%3?S:garnet,x+s*4,v,z+2,2.33)))}),
 wires:(m,N,z)=>n(N,i=>{let x=14*(i-N/2);curve06(p,i%2?m:K,22,t=>[x+26*t,13-54*t*(1-t)-19*t,z+12*Math.sin(t*PI)],1.04)}),
 seats:(m,N,w,d)=>line(N,d,z=>B(m,0,9,z,w,3,9)),
 float:(m,w,l)=>du(s=>E(m,w*s,0,0,w*.39,w*.39,l*.5)),
 rails:(m,N,y,l)=>line(N,l,z=>X(m,0,y-3,z,2,16)),
 ribs:(m,N,w,l)=>line(N,l,v=>curve06(p,m,14,t=>[w*.5*(1-(v/l)**2*3.36)*Math.cos(PI*t),14-24*Math.sin(PI*t),v],1.21)),
 coil:(m,x,y,z,r,l)=>curve06(p,m,210,t=>[x+(t-.5)*l,y+r*Math.sin(t*TAU*14),z+r*Math.cos(t*TAU*14)],l*.034),
 knots:(m,N,z)=>line(3,66,x=>line(N/3,56,y=>curve06(p,m,34,t=>[x+8*Math.sin(t*TAU),y+8*Math.sin(t*TAU*2),z+Math.cos(t*TAU)],1.44))),
 score:(m,x,y,z)=>du(s=>titlePlate(p,s<0?'12':'09',x+s*19,y,z,28,21)),
 cans:(m,N,y,w)=>line(N,w,(x,i)=>{let r=.427*w/N;C(m,x,y,0,r,23);C(S,x,y+12,0,r,3);Z(G,x,y,r,r*.44,1)}),
 crown:(m,N,r,h,y=0)=>{around(N,r,(x,z,k)=>{let l=h*(k%2?.83:1);C(G,x,y+l/2,z,3,l,.7);E(m,x,y+l,z,3,4,3)});R(G,0,y+h*.58,0,r,1)},
 grapes:(m,N,r)=>n(N,i=>line(N-i,(N-i)*r*1.75,x=>E(m,x,11-i*r*1.48,0,r,r,r))),
 shell:(m,N,l)=>n(N,k=>{let t=-1.12+2.24*k/(N-1);E(m,l*.736*Math.sin(t),l*.736*Math.cos(t),0,6,l*.836,5).rotation.z=-t}),
 leaves:(m,N,l)=>leaf07(m,0,-11,0,l),
 wings:(m,N,w)=>du(s=>n(N,i=>E(m,s*(11+i*3),-16+i*5,1,15,w*.31,3).rotation.z=s*.28)),
 crystals:(m,N,r)=>around(N,r,(x,y,i)=>Z(m,x,y*1.29,7,8,12+i%5*3,.3)),
 fossil:(m,N,h)=>line(N,h,y=>E(m,0,y,8,18-y*y*.014,3,5)),
 spiral:(m,r,z)=>curve06(p,m,96,t=>[t*r*Math.sin(17*t),t*r*Math.cos(17*t),z],3.21),
 neon:(m,x,y,z)=>{titlePlate(p,'OPEN',x,y,z,71,23,'#ff5347');du(s=>X(m,x,y+s*19,z,1,76))}
}
for(let section of parts.slice(5)){
 let [op,mat,...args]=section.split(',')
 if(op==='records'){args.unshift(mat);mat='w'}
 if(!parts07[op]||!palette07[mat])throw Error(id+' '+section)
 parts07[op](palette07[mat],...args.map(Number))
}
return p}

