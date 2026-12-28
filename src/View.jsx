import React,{useState,useRef,useLayoutEffect} from 'react'
import {visualFrame} from '../visual.js'
import {presentation} from '../composition.js'
import {Composition} from './Composition.jsx'
import {Diagram} from './Diagram.jsx'
import {samples,previewAnswer} from '../samples.js'
import {doubtsOf,pointsOf} from '../core.js'
import base from './style.css'
import composed from './composition.css'
const css=base+composed

function Figure({frame,report}){
 const dynamic=['visibility','canvas'].includes(frame.scene)
 return <figure className="cb-stage" data-scene={frame.scene}>
  {frame.title&&<h3>{frame.title}</h3>}
  {dynamic?<Composition frame={frame} report={report}/>:<Diagram frame={frame} report={report}/>}
  {frame.caption&&<figcaption className="cb-caption">{frame.caption}</figcaption>}
 </figure>
}
function describe(c,item,back,points,seen,root){
 const figures=c.frames.map((f,i)=>{
   const labels=new Map(f.nodes?.map(n=>[n.id,n.label]))
   const edges=f.edges?.map(e=>[labels.get(e.from),e.label||e.line,labels.get(e.to)].join(' ')).join('；')
   return [f.title,seen[i],f.rule,f.caption,f.a,f.b,[...labels.values()].join('、'),edges?.slice(0,340)].filter(Boolean).join(' ')
 }).join('\n')
 return [c.brief,back,item?.context,item?.question,root,figures,...points.map(p=>p.title+' '+p.text),
   item?.sentence].filter(Boolean).join('\n').slice(0,5000)
}

function Guide({card,request,context,advance,turn,selected}){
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
   const result=request?await request({op:question?'follow':'suggest',topic:card.zh,summary:context(),question,turn,level:card.level||2,original:card.passage?.original,selected}):previewAnswer(card,question)
   if(!box.current)return
   if(question){
     if(!result?.zh||(!result.passage&&!Array.isArray(result.frames)))throw Error('没有收到新讲解，请再选一次。')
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
    <small>{request?'选一个问题，或自己问。':'选出没看懂的地方，试看下一张图。'}</small>
    <div className="cb-options" role="group" aria-label="哪里没懂">
     {options.map(q=><button type="button" key={q} disabled={!!busy} onClick={()=>run(q)}>{q}</button>)}
    </div>
    <form className="cb-ask" onSubmit={e=>{e.preventDefault();if(request&&draft.trim())run(draft.trim())}}>
      <textarea aria-label="自己追问" rows={2} maxLength={600} disabled={!request||!!busy} value={draft}
       onChange={e=>{edit(e.target.value);warn('')}}
       onKeyDown={e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.nativeEvent.isComposing&&e.keyCode!==229){
        e.preventDefault();if(request&&draft.trim()&&!busy)run(draft.trim())
       }}}
       placeholder={request?(card.passage?'针对这句话继续问…':'用自己的话问…'):'在 DSH 中可以输入自己的问题'}/>
      <button type="submit" className="cb-primary" disabled={!request||!!busy||!draft.trim()}>追问</button>
    </form>
    {busy&&<p role="status">{busy==='…'?'正在整理可能的疑问…':'正在重新讲解「'+busy+'」'}</p>}
    {error&&<p role="alert">{error} {!options.length?<button onClick={()=>run()}>重试</button>:'可以重新选择或修改后再问。'}</p>}
   </>}
 </div>
}

