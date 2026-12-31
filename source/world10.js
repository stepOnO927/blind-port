// Blind Port 1.0 — manifests, persistent traders and linked salvage.
const contests={classic:'公开竞拍',arc:'破产清算',peek:'开门 15 秒',bulk:'整柜批发',blind:'全盲拍',sealed:'暗标拍',dutch:'荷兰式降价',sea:'海难打捞',buck:'$1 起拍',club:'超级富豪'}
const dealers=[
 ['京都古董商','认落款，怕受潮。只追有来历的老东西。',84000,224],
 ['百货批发商','看上整批货就抢先跳价，靠走量养活仓库。',127000,9],
 ['二手车行','擅长看车况。缺件的车，他有自己的修理厂。',156000,110],
 ['英国藏家','喜欢成套陈设和油画。愿为最后一件多花一笔。',310000,234],
 ['神秘委托人','平时出手谨慎，盯上稀有目标就很难劝退。',780000,196],
 ['俄罗斯富豪','爱赛车，输不起。别人抬价，他会追到下一场。',980000,117],
 ['美国视频博主','只要现场揭布、有奇观，流量就是回报。',67000,113],
 ['破产暴发户','举牌很凶，现金很薄。手头紧时会抛售库存。',9700,70],
 ['数码回收商','收相机和服务器，受潮就撤。',46000,167],
 ['体育经纪人','专收签名和奖牌，偏爱有人证的旧物。',91000,281],
 ['独立唱片商','在找失散的母带，会收同一批次的配件。',73000,260],
 ['庄园管家','收家具与瓷器，优先考虑成套布置。',58000,161]]
profiles[5][1]=0;profiles[3][1]=1
const routes=[
 ['最后一圈','热那亚一家私人车队破产了。清算人把车库分装成三柜。',5,[96,117,266],['围场杂物','17 号车位','检修工位'],['工具箱夹层里有张泛黄的维修单，边上还贴着 17 号赛车钥匙。','17 号赛车','原厂三缸发动机'],[470,4950,1290],[130,6800,2200],26500,1150,'动力总成'],
 ['午夜母带','纽约一间录音棚被银行收回。搬运工按房间编号封了三柜。',9,[16,259,260],['前台抽屉','主控室','隔音间'],['试听带里留有工程师最后一段口述。','开盘录音机','首版母带'],[235,1650,640],[45,1850,420],12700,640,'原始母带'],
 ['蓝瓷行宫','一栋海边别墅被法院拍卖。清点员找不到最后一本藏品册。',8,[310,234,248],['书房遗物','东侧画廊','楼梯暗格'],['笔记本里夹着旧藏家的墨印和一张带编号的照片。','画廊油画','私人藏印'],[295,3400,1070],[35,3850,950],24900,820,'旧藏印章'],
 ['沉默的海图','一支海洋考察队解散，最后三柜遗物由家属委托拍卖。',3,[15,108,235],['随船相片','测绘台','船长行李'],['底片冲洗后，背面露出一串经纬度和副官的签字。','船用天文镜','航线原图'],[170,1370,530],[20,1290,360],9800,420,'原航图'],
 ['九十分钟之后','里斯本俱乐部的赞助商清盘。拍卖行把决赛纪念物分给了三个货代。',6,[82,281,283],['训练场','十号衣柜','领奖台'],['足球上贴着决赛当天的寄存条，背面有队长的签字。','决赛亲签球衣','冠军奖牌'],[185,2250,760],[95,3300,970],17200,690,'配套奖牌'],
 ['钟表匠的遗嘱','钟表师留下三只封箱。遗嘱说，下一个整点之前，没有人可以把它们放在一起。',0,[309,195,219],['装订工桌','橱窗旧物','保险库'],['手册第十二页有一道新折痕，折角下是藏家的铅笔字。','编号万年历表','珐琅原盒'],[315,3650,1150],[230,5150,1210],22100,950,'原装表盒'],
 ['末班广播','一家小电台停播，仓库上锁十年后，房东才同意放货。',1,[310,61,238],['值班室','旧播音间','档案梯'],['值班本的最后一页只写了一行，今晚请播这支。','台长的留声机','末场蜡筒'],[155,1350,380],[24,1650,290],9150,340,'原版蜡筒'],
 ['冰原底片','一位极地摄影师的相馆被清算，最后一卷影像始终无人领取。',11,[15,164,167],['暗房','外拍行李','防潮柜'],['负片袋里夹着维修铺的收据，镜头筒上的白字清晰可见。','极地双镜相机','远摄配件'],[220,1520,470],[25,1800,485],10300,440,'配套镜头']]
