#!/usr/bin/env node
// Local packaging only. No account, network, model or third-party npm modules.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { basename, dirname, join, resolve } from 'node:path'
import { parseArgs } from 'node:util'
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'

function check(ok, message) { if (!ok) throw new Error(message) }
function size(png) {
  check(png.subarray(0,8).toString('hex')==='89504e470d0a1a0a' && png.length>=24,'未得到有效 PNG')
  return [png.readUInt32BE(16),png.readUInt32BE(20)]
}
function encode(data, filter) {
  const proc = spawnSync('ffmpeg', ['-hide_banner','-loglevel','error','-nostdin',
    '-protocol_whitelist','pipe','-f','image2pipe','-i','pipe:0','-frames:v','1',
    '-map_metadata','-1','-vf',filter,'-c:v','png','-f','image2pipe','pipe:1'],
    {input:data,windowsHide:true, maxBuffer:128*1024*1024,timeout:60000})
  if (proc.error?.code==='ENOENT') throw new Error('请先让 ffmpeg 命令可用，或用本地图片工具等比导出')
  if (proc.error) throw proc.error
  check(proc.status===0, '图像处理失败 ' + proc.stderr.toString().slice(0,500))
  size(proc.stdout)
  return proc.stdout
}
function main(){
  const opts = Object.fromEntries(['input','out','alt','prompt','date','width','height','x','y','note'].map(k=>[k,{type:'string'}]))
  const {values:a}=parseArgs({options:{...opts,'allow-crop':{type:'boolean'},help:{type:'boolean'}}})
  if(a.help) return console.log('node export-cover.mjs --input raw.png --prompt prompt.txt --alt "中文图像描述" --out ./covers/topic-v1 [--width 900 --height 383] [--x 0.5 --y 0.5] [--allow-crop] [--date YYYY-MM-DD] [--note "来源说明"]')
  for(const k of ['input','out','alt','prompt']) check(a[k]?.trim(),'缺少 --'+k+'，请用 --help 查看示例')
  const dest=resolve(a.out)
  check(!existsSync(dest),'输出目录已存在，请改用另一版本目录，旧版未修改')
  const w=Number(a.width??900), h=Number(a.height??383)
  check([w,h].every(v=>Number.isInteger(v)&&v>=32&&v<=8192)&&w*h<=24000000,'尺寸须为 32 至 8192 的整数，且最多 2400 万像素')
  const x=Number(a.x??0.5),y=Number(a.y??0.5)
  check([x,y].every(v=>v>=0&&v<=1),'--x 和 --y 范围为 0 到 1')
  const now=new Date()
  const date=a.date??new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().slice(0,10)
  check(/^\d{4}-\d{2}-\d{2}$/.test(date)&&Number.isFinite(Date.parse(date))&&new Date(date).toISOString().startsWith(date),'生成日期格式为 YYYY-MM-DD')
  const prompt=readFileSync(a.prompt,'utf8').replace(/^\uFEFF/,'').trim()
  check(prompt.length&&!prompt.includes('\0'),'完整提示词需保存为非空 UTF-8 文本')
  const raw=readFileSync(a.input)
  const ext=raw.subarray(0,8).toString('hex')==='89504e470d0a1a0a'?'png':
    raw.subarray(0,3).toString('hex')==='ffd8ff'?'jpg':raw.toString('ascii',0,4)==='RIFF'&&raw.toString('ascii',8,12)==='WEBP'?'webp':null
  check(ext,'请输入单帧 PNG、JPEG 或 WebP')
  // Decode the file through stdin, accounting for orientation before evaluating cropping.
  const normal=encode(raw,'format=rgba,setsar=1')
  const [sw,sh]=size(normal)
  const ratio=Math.max(w/sw,h/sh)
  const loss=1-(w*h)/(sw*sh*ratio*ratio)
  check(loss<=0.12||a['allow-crop'],'预计裁掉 '+Math.round(loss*100)+'% 的画面。优先重构横版，目视确认后方可加 --allow-crop')
  const fit='scale='+w+':'+h+':force_original_aspect_ratio=increase:flags=lanczos,format=rgba,crop='+w+':'+h+':round((iw-ow)*'+x+'):round((ih-oh)*'+y+'),setsar=1'
  const cover=encode(normal,fit)
  const thumb=encode(cover,'scale='+Math.min(w,300)+':-1:flags=lanczos,setsar=1')
  check(size(cover)[0]===w&&size(cover)[1]===h&&size(thumb)[0]===Math.min(w,300),'输出像素与请求不一致')
  const origin='original.'+ext, name='cover-'+w+'x'+h+'.png', small='preview-'+size(thumb)[0]+'.png'
  const record={generated:date,source:origin,inputName:basename(a.input),sourceNote:a.note??'',
    inputSize:[sw,sh],sourceSHA256:createHash('sha256').update(raw).digest('hex'),
    alt:a.alt.trim(),prompt:'prompt.txt',cover:name,size:[w,h],thumbnail:small,thumbnailSize:size(thumb),
    cropFraction:+Math.max(0,loss).toFixed(5),cropAnchor:[x,y],upscaled:ratio>1.001}
  mkdirSync(dirname(dest),{recursive:true})
  mkdirSync(dest)
  for(const [key,value] of [[origin,raw],[name,cover],[small,thumb],['prompt.txt',prompt+'\n'],['record.json',JSON.stringify(record,null,2)+'\n']]){
    writeFileSync(join(dest,key),value,{flag:'wx'})
  }
  if(record.upscaled) console.error('原图分辨率偏小，已等比放大。交付前放大检查细节。')
  console.log(JSON.stringify(record))
}
try {main()} catch(e){ console.error(e.message); process.exitCode=1 }
