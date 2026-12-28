// All drawings are data. Only named primitives are admitted, never markup or code.
const fail=()=>{throw Error('图解结构不完整，请重新生成。')}
function list(value,max,min=0){
 if(!Array.isArray(value)||value.length<min||value.length>max)fail()
 return value
}
function word(x,max=16){
 if(typeof x!=='string'||!x.trim()||x.trim().length>max)fail()
 return x.trim()
}
function index(x,max){
 if(!Number.isInteger(x)||x<0||x>max)fail()
 return x
}
const point=n=>({x:index(n.x,4),y:index(n.y,3)})
function distinct(nodes){
 if(new Set(nodes.map(n=>n.x+','+n.y)).size!==nodes.length)fail()
}
export function composition(f){
 const meta={scene:f.scene,title:word(f.title||'图解',28),caption:f.caption?word(f.caption,200):''}
 if(f.scene==='visibility'){
  const items=list(f.items,10,2).map(x=>word(x,10))
  const rule=f.rule
  if(!['causal','window','custom','all'].includes(rule))fail()
  const diagram={...meta,items,rule,current:index(f.current??Math.floor((items.length-1)/2),items.length-1)}
  if(rule==='window')diagram.radius=index(f.radius,items.length-1)
  if(rule==='custom'){
   diagram.rows=list(f.rows,items.length,items.length).map(row=>{
    if(typeof row!=='string'||row.length!==items.length||/[^01]/.test(row))fail()
    return row
   })
  }
  return diagram
 }
 if(f.scene!=='canvas')fail()
 const nodes=list(f.nodes,16,1).map(n=>({
  ...point(n),id:word(n.id,16),label:word(n.label,16),
  shape:['box','circle','diamond','dot'].includes(n.shape)?n.shape:'box',
  tone: ['blue','violet','amber','slate'].includes(n.tone)?n.tone:'blue',
  ...(n.note?{note:word(n.note,100)}:{})
 }))
 const ids=new Set(nodes.map(n=>n.id))
 if(ids.size!==nodes.length)fail()
 distinct(nodes)
 const ref=x=>ids.has(x)?x:fail()
 const edges=list(f.edges??[],28).map(e=>{
  if(e.from===e.to)fail()
  return {from:ref(e.from),to:ref(e.to),label:e.label?word(e.label,10):'',
    line:['link','dashed','both'].includes(e.line)?e.line:'arrow'}
 })
 const states=list(f.states??[],8).map(s=>{
  const move=list(s.move??[],nodes.length).map(m=>({id:ref(m.id),...point(m)}))
  if(new Set(move.map(m=>m.id)).size!==move.length)fail()
  const active=list(s.active??[],nodes.length).map(ref)
  const hidden=list(s.hidden??[],nodes.length).map(ref)
  if(active.some(id=>hidden.includes(id)))fail()
  const shown=nodes.filter(n=>!hidden.includes(n.id))
  if(!shown.length)fail()
  distinct(shown.map(n=>move.find(m=>m.id===n.id)||n))
  return {name:word(s.name,16),active,hidden,move,note:s.note?word(s.note,150):''}
 })
 return {...meta,nodes,edges,states}
}
export function visibility(f,i){
 return f.items.map((_,j)=>Number(f.rule==='custom'?f.rows[i][j]==='1':
  f.rule==='all'||(j<=i&&(f.rule!=='window'||j>=i-f.radius))))
}
export const causalFigure=composition({scene:'visibility',rule:'causal',current:2,
 title:'读到这里，能看到哪些词？',items:['今天','天气','很','好','适合','散步'],
 caption:'训练时可以把整句放进去。掩码挡住右边的词，让模型只能根据已读到的内容预测下一个词。'})
export const causalBrief='以自回归生成中的因果掩码为例，每个位置可以关注自己和前面的位置，不能偷看后面的词。'
// Illustrate an existing image-diffusion explanation even if the saved response omitted frames.
export function diffusionFigure(card,question=''){
 const name=[card.zh,card.en,question].join(' ')
 const text=name+' '+card.brief+' '+card.back
 if(!/扩散模型|diffusion model|去噪生成|多步去噪|multi.step denois/i.test(text)||
    /蛋白|分子|物理扩散|气体|热传导|机器人|动作规划|语音|音频|时间序列|图扩散|graph diffusion/i.test(text))return
 if(/一步|单步|one.step|single.step/i.test(name)&&/多步|分步|multi.step/i.test(name))
   return {scene:'sampling',title:'一次生成与逐步更新',a:'一步生成',b:'多步生成',caption:'两行使用同一张示意图，比较更新次数。实际画质取决于模型和训练方式。'}
 if(!/图像|图画|图片|画面|像素|image|文生图|生成图|绘画/i.test(text)&&
    !/为什么.*扩散模型|扩散模型.*(优势|好处|用途)|why.*diffusion model/i.test(name))return
 return {scene:'denoise',title:'从噪声到图像，每一步改变什么？',a:'随机噪声',b:'生成图像',
   caption:'以图像生成为例。拖动滑块，看画面怎样逐渐成形。图中用预设景物演示中间状态。'}
}
export function presentation(card,reading=card.history?.[0]){
 const reply=reading?.explanation
 const v=reply?.visual?{...card,points:undefined,doubts:undefined,analogy:'',limit:'',question:'',answer:'',why:'',partial:false,...reply.visual,back:reply.back}:card
 if(!v.frames?.length){
   const frame=diffusionFigure(v,reading?.question||reading?.sentence)
   if(frame)return {...v,frames:[frame],partial:false}
 }
 const name=v.zh+' '+v.en
 const causal=/因果掩码|因果注意力|causal (?:self[- ])?attention/i.test(name)||
   (/掩码注意力|masked (?:self[- ])?attention/i.test(name)&&/未来|偷看|后续|后面|因果|自回归|future/i.test(v.brief))
 if(v.points?.length||!causal||/填充|padding|滑动窗口|局部注意力|双向注意力/i.test(name+v.brief))return v
 if(v.frames?.some(f=>f.scene==='visibility'))return v
 return {...v,brief:causalBrief,frames:[causalFigure],analogy:'',limit:''}
}
