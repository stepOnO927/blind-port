// The bidding model sees only public lot attributes, auction history and visible clues.
// Keep the conversion separate from inspection so bidders cannot look through boxes.
function visible07(l,q){
 const a=content(l).filter(t=>!t.document)
 let x={key:q.key,label:q.label,info:q.info,rank:q.rank,kind:q.kind}
 if(/^cat\d$/.test(q.key))x.sector=+q.key.slice(3)
 if(['detail','customs','unbox','brand','receipt','purchase','inspect'].includes(q.key)&&a.length){
 let it=q.kind==='unbox'?l.pack.find(b=>b.kind!=='loose'&&b.items.length)?.items[0]:q.key==='purchase'?a.slice().sort((t,u)=>goods[u.kind][3]-goods[t.kind][3])[0]:a[l.slip%a.length]
 if(it){
 let g=goods[it.kind];x.sector=category(it.kind)
 if(['item','detail','unbox'].includes(q.kind)){x.sample=it.kind;if(q.key!=='customs')x.info+=' · '+g[0]}
 if(q.key==='purchase')x.info+=' · '+categories[x.sector]
 }}
 if(['slit','open','half','torch','xray'].includes(q.kind)){
 let front=l.pack.filter(b=>!b.row),isScan=q.kind==='xray',full=q.kind==='open'||isScan
 let show=full?front:front.filter(v=>q.kind==='half'?v.x>=0:Math.abs(v.x)<.55)
 let loose=show.find(b=>b.kind==='loose')
 if(!l.pack.length&&full){x.vacant=true;x.info='确认空柜'}
 else if(loose&&loose.items.length){
 let id=loose.items[0].kind
 if(loose.cover&&!isScan){x.outline=true;x.info+=' · 布下有大件'}
 else if(full||q.kind==='torch'){x.sector=category(id);x.sample=id;x.info+=' · '+goods[id][0]}
 else{x.outline=true;x.info+=' · 散装大件'}
 }else if(show.length){x.parcels=show.length;x.info+=' · 可见 '+show.length+' 箱'}
 }
 return x
}
const bidderStyles07=['考据派','车行','保守派','珠宝商','古董商','维修商','批发商','冒险派','数码商','体育迷','唱片商','家居商']
const cost07=[.82,.92,.74,.84,.88,.7,.73,.94,.78,.86,.87,.79]
function publicLimit07(l,b,a){
 let profile=profiles[a.j],expert=profile[1],vip=l.vip,risk=a.temper,prior=l.start*(vip?3.48:3.12)
 // Uncertainty shrinks with documentation and revealed physical evidence.
 let evidence=0,penalty=1,seen=0,focus=0,minValue=0,ceiling=Infinity,total=null,mean=null,count=null,quality=1,confirmed=false
 let rough=prior*(1+(risk-.5)*(vip?.25:.57))*(expert===l.origin?1.16:1),names=new Set()
 let top=0,low=0,absent=false,damaged=false,fake=false,approx=vip?11:7
 for(let q of b.clues){
 let k=q.key,n=parseFloat(q.info)||0,numbers=String(q.info).match(/[\d,]+/g)?.map(s=>Number(s.replaceAll(',','')))||[0]
 if(q.vacant||['load','kg','longest','largest'].includes(k)&&!n||k==='peak'&&q.info==='无')return 0
 if(q.sample!=null&&goods[q.sample]&&!names.has(q.sample)){
 names.add(q.sample)
 let sample=goods[q.sample][3],fidelity=q.kind==='detail'?.64:q.kind==='unbox'?.82:.73
 seen+=sample*fidelity
 evidence+=.08
 if(q.sector===expert)focus+=.18
 }
 if(q.outline)evidence+=.102
 if(q.parcels)evidence+=q.parcels>2?.054:-.031
 if(k==='load'){count=n;evidence+=Math.max(-.48,Math.min(.38,(n/approx-1)*.47))}
 if(k==='kg'||k==='largest'||k==='longest')evidence+=n>(k==='longest'?200:450)?expert===0?.34:.14:n<10&&expert===0?-.28:.012
 if(k==='gap')evidence+=n>91?-.17:n<58?.14:.02
 if(k==='empty')penalty*=Math.max(.47,1-n*.12)
 if(k==='hidden'||k==='safes'||k==='kit')evidence+=Math.min(.35,.132*n)
 if(k==='rows'||k==='sealed'||k==='stacks'||k.startsWith('b')&&k!=='brand')evidence+=Math.min(.09,n*.025)-.024
 if(k==='metal')evidence+=n>0&&[0,6].includes(expert)?.13:0
 if(k==='ins')evidence+=Math.min(.29,numbers[0]/(prior*74))*(l.trust/100)
 if(k==='file')evidence+=(n-65)*.003
 if(k==='owner'&&l.origin===expert)focus+=.07
 if(k==='purchase'||k==='brand'||k==='customs'){if(q.sector===expert)focus+=.129}
 if(k==='year'||k==='days')evidence+=(k==='year'?n<1980:n>900)?expert===4?.18:expert===2?-.15:.022:0
 if(k==='wet'&&/水渍|水印/.test(q.info))penalty*=expert===2?.61:expert===6?.92:.8
 if(k==='damage'&&n){damaged=true;penalty*=Math.max(.29,1-n*(expert===6?.053:.19))}
 if(k==='worst'&&n<40)penalty*=.82
 if(k==='good'&&n<72)penalty*=.68
 if(k==='pristine')evidence+=Math.min(.26,n*.084)
 if(k==='fake'&&n){fake=true;penalty*=Math.max(.21,1-n*.238)}
 if(k==='risk'){
 if(q.info.includes('仿制')){fake=true;quality=expert===3?.117:vip?.189:.256}
 else evidence+=.136}
 if(k==='cheap'){low=numbers[0];evidence+=low<25?-.083:low>prior/9?.27:.05}
 if(k==='cheapCount')penalty*=Math.max(.48,1-n*.051)
 if(k==='mean')mean=numbers[0]
 if(k==='max'){top=(numbers[0]+numbers.at(-1))*.5;confirmed=true}
 if(k==='total')total=(numbers[0]+numbers.at(-1))*.5
 if(k==='thousand'){if(n)minValue=Math.max(n*1050,minValue);else ceiling=Math.min(ceiling,1000*(count??approx));evidence+=n?Math.min(.42,n*.146):-.215}
 if(k==='receipt')seen=Math.max(seen,numbers.at(-1)*.635)
 if(k==='legend'){if(q.info==='未检出')penalty*=.76;else minValue=Math.max(minValue,5200,prior*1.64)}
 if(k==='peak'){
 let t=grades.indexOf(q.info);minValue=Math.max(minValue,[0,45,175,1100,6300,48100,221000,685000][t]||0)
 if(t>=0&&t<=2)ceiling=Math.min(ceiling,[92,352,1600][t]*(count??approx))
 }
 if(/^cat\d$/.test(k)){
 let s=+k.slice(3)
 if(n&&s===expert)focus+=.276
 if(!n&&s===expert){absent=true;penalty*=.67}
 if(n&&s===9)penalty*=expert===9?1.16:Math.max(.42,1-n*.11)
 if(n&&s!==9)evidence+=Math.min(.27,n*.078)
 if(!n&&s===l.origin)penalty*=.77
 }
 }
 let guess=Math.max(rough*Math.exp(Math.max(-1.1,Math.min(.84,evidence))),seen+.29*rough,minValue,low*(count??3))
 if(confirmed)guess=Math.min(Math.max(guess,top*1.21),top*Math.min(count??approx,2.61))
 let thrift=expert===6&&damaged?1.26:a.j===7&&fake?1.2:1
 guess=Math.min(ceiling,guess*quality*penalty*thrift)
 if(confirmed)guess=Math.max(guess,top)
 if(mean!=null)guess=count!=null?mean*count:guess*.35+mean*approx*.65
 if(total!=null)guess=total
 let confidence=vip?.942:.876
 let limit=guess*confidence*cost07[a.j]*(.925+.14*risk)*(1+Math.min(.228,focus))*(absent?.88:1)
 if(total!=null||mean!=null&&count!=null)limit=Math.min(limit,guess*(vip?.908:.941))
 return Math.floor(Math.max(0,Math.min(a.budget,limit-95-(l.size?185:0)))/25)*25
}
function reactions07(l,b){
 let before={...b,clues:b.clues.slice(0,-1)},next=nextBid(l,b)
 return l.rivals.map(a=>{
 let was=appraisal(l,before,a),now=appraisal(l,b,a),lead=b.leader===a.j
 let state=lead?(now<b.price?'高位接盘':'领先'):now<next?was>=b.price?'撤牌':'观望':was<next?'回场':now>was*1.07?'加码':now<was*.93?'降温':'跟进'
 return {j:a.j,state,up:['加码','回场'].includes(state),down:['高位接盘','降温','撤牌'].includes(state),lead}
 })
}
