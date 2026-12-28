import React,{useState,useRef,useLayoutEffect} from 'react'
import {Fold} from './Entry.jsx'
import entryStyle from './entry.css'
import {visualFrame} from '../visual.js'
import {presentation} from '../composition.js'
import {Composition} from './Composition.jsx'
import {Diagram} from './Diagram.jsx'
import {samples,previewAnswer} from '../samples.js'
import {doubtsOf,pointsOf} from '../core.js'
import base from './style.css'
import composed from './composition.css'
const css=base+composed

function Quote({item}){
  const [evidence,toggle]=useState(false)
  const fragment=evidence&&item.explanation?.anchor||item.focus
  const i=item.sentence.indexOf(fragment)
  return <div className="cb-quote"><div>{i<0?item.sentence:<>{item.sentence.slice(0,i)}<mark>{fragment}</mark>{item.sentence.slice(i+fragment.length)}</>}</div>
    <small>{item.source||'未注明来源'}</small>
    {item.question&&<p>提问　{item.question}</p>}
    {item.explanation&&<div className="cb-reading"><p>{item.explanation.back}</p>
      {item.explanation.anchor&&<button type="button" aria-pressed={evidence} onClick={()=>toggle(!evidence)}>{evidence?'标回概念词':'定位判断用词 · '+item.explanation.anchor}</button>}
      {item.explanation.boundary&&<p><strong>判断边界　</strong>{item.explanation.boundary}</p>}
      {item.explanation.prerequisite&&<details><summary>补一个前置概念</summary>{item.explanation.prerequisite}</details>}</div>}</div>
}
function Figure({frame,report}){
 const dynamic=['visibility','canvas'].includes(frame.scene)
 return <figure className="cb-stage" data-scene={frame.scene}>
  {frame.title&&<h3>{frame.title}</h3>}
  {dynamic?<Composition frame={frame} report={report}/>:<Diagram frame={frame} report={report}/>}
  {frame.caption&&<figcaption className="cb-caption">{frame.caption}</figcaption>}
 </figure>
}
function notes(c,back){
 const points=pointsOf(c.points)
 if(points.length)return points
 // Read older explanations in place, without changing their files or requesting a model.
 const legacy=[c.analogy,c.limit].filter(Boolean).join(' ')
 const text=legacy||back||c.brief
 return [{title:'',text}]
}
function describe(c,item,back,points,seen,root){
 const figures=c.frames.map((f,i)=>{
   const labels=new Map(f.nodes?.map(n=>[n.id,n.label]))
   const edges=f.edges?.map(e=>[labels.get(e.from),e.label||e.line,labels.get(e.to)].join(' ')).join('；')
   return [f.title,seen[i],f.rule,f.caption,f.a,f.b,[...labels.values()].join('、'),edges?.slice(0,340)].filter(Boolean).join(' ')
 }).join('\n')
 return [c.brief,back,c.context,item?.question,root,figures,...points.map(p=>p.title+' '+p.text),
   item?.sentence].filter(Boolean).join('\n').slice(0,5000)
}

function Guide({card,request,context,advance,turn}){
 const [expanded,toggle]=useState(false),[options,set]=useState(()=>doubtsOf(card.doubts))
 const [busy,wait]=useState(''),[error,warn]=useState('')
 const [draft,edit]=useState('')
 const lock=useRef(false),box=useRef(null)
 // A late response must not replace a card the reader navigated back to.
 useLayoutEffect(()=>{
   if(expanded)box.current?.scrollIntoView({block:'nearest'})
 },[expanded,options,busy,error])
 async function run(question){
  if(lock.current)return
  lock.current=true
  warn('');wait(question||'…')
  try{
   const result=request?await request({op:question?'follow':'suggest',topic:card.zh,summary:context(),question,turn,level:card.level||2}):previewAnswer(card,question)
   if(!box.current)return
   if(question){
     if(!result?.zh||!Array.isArray(result.frames))throw Error('没有收到新讲解，请再选一次。')
     advance(result,question)
   }else{
     const list=doubtsOf(result?.doubts)
     if(!list.length)throw Error('暂时没有得到具体问题。')
     set(list)
   }
  }catch(e){warn(e.message||'暂时无法生成讲解，请重试。')}
  finally{lock.current=false;wait('')}
 }
 if(!request&&!options.length)return <small className="cb-end">离线示例到这里结束。在 DSH 里可以继续追问。</small>
 return <div className="cb-guide" ref={box}>
   <button type="button" aria-expanded={expanded} className="cb-help" disabled={!!busy}
     onClick={()=>{toggle(!expanded);warn('');if(!expanded&&!options.length&&!draft.trim())run()}}>
     没懂？<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none"/></svg>
   </button>
   {expanded&&<>
    <small>{request?'选一个问题，或直接写下你的疑惑。':'选出没看懂的地方，试看下一张图。'}</small>
    <div className="cb-options" role="group" aria-label="哪里没懂">
     {options.map(q=><button type="button" key={q} disabled={!!busy} onClick={()=>run(q)}>{q}</button>)}
    </div>
    <form className="cb-ask" onSubmit={e=>{e.preventDefault();if(request&&draft.trim())run(draft.trim())}}>
      <textarea aria-label="自己追问" rows={2} maxLength={600} disabled={!request||!!busy} value={draft}
       onChange={e=>{edit(e.target.value);warn('')}}
       onKeyDown={e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.nativeEvent.isComposing&&e.keyCode!==229){
        e.preventDefault();if(request&&draft.trim()&&!busy)run(draft.trim())
       }}}
       placeholder={request?'用自己的话问，比如「这一步为什么有用？」':'在 DSH 中可以输入自己的问题'}/>
      <button type="submit" className="cb-primary" disabled={!request||!!busy||!draft.trim()}>追问</button>
    </form>
    {busy&&<p role="status">{busy==='…'?'正在整理可能的疑问…':'正在重新讲解「'+busy+'」'}</p>}
    {error&&<p role="alert">{error} {!options.length?<button onClick={()=>run()}>重试</button>:'可以重新选择或修改后再问。'}</p>}
   </>}
 </div>
}