function Passage({card,request,turn,root,advance,reading}){
 const {original,parts,focus,answer,reply,detail}=card.passage
 const pos=focus?original.indexOf(focus):-1
 const [at,choose]=useState(()=>{
   const picked=parts.findIndex(p=>p.from<=pos&&pos<p.to)
   return picked>=0?picked:Math.max(0,parts.findIndex(p=>/主要发现|主句|结论|关键差异|核心/.test(p.role)))
 })
 const active=parts[at]
 const selected=active?original.slice(active.from,active.to):focus
 const context=()=>[card.brief,answer,detail,reading?.question,reading?.context,active?.role,active?.note,root].filter(Boolean).join(' ').slice(0,5000)
 return <article className="cb-sentence">
  <h2>{reply?'接着读':'整句意思'}</h2>
  <p className="cb-meaning">{card.brief}</p>
  {(answer||detail)&&<p className="cb-detail">{answer||detail}</p>}
  {reply?<details><summary>查看原句</summary><p className="cb-line">{original}</p></details>:<>
   <div className="cb-linehead"><b>原句</b>{active&&<small>点选片段，看它在句中的作用</small>}</div>
   <p className="cb-line">{active?<>
    {parts.map(({from,to},i)=><React.Fragment key={from}>
     {original.slice(i?parts[i-1].to:0,from)}
     <span role="button" tabIndex={0} aria-pressed={at===i}
       onClick={()=>choose(i)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();choose(i)}}}>{original.slice(from,to)}</span>
    </React.Fragment>)}
    {original.slice(parts.at(-1).to)}
   </>:original}</p>
   {active&&<div className="cb-parts">
    <div className="cb-roles" role="group" aria-label="句子结构">{parts.map((p,i)=>
       <button key={i} type="button" aria-pressed={i===at} onClick={()=>choose(i)}>{p.role}</button>)}</div>
    <p aria-live="polite">{active.note}</p>
   </div>}
  </>}
  {request&&<Guide card={card} turn={turn} request={request} selected={selected} context={context} advance={advance}/>}
 </article>
}

function Reading({card,reading,request,root,advance,turn}){
 const seen=useRef({})
 if(card.passage)return <Passage {...{card,request,turn,root,advance,reading}}/>
 const c=presentation(card)
 const item=reading||c.original
 const points=pointsOf(c.points)
 const back=c.back
 const detail=back&&back!==c.brief&&!points.some(p=>p.text===back)
 return <article className="cb-card">
    <div className="cb-heading"><h2>{c.zh} {c.en&&<span lang="en">{c.en}</span>}</h2></div>
    <p className="cb-brief">{c.brief}</p>
    {detail&&<div className="cb-reading"><p>{back}</p></div>}
    {c.frames.map((f,i)=><Figure key={i} frame={f.title||['visibility','canvas'].includes(f.scene)?f:visualFrame(c,i)}
      report={s=>{seen.current[i]=s}}/>)}
    {c.partial&&<small>{c.frames.length?'部分图形无法显示，已保留文字讲解。':'本次未能生成有效图解，已保留文字讲解。'}</small>}
    {points.length>0&&<details className="cb-points">
      <summary>补充理解</summary>
      <ul>{points.map(({title,text},i)=><li key={i}>{title&&<b>{title}</b>}{text}</li>)}</ul>
    </details>}
    <Guide card={c} turn={turn} request={request} context={()=>describe(c,item,back,points,seen.current,root)} advance={advance}/>
 </article>
}

// Only the open view and its back path live in memory. Keep diagram selections on return.
export function Card({card,reading,request}){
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
 const initial=reading||card.original
 const root=[card.zh,card.passage?'':initial?.sentence?.slice(0,850),initial?.context,initial?.question,...trail.slice(-3).map(t=>t.question)].filter(Boolean).join(' ')
 return <div className="cb-reader" data-follow={depth>0} ref={host}>
   {depth>0&&<div key="previous" className="cb-step"><button type="button" className="cb-return" onClick={()=>set(t=>t.slice(0,-1))}>‹ 返回上一步</button><b>{trail.at(-1).question}</b></div>}
   {[{card,reading},...trail].map((props,i)=>(
     <section key={i} hidden={i!==depth}>
       <Reading {...props} turn={i+1} request={request} root={i?root:''} advance={(card,question)=>set(t=>[...t,{card,question}])}/>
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
      <Card key={c.id} card={c} request={request}/>
      <div className="cb-samplefoot"><small>教学例句 · 仅作示意</small>
      <button onClick={()=>select((index+1)%samples.length)}>下一张样卡 ›</button></div>
    </div>
  </div>
}
export function Row({request,value}){
 if(value.kind==='samples')return <Gallery request={request}/>
 return <div className="cb"><style>{css}</style>
   <Card card={value.card} reading={value.reading} request={request}/>
 </div>
}
