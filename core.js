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
  return {mode:'问题',sentence:question||topic,prior:{topic,summary,level,turn},suggestOnly:a.op==='suggest'}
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
  // Optional for existing v1 records, required by the new question entry.
  if(typeof data.anchor==='string'&&data.anchor.trim()&&data.anchor.trim().length<=140&&sentence.includes(data.anchor.trim()))card.anchor=data.anchor.trim()
  if(data.boundary)card.boundary=get(data,'boundary',180)
  if(data.prerequisite)card.prerequisite=get(data,'prerequisite',150)
  return card
}
export function readEntry(value){
  if(!value||typeof value!=='object')throw Error('请填写原句或问题。')
  const {sentence,mode='原句',focus='',source='',context='',question=''}=value
  if(!['原句','概念','问题'].includes(mode)||[sentence,focus,source,context,question].some(s=>typeof s!=='string')||!sentence.trim()||
    sentence.length>2400||focus.length>140||source.length>250||context.length>60||question.length>300)
    throw Error('请检查原句、问题和来源的长度。')
  if(focus.trim()&&!sentence.trim().includes(focus.trim()))throw Error('请在原句里重新选词。')
  return {mode,sentence:sentence.trim(),focus:focus.trim()||undefined,source:source.trim(),context:context.trim(),question:question.trim(),reading:true}
}
export function parse(text) {
  const [raw,source='',context='',...rest]=text.split(/\s*[|｜]\s*/).map(x=>x.trim())
  if(!raw||raw.length>2400||source.length>250||context.length>60||rest.length) throw Error('请输入术语或原句。原句限 2400 字。')
  const m=raw.match(/【([^【】]+)】/u)
  if(m&&m[1].length>140) throw Error('请只标出一个简短术语。')
  return {sentence:m?raw.replace(m[0],()=>m[1]):raw, focus:m?.[1],source,context}
}
export function locate(cards,input,generated) {
  const candidates=[input.focus||input.sentence,generated?.zh,generated?.en].filter(Boolean).map(key)
  const explicit=input.focus||generated?.focus
  return cards.find(c=>key(c.context)===key(input.context)&&(
    [c.zh,c.en].some(x=>candidates.includes(key(x)))||
    c.history.some(h=>h.sentence===input.sentence&&(!explicit||h.focus===explicit))||
    (input.focus&&c.history.some(h=>key(h.focus)===key(input.focus)))
  ))
}
export function record(old,data,input,now,id) {
  const at=now.toISOString()
  const item={mode:input.mode,sentence:input.sentence,source:input.source,focus:input.focus||data?.focus||old?.history.find(h=>h.sentence===input.sentence)?.focus||input.sentence,at}
  if(input.question)item.question=input.question
  if(input.reading&&data)item.explanation={back:data.back,anchor:data.anchor,boundary:data.boundary,prerequisite:data.prerequisite}
  if(item.explanation){
    if(data.visual)item.explanation.visual=data.visual
    else if(data.frames){
      const {focus,back,anchor,boundary,prerequisite,...visual}=data
      item.explanation.visual=visual
    }
  }
  const previous=old?.history.find(h=>h.sentence===item.sentence&&(!h.mode||h.mode===item.mode)&&h.focus===item.focus&&h.question===item.question)
  if(!item.explanation&&previous?.explanation)item.explanation=previous.explanation
  const initial=old||{...data,id,context:input.context,created:at,rev:0,history:[]}
  const history=[item,...initial.history.filter(h=>h.sentence!==item.sentence||(h.mode&&h.mode!==item.mode)||h.source!==item.source||h.focus!==item.focus||h.question!==item.question)]
  // Keep an existing explanation anchored to its original passage.
  return {...initial,rev:initial.rev+1,history,original:old?.original||item}
}
