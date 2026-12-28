// Plain data only. Scene names select fixed illustrations, never executable content.
import {composition} from './composition.js'
import {scenes} from './visual.js'
export {scenes}
export const key = s => s.normalize('NFKC').trim().replace(/\s+/g,' ').toLowerCase()
// Accept plain text only. Extra/malformed suggestions never invalidate a usable drawing.
const short=(s,n)=>typeof s==='string'&&s.trim().length<=n?s.trim():''
export function doubtsOf(list){
  const out=[],seen=new Set()
  if(Array.isArray(list))for(const s of list){
    const label=short(s,33).replace(/[?？。！!]+$/u,'').trim()
    if(!label||label.length>32||seen.has(key(label)))continue
    seen.add(key(label));out.push(label+'？')
    if(out.length===2)break
  }
  return out.length>=2?out:[]
}
export function pointsOf(list){
  const out=[]
  if(Array.isArray(list))for(const p of list){
    const title=short(p?.title,36),text=short(p?.text,240)
    if(text&&!out.some(v=>v.text===text))out.push({title,text})
    if(out.length===3)break
  }
  return out
}
export function readFollowup(a){
  const topic=short(a.topic,60),summary=short(a.summary,5000)
  const question=a.op==='follow'?short(a.question,600):''
  const level=[1,2,3,4].includes(a.level)?a.level:2
  const turn=Number.isSafeInteger(a.turn)&&a.turn>0?Math.min(a.turn,100):1
  if(!topic||!summary||(a.op==='follow'&&!question))throw Error('请选择当前讲解中的一个疑问。')
  const original=short(a.original,2400)
  const selected=short(a.selected,2400)
  if(selected&&!original.includes(selected))throw Error('请重新选择原句片段。')
  return {mode:original?'原句':'问题',sentence:question||topic,prior:{topic,summary,level,turn,
    ...(original?{original,selected}:{})},suggestOnly:a.op==='suggest'}
}
export function clean(data,sentence,{tolerant=false}={}) {
  const get=(obj,k,n)=>{
    const v=obj?.[k]
    if(typeof v!=='string'||!v.trim()||v.trim().length>n) throw Error('卡片字段 '+k+' 缺失或过长，请缩短原句重试。')
    return v.trim()
  }
  const card={}
  for(const [k,n] of Object.entries({zh:60,en:100,focus:140,brief:200,back:300})) card[k]=get(data,k,n)
  for(const [k,n] of Object.entries({analogy:180,limit:180,question:180,answer:110,why:220})){
    if(data[k]!=null&&data[k]!=='')card[k]=get(data,k,n)
  }
  const points=pointsOf(data.points),doubts=doubtsOf(data.doubts)
  if(points.length)card.points=points
  if(doubts.length)card.doubts=doubts
  if([1,2,3,4].includes(data.level))card.level=data.level
  if(!sentence.includes(card.focus)) throw Error('没在原文中找到对应词。请选中想问的词再试。')
  if(!Array.isArray(data.frames)&&!tolerant)throw Error('图解格式有误。')
  const frames=Array.isArray(data.frames)?data.frames:[]
  if(frames.length>4&&!tolerant)throw Error('图解过多。')
  function validate(fr){
    if(['canvas','visibility'].includes(fr?.scene))return composition(fr)
    if(!scenes.includes(fr?.scene)) throw Error('画面类型不支持，请重试。')
    const frame={scene:fr.scene,a:get(fr,'a',18),b:get(fr,'b',18),caption:get(fr,'caption',200)}
    if(fr.title)frame.title=get(fr,'title',28)
    for(const key of ['forward','reverse','middle']){
      if(typeof fr[key]==='string'&&fr[key].trim()&&fr[key].trim().length<=12)frame[key]=fr[key].trim()
    }
    return frame
  }
  card.frames=[]
  for(const f of frames.slice(0,4)){
    try{card.frames.push(validate(f))}
    catch(err){if(!tolerant)throw err}
  }
  if(tolerant&&(!Array.isArray(data.frames)||frames.length!==card.frames.length))card.partial=true
  return card
}
export function readEntry(value){
  if(!value||typeof value!=='object')throw Error('请填写原句或问题。')
  const {sentence,mode='原句',focus='',context='',question=''}=value
  if(!['原句','概念','问题'].includes(mode)||[sentence,focus,context,question].some(s=>typeof s!=='string')||!sentence.trim()||
    sentence.length>2400||focus.length>140||context.length>60||question.length>300)
    throw Error('请检查原句、问题和语境的长度。')
  if(focus.trim()&&!sentence.trim().includes(focus.trim()))throw Error('请在原句里重新选词。')
  return {mode,sentence:sentence.trim(),focus:focus.trim()||undefined,context:context.trim(),question:question.trim()}
}

// Match clauses to the submitted text, in order. Keep spacing and punctuation from the input.
export function sentenceResult(data,input){
  const brief=short(data?.meaning,640)
  if(!brief)throw Error('没有收到完整句意，请重试。')
  const original=input.prior?.original||input.sentence
  const passage={original,parts:[],focus:input.focus||input.prior?.selected||''}
  const result={zh:'原句解读',brief,doubts:doubtsOf(data.doubts),passage,
    level:[1,2,3,4].includes(data.level)?data.level:2}
  if(input.prior){
    passage.reply=true
    passage.detail=short(data.detail,360)
    return result
  }
  passage.answer=short(data.answer,360)
  const pattern=/[^\s,.;:!?，。；：！？、]/u
  const parts=[]
  // Use original offsets even when a pasted PDF line break became a space in the response.
  const offsets=Array.from(original.matchAll(/\S/g),m=>m.index)
  const flat=original.replace(/\s+/g,'')
  let cursor=0
  if(Array.isArray(data.parts)&&data.parts.length<=8)for(const raw of data.parts){
    const quote=short(raw?.quote,2400),role=short(raw?.role,18),note=short(raw?.note,260)
    if(!quote||!role||!note||!pattern.test(quote))continue
    const needle=quote.replace(/\s+/g,'')
    const from=flat.indexOf(needle,cursor)
    if(from<0||pattern.test(flat.slice(cursor,from)))break
    cursor=from+needle.length
    parts.push({from:offsets[from],to:offsets[cursor-1]+1,role,note})
  }
  if(parts.length>=2&&!pattern.test(flat.slice(cursor)))passage.parts=parts
  return result
}
