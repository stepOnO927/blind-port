// Optional local WAV takes. One file per auctioneer, eight timed cues, never exported with saves.
const cueSheet=[["请仔细看封条。","查验结果到了，请看。","现在还有人跟吗？","最后一次。","好，成交。请核对货单。","空柜。记录在案。","新到的货柜，请各位看向这边。","这一柜有些年头了。"],["各位，先听我念两行。","注意，新增一条情报。","有更高的报价吗？","最后一次。","七号买家，成交。","确认空柜，查验结束。","请保留原始封条，我们开始竞价。","运费另计，注意预算。"],["文件我读，账你们自己算。","看清楚了再举牌。","这就没人跟了？","最后一回啊。","好，归你了。可别后悔。","至少这个柜子挺干净的。","来来来，这一柜有点儿意思。","慢点儿，数清楚几个零。"],["前排的朋友，给后面让点光。","快看，有新发现。","还有人想试试吗？","最后一次啦。","恭喜！快来拆封吧。","哎呀，只有风啊。","这回轮到哪位买家出手呢？","猜猜看，这回是什么？"]]
const takeOffsets=[[0.2,3.7],[4.4,7.4],[8,10.6],[11.4,13.3],[14.1,17.4],[18.2,21.4],[22.3,26.1],[27,30]]
const bundled06=/*voice-data*/[],voiceBites=new Map(),stockVoice06=new Map(),localVoice06=new Set()
const voiceStep06=['开场','情报','询价','落槌前','成交','空柜','开拍','来历']
let voiceCue06=0
function voiceLabel06(i){return localVoice06.has(i)?'本机 WAV':stockVoice06.has(i)?'内置录音':'系统朗读'}
let packDB=null,voiceSource=null,voiceBus=null,speechSerial=0
async function voiceLoad(n,blob,stock=false){
let bus=voiceBus??=new AudioContext()
let decoded=await bus.decodeAudioData(await blob.arrayBuffer())
if(decoded.duration<30||decoded.duration>32)throw Error('duration')
if(stock){stockVoice06.set(n,decoded);if(!localVoice06.has(n))voiceBites.set(n,decoded)}
else{localVoice06.add(n);voiceBites.set(n,decoded)}
if(modal==='speaker')voiceSetup()
}
for(let n=0;n<bundled06.length;n++){
 let bytes=Uint8Array.from(atob(bundled06[n]),v=>v.charCodeAt(0))
 voiceLoad(n,new Blob([bytes],{type:'audio/wav'}),true).catch(()=>console.warn('WAV decode failed for host '+n))
}
try{let open=indexedDB.open('blind-port-takes',1)
open.onupgradeneeded=()=>open.result.createObjectStore('audio')
open.onsuccess=()=>{packDB=open.result
let bin=packDB.transaction('audio').objectStore('audio')
for(let i=0;i<4;i++){let x=bin.get(i);x.onsuccess=()=>{if(x.result)voiceLoad(i,x.result).catch(()=>{})}}}}catch{}
function voiceSetup(){
let choices=voiceStep06.map((v,n)=>btn('cue:'+n,v,voiceCue06===n?'little primary':'little')).join('')
let rows=hosts.map(([name,style],i)=>'<div class="box">'+line(name+' · '+style,voiceLabel06(i))+'<p class="voiceText">“'+cueSheet[i][voiceCue06]+'”</p><div class="actions">'+btn('audition:'+i,'▶ 试听','little')+btn('audioFile:'+i,'载入 WAV','little')+(localVoice06.has(i)?btn('clearVoice:'+i,'移除录音','little'):'')+'</div></div>').join('')
dialog('speaker','VOICE   /   '+(voiceCue06+1)+' OF 8','主持人声线','<div class="chips">'+choices+'</div>'+rows+'<p class="muted">每位主持人可载入一份含八句台词的 30.5 秒 WAV。没有录音的台词使用设备上的中文朗读，音色取决于系统。载入的录音仅保存在本机。</p><div class="actions">'+btn('voiceStop','停止试听')+btn('settings','返回设置')+'</div>')}
function voiceControl(k,i){
if(k==='speaker'){voiceSetup();return true}
if(k==='cue'){stopTalk();voiceCue06=i;voiceSetup();return true}
if(k==='voiceStop'){stopTalk();return true}
if(k==='audition'){talkNow(cueSheet[i][voiceCue06],voiceCue06,i,true);return true}
if(k==='audioFile'){let file=document.createElement('input');file.type='file';file.accept='.wav,audio/wav'
file.onchange=async()=>{let blob=file.files[0];if(!blob)return
if(blob.size>19000000||!/\.wav$/i.test(blob.name)){toast('请选择小于 19 MB 的 WAV 录音');return}
try{await voiceLoad(i,blob)}catch{toast('无法读取录音，请检查格式和时长');return}
try{let tx=packDB.transaction('audio','readwrite');tx.objectStore('audio').put(blob,i);tx.onabort=()=>toast('录音仅在本次游戏可用')}catch{toast('录音仅在本次游戏可用')}
if(modal==='speaker')voiceSetup()};file.click();return true}
if(k==='clearVoice'){stopTalk()
try{if(packDB)packDB.transaction('audio','readwrite').objectStore('audio').delete(i)}catch{toast('未能删除本机录音');return true}
localVoice06.delete(i);if(stockVoice06.has(i))voiceBites.set(i,stockVoice06.get(i));else voiceBites.delete(i);voiceSetup();return true}
return false}
function bidCue(l,b){
if(!b)return -1
if(b.state==='intro')return [0,7,-1,-1][b.part]
if(b.state==='hammer')return 3
if(b.state==='clue')return 1
return b.price?2:6}
function stopTalk(){
++speechSerial
if(voiceSource){voiceSource.onended=null;try{voiceSource.stop()}catch{}voiceSource.disconnect();voiceSource=null}
try{speechSynthesis.cancel()}catch{}}
function talkNow(text,cue=-1,n=current().host,test=false){
stopTalk();if(!G.voice&&!test)return
let serial=speechSerial
let say=words=>{
if(serial!==speechSerial||!words)return
if(!window.speechSynthesis){if(test)toast('此浏览器不支持朗读');return}
let t=new SpeechSynthesisUtterance(words),host=hosts[n];t.lang='zh-CN';t.pitch=host[3];t.rate=host[4]
let voices=speechSynthesis.getVoices().filter(v=>/^zh/i.test(v.lang)).sort((a,b)=>Number(/^zh-CN$/i.test(b.lang))-Number(/^zh-CN$/i.test(a.lang)))
if(voices.length)t.voice=voices[n%voices.length];t.onerror=e=>{if(test&&e.error!=='interrupted'&&e.error!=='canceled')toast('本机暂无可用中文朗读，请保留字幕')};speechSynthesis.speak(t)}
if(cue>=0&&voiceBites.has(n)){
let src=voiceSource=voiceBus.createBufferSource(),[a,b]=takeOffsets[cue]
src.buffer=voiceBites.get(n);src.connect(voiceBus.destination)
let rest=cue===0?text.replace(cueSheet[n][0],''):cue===1||cue===6||cue===7?text:''
src.onended=()=>{if(serial===speechSerial){voiceSource=null;src.disconnect();say(rest)}}
voiceBus.resume().then(()=>{if(serial===speechSerial)src.start(0,a,b-a)}).catch(()=>{if(serial===speechSerial){voiceSource=null;say(text)}})
}else say(text)}

