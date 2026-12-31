// Optional, explicit input. A partial or malformed cast must not silently ship.
const fs=require('node:fs'),path=require('node:path')
module.exports=function packVoices(dir){
 if(!dir)return []
 return Array.from({length:4},(_,i)=>{
  const f=path.join(dir,i+'.wav'),fail=()=>{throw Error('Expected a full 30.5 s PCM WAV at '+f)}
  if(fs.statSync(f).size>19000000)fail()
  const b=fs.readFileSync(f),tag=p=>b.toString('ascii',p,p+4)
  if(b.length<44||tag(0)!=='RIFF'||tag(8)!=='WAVE'||b.readUInt32LE(4)+8>b.length)fail()
  let rate=0,len=0
  for(let p=12;p+8<=b.length;){
   let n=b.readUInt32LE(p+4)
   if(p+8+n>b.length)fail()
   if(tag(p)==='fmt '){
    if(n<16||b.readUInt16LE(p+8)!==1)fail()
    rate=b.readUInt32LE(p+16)
    if(!rate||rate!==b.readUInt32LE(p+12)*b.readUInt16LE(p+20))fail()
   }
   if(tag(p)==='data')len=n
   p+=8+n+(n&1)
  }
  if(!rate||!len||Math.abs(len/rate-30.5)>.15)fail()
  return b.toString('base64')
 })
}