const bulkOrigin=[
 '一家跨国集团的老板亲自押货，到了口岸才发现护照信息对不上。整柜装满了，提货期也过了。今天按原封拍卖。',
 '连锁商场换了东家。新老板不接旧订单，海关就把这一整柜转到了我们手里。',
 '做批发生意的两兄弟散伙了，谁都不肯先付尾款。这单满载出港，统一封装。',
 '一家贸易公司签好大单，货到了，买家却已注销。提单上只剩一枚总部公章。']
const arcOf=l=>routes[l.link?.route??0]
function initPort(d){
 if(d.port10)return d.port10
 d.port10={roster:dealers.map(a=>({cash:a[2],stock:[],memory:[],heat:0,wins:0,loss:0,owned:false,peace:0,net:0})),files:[],house:false,manor:0,ticket:0,show:0,sets:[],tracking:[],receipts:[],showcase:[],sellOrder:[],news:[]}
 return d.port10}
const office=()=>initPort(G),trader=j=>office().roster[j]
function logTrader(j,s,heat=0){let a=trader(j);a.memory.unshift({day:G.day,s});a.memory.length=Math.min(6,a.memory.length);a.heat=clamp(a.heat+heat,0,6);a.last=G.day}
function notice10(s){let d=office();d.news.unshift('D'+G.day+'  '+s);d.news.length=Math.min(d.news.length,12);entry(s)}
function lotLabel(l){return l.link?'联单 '+(l.link.slot+1)+'/3':contests[l.rule]||ports[l.port][0]}
function specialTitle(l){
 if(l.link)return arcOf(l)[4][l.link.slot]
 return ({bulk:'批发商的满柜订单',blind:'未申报货柜',sea:'沉船回收 · '+ports[l.port][0]})[l.rule]||''}
function description10(l){return l.link?arcOf(l)[1]:l.rule==='bulk'?bulkOrigin[l.originText]:l.rule==='blind'?'本场只公开启运港和称重单。货单、验货、保险及逐轮提示均关闭。':l.rule==='sea'?'这只柜子在打捞船上晾了两夜。外壳已经干了，谁也没看过里面。':l.myth>=0?myths[l.myth][1]:histories[l.story][1]+'。'}
function specialSpeech(l){
 let blind=l.rule==='blind',bulk=l.rule==='bulk'
 return [hosts[l.host][2]+' 第'+l.id+'号，来自'+ports[l.port][0]+'。',description10(l),blind?'称重单上只有一个数字，'+l.weight+' 公斤。':bulk?'清单上的品名被封住了。只保证是同一个批次，卖不卖得掉就看各位了。':l.link?'同一份提单，分三次落槌。手上有旧档的人，仔细对一下封号。':'海水泡过的东西，修理费要自己算。','底价'+l.start+'美元。现在开始。']}
function newCargo(l,k,n,hp,q,uid){return {uid:l.id*1000+uid,lot:l.id,kind:k,qty:n,hp,q,seen:false,cert:false,fixed:false,kit:0,year:2018-l.id%16}}
function lotPack(l,it,row,col,lev,x,y,z,w,h,d,kind){
 let obj={items:[it],row,col,level:lev,x,y,z,w,h,d,front:-z-d/2,num:l.pack.length+1,tone:2,kind};l.pack.push(obj);return obj}
