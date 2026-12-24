// Run from a directory containing the v3 exports. Requires Node 20+, sharp, ffmpeg and ffprobe.
// npm install --no-save sharp
// node branches-v4.cjs Pair
// node branches-v4.cjs Focus Closeup
const sharp = require('sharp')
const {execFileSync,spawn} = require('node:child_process')
const fs = require('node:fs')
const {once} = require('node:events')
const assert = require('node:assert/strict')
const sizes = {Pair:[1080,1350], Focus:[1920,1080], Closeup:[1080,1920]}
const shots = {
  before:[40,'Four links between two notes','Frame both endpoints'],
  tap:[40,'A tap feels|like control','Follow the metronome'],
  hand:[40,'A rubber hand|feels like mine','Match the source baseline'],
  both:[36,'Both depend|on timing','Keep both source titles'],
  write:[38,'What if the|timing slips?','Include field focus through click'],
  note:[43,'Saved in|Obsidian','Show the reopened question'],
  after:[44,'Branches links|the two notes','Reveal both endpoints']
}
function timeline(name){
  assert(Object.hasOwn(sizes,name))
  let start=0
  return Object.entries(shots).filter(([id])=>id!=='before'||name==='Focus').map(([id,[frames,title,reason]])=>{
    const caption = name==='Focus' && ({write:'Save the question',after:'Four links become two'})[id] || title.replace('|',' ')
    const sources = {
      before:[['Focus',10,11]], tap:[['Closeup',14,15]],hand:[['Closeup',57,58]],
      both:name==='Closeup'?[['Closeup',14,15],['Closeup',57,58]]:[['Focus',132,133]],
      write:[['Focus',166,204]],note:[['Focus',251,252]],after:[['Focus',302,303]]
    }
    const row={id,start,end:start+frames,title:name==='Focus'?null:title,caption,reason,
      sourceFramesExclusive:sources[id],playback:id==='write'?'1x v3':'hold',crops:[]}
    start+=frames
    assert(frames<=45 && frames>=30)
    return row
  })
}
const stamp = f => new Date(Math.round(f*1000/30)).toISOString().slice(11,23)
const vtt = rows => 'WEBVTT\n\n'+rows.map(s=>stamp(s.start)+' --> '+stamp(s.end)+'\n'+s.caption+'\n').join('\n')
const cache = new Map()
function read(name,n){
  const key=name+n
  if(!cache.has(key)){
    const [width,height]=sizes[name], file='Branches-'+name+'-v3.mp4'
    const pixels=execFileSync('ffmpeg',['-v','error','-ss',(n/30).toFixed(6),'-i',file,'-frames:v','1','-pix_fmt','rgb24','-f','rawvideo','-'],{maxBuffer:8000000})
    assert.equal(pixels.length,width*height*3)
    cache.set(key,pixels)
  }
  return cache.get(key)
}
// Coordinates in preview pixels, scaled back to the original capture.
let currentShot
function region(source,n,x,y,w,h){
  const [width,height]=sizes[source], k=source==='Focus'?height/320:width/320
  const left=Math.round(x*k),top=Math.round(y*k)
  const box={left,top,width:Math.min(width-left,Math.round(w*k)),height:Math.min(height-top,Math.round(h*k))}
  assert(left>=0&&top>=0&&box.width>0&&box.height>0)
  const record={source,...box}
  if(!currentShot.crops.some(c=>JSON.stringify(c)===JSON.stringify(record)))currentShot.crops.push(record)
  return sharp(read(source,n),{raw:{width,height,channels:3}}).extract(box)
}
async function compose(name,s,i){
  currentShot=s
  const [width,height]=sizes[name], wide=name==='Focus', tall=name==='Closeup'
  const layers=[], background=tall?'#121f31':'#fbfaf5'
  const cy=wide?540:tall?949:746
  if(!wide){
    const lines=s.title.split('|'), size=tall?126:111
    const svg='<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920">'+
      lines.map((line,j)=>'<text x="66" y="'+((tall?392:202)+j*size*1.03)+'" font-size="'+size+'" letter-spacing="-3" font-family="'+(tall?'Helvetica Neue,Arial,sans-serif':'Georgia,serif')+'" fill="'+(tall?'#fff':'#121f31')+'">'+line+'</text>').join('')+'</svg>'
    layers.push({input:await sharp(Buffer.from(svg)).extract({left:0,top:0,width,height:tall?575:370}).png().toBuffer(),top:0,left:0})
  }
  async function place(img,w,center=cy,x=width/2){
    const {data,info}=await img.resize({width:w}).png().toBuffer({resolveWithObject:true})
    const top=Math.round(center-info.height/2),left=Math.round(x-w/2)
    assert(top>=0&&top+info.height<=height&&left>=0&&left+w<=width)
    layers.push({input:data,top,left})
  }
  const first=()=>region('Closeup',14,6,231,308,100)
  const second=()=>region('Closeup',57,11.5,227,303,116)
  switch(s.id){
    case 'tap': case 'hand': {
      const a=s.id==='tap', w=wide?1390:1080
      const center=cy+(a?0:Math.round(w*8/305))
      await place(a?first():second(),w,center)
      // Underline only the evidence phrase. Keep both excerpts aligned.
      const k=w/(a?308:303), length=Math.round((a?96:84)*k)
      const line={create:{width:length,height:wide?5:4,channels:3,background:'#a5482c'}}
      layers.push({input:await sharp(line).png().toBuffer(),left:Math.round((width-w)/2+(a?163:151)*k),top:Math.round(cy+5*k)})
      break
    }
    case 'both':
      if(tall){
        await place(first(),1080,cy-162)
        await place(second(),1080,cy+218)
      } else await place(region('Focus',132,43,16,482,161),width)
      break
    case 'write':
      await place(region('Focus',166+i,4,96,561,134),width)
      break
    case 'note':
      await place(region('Focus',251,8,66,550,192),width)
      break
    case 'before': case 'after': {
      const closing=s.id==='after'
      const t=Math.min(1,i/15), ease=t*t*(3-2*t)
      const view=closing&&tall?218+342*ease:560
      await place(region('Focus',closing?302:10,(569-view)/2,68,view,closing&&tall?62+58*ease:120),width,cy)
      break
    }
  }
  return sharp({create:{width,height,channels:3,background}}).composite(layers).removeAlpha().raw().toBuffer()
}
async function render(name){
  const rows=timeline(name), [w,h]=sizes[name], stem='Branches-'+name+'-v4'
  for(const ext of ['.mp4','.vtt','.json'])assert(!fs.existsSync(stem+ext),'Output exists: '+stem+ext)
  const enc=spawn('ffmpeg',['-v','error','-n','-f','rawvideo','-pix_fmt','rgb24','-s',w+'x'+h,'-r','30','-i','-','-an','-c:v','libx264','-preset','medium','-crf','15','-pix_fmt','yuv420p','-movflags','+faststart',stem+'.mp4'],{stdio:['pipe','ignore','inherit']})
  const done=once(enc,'close')
  try{
    for(const s of rows){
      let buf
      for(let i=0;i<s.end-s.start;i++){
        if(!i||s.id==='write'||(name==='Closeup'&&s.id==='after'&&i<=15))buf=await compose(name,s,i)
        assert.equal(buf.length,w*h*3)
        if(!enc.stdin.write(buf))await once(enc.stdin,'drain')
      }
      cache.clear()
    }
  }finally{enc.stdin.end()}
  assert.equal((await done)[0],0)
  const count=execFileSync('ffprobe',['-v','error','-select_streams','v:0','-count_frames','-show_entries','stream=nb_read_frames','-of','csv=p=0',stem+'.mp4'])
  assert.equal(Number(count),rows.at(-1).end)
  fs.writeFileSync(stem+'.vtt',vtt(rows))
  fs.writeFileSync(stem+'.json',JSON.stringify({fps:30,rows},null,2))
  console.log(stem,Number(count),'frames')
}
async function main(){
  const requested=process.argv.slice(2)
  for(const name of requested.length?requested:Object.keys(sizes))await render(name)
}
main().catch(e=>{console.error(e);process.exitCode=1})
