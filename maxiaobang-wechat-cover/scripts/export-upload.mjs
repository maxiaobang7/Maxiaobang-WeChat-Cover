#!/usr/bin/env node
// Pack two finished, independently composed covers into one local crop source.
import {readFileSync,writeFileSync,existsSync,mkdirSync} from 'node:fs'
import {dirname,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {spawnSync} from 'node:child_process'
import {parseArgs} from 'node:util'
import {createHash} from 'node:crypto'

const usage='node export-upload.mjs --wide wide.png --square square.png --out wechat-upload-2680x800.jpg'
const check=(ok,msg)=>{if(!ok)throw new Error(msg)}
const H=800, W=1880, WIDTH=W+H
function convert(input,args){
  const p=spawnSync('ffmpeg',['-hide_banner','-v','error','-nostdin','-xerror',
    '-protocol_whitelist','pipe',...args,'-map_metadata','-1','-frames:v','1','-f','image2pipe','pipe:1'],
    {input,windowsHide:true,maxBuffer:128*1024*1024,timeout:60000})
  if(p.error?.code==='ENOENT')throw new Error('拼图需要本地 FFmpeg，请安装后重试。')
  if(p.error)throw p.error
  check(p.status===0&&p.stdout.length,'图片转换失败 '+p.stderr.toString().slice(0,260))
  return p.stdout
}
function decode(input){
  const png=input.subarray(0,8).toString('hex')==='89504e470d0a1a0a'
  const jpg=input.subarray(0,3).toString('hex')==='ffd8ff'
  const webp=input.toString('ascii',0,4)==='RIFF'&&input.toString('ascii',8,12)==='WEBP'
  check(png||jpg||webp,'请提供静态 PNG、JPEG 或 WebP')
  if(png){
    for(let i=8;i+12<=input.length;i+=input.readUInt32BE(i)+12){
      const k=input.toString('ascii',i+4,i+8)
      if(k==='IDAT')break
      check(k!=='acTL','请使用静态图')
    }
  }
  if(webp&&input.toString('ascii',12,16)==='VP8X')check(!(input[20]&2),'请使用静态图')
  const data=convert(input,['-f','image2pipe','-i','pipe:0','-vf','format=rgba,setsar=1','-c:v','png'])
  check(data.length>=24&&data.toString('ascii',12,16)==='IHDR','解码失败')
  return {data,w:data.readUInt32BE(16),h:data.readUInt32BE(20)}
}
function prepare(file,width,label){
  const {data,w,h}=decode(readFileSync(file))
  const ratio=w*H/(width*h)
  check(Math.min(ratio,1/ratio)>=0.88,label+' 画幅不符，请核对两张图的顺序和比例')
  const filter='scale='+width+':'+H+':force_original_aspect_ratio=increase:flags=lanczos,format=rgba,crop='+width+':'+H+',setsar=1'
  const pixels=convert(data,['-f','image2pipe','-i','pipe:0','-vf',filter,'-c:v','rawvideo','-pix_fmt','rgba'])
  check(pixels.length===width*H*4,label+' 尺寸不符')
  // Composite transparency on white before JPEG encoding.
  const rgb=Buffer.alloc(width*H*3)
  for(let i=0,j=0;i<pixels.length;i+=4){
    const alpha=pixels[i+3]/255
    for(let c=0;c<3;c++)rgb[j++]=Math.round(255+(pixels[i+c]-255)*alpha)
  }
  return {rgb,upscaled:w<width||h<H}
}
export function makeUpload(wide,square,destination){
  const dest=resolve(destination)
  check(/\.jpe?g$/i.test(dest),'上传图文件名应以 .jpg 或 .jpeg 结尾')
  check(!existsSync(dest),'上传图已存在，请换用新文件名')
  check(resolve(wide)!==resolve(square),'需要一张横图和一张独立方卡')
  const a=prepare(wide,W,'横图'),b=prepare(square,H,'方卡')
  const buf=Buffer.alloc(WIDTH*H*3)
  for(let y=0;y<H;y++){
    a.rgb.copy(buf,y*WIDTH*3,y*W*3,(y+1)*W*3)
    b.rgb.copy(buf,(y*WIDTH+W)*3,y*H*3,(y+1)*H*3)
  }
  const bytes=convert(buf,['-f','rawvideo','-pix_fmt','rgb24','-video_size',WIDTH+'x'+H,'-i','pipe:0',
    '-c:v','mjpeg','-pix_fmt','yuvj444p','-q:v','2'])
  const {w,h}=decode(bytes)
  check(w===WIDTH&&h===H,'上传图回读尺寸不符')
  mkdirSync(dirname(dest),{recursive:true})
  writeFileSync(dest,bytes,{flag:'wx'})
  if(a.upscaled||b.upscaled)console.error('有小图被等比放大，建议优先使用两张高清原图。')
  return {size:[w,h],format:'JPEG',sha256:createHash('sha256').update(bytes).digest('hex'),
    wide:{left:0,top:0,width:W,height:H},square:{left:W,top:0,width:H,height:H},
    upscaled:{wide:a.upscaled,square:b.upscaled},
    instructions:'上传这一张 JPG。两个框都保持满高，1:1 拖到最右，2.35:1 拖到最左，分别检查预览后确认。'}
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  try{
    const {values:a}=parseArgs({options:{wide:{type:'string'},square:{type:'string'},out:{type:'string'},help:{type:'boolean'}}})
    if(a.help)console.log(usage)
    else{
      check(a.wide&&a.square&&a.out,usage)
      console.log(JSON.stringify(makeUpload(a.wide,a.square,a.out)))
    }
  }catch(e){console.error(e.message);process.exitCode=1}
}
