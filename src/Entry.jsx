import React,{useState,useRef,useLayoutEffect} from 'react'
import style from './entry.css'
import {Positioning,Bridge,Mark} from './Positioning.jsx'
const modes=[
 ['原句','在这里粘贴论文原句'],
 ['概念','输入想了解的概念'],
 ['问题','写下你的疑问']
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
  <div className="pe-modes" role="group" aria-label="输入类型">{modes.map(([name],i)=>
    <button type="button" key={name} aria-pressed={i===tab} onClick={()=>{select(i);pick('');onEdit();field.current?.focus()}}>
     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={['M3 16v-5q0-6 6-7v3q-3 1-3 4h4v7H3ZM14 16v-5q0-6 6-7v3q-3 1-3 4h4v7h-7Z','M12 2 3 7v10l9 5 9-5V7L12 2ZM3 7l9 5 9-5M12 12v10','M21 11a9 9 0 0 1-12 8.5L3 21l1.4-5.3A9 9 0 1 1 21 11ZM9 8a3 3 0 1 1 5 2.2q-2 1-2 2.5M12 16h.01'][i]}/>
     </svg>{name}</button>)}</div>
  <label className="pe-editor">
   {!sentence&&<Bridge compact/>}
   <textarea ref={field} disabled={busy} value={sentence} maxLength={2400} rows={3} aria-label={mode} placeholder={hint} onChange={e=>change(e.target.value)}
    spellCheck={false} onSelect={e=>{const t=e.currentTarget,s=t.value.slice(t.selectionStart,t.selectionEnd).trim();if(reading&&!busy&&s&&s.length<=140&&s!==t.value.trim()){pick(s);onEdit()}}}
    onKeyDown={e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)&&!e.nativeEvent.isComposing){e.preventDefault();run()}}}/>
  </label>
  {reading&&focus&&<div className="pe-row"><button type="button" className="pe-clear" onClick={()=>{pick('');onEdit()}}>重点讲「{focus}」 ×</button></div>}
  {reading&&more&&<div className="pe-extra"><label>想多了解哪一处？<input maxLength={300} value={question} onChange={e=>{ask(e.target.value);onEdit()}} placeholder="例如，作者想强调哪个结果？"/></label>
  <label>语境<input maxLength={60} value={context} onChange={e=>{label(e.target.value);onEdit()}} placeholder="例如，模型泛化能力"/></label></div>}
  <div className="pe-foot">
   {reading?<button type="button" className="pe-see" aria-expanded={more} onClick={()=>{toggle(!more);onEdit()}}>
     <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12M10 4v12"/></svg>{more?'收起补充说明':question.trim()||context.trim()?'编辑补充说明':'补充说明'}</button>
    :<button type="button" className="pe-see" disabled={busy} onClick={onSamples}><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 4q4-1 8 2 4-3 8-2v12q-4-1-8 1-4-2-8-1ZM10 6v11"/></svg>查看样卡</button>}
   <button type="button" className="pe-go" title="Ctrl + Enter" disabled={busy||!sentence.trim()} onClick={run}>{busy?'正在讲解…':tab===0?'读懂原句':'开始讲解'}<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13m-6-6 6 6-6 6"/></svg></button></div>
 </div>
}

export function Launcher({request,Result}){
 const dialog=useRef(null),sending=useRef(false)
 const [about,display]=useState(false)
 const info=useRef(null),returnButton=useRef(null),restoring=useRef(false)
 const leave=()=>{
   restoring.current=true
   display(false)
 }
 useLayoutEffect(()=>{
   if(about)returnButton.current?.focus()
   else if(restoring.current){
     restoring.current=false
     info.current?.focus()
   }
 },[about])
 const [busy,wait]=useState(''),[error,warn]=useState(''),[session,next]=useState(0),[value,show]=useState(null)
 useLayoutEffect(()=>{
   if(!dialog.current)return
   dialog.current.scrollTop=0
   if(dialog.current.open&&!value)dialog.current.querySelector('textarea')?.focus()
 },[value])
 const back=(clear=false)=>{
   show(null);warn('')
   if(clear)next(i=>i+1)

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
    if(!value&&!about)dialog.current.querySelector('textarea')?.focus()
  }}>进入知桥</button>
  <style>{style}</style>
  <dialog className="pe-dialog" ref={dialog} data-result={value?.kind} aria-label={about?'关于知桥':'论文概念讲解'} onCancel={e=>{if(about){e.preventDefault();leave()}}} onClose={()=>display(false)}
    onKeyDown={stop} onClick={stop} onMouseDown={stop} onPointerDown={stop}>
   <div className="pe-top pe-bar">
    <div className="pe-name"><Mark/><b>知桥</b><span>ConceptBridge</span></div>
    {about?<button className="pe-back" type="button" ref={returnButton} onClick={leave}>返回输入</button>:!value&&
      <button type="button" ref={info} aria-label="关于知桥" title="关于知桥" className="pe-info" disabled={!!busy} onClick={()=>display(true)}>
       <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.5"/></svg>
      </button>}
    {value&&<button type="button" onClick={()=>back()}>返回输入</button>}
    {value?.kind==='card'&&<button type="button" onClick={()=>back(true)}>新问题</button>}
    <button type="button" className="pe-close" aria-label="关闭" onClick={()=>dialog.current.close()}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M6 18 18 6"/></svg></button>
   </div>
   {about&&<Positioning/>}
   <div hidden={!!value||about} className="pe-form">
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
