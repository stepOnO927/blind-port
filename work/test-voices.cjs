// This is a wiring check only. No recording, music or synthesized voice is used.
// Run a distinct temporary build with four silent PCM fixtures. Do not publish it.
const fs=require('node:fs'),path=require('node:path'),url=require('node:url'),os=require('node:os')
const assert=require('node:assert/strict'),{execFileSync}=require('node:child_process'),{chromium}=require('playwright')
const pack=require('./pack-voices.cjs')
;(async()=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'blindport-qa-'))
 let b
 try{
 const silent=Buffer.alloc(44+244000,128)
 silent.write('RIFF');silent.writeUInt32LE(silent.length-8,4);silent.write('WAVEfmt ',8);silent.writeUInt32LE(16,16)
 silent.writeUInt16LE(1,20);silent.writeUInt16LE(1,22);silent.writeUInt32LE(8000,24);silent.writeUInt32LE(8000,28)
 silent.writeUInt16LE(1,32);silent.writeUInt16LE(8,34);silent.write('data',36);silent.writeUInt32LE(244000,40)
 assert.deepEqual(pack(''),[])
 fs.mkdirSync(path.join(root,'work'))
 for(let i=0;i<4;i++){
  assert.throws(()=>pack(root))
  fs.writeFileSync(path.join(root,i+'.wav'),silent)
 }
 fs.writeFileSync(path.join(root,'3.wav'),silent.subarray(0,40));assert.throws(()=>pack(root))
 fs.writeFileSync(path.join(root,'3.wav'),silent)
 execFileSync(process.execPath,[path.join(__dirname,'release.cjs')],{cwd:root,env:{...process.env,BP_VOICE_DIR:root}})
 b=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader','--mute-audio']})
 const p=await b.newPage({viewport:{width:960,height:692}}),errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.addInitScript(()=>{
  window.logStart=[];let start=AudioBufferSourceNode.prototype.start
  AudioBufferSourceNode.prototype.start=function(...args){if(this.buffer?.duration>30)window.logStart.push(args);return start.apply(this,args)}
 })
 await p.goto(url.pathToFileURL(path.join(root,'outputs','Blind-Port-07.html')).href)
 const click=k=>p.locator('[data-a="'+k+'"]').last().click()
 await click('settings');await click('speaker')
 await p.waitForFunction(()=>document.querySelector('#cover')?.innerText.split('内置录音').length===5)
 const markers=[[.2,3.7],[4.4,7.4],[8,10.6],[11.4,13.3],[14.1,17.4],[18.2,21.4],[22.3,26.1],[27,30]]
 for(let n=0;n<8;n++){
  await click('cue:'+n)
  for(let i=0;i<4;i++){
   await click('audition:'+i)
   await p.waitForFunction(count=>window.logStart.length>=count,n*4+i+1)
  }
 }
 let starts=await p.evaluate(()=>window.logStart)
 assert.equal(starts.length,32)
 starts.forEach(([when,offset,len],index)=>{
  let [start,end]=markers[Math.floor(index/4)]
  assert(when===0&&offset===start&&Math.abs(offset+len-end)<.0001)
 })
 await click('voiceStop');await click('settings');await click('close')
 assert.deepEqual(errors,[])
 console.log('PASS: 4 host slots, 32 scheduled offsets, silent test data only')
 }finally{if(b)await b.close();if(path.dirname(fs.realpathSync(root))===fs.realpathSync(os.tmpdir())&&/^blindport-qa-[\w-]{6}$/.test(path.basename(root)))fs.rmSync(root,{recursive:true,force:true})}
})().catch(e=>{console.error(e);process.exitCode=1})

