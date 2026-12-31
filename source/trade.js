function request(D=G){if(D.order)return D.order;let rr=rng(D.key+Math.imul(D.day,65537));let inPort=[...new Set(D.lots.filter(l=>!l.link&&!['bulk','blind'].includes(l.rule)).flatMap(l=>l.pack.flatMap(b=>b.items.map(a=>a.kind))))].filter(i=>goods[i][8]<4&&goods[i][3]>59);return {kind:one(rr,inPort.length?inPort:[0,1,2,3,4,5]),hp:60+Math.floor(rr()*5)*5}}
function premium(it,D=G){let rq=request(D);return it.kind===rq.kind&&it.hp>=rq.hp&&it.q>0&&(it.seen||it.cert)}
function listing(it){return Math.floor(intrinsic(it)*prices(G)[goods[it.kind][4]]*(it.cert?1.49:1.24))}
function consign(it){if(!it||it.listed||G.exhibits.some(o=>o.uid===it.uid))return;it.listed=listing(it);it.due=G.day+1;entry('寄售 '+goods[it.kind][0]+' · 挂牌 '+money(it.listed));save();drawHUD();warehouse();toast('明日结算寄售结果')}
function settle(D){
let unsold=0,n=0,sale=0
for(let it of D.stock.slice().filter(x=>x.listed)){
let v=it.listed;delete it.listed;delete it.due
if(rng(it.uid*38437+D.key+D.day*51179)()<(.42+(it.hp*.002)+(it.cert?.13:0))){
let rec=D.book.find(x=>x.id===it.lot);if(rec)rec.gross+=v;D.cash+=v;D.stats[1]+=v;D.stock.splice(D.stock.indexOf(it),1);removeStock(it);sale+=v;n++
}else unsold++}
if(n+unsold){D.lastSale='寄售成交 '+n+' 批 · '+money(sale)+'，流拍 '+unsold+' 批';entry(D.lastSale)}else D.lastSale=''
}
const news=['经典相机展征集老镜头','古董周开幕，私人买家进场','黑胶市集带动音响需求','码头扩建，维修厂高价收货']
function orderPanel(){let rq=request()
return '<div class="bar order"><div class="flex"><img alt="" width="63" src="'+thumbnails[rq.kind]+'"><div><b>今日求购 · '+goods[rq.kind][0]+'　<span class="gold">+55%</span></b><div class="muted">成色 ≥ '+rq.hp+'%，检查或鉴定后确认为非仿制品，溢价自动计入。</div></div></div>'+btn('listing','寄售中 '+G.stock.filter(it=>it.listed).length+' 批','little')+'</div>'}
function listingPanel(){let a=G.stock.filter(it=>it.listed)
dialog('listings','CONSIGNMENT　/　次日收款','寄售行','<p>寄售货物在当晚结算，流拍自动退回库存。成色越高越好卖，正式鉴定能提高挂牌价和成交率。寄售期间仍占用仓位。</p>'+(G.lastSale?'<div class="note">'+G.lastSale+'</div>':'')+a.map(it=>'<div class="bar entry"><span>'+goods[it.kind][0]+' · '+money(it.listed)+'</span>'+btn('cancelList:'+it.uid,'撤回','little')+'</div>').join('')+'<div class="gap"></div>'+btn('stock','返回仓库','wide'))}