function Reading({card,sample,reading,request,root,advance,turn}){
 const c=presentation(card,reading)
 const item=reading||c.history?.[0]||c.original
 const back=item?.explanation?.back||c.back
 const isPassage=item?.mode==='原句'||(!item?.mode&&item?.sentence!==item?.focus)
 const points=notes(c,back)
 const seen=useRef({})
 const detail=back&&back!==c.brief&&!points.some(p=>p.text===back)
 return <article className="cb-card">
    <div className="cb-heading"><h2>{c.zh} <span lang="en">{c.en}</span></h2>{c.context&&<small>{c.context}</small>}</div>
    <p className="cb-brief">{c.brief}</p>
    {isPassage&&item&&<Quote item={detail?(item.explanation?item:{...item,explanation:{back}}):{...item,explanation:undefined}}/>}
    {!isPassage&&detail&&<div className="cb-reading"><p>{back}</p></div>}
    {c.frames.map((f,i)=><Figure key={i} frame={f.title||['visibility','canvas'].includes(f.scene)?f:visualFrame(c,i)}
      report={s=>{seen.current[i]=s}}/>)}
    {c.partial&&<small>{c.frames.length?'部分图形无法显示，已保留文字讲解。':'本次未能生成有效图解，已保留文字讲解。'}</small>}
    <section className="cb-points" aria-label="补充理解">
      <h3>补充理解</h3>
      <ul>{points.map(({title,text},i)=><li key={i}>{title&&<b>{title}</b>}{text}</li>)}</ul>
    </section>
    <Guide card={c} turn={turn} request={request} context={()=>describe(c,item,back,points,seen.current,root)} advance={advance}/>
    {!sample&&c.history?.length>0&&<details className="cb-history"><summary>原句与来源 · {c.history.length} 条</summary>{c.history.map((h,i)=><Quote key={i} item={h}/>)}</details>}
 </article>
}

// Only the open view and its back path live in memory. Keep diagram selections on return.
export function Card({card,reading,sample=false,request}){
 const [trail,set]=useState([])
 const host=useRef(null),last=useRef(0)
 const depth=trail.length
 useLayoutEffect(()=>{
   if(last.current===depth)return
   const next=depth>last.current
   last.current=depth
   const target=host.current.querySelector(next?'.cb-return':':scope > section:not([hidden]) .cb-help')
   target?.focus({preventScroll:true})
   target?.scrollIntoView({block:next?'start':'center'})
 },[depth])
 const initial=reading||card.history?.[0]
 const root=[card.zh,initial?.sentence?.slice(0,850),initial?.question,...trail.slice(-3).map(t=>t.question)].filter(Boolean).join(' ')
 return <div className="cb-reader" data-follow={depth>0} ref={host}>
   {depth>0&&<div key="previous" className="cb-step"><button type="button" className="cb-return" onClick={()=>set(t=>t.slice(0,-1))}>‹ 上一张</button><b>{trail.at(-1).question}</b></div>}
   {[{card,reading,sample},...trail].map((props,i)=>(
     <section key={i} hidden={i!==depth}>
       <Reading {...props} turn={i+1} request={request} root={i?root:''} advance={(card,question)=>set(t=>[...t,{card,question,sample:true}])}/>
     </section>
   ))}
 </div>
}

