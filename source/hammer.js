function reports(l){if(l.rule==='blind')return [];if(l.rule==='bulk'||l.link)return safeReports(l)

let a=content(l).filter(x=>!x.document),n=a.length,c=[],p=l.pack,values=a.map(intrinsic),min=n?Math.min(...values):0,max=n?Math.max(...values):0,total=sum(a,intrinsic),heavy=Math.max(0,...a.map(it=>goods[it.kind][9])),best=Math.max(0,...a.map(tierOf))
let top=a.slice().sort((a,b)=>goods[b.kind][3]-goods[a.kind][3])[0]
let add=(key,label,info,rank=0,kind='',estimate=0,sector=-1)=>c.push({key,label,info:String(info),rank,kind,estimate,sector})
let num=(k,label,n,unit=' 件',rank=0)=>add(k,label,n+unit,rank)
let count=fn=>a.filter(fn).length
num('load','实物数量',n);num('kg','不计包装的重量',l.weight,' kg')
num('largest','最重单件',heavy,' kg');num('longest','最长单件',Math.round(100*Math.max(0,...a.map(it=>goods[it.kind][2]))),' cm')
num('gap','柜内空余',Math.round(100*(1-sum(p,b=>b.d*b.w*b.h)/(l.L*l.H*2.35))),'%')
for(let [k,text] of Object.entries({paper:'纸箱',case:'搭扣设备箱',wood:'木板货箱',loose:'无包装散货'}))num('b'+k,text,p.filter(b=>b.kind===k).length,' 个')
num('metal','机械与金属件',count(it=>[0,6].includes(category(it.kind))||[70,71,105,224,230].includes(it.kind)))
num('safes','保险柜',count(it=>it.kind===102),' 台',1)
num('sealed','密封包装',p.filter(b=>b.kind!=='loose').length,' 个')
num('rows','纵深排数',l.rows,' 排');num('hidden','带夹层的包装',p.filter(b=>b.secret).length,' 个',2)
num('stacks','上层包裹',p.filter(b=>b.level>0).length,' 箱')
num('empty','空包装',p.filter(b=>b.empty).length,' 箱',1)
for(let j=0;j<10;j++){let xs=a.filter(it=>category(it.kind)===j);add('cat'+j,categories[j]+'类',xs.length+' 件',1,'',0,xs.length?j:-1)}
add('cheap','最便宜的货物',money(min))
let bucket=x=>money(Math.floor(x*.83/10)*10)+' – '+money(Math.ceil(x*1.19/10)*10)
add('max','最高单件估值',bucket(max),3,'',max)
add('mean','平均估价',money(total/(n||1)),3,'',total)
add('total','整柜估值',bucket(total),4,'',total)
num('thousand','单价超过 $1,000',count(it=>intrinsic(it)>1000),' 件',2)
num('cheapCount','单价不足 $50',count(it=>intrinsic(it)<50))
add('legend','传说或更高',best>=4?'检出高阶货物':'未检出',2,'',best>=4?Math.max(4500,l.start*3):0)
add('peak','最高稀有度',n?grades[best]:'无',3,'',n?[20,150,800,3500,14000,85000,350000,2000000][best]:0)
num('worst','最差成色',n?Math.min(...a.map(it=>it.hp)):0,'%')
num('pristine','近全新',count(it=>it.hp>=96),' 件',1)
num('good','最佳成色',Math.max(0,...a.map(it=>it.hp)),'%')
num('fake','查到的仿品',count(it=>!it.q),' 件',2)
num('damage','重损货物',count(it=>it.hp<41),' 件',1)
if(top){add('risk','标价最高的那一件',top.q?'未发现仿造痕迹':'鉴定结果为仿制品',4,'',top.q?0:-1)
let t=a[l.slip%n];add('brand','抽查厂牌',goods[t.kind][1],2,'item',0,category(t.kind));add('receipt','残缺发票',goods[t.kind][1]+' · 标价 '+money(goods[t.kind][3]),3,'',goods[t.kind][3]*.7)
add('year','最早生产年份',Math.min(...a.map(it=>it.year||2001))+' 年',1)
add('customs','海关抽检',goods[t.kind][0]+' · '+condition(t.hp),2,'item',intrinsic(t),category(t.kind))
add('purchase','原购买记录',goods[top.kind][1]+' · '+(top.year||2001),3,'',0,category(top.kind))
add('detail','实物特写','辨认局部结构',2,'detail')
let crate=p.find(b=>b.kind!=='loose'&&b.items.length);if(crate)add('inspect','现场开盒','#'+pad(crate.num)+' · 随机抽检',3,'unbox')}
add('owner','原货主业务',histories[l.story][0],1)
add('ins','原运输保额',money(l.insured),1);add('file','资料可信度',l.trust+'%')
add('wet','箱底检测',l.wet?'底板有水渍':'未检出积水')
add('days','抵港时间',l.age+' 天前')
add('one','开启门缝','留意前排轮廓',1,'slit');add('half','单侧开门','查看右侧货物',2,'half')
add('both','全开三秒','看清了再决定',4,'open')
add('light','工作灯巡检','沿着光束看',2,'torch')
add('scan','透视扫描','侧面成像',3,'xray')
add('kit','附原装配件',count(it=>(it.kit&2)>0)+' 件',1)
return c}
function clue(l,b){
if(l.rule==='blind')return {key:'blind'+b.round,label:'全盲拍',info:'密封，无附加提示',rank:0}
if(l.id===27&&l.link&&b.round===1&&l.pack.some(p=>p.items.some(t=>goods[t.kind][0]==='三脚架'))){
 let sample=goods.findIndex(g=>g[0]==='三脚架')
 return {key:'stand11',label:'外侧散件',info:'发现三脚架一件',sample,sector:category(sample),rank:1,kind:''}}

let r=rng(G.key^Math.imul(l.id,97)^Math.imul(b.round,896359)),free=reports(l).filter(x=>!b.clues.some(y=>x.key===y.key))

let from=keys=>one(r,free.filter(x=>keys.includes(x.key)))
let q
if(b.probe!=null&&!b.spentProbe&&b.leader===-1){
 let wish=[['max','mean','thousand','cheap'],['risk','fake','damage','worst'],['both','scan','inspect','detail']][b.probe]
 q=wish.map(k=>free.find(x=>x.key===k)).find(Boolean)
 if(q){b.spentProbe=true;q={...q,ordered:true}}
 delete b.probe
}
if(!q&&b.round===1)q=from(['one','light','half'])
if(!q&&b.round===2)q=from(['load','cheap','damage','thousand','legend','cat'+l.origin,'wet','hidden'])
if(!q&&b.round%4===0)q=from(['brand','inspect','scan','detail','customs','both'])
if(!q&&b.round%3===0)q=from(['max','fake','risk','receipt','pristine','peak','load','thousand','cheapCount','mean','damage'])
if(!q)q=one(r,free.filter(x=>x.key!=='total'||b.round>8))
if(!q)q=free[0]||{key:'margin'+b.round,label:'查验完毕',info:'本轮没有额外资料',rank:0}
return {...(l.link||l.rule==='bulk'?q:visible07(l,q)),ordered:!!q.ordered}
}
function nextBid(l,b=G.bid){let n=b.price;if(l.rule==='buck'&&n>0)return n+Math.max(50,Math.round(l.anchor/300)*25,Math.round(n*.105/50)*50);return !n?l.start:n+Math.max(n>=10000?500:n>=3500?250:n>=1000?100:50,Math.round(n*.066/50)*50)}
function beginBid(){
let l=current();if(G.haul||l.status||G.bid||G.cash<(l.rule==='dutch'?1:l.start)+freightFee(l))return
G.bid={index:l.i,price:0,leader:-2,log:[],round:0,clues:[],state:'intro',part:0,leadLine:'',passed:false}}
function raiseTo(l,b,by,n){
b.price=n;b.leader=by;b.round++
let q=clue(l,b);q.bid=n;q.by=by;b.clues.push(q);b.log.unshift([by<0?'你':agents[by][0],n]);b.leadLine=sayAt(l,n>l.start*5?4:by<0&&n-(b.log[1]?.[1]||l.start)>450?1:b.round>4?2:3)
let shifts=reactions07(l,b)
q.reactions=shifts.map(v=>v.state)
let move=shifts.find(v=>v.state==='撤牌')||shifts.find(v=>v.up)
if(move)b.leadLine=agents[move.j][0]+(move.up?'看起来动心了。':'把牌放下了。')
bidActivities(l,b,by,n);b.state='clue';b.part=0}
function actorBid(l,b,watch=false){
let next=nextBid(l,b)
let opts=l.rivals.filter(a=>a.j!==b.leader).map(a=>({...a,limit:appraisal(l,b,a)})).filter(a=>a.limit>=next)
if(!opts.length){if(b.leader===-1){b.state='hammer';return}if(watch||b.passed){finishBid(false);return}b.state='ready';return}
let r=rng(l.id*517+b.round*1701+G.key)
let ranked=opts.map(a=>({...a,drive:Math.log(a.limit/next)*.66+a.temper*.19+(b.leader===-1?trader(a.j).heat*.21:0)+r()*(l.vip?.45:.91)})).sort((a,c)=>c.drive-a.drive)
let a=ranked[0],surplus=a.limit/next-1,demand=opts.length
let hot=surplus>[0,1.68,1.05,.8,.54][level11(l)]&&demand>=2
let jump=hot?Math.min(.42,surplus*.098)+.04:r()<a.temper*.39&&surplus>.26?.118:0
let ask=Math.min(a.limit,next+Math.floor(next*jump*[0,.58,.88,1,1.3][level11(l)]/25)*25)
raiseTo(l,b,a.j,ask)}
function stepBid(k){
let b=G.bid,l=current();if(!b||b.passed)return false
if(k==='skipIntro'&&b.state==='intro'){prepare10(l,b);return true}
if(k==='next'&&b.state==='clue'){if(b.leader===-1)actorBid(l,b);else b.state='ready';return true}
if(b.state!=='ready')return false
if(k==='pass'){
 if(b.leader===-1)return false
 b.passed=true;l.leftAt=b.round
 // Settle opponents' bids using the same public reports. Every raise costs
 // at least $50 and no rival can spend past their fixed budget.
 while(G.bid===b){actorBid(l,b,true);if(G.bid===b&&b.state!=='clue'){finishBid(false);break}}
 return true}
if(k==='watch'){actorBid(l,b,true);return true}
let n=nextBid(l,b),cap=G.cash-freightFee(l),amt=k==='max'?cap:k==='jump'?n+Math.max(500,Math.round(n*.23/50)*50):n
if(amt>cap||amt<n)return false
raiseTo(l,b,-1,amt);return true}
function own(it,j,l){
if(tierOf(it)!==7)return
let rec=G.owners[it.kind]??={first:G.day,port:l?.port??it.from?.port??0,lot:l?.id??it.lot,price:l?.final??0}
rec.j=j;rec.it={...it,child:null};rec.ask=Math.ceil(intrinsic(it)*(1.14+(j%4)*.07))}
function trace(l,j){for(let it of content(l))own(it,j,l)}
function finishBid(win){
let b=G.bid,l=current();l.status=win?1:-1;l.winner=win?'你':b.leader>=0?agents[b.leader][0]:'流拍';l.final=b.price;l.hints=b.clues||[]
G.bid=null
if(win){
let paid=b.price+freightFee(l);G.cash-=paid;G.haul={index:l.i,opened:false};G.book.unshift({id:l.id,cost:paid+l.intel,gross:0,items:0,day:G.day,port:l.port,deal:b.price});G.stats[0]++
G.shards++;for(let [n,k] of [[2,3],[4,6],[7,7]])if(G.shards>=n&&!G.unlock.includes(k)){G.unlock.push(k);entry('解锁传奇货柜 · '+myths[k][0])}
let top=l.rivals.slice().sort((a,c)=>appraisal(l,b,c)-appraisal(l,b,a))[0];l.buyer=top.j
l.buyback=Math.max(1,Math.round(Math.min(top.budget,Math.max(l.start*.21,appraisal(l,b,top)*(.81+top.temper*.59)))/10)*10)
G.book[0].buyback=l.buyback
entry('拍得 #'+l.id+' · '+money(paid))
}else{trace(l,b.leader>=0?b.leader:l.rivals[0].j);entry('#'+l.id+' · '+l.winner+' '+money(b.price))}lastHammer10(win,l,b);record11(l,b,win)}
function resale(){
let l=current(),h=G.haul;if(!h||h.opened||!l.buyback||l.resold)return
if(!traderBuys(l.buyer,l,l.buyback))return;l.resold=true;G.cash+=l.buyback;G.stats[1]+=l.buyback;G.book[0].gross+=l.buyback;G.rep++
trace(l,l.buyer);entry('整柜卖给 '+agents[l.buyer][0]+' · '+money(l.buyback))}
function remember(it,l){
G.found[it.kind]=1;it.from??={port:l.port,day:G.day,lot:l.id,hp:it.hp,price:l.final}
G.archive[it.kind]??={...it,child:null};own(it,-1,l)}
function removeStock(it){usedBy10(it);G.exhibits=G.exhibits.filter(x=>x.uid!==it.uid);own(it,(Math.abs(it.uid)+G.day)%12)}
function storeItems(items,quick=false){
if(!items.length)return 0
let l=current(),arr=items.flatMap(inside).filter(t=>!t.document),ids=new Set(arr.map(a=>a.uid))
for(let b of l.pack)b.items=b.items.filter(it=>!ids.has(it.uid))
attach10(l,arr,quick);claim(l,arr)
for(let it of arr){if(it.child?.document&&it.uid===it.child.certifies){it.kit=7;it.cert=true;it.paper=it.child}delete it.child;
remember(it,l);let v=offer(it);(G.book[0].finds??=[]).push({k:it.kind,v,t:tierOf(it),qty:it.qty});G.stats[2]+=it.qty;G.book[0].items+=it.qty}
let cash=0;if(quick)cash=income(arr);else G.stock.push(...arr)
if(!remaining(l).length){G.rep++;G.haul=null;entry('卸货完成 · '+l.id)}
return cash}
function remaining(l=current()){return l.pack.filter(b=>b.items.length)}
function front(l=current()){let a=remaining(l);if(!a.length)return [];return l.pack.filter(b=>b.row===a[0].row&&(b.items.length||b.empty&&!b.checked))}
function clearAbove(b){return !front().some(o=>o.col===b.col&&o.level>b.level&&!o.empty)}

