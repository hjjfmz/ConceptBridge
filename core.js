// Plain data only. Scene names select fixed illustrations, never executable content.
export const scenes = ['door','beads','fold','dock','pocket','highlight','pair','group','path','match','map','change']
export const key = s => s.normalize('NFKC').trim().replace(/\s+/g,' ').toLowerCase()
export function day(when, n=0) {
  const d=new Date(when)
  d.setDate(d.getDate()+n)
  return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
}
export function schedule(card,remember,now) {
  const gaps=[1,3,7,14,30]
  const level=remember?Math.min(card.level+1,gaps.length-1):0
  return {...card, level, lastReview:now.toISOString(), remembered:remember, due:day(now,gaps[level]), rev:card.rev+1}
}
export function clean(data,sentence) {
  const get=(obj,k,n)=>{
    const v=obj?.[k]
    if(typeof v!=='string'||!v.trim()||v.trim().length>n) throw Error('卡片字段 '+k+' 缺失或过长，请缩短原句重试。')
    return v.trim()
  }
  const card={}
  for(const [k,n] of Object.entries({zh:60,en:100,focus:140,brief:160,back:180,analogy:160,limit:180,question:180,answer:110,why:220})) card[k]=get(data,k,n)
  if(!sentence.includes(card.focus)) throw Error('没在原文中找到对应词。请用【】标出想问的词再试。')
  if(!Array.isArray(data.frames)||data.frames.length!==2) throw Error('前两格画面不完整，请重试。')
  card.frames=data.frames.map(fr=>{
    if(!scenes.includes(fr.scene)) throw Error('画面类型不支持，请重试。')
    return {scene:fr.scene,a:get(fr,'a',12),b:get(fr,'b',12),caption:get(fr,'caption',150)}
  })
  // Optional for existing v1 records, required by the new question entry.
  if(typeof data.anchor==='string'&&data.anchor.trim()&&data.anchor.trim().length<=140&&sentence.includes(data.anchor.trim()))card.anchor=data.anchor.trim()
  if(data.boundary!==undefined)card.boundary=get(data,'boundary',180)
  if(data.prerequisite!==undefined)card.prerequisite=get(data,'prerequisite',150)
  return card
}
export function readEntry(value){
  if(!value||typeof value!=='object')throw Error('请填写原句或问题。')
  const {sentence,focus='',source='',context='',question=''}=value
  if([sentence,focus,source,context,question].some(s=>typeof s!=='string')||!sentence.trim()||
    sentence.length>2400||focus.length>140||source.length>250||context.length>60||question.length>300)
    throw Error('请检查原句、问题和来源的长度。')
  if(focus.trim()&&!sentence.trim().includes(focus.trim()))throw Error('请在原句里重新选词。')
  return {sentence:sentence.trim(),focus:focus.trim()||undefined,source:source.trim(),context:context.trim(),question:question.trim(),reading:true}
}
export function parse(text) {
  const [raw,source='',context='',...rest]=text.split(/\s*[|｜]\s*/).map(x=>x.trim())
  if(!raw||raw.length>2400||source.length>250||context.length>60||rest.length) throw Error('格式为 /card 术语或原句 | 来源及位置 | 语境。原句限 2400 字。')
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
  const item={sentence:input.sentence,source:input.source,focus:input.focus||data?.focus||old?.history.find(h=>h.sentence===input.sentence)?.focus||input.sentence,at}
  if(input.question)item.question=input.question
  if(input.reading&&data)item.explanation={back:data.back,anchor:data.anchor,boundary:data.boundary,prerequisite:data.prerequisite}
  const previous=old?.history.find(h=>h.sentence===item.sentence&&h.focus===item.focus&&h.question===item.question)
  if(!item.explanation&&previous?.explanation)item.explanation=previous.explanation
  const initial=old||{...data,id,context:input.context,created:at,level:0,rev:0,remembered:null,lastReview:null,due:day(now,1),history:[]}
  const history=[item,...initial.history.filter(h=>h.sentence!==item.sentence||h.source!==item.source||h.focus!==item.focus||h.question!==item.question)]
  // Keep an existing explanation anchored to its original passage.
  return {...initial,rev:initial.rev+1,history,original:old?.original||item}
}
