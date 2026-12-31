function porcelain10(){
 let p=new T.Group(),china=mat(0xe6eeee,.03,.18),trim=mat(0xb3c9cf,.05,.28),seat=mat(0xffffff,0,.25)
 soft(p,china,0,.08,-.06,.306,.15,.46,.056)
 soft(p,china,0,.188,-.116,.282,.304,.324,.089)
 blob(p,china,0,.268,.046,.206,.161,.297)
 soft(p,china,0,.464,-.221,.386,.463,.201,.048)
 soft(p,seat,0,.711,-.221,.401,.042,.216,.02)
 cyl(p,nickel,0,.736,-.215,.035,.009)
 cyl(p,trim,0,.742,-.215,.028,.005)
 soft(p,trim,0,.389,.078,.401,.028,.544,.014)
 let rim=mesh(p,new T.TorusGeometry(.165,.026,12,56),seat,0,.418,.082)
 rim.rotation.x=Math.PI/2;rim.scale.y=1.41
 blob(p,trim,0,.41,.081,.13,.014,.195)
 blob(p,mat(0x7aa8b4,.38,.14),0,.419,.091,.10,.008,.139)
 for(let s of [-1,1]){cyl(p,nickel,.094*s,.412,-.116,.018,.053);cyl(p,brass,.115*s,.161,-.118,.01,.026)}
 return p}
goods.push(['陶瓷马桶','STANDARD · 低水箱',.755,58,3,porcelain10,'釉面厂标','背面',0,34])
sections[8].push(600);sectionIndex[600]=8
dimensions.push(itemModel(600).userData.dim)

