import React,{useState,useRef,useEffect} from 'react'
import style from './entry.css'
import {Positioning} from './Positioning.jsx'
const demoLine='Although the model performed well on familiar data, its accuracy dropped on new datasets.'
const modes=[
 ['原句','粘贴完整原句即可解读。\n'+demoLine],
 ['概念','例如，扩散模型（Diffusion model）'],
 ['问题','为什么两个系统同时变化，不一定是共同演化？']
]
export function Entry({submit,initial={},onSamples,busy=false,onEdit=()=>{}}){
 const [sentence,edit]=useState(initial.sentence||''),[question,ask]=useState(initial.question||''),[focus,pick]=useState(initial.focus||''),[context,label]=useState(initial.context||''),[more,toggle]=useState(!!(initial.question||initial.context))
 const field=useRef(null)
 const [tab,select]=useState(0)
 const [mode,hint]=modes[tab]
 const reading=mode==='原句'
 const change=s=>{edit(s);pick('');onEdit()}
 const run=()=>{
   if(busy||!sentence.trim())return
   const input={mode,sentence:sentence.trim()}
   if(reading){
     if(focus)input.focus=focus
     if(question.trim())input.question=question.trim()
     if(context.trim())input.context=context.trim()
   }
   submit(input)
 }
 return <div className="paper-entry">
  <style>{style}</style>
  <Positioning/>
  <div className="pe-modes" role="group" aria-label="输入类型">{modes.map(([name],i)=>
    <button type="button" key={name} aria-pressed={i===tab} onClick={()=>{select(i);pick('');onEdit();field.current?.focus()}}>
     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={['M4 6h16M4 12h16M4 18h10','M12 2 3 7v10l9 5 9-5V7L12 2ZM3 7l9 5 9-5M12 12v10','M21 11a9 9 0 0 1-12 8.5L3 21l1.4-5.3A9 9 0 1 1 21 11ZM9 8a3 3 0 1 1 5 2.2q-2 1-2 2.5M12 16h.01'][i]}/>
     </svg>{name}</button>)}</div>
  <label>
   <textarea ref={field} disabled={busy} value={sentence} maxLength={2400} rows={4} aria-label={mode} placeholder={hint} onChange={e=>change(e.target.value)}
    onSelect={e=>{const t=e.currentTarget,s=t.value.slice(t.selectionStart,t.selectionEnd).trim();if(reading&&!busy&&s&&s.length<=140&&s!==t.value.trim()){pick(s);onEdit()}}}
    onKeyDown={e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)&&!e.nativeEvent.isComposing){e.preventDefault();run()}}}/>
  </label>
  {reading&&focus&&<div className="pe-row"><button type="button" className="pe-clear" onClick={()=>{pick('');onEdit()}}>重点讲「{focus}」 ×</button></div>}
  {reading&&more&&<div className="pe-extra"><label>想多了解哪一处？<input maxLength={300} value={question} onChange={e=>{ask(e.target.value);onEdit()}} placeholder="例如，作者想强调哪个结果？"/></label>
  <label>语境<input maxLength={60} value={context} onChange={e=>{label(e.target.value);onEdit()}} placeholder="例如，模型泛化能力"/></label></div>}
  <div className="pe-foot">
   {reading?<button type="button" className="pe-see" aria-expanded={more} onClick={()=>{toggle(!more);onEdit()}}>{more?'收起补充说明':question.trim()||context.trim()?'编辑补充说明':'＋ 补充说明'}</button>
    :<button type="button" className="pe-see" disabled={busy} onClick={onSamples}>查看样卡</button>}
   <button type="button" className="pe-go" title="Ctrl + Enter" disabled={busy||!sentence.trim()} onClick={run}>{busy?'正在讲解…':tab===0?'读懂原句':'开始讲解'}</button></div>
 </div>
}

export function Launcher({request,Result}){
 const dialog=useRef(null),sending=useRef(false)
 const [busy,wait]=useState(''),[error,warn]=useState(''),[session,next]=useState(0),[value,show]=useState(null)
 useEffect(()=>{if(dialog.current)dialog.current.scrollTop=0},[value])
 const back=(clear=false)=>{
   show(null);warn('')
   if(clear)next(i=>i+1)
   requestAnimationFrame(()=>dialog.current?.querySelector('textarea')?.focus())
 }
 async function send(action){
  if(sending.current)return
  sending.current=true
  wait(action.input.mode==='原句'?'正在梳理句意…':'正在生成讲解…');warn('')
  try{
    const result=await request(action)
    if(result?.kind!=='card'||!result.card)throw Error('没有收到讲解，请重试。')
    show(result)
  }catch(e){warn(e?.message||'暂时无法读取结果，请保留输入后重试。')}
  finally{sending.current=false;wait('')}
 }
 const stop=e=>e.stopPropagation()
 return <>
  <button type="button" className="pe-launch" title="ConceptBridge · 讲解原句、概念或问题" onClick={e=>{
    e.stopPropagation()
    if(!dialog.current.open)dialog.current.showModal()
    if(!value)dialog.current.querySelector('textarea')?.focus()
  }}>进入知桥</button>
  <style>{style}</style>
  <dialog className="pe-dialog" ref={dialog} data-result={value?.kind} aria-label="论文概念讲解"
    onKeyDown={stop} onClick={stop} onMouseDown={stop} onPointerDown={stop}>
   <div className="pe-top pe-bar">
    <b><svg viewBox="0 0 32 24" aria-hidden="true"><path d="M2 19V9m28 10V9M2 16Q16-6 30 16M2 19h28" stroke="#408aba" strokeWidth="2.5" fill="none" strokeLinecap="round"/><path d="M9 10v8m7-11v11m7-8v8" stroke="#8cc9f0" strokeWidth="2"/></svg>知桥 ConceptBridge <span>v{__CB_VERSION__}</span></b>
    {value&&<button type="button" onClick={()=>back()}>返回输入</button>}
    {value?.kind==='card'&&<button type="button" onClick={()=>back(true)}>新问题</button>}
    <button type="button" className="pe-close" aria-label="关闭" onClick={()=>dialog.current.close()}>×</button>
   </div>
   <div hidden={!!value} className="pe-form">
    <fieldset disabled={!!busy}>
     <Entry key={session} onSamples={()=>{warn('');show({kind:'samples'})}} busy={!!busy} submit={d=>send({op:'explain',input:d})} onEdit={()=>warn('')}/>
    </fieldset>
    {busy&&<div className="pe-progress" role="status"><progress/>{busy}</div>}
    {error&&<p role="alert">{error}</p>}
   </div>
   {value&&<div className="pe-output"><Result value={value} request={request}/></div>}
  </dialog>
 </>
}
