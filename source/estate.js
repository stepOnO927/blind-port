const rooms=['普通仓库','私人车库','奢侈品展厅','古董展厅','音乐收藏室','体育收藏室','珠宝保险库','私人博物馆','岬角旧庄园']
const rent=[0,3400,9300,22000,4800,5500,65000,149000,0]
const house=new T.Scene(),visitor=new T.PerspectiveCamera(62,1,.027,70),keys=new Set(),roomItems=group(house)
let estateOpen=false,rid=0,displayAt=0,look=0,tilt=-.132,mousing=null,lastROOM=0,selectedStand=0
const interior=group(house),houseLamp=new T.HemisphereLight(0xe4f7ff,0x474153,1.4),roomWall=mat(0x142f3a,.16,.56),plinth=mat(0x253644,.33,.34)
house.environment=env;house.environmentIntensity=1.05;house.background=new T.Color(0x0c1823);house.add(houseLamp);sun(house,0xffedce,2.56,4,6,5)
box(interior,roomWall,0,3,-10,20,6,.18);box(interior,roomWall,0,3,10,20,6,.18)
for(let s of sides){
box(interior,roomWall,s*10,3,0,.18,6,20)
for(let k=-3;k<=3;k++){
let x=k*2.92
box(interior,oak,x,3,9.839*s,.154,6,.154);box(interior,bronz,x+.08,3,s*9.745,.018,6,.019)
box(interior,wood,s*9.838,3,x,.161,6,.161);box(interior,headlight,s*9.735,3,x,.036,4.9,.054)
box(interior,plinth,x,.002,s*5,2.89,.061,9.97);box(interior,dark,0,5.78,x,20,.23,.22)
box(interior,headlight,x,5.641,s*4.73,.119,.075,8.974)
}}
box(interior,inkBlack,0,6,0,20,.123,20)
let roomLabel=sticker(interior,label('B P'),0,3.552,-9.686,8.17,1.3)
