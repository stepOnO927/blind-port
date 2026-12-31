function prices(D){let r=rng(D.key+D.day*13171);return [0,1,2,3].map((_,i)=> Math.round((.74+r()*.57+(i==D.day%4?.265:0))*100)/100)}
function offer(it,D=G){if(it.document)return 0;return Math.max(1,Math.round(intrinsic(it)*prices(D)[goods[it.kind][4]]*(it.cert?1:it.seen?.9:.69)*(1+.045*D.gear[1])*(premium(it,D)?1.55:1)))}
function restoreCost(it){return Math.max(4,Math.round((it.base10??goods[it.kind][3])*it.qty*(100-it.hp)*.0031))}
function certCost(it){return Math.max(6,Math.round((it.base10??goods[it.kind][3])*it.qty*.079*(it.seen?.57:1)))}
function freightFee(l,D=G){return Math.round(l.fee*(1-.16*D.gear[0]))}
function current(){return G.lots[G.haul?G.haul.index:G.bid?G.bid.index:G.chosen]}
function capacity(D=G){return 130+D.gear[2]*90}
function daily(D=G){return 145+Math.max(0,D.stock.length-35)*4+D.gear[2]*38}
function entry(s){G.msg.unshift(s);G.msg.length=Math.min(G.msg.length,10)}
function income(items){let cash=0;for(let it of items){removeStock(it);let v=offer(it);let rec=G.book.find(x=>x.id===it.lot);if(rec)rec.gross+=v;cash+=v}
G.cash+=cash;G.stats[1]+=cash;let ids=new Set(items.map(it=>it.uid));G.stock=G.stock.filter(it=>!ids.has(it.uid));return cash}
function charge(it,n){G.cash-=n;let rec=G.book.find(x=>x.id==it.lot);if(rec)rec.cost+=n}
function dayEnd(){if(G.haul||G.bid||G.end)return;settle(G);let c=daily();G.cash-=c;G.spent+=c;entry('第 '+G.day+' 天 · 仓租及保管费 '+money(c))
if(G.cash<0){let order=G.stock.filter(it=>!G.exhibits.some(o=>o.uid===it.uid)).sort((a,b)=>offer(a)-offer(b)),sold=0;while(G.cash<0&&order.length)sold+=income([order.shift()]);if(sold)entry('自动出售库存抵租 '+money(sold))}
if(G.cash<0){G.deficit=-G.cash;G.cash=0;G.end='bankrupt'}else if(!G.endless&&G.day>=days)G.end=G.cash>=goal?'won':'lost'
if(!G.end){G.day++;populate(G);if(!G.stock.length&&G.cash<Math.min(...G.lots.map(l=>l.start+freightFee(l))))entry('现金紧张，可以在码头打工补充周转金。')}
}