function buildArc(l,file,r){
 let u=l.i,a=routes[file.route],k=a[3][u],it=newCargo(l,k,1,u===1?58:82,2,1)
 l.link={route:file.route,slot:u,id:file.id};it.link={...l.link};it.base10=a[7][u];it.shipTag=file.tag
 if(u===1&&!file.split){it.base10=Math.round(a[8]*.74);it.complete=true}
 if(u===2&&!file.split){it.base10=Math.round(a[7][2]*.36);it.spare=true}
 if(u===1&&file.split)it.missing=true
 if(u===1&&k===281)it.sign='亲笔签名'
 l.port=a[2];l.start=Math.round(a[6][u]*(.87+r()*.32)/5)*5
 l.fee=[78,468,172][u];l.anchor=l.start;l.origin=category(k)
 l.rule=u===1?'peek':'arc';l.pack=[];l.rows=1;l.size=0;l.L=5.89;l.H=2.34;l.myth=-1;l.wet=false
 let [w,h,d]=dimensions[k],loose=u===1
 if(!loose){w=Math.max(.62,w+.164);h=Math.max(.37,h*1.42+.072);d=Math.max(.54,d+.17)}
 let b=lotPack(l,it,0,0,0,0,.116,-.21-d/2,w,h,d,loose?'loose':u===0?'case':'wood')
 b.cover=loose&&file.route===0
 l.weight=Math.round(goods[k][9]+(loose?0:12));l.code=file.tag
 l.cat=goods[k][4];l.insured=l.start*4
}
function buildBulk(l,r,D){
 let k=one(r,[350,350,350,9,9,9,69,192,192,3,304,313,44]),n=k===69||k===192?6:k===9?2:k===304?8:k===313?3:1
 // Standard overpacks. The customs manifest deliberately omits product data.
 l.rule='bulk';l.originText=D.day===1?0:Math.floor(r()*4);l.pack=[];l.rows=6;l.size=0;l.L=5.89;l.H=2.34;l.myth=-1;l.origin=-1;l.cat=-1;l.wet=r()<.27
 l.start=390+Math.floor(r()*14)*53;l.anchor=l.start;l.fee=390;l.insured=18000
 let hp=l.wet?22+Math.floor(r()*24):55+Math.floor(r()*43),q=k===3&&r()<.38?0:1+(r()>.64?1:0)
 let rate=({350:.39,9:.94,69:.68,192:.62,3:.62,304:.65,313:.89,44:.84})[k]
 for(let row=0;row<6;row++)for(let c=0;c<2;c++)for(let y=0;y<2;y++){
 let it=newCargo(l,k,n,hp,q,l.pack.length+1);it.bulk=rate
 lotPack(l,it,row,c,y,(c-.5)*1.124,.116+y*1.045,-.625-row*.94,1.09,1.017,.902,'paper')}
 l.weight=Math.ceil(24*(n*goods[k][9]+9));l.totalUnits=n*24
}
function refresh10(D){
 let d=initPort(D),r=rng(D.key^Math.imul(D.day,479897)),ls=D.lots
 let route=(D.day-1)%routes.length,tag=['R17','M08','B41','N63','F10','W12','A78','P36'][route]+'–'+pad(D.day),file={id:D.day,route,tag,split:D.day===1||r()<.67,owners:[-2,-2,-2],known:false,closed:false}
 d.files.unshift(file)
 d.files=d.files.filter((f,i)=>i<25||D.stock.some(x=>x.link?.id===f.id))
 for(let l of ls){
 let i=l.i
 if(i<3)buildArc(l,file,r)
 else if(i===3)buildBulk(l,r,D)
 else{
 l.rule=(D.day%2?['blind','buck','sea','dutch','sealed','club']:['dutch','sealed','blind','sea','buck','club'])[i-4]
 if(i!==9&&l.rule==='blind')l.myth=-1
 let wet=l.rule==='sea',bust=r()<(l.vip?.28:.26)
 if(wet){l.wet=true;l.myth=-1}
 for(let x of content(l)){
 if(x.document)continue
 if((wet||bust)&&tierOf(x)<7){x.hp=Math.min(x.hp,Math.floor(9+r()*(wet?46:54)));if((goods[x.kind][8]>1)&&r()<(bust?.58:.15))x.q=0}
 if(!x.q){x.kit=0;if(x.child?.document)delete x.child}
 if(x.kind!==197&&isWatch10(x)&&x.q&&r()<.27){x.swapped=true;x.kit&=3}
 if(x.q&&tierOf(x)>=2&&r()<.18)x.history=true
 if(wet)x.salt=true
 }
 // The port sets reserves from declared replacement prices. Neither buyers nor quotes read resale offers.
 let nominal=sum(content(l),x=>x.document?0:Math.min(goods[x.kind][3],l.vip?125000:12500))
 let base=Math.max(l.vip?4500:460,nominal*(.085+r()*.24))
 if(l.rule==='blind')base=(l.vip?11000:900)*(.72+r()*1.5)
 if(wet)base*=.32
 if(l.rule==='club')base=Math.max(15500,base*1.14)
 l.anchor=Math.max(150,Math.round(base/25)*25)
 l.start=l.rule==='buck'?1:l.rule==='dutch'?l.anchor*5:l.anchor
 l.fee+=Math.round((wet?390:60)+(l.vip?295:15))
 }
 let trouble=d.roster.map((a,j)=>({...a,j})).filter(x=>x.heat&&!x.owned).sort((x,y)=>y.heat-x.heat)[0]
 let fav=l.link?[5,10,3,0,9,4,10,8][route]:i===3?1:i===9?4:-1
 let ids=[...new Set([...(trouble?[trouble.j]:[]),fav,...l.rivals.map(a=>a.j),...profiles.map((_,k)=>k)].filter(j=>j>=0&&!d.roster[j].owned))]
 l.rivals=ids.slice(0,l.vip?5:3).map(j=>({j,temper:r(),budget:d.roster[j].cash,rank:r()}))
 }
 D.order=null;D.order=request(D)
}
function isWatch10(it){return [3,69,70,80,192,193,194,195,196,197].includes(it.kind)}
function hiddenRate(it){return (it.swapped?.17:1)*(it.history&&it.cert?1.67:1)*(it.bulk||1)*(it.salt?.70:1)}
function safeReports(l){
 let b=l.rule==='bulk',a=[['id','档案号','BPTU '+pad(l.id*100+14,6)],['days','滞港记录',l.age+' 天'],['wet','底板',l.wet?'深色水印，边缘起层':'未见明显水痕'],['size','货柜尺寸',specOf(l)],['seal','铅封','清关后从未开锁'],['port','出发港',ports[l.port][0]]]
 if(b)a.push(['stack','堆码','六排，双层码放'],['count','外箱','24 箱，统一外寸'],['slit','开启门缝','只看外包装','slit'],['torch','沿地面照明','留意箱底','torch'],['one','单侧开门','同一票提单','half'],['tag','收货记录','整批拒收，单据已隐去品名'] )
 if(l.link)a.push(['mark','封号',l.code],['slit','开启门缝','只看前排','slit'],['torch','工作灯','留意轮廓','torch'])
 return a.map(([key,label,info,kind=''])=>({key,label,info,kind,rank:kind?2:0,estimate:0,sector:-1}))
}
function caps10(l,b,a){
 let j=a.j,t=trader(j),n=l.anchor||l.start,match=l.rule!=='bulk'&&l.rule!=='blind'&&profiles[j][1]===l.origin
 let v=n*(1.26+a.temper*.86)*(match?1.19:1)*profiles[j][2]
 if(!l.link&&!['bulk','blind'].includes(l.rule)){
 let alter={...l,start:n},s=appraisal06(alter,b,a)
 v=(.6*v+.4*s)
 if(l.rule==='sea')v*=.85
 if(l.rule==='club')v*=1.22
 }
 if(l.rule==='bulk'&&j===1)v*=1.25
 if(l.rule==='bulk'&&b.clues.some(x=>x.key==='wet')&&l.wet)v*=.74
 if(l.link&&l.link.slot===1){
 let file=office().files.find(x=>x.id===l.link.id)
 if(file?.owners[0]===j)v*=file.split?.52:1.55
 }
 let publicView=b.clues.some(q=>['both','scan','half','one','light'].includes(q.key))||l.inspected
 if(publicView&&!['bulk','blind'].includes(l.rule)){
 let visible=l.pack.find(x=>x.kind==='loose'&&!x.cover)?.items[0]
 if(visible?.kind===dealers[j][3])v*=j===4?1.85:1.36
 if(j===6)v*=1.21
 if(j===2&&visible&&cars.has(visible.kind))v*=visible.hp>65?1.21:.74
 }
 if([0,8].includes(j)&&l.wet&&b.clues.some(q=>q.key==='wet'))v*=.61
 if(j===7)v*=1.27
 if(j===4&&!match)v*=.86
 if(j===5&&match)v*=1.20
 if(j===3&&l.link?.route===2||j===10&&l.link?.route===1||j===9&&l.origin===7||j===11&&match)v*=1.22
 if(t.heat&&b.leader===-1)v*=1+t.heat*(j===5?.126:.082)
 let cap=Math.min(t.cash-freightFee(l),a.budget)
 return t.owned?0:Math.max(0,Math.min(cap,Math.round(v/25)*25))
}

