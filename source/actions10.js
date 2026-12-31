function action10(k,i){
 let l=current(),b=G.bid,d=office(),it=G.stock.find(x=>x.uid===i),file=d.files.find(x=>x.id===i)
 if(d.auction&&!['call10','hammer10'].includes(k)){host10();return true}
 if(k==='peek10'&&!b&&!G.haul&&l.rule!=='blind'&&l.rule!=='peek'){close();peeking10=true;pan10=lift10=0;drag.clear();drawHUD();dirty=true;return true}
 if(k==='endpeek10'){endView10();return true}
 if(b){
  if(['hub10','stock','gallery','shop','estate','go10','file10'].includes(k)){toast('先完成本次竞拍');return true}
  if(b.state==='sealed10'&&['seal10','leave10'].includes(k)){
   let n=k==='leave10'?0:Number($('envelope10').value),win=b.envelopes[0]
   if(k!=='leave10'&&(!Number.isSafeInteger(n)||n<l.start||n>G.cash-freightFee(l))){toast('请输入底价与可用余额之间的整数');return true}
   b.mine=n;bidFinal10(l,b,Math.max(n,win?.v||0),n>(win?.v||0)?-1:win?.j??-2);return true}
  if(b.state==='dutch10'&&['claim10','drop10','leave10'].includes(k)){drop10(l,b,k==='claim10'?'claim':k==='leave10'?'pass':'');return true}
  return false
 }
 if(k==='spectate10'&&l.spectator&&!G.haul&&l.status===-1){l.buyer=l.spectator.who;l.watch10=l.resold=true;l.buyback=l.final;G.haul={index:l.i,opened:false};activate();reveal();return true}
 if(k==='results10'&&l.watch10){endWatch10(l);return true}
 if(k==='hub10'||k==='file10'){if(screen!=='yard'){toast('请返回拍场再进商会');return true}filePanel(file);return true}
 if(k==='go10'&&!G.haul&&G.lots[i]){G.chosen=i;save();activate();return true}
 if(k==='cut10'&&it){cut10(it);return true}
 if(k==='lab10'&&it){lab10(it);return true}
 if(k==='papers10'&&freeSlot10(it)&&G.cash>=65&&!it.search10&&it.kit!==7){
 charge(it,65);let ok=it.q&&!it.swapped&&rng(G.key^Math.imul(it.uid,31723))()<.47
 if(ok){it.kit=7;it.cert=true}it.search10=ok?'查到原盒、附件及证书，已配齐。':'货站没有匹配的存根。';save();drawHUD();lab10(it);return true}
 if(G.haul)return false
 if(k==='roster10'){roster10();return true}
 if(k==='bio10'){bio10(i);return true}
 if(k==='acquire10'){confirmBox('收购 '+profiles[i][0]+' 的公司？','此后该公司退出竞拍，每日派发 '+money(Math.floor(dealers[i][2]*.0018))+'。','confirmCo10:'+i,'支付 '+money(offerCompany(i)));return true}
 if(k==='confirmCo10'){
 let t=trader(i),p=offerCompany(i)
 if(t.wins&&!t.owned&&G.cash>=p&&d.roster.filter(x=>!x.owned).length>1){
  G.cash-=p;t.owned=true;for(let o of G.lots)if(!o.status){
  o.rivals=o.rivals.filter(a=>a.j!==i)
  if(!o.rivals.length){let j=d.roster.findIndex(a=>!a.owned);o.rivals.push({j,budget:trader(j).cash,temper:.5})}}
  notice10('已收购 '+profiles[i][0]+' 的公司。');save();drawHUD();bio10(i)
 }return true}
 if(['accept','decline','counter','assemble10'].includes(k)&&file){
 if(k==='assemble10')assemble10(file);else finishDeal(file,k);save();drawHUD();filePanel(file);return true}
 if(k==='business10'){business10();return true}
 if(['ticket10','set10','show10','manor10'].includes(k)){
 if(k==='manor10'){let n=[18500,9200,14800][d.manor];if(n&&G.cash>=n){G.cash-=n;d.manor++;if(d.manor===3&&!G.estates.includes(8))G.estates.push(8)}}
 if(k==='ticket10'&&G.estates.includes(7)&&[0,12,35].includes(i))d.ticket=i
 if(k==='set10'&&!d.sets.includes(i)&&collections10[i][1].every(k=>G.found[k])){d.sets.push(i);G.cash+=850}
 if(k==='show10'&&it&&cars.has(it.kind)&&it.fixed&&!it.missing&&!it.entered&&G.cash>=250&&d.show!==G.day){
 let score=it.hp*.43+tierOf(it)*5+(it.cert?10:0)+(it.complete?12:0)+rng(it.uid^G.key^G.day)()*18
 let prize=score>=90?3600:score>=70?850:0
 d.lastShow=realName(it)+' · '+Math.floor(score)+' 分 · '+(prize?'奖金 '+money(prize):'未获奖');G.cash+=prize-250;d.show=G.day;it.entered=true
 }
 save();drawHUD();business10();return true}
 if(k==='ship10'){ship10();return true}
 if(k==='buyship10'){confirmBox('买断全船？','全部十柜直接入库，无法再逐柜竞拍。','confirmShip10','确认交割');return true}
 if(k==='confirmShip10'){buyShip10();return true}
 if(k==='host10'){host10();return true}
 if(k==='house10'&&!d.house&&G.cash>=24000){G.cash-=24000;d.house=true;save();drawHUD();host10();return true}
 if(k==='unpack10'||k==='stow10'){
 d.sellOrder=saleLots10().map(x=>x.uid).filter(id=>id!==i)
 if(k==='stow10'&&freeSlot10(it)&&d.sellOrder.length<6)d.sellOrder.push(i)
 save();host10();return true}
 if(k==='launch10'){launch10();return true}
 if(k==='call10'){call10();return true}
 if(k==='hammer10'){hammer10();return true}
 return false
}