export function Gallery({request}){
  const [index,select]=useState(()=>samples.findIndex(c=>c.id==='whyDiffusion'))
  const c=samples[index]
  return <div className="cb cb-gallery"><style>{css}</style>
    <div className="cb-main">
      <select aria-label="选择样卡" value={index} onChange={e=>select(+e.target.value)}>{samples.map((s,i)=><option key={i} value={i}>样卡 {i+1} · {s.zh} / {s.en}</option>)}</select>
      <Card key={c.id} card={c} sample request={request}/>
      <div className="cb-samplefoot"><small>教学例句 · 仅作示意</small>
      <button onClick={()=>select((index+1)%samples.length)}>下一张样卡 ›</button></div>
    </div>
  </div>
}
function Book({page,request}){
  const [p,update]=useState(page),[query,search]=useState(page.query),[card,open]=useState(null)
  const [confirm,ask]=useState(false),[busy,wait]=useState(false)
  const [msg,note]=useState(''),[error,warn]=useState('')
  const run=async fn=>{if(busy)return;wait(true);warn('');note('');try{await fn()}catch(e){warn(e.message)}finally{wait(false)}}
  const list=async(offset=0,q=query)=>{
    const next=await request({op:'list',query:q,offset})
    update(next);search(q);open(null);ask(false)
  }
  const select=async row=>{
    const c=await request({op:'open',id:row.id})
    open(c);ask(false)
  }
  const remove=()=>run(async()=>{
    await request({op:'remove',id:card.id,rev:card.rev,confirm:card.id})
    open(null);await list(p.start,p.query);note('已从概念本移除。')
  })
  return <div className="cb-book">
    <div className="cb-header"><b>概念本</b><button disabled={busy} onClick={()=>run(()=>card?list(p.start,p.query):list(0,''))}>{card?'‹ 返回列表':'刷新'}</button></div>
    {error&&<p role="alert">{error}</p>}
    {busy&&<progress aria-label="正在读写概念本"/>}{msg&&<p role="status">{msg}</p>}
    {card?<div>
      <Card key={card.id} card={card} request={request}/>
      <div className="cb-actions">
        {confirm?<><button onClick={()=>ask(false)}>取消</button><button disabled={busy} onClick={remove}>确认从概念本删除</button></>:<button onClick={()=>ask(true)}>删除</button>}
      </div>
    </div>:<>
      <form onSubmit={e=>{e.preventDefault();run(()=>list())}}><input aria-label="搜索" maxLength={2400} placeholder="中文、英文、原句或来源" value={query} onChange={e=>search(e.target.value)}/><button disabled={busy}>搜索</button></form>
      <small>共 {p.total} 个概念</small>
      <div className="cb-rows">{p.rows.map(r=><button key={r.id} disabled={busy} onClick={()=>run(()=>select(r))}>
        <span><b>{r.zh}</b> {r.en} {r.context&&'· '+r.context}<small>{r.source}</small></span><span>›</span></button>)}</div>
      {!p.rows.length&&<p>{p.query?'没找到匹配项。清空搜索框后再搜索。':'还没有讲解，返回输入即可开始。'}</p>}
      <div className="cb-actions">{p.start>0&&<button disabled={busy} onClick={()=>run(()=>list(p.start-20,p.query))}>上一页</button>}
      {p.start+20<p.total&&<button disabled={busy} onClick={()=>run(()=>list(p.start+20,p.query))}>下一页</button>}</div>
    </>}
  </div>
}
function Saved({value,request}){
  const [page,set]=useState(null),[error,warn]=useState('')
  if(page)return <><button onClick={()=>set(null)}>‹ 回到这张卡</button><Book page={page} request={request}/></>
  return <div className="cb-saved"><div className="cb-header"><small>{value.reused?'已找到旧卡':'已收进概念本'}</small>
    <button onClick={async()=>{try{set(await request({op:'list'}))}catch(e){warn(e.message)}}}>打开概念本</button></div>
    {error&&<p role="alert">{error}</p>}
    <Card card={value.card} reading={value.reading} request={request}/>
    {['表位','蛋白质折叠','氨基酸残基'].includes(value.card.zh)&&<details><summary>拖动试试，沿链距离和空间距离一样吗？</summary><style>{entryStyle}</style><Fold/></details>}</div>
}
export function Row({request,value}){
  if(value.kind==='samples')return <Gallery request={request}/>
  return <div className="cb"><style>{css}</style>
    {value.kind==='book'?<Book page={value.page} request={request}/>:<Saved value={value} request={request}/>}
  </div>
}
