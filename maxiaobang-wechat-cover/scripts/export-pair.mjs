#!/usr/bin/env node
// Package two independently composed PNGs. Only promote a complete, verified pair.
import {readFileSync, writeFileSync, existsSync, mkdirSync, mkdtempSync, renameSync, rmSync} from 'node:fs'
import {basename, dirname, join, resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {parseArgs} from 'node:util'
import {spawnSync} from 'node:child_process'
import {createHash} from 'node:crypto'

import {makeUpload} from './export-upload.mjs'

const single = fileURLToPath(new URL('./export-cover.mjs',import.meta.url))
const flags = ['wide','square','wide-prompt','square-prompt','wide-alt','square-alt','focus','out']
const types = Object.fromEntries([...flags,'article','brief','date','note'].map(key=>[key,{type:'string'}]))
const format = {wide:[900,383],square:[900,900]}
const banner = 'node export-pair.mjs --wide wide.png --square square.png --wide-prompt wide.txt --square-prompt square.txt --wide-alt "横图描述" --square-alt "转发卡描述" --article "文章标题" --focus "画面的关键动作" --out covers/topic-v1 [--no-upload] [--date YYYY-MM-DD] [--note "可公开来源"]\n直接按描述设计时，将 --article "文章标题" 换成 --brief "用户希望看到的画面"。两项只选一项。默认另存微信上传图，只要两张独立 PNG 时加 --no-upload。'
const check = (ok,reason)=>{if(!ok) throw new Error(reason)}
const hash = data=>createHash('sha256').update(data).digest('hex')
const json = data=>JSON.stringify(data,null,2)+'\n'
function shareable(text,key) {
  const path = /(?:(?<![A-Za-z0-9])[a-z]:[\\/]|file:\/\/|\\\\[^\\\s]+\\|\/(?:Users|home|private|tmp|mnt|Volumes)\/|~[\\/])/i
  check(!path.test(text),key+' 中包含可能的本机路径，请改为可公开的说明或相对路径')
  return text
}
function png(data,label){
  check(data.length>=33 && data.subarray(0,8).toString('hex')==='89504e470d0a1a0a' && data.toString('ascii',12,16)==='IHDR', label+' 需要单帧 PNG')
  for(let i=8;i+12<=data.length;i+=data.readUInt32BE(i)+12){
    const key=data.toString('ascii',i+4,i+8)
    if(key==='IDAT') break
    check(key!=='acTL',label+' 不接受动画，请先提供静态 PNG')
  }
  return [data.readUInt32BE(16),data.readUInt32BE(20)]
}
function checkPNG(data,w,h,label){
  const [a,b]=png(data,label)
  check(a===w && b===h,label+' 尺寸异常，导出取消')
}
function inspect(a,key){
  const raw=readFileSync(a[key])
  const [x,y]=png(raw,key)
  const [w,h]=format[key]
  const factor=(x/y)/(w/h)
  check(Math.min(factor,1/factor)>=0.88,key+' 画幅不匹配，请提供独立构图的 '+w+'×'+h+' 同比例原图')
  const prompt=readFileSync(a[key+'-prompt'],'utf8').trim()
  check(prompt && !/[\0\ufffd]/u.test(prompt),key+' 提示词应为非空 UTF-8 文本')
  shareable(prompt,key+' 提示词')
  return hash(raw)
}
function tiny(data){
  const p=spawnSync('ffmpeg',['-hide_banner','-v','error','-nostdin','-protocol_whitelist','pipe',
    '-f','image2pipe','-i','pipe:0','-map_metadata','-1','-vf','scale=120:-1:flags=lanczos,setsar=1',
    '-frames:v','1','-c:v','png','-f','image2pipe','pipe:1'],{input:data,timeout:60000,windowsHide:true})
  if(p.error)throw p.error
  check(p.status===0,'转发卡小图导出失败')
  checkPNG(p.stdout,120,120,'转发卡小图')
  return p.stdout
}
function render(a,key,sum,staging){
  const sub=join(staging,key)
  const [w,h]=format[key]
  const p=spawnSync(process.execPath,[single,'--input',a[key],'--out',sub,'--prompt',a[key+'-prompt'],
    '--alt',a[key+'-alt'],'--width',String(w),'--height',String(h),'--date',a.date,'--note',a.note],
    {encoding:'utf8',timeout:210000,windowsHide:true})
  if(p.error)throw p.error
  check(p.status===0,key+' 导出失败 '+p.stderr.trim())
  if(p.stderr)process.stderr.write(key+' '+p.stderr)
  const read=name=>readFileSync(join(sub,name))
  const record=JSON.parse(read('record.json').toString('utf8'))
  // Only refer to the archived copy. A local input name may contain personal details.
  record.inputName=record.source
  check(sum===record.sourceSHA256 && sum===hash(read(record.source)),key+' 原图发生变化，请重试')
  shareable(read('prompt.txt').toString('utf8'),key+' 提示词')
  const img=read(record.cover)
  checkPNG(img,w,h,key)
  checkPNG(read(record.thumbnail),300,Math.round(300*h/w),key+' 缩略图')
  const item={
    source:key+'/'+record.source,cover:key+'/'+record.cover,size:[w,h],
    thumbnail:key+'/'+record.thumbnail,prompt:key+'/prompt.txt',record:key+'/record.json',alt:record.alt
  }
  if(key==='square'){
    record.preview120='preview-120.png'
    record.preview120Size=[120,120]
    writeFileSync(join(sub,record.preview120),tiny(img),{flag:'wx'})
    item.preview120=key+'/'+record.preview120
  }
  writeFileSync(join(sub,'record.json'),json(record))
  return item
}
function main(){
  const {values:a}=parseArgs({options:{...types,'no-upload':{type:'boolean'},help:{type:'boolean'}}})
  if(a.help) return console.log(banner)
  for(const k of flags) check(a[k]?.trim(),'缺少 --'+k+'，用 --help 查看示例')
  check((a.article !== undefined) !== (a.brief !== undefined),'请在 --article 文章标题与 --brief 画面描述中选择一项')
  const mode=a.article !== undefined ? 'article' : 'brief'
  check(a[mode].trim(),'--'+mode+' 不能为空')
  a.note??=''
  for(const k of [mode,'focus','wide-alt','square-alt','note']){
    a[k]=shareable(a[k].trim(),k)
    check(!/[\r\n]/.test(a[k]) && a[k].length<=(k==='article'?200:500),k+' 请用单行短句概括内容')
  }
  const now=new Date()
  a.date??=new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().slice(0,10)
  const dest=resolve(a.out)
  const fresh=()=>check(!existsSync(dest),'输出目录已存在，请另选新版本目录')
  fresh()
  check(resolve(a.wide)!==resolve(a.square),'横图和转发卡需独立构图，请提供不同原图')
  const wide=inspect(a,'wide'),square=inspect(a,'square')
  check(wide!==square,'两张原图相同，请为转发卡重新构图')
  const parent=dirname(dest)
  mkdirSync(parent,{recursive:true})
  const stage=mkdtempSync(join(parent,'.cover-pair-'))
  let published=false
  try{
    const report={
      generated:a.date,mode,[mode]:a[mode],focus:a.focus,note:a.note,
      wide:render(a,'wide',wide,stage),square:render(a,'square',square,stage)
    }
    if(!a['no-upload']){
      const file='wechat-upload-2680x800.jpg'
      report.upload={file,...makeUpload(join(stage,report.wide.source),join(stage,report.square.source),join(stage,file))}
    }
    writeFileSync(join(stage,'pair.json'),json(report),{flag:'wx'})
    fresh()
    renameSync(stage,dest)
    published=true
    console.log(JSON.stringify(report))
  } finally {
    if(!published && dirname(stage)===parent && basename(stage).startsWith('.cover-pair-')){
      rmSync(stage,{recursive:true,force:true})
    }
  }
}
try{main()}catch(e){ console.error(e.message);process.exitCode=1 }
