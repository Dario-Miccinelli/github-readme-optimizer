// Local, dependency-free ZIP (stored files) and indexed GIF89a export.
const utf8 = s => new TextEncoder().encode(s)
const le16 = n => [n & 255, (n >>> 8) & 255]
const le32 = n => [...le16(n), ...le16(n >>> 16)]
function zipFiles(files) {
  const local=[], central=[]
  let offset=0, size=0
  for (const [path, content] of Object.entries(files)) {
    const name=utf8(path), bytes=typeof content==='string'?utf8(content):content
    let crc=-1
    for (const byte of bytes) {
      crc ^= byte
      for (let k=0;k<8;k++) crc=(crc>>>1)^((crc&1)?0xedb88320:0)
    }
    const meta=[20,0,0,8,0,0,0,0,33,0,...le32(~crc),...le32(bytes.length),...le32(bytes.length),...le16(name.length),0,0]
    const entry=Uint8Array.from([80,75,3,4,...meta,...name])
    const dir=Uint8Array.from([80,75,1,2,20,0,...meta,0,0,0,0,0,0,0,0,0,0,...le32(offset),...name])
    central.push(dir); local.push(entry,bytes)
    offset+=entry.length+bytes.length; size+=dir.length
  }
  const count=le16(central.length)
  return new Blob([...local,...central,Uint8Array.from([80,75,5,6,0,0,0,0,...count,...count,...le32(size),...le32(offset),0,0])],{type:'application/zip'})
}

// A GIF decoder grows the code width one entry behind the encoder.
function lzw(pixels) {
  const codes=new Map(), bytes=[]
  let width=9,next=258,bits=0,pending=0
  function write(code) {
    pending|=code<<bits;bits+=width
    while(bits>=8){bytes.push(pending&255);pending>>>=8;bits-=8}
  }
  write(256)
  let prefix=pixels[0]
  for(let i=1;i<pixels.length;i++){
    const key=(prefix<<8)|pixels[i]
    if(codes.has(key)){prefix=codes.get(key);continue}
    write(prefix)
    if(next===(1<<width)&&width<12)width++
    if(next===4096){write(256);codes.clear();width=9;next=258}
    else codes.set(key,next++)
    prefix=pixels[i]
  }
  write(prefix)
  if(next===(1<<width)&&width<12)width++
  write(257)
  if(bits)bytes.push(pending&255)
  return bytes
}
function animatedBanner(palette){
  const w=c.width,h=c.height,saved=frame
  const out=[...utf8('GIF89a'),...le16(w),...le16(h),247,0,0,...palette,33,255,11,...utf8('NETSCAPE2.0'),3,1,0,0,0]
  const lookup=new Map()
  function index(r,g,b){
    const key=(r<<16)|(g<<8)|b
    if(lookup.has(key))return lookup.get(key)
    let best=Infinity,idx=0
    for(let i=0;i<768;i+=3){
      const d=(r-palette[i])**2+(g-palette[i+1])**2+(b-palette[i+2])**2
      if(d<best){best=d;idx=i/3;if(!d)break}
    }
    lookup.set(key,idx);return idx
  }
  try{
    for(frame=0;frame<images.length;frame++){
      paint()
      const rgba=ctx.getImageData(0,0,w,h).data, pixels=new Uint8Array(w*h)
      for(let i=0,j=0;i<rgba.length;i+=4)pixels[j++]=index(rgba[i],rgba[i+1],rgba[i+2])
      out.push(33,249,4,4,...le16(Math.round(delay/10)),0,0,44,0,0,0,0,...le16(w),...le16(h),0,8)
      const bytes=lzw(pixels)
      for(let i=0;i<bytes.length;i+=255)out.push(Math.min(255,bytes.length-i),...bytes.slice(i,i+255))
      out.push(0)
    }
    out.push(59);return Uint8Array.from(out)
  }finally{frame=saved;paint();last=performance.now()}
}
function saveFile(blob,name){
 const link=document.createElement('a')
 link.href=URL.createObjectURL(blob);link.download=name;link.click()
 setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}
