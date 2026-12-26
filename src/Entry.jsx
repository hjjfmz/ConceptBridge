import React,{useState,useRef,useEffect} from 'react'
import {samples} from '../samples.js'
import style from './entry.css'
export const demoLine='The model predicts epitope residues on the antigen surface.'
const examples=[['论文原句',demoLine],['概念','蛋白质折叠'],['问题','序列上相隔很远的残基，折叠后能挨在一起吗？']]
export function serialize(input){return '/card @'+JSON.stringify(input)}
export function Entry({submit,initial={},offline=false,busy=false,onEdit=()=>{}}){
 const [sentence,edit]=useState(initial.sentence||''),[question,ask]=useState(initial.question||''),[focus,pick]=useState(initial.focus||''),[source,cite]=useState(initial.source||''),[context,label]=useState(initial.context||''),[more,toggle]=useState(!!(initial.question||initial.source||initial.context))
 const field=useRef(null)
 const change=s=>{edit(s);pick('');onEdit()}
 const run=()=>{if(!busy&&sentence.trim())submit({sentence:sentence.trim(),question:question.trim(),focus,source:source.trim(),context:context.trim()})}
 return <div className="paper-entry">
  <style>{style}</style>
  <label>哪句话没读懂？
   <textarea ref={field} disabled={busy} value={sentence} maxLength={2400} rows={3} placeholder="粘贴论文原句，或直接输入一个概念、一个问题…" onChange={e=>change(e.target.value)}
    onSelect={e=>{const t=e.currentTarget,s=t.value.slice(t.selectionStart,t.selectionEnd).trim();if(!busy&&s&&s.length<=140&&s!==t.value.trim()){pick(s);onEdit()}}}
    onKeyDown={e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)&&!e.nativeEvent.isComposing){e.preventDefault();run()}}}/>
  </label>
  <div className="pe-row"><span>{focus?<button type="button" className="pe-clear" onClick={()=>{pick('');onEdit()}}>重点讲「{focus}」 ×</button>:'选中原句中的词，可指定讲解重点'}</span>
   <button type="button" aria-expanded={more} onClick={()=>toggle(!more)}>{more?'收起':'＋ 补充问题或来源'}</button></div>
  {more&&<div className="pe-extra"><label>具体想问什么？<input maxLength={300} value={question} onChange={e=>{ask(e.target.value);onEdit()}} placeholder="例如，这里的预测等于实验验证吗？"/></label>
  <label>来源与位置<input maxLength={250} value={source} onChange={e=>{cite(e.target.value);onEdit()}} placeholder="论文标题、页码或段落"/></label>
  <label>语境<input maxLength={60} value={context} onChange={e=>{label(e.target.value);onEdit()}} placeholder="例如，抗体识别"/></label></div>}
  <div className="pe-foot"><div>试试{examples.map(([name,s])=><button key={name} disabled={busy} onClick={()=>{change(s);ask('');cite('');label('');field.current?.focus()}}>{name}</button>)}</div>
   <button type="button" className="pe-go" disabled={busy||!sentence.trim()} onClick={run}>{busy?'正在讲解…':offline?'拆开看':'讲明白'}</button></div>
 </div>
}

export function Launcher({execute}){
 const dialog=useRef(null),[busy,wait]=useState(false),[error,warn]=useState(''),[session,next]=useState(0)
 async function send(cmd){
  if(busy)return
  wait(true);warn('')
  try{await execute(cmd);dialog.current?.close();next(i=>i+1)}
  catch(e){warn(e.message)}
  finally{wait(false)}
 }
 return <>
  <button type="button" className="pe-launch" title="讲明白 · 解释论文原句、术语或问题" onClick={()=>{dialog.current.showModal();dialog.current.querySelector('textarea')?.focus()}}>讲明白</button>
  <style>{style}</style>
  <dialog className="pe-dialog" ref={dialog} aria-label="论文概念讲解" onKeyDown={e=>e.stopPropagation()} onClick={e=>e.stopPropagation()}>
   <div className="pe-top"><b>ConceptBridge</b><button aria-label="关闭" onClick={()=>dialog.current.close()}>×</button></div>
   <Entry key={session} busy={busy} submit={d=>send(serialize(d))}/>
   {error&&<p role="alert">{error}</p>}
   <small>新讲解会将原句、问题和语境交给当前模型。来源保留在本机与会话记录中。提交后在对话中查看结果。</small>
   <div className="pe-links">{['示例','概念本','复习'].map((name,i)=><button type="button" key={name} disabled={busy} onClick={()=>send('/card '+name)}>{['查看样卡','打开概念本','今天待复习'][i]}</button>)}</div>
  </dialog>
 </>
}

const aliases=[['表位','抗原决定簇','epitopes?'],['残基','residues?'],['蛋白质折叠','折叠','folding','folded'],['结合口袋','binding pockets?'],['构象','conformations?'],['结构域','domains?'],['多序列比对','multiple sequence alignments?','msa'],['保守性','序列保守','conservation','conserved'],['嵌入','embeddings?'],['置信度','confidence scores?','confidence']]
export function findTerms(s){
 return aliases.flatMap((words,i)=>{
  const m=s.match(new RegExp(words.map(w=>/[a-z]/.test(w)?'\\b'+w+'\\b':w).join('|'),'i'))
  return m?[{card:samples[i],focus:m[0],index:m.index}]:[]
 }).sort((a,b)=>a.index-b.index)
}

// A planar chain with twelve equal links. Vary the bend, preserving chain order and link length.
export function Fold(){
 const [bend,set]=useState(80)
 const angle=bend*.01*Math.PI*1.83/12
 let x=0,y=0
 const pts=[[x,y]]
 for(let i=0;i<12;i++){x+=24*Math.cos((i-5.5)*angle);y+=24*Math.sin((i-5.5)*angle);pts.push([x,y])}
 const dist=Math.hypot(x,y)/24
 return <div className="pe-fold"><div className="pe-top"><b>沿链很远，空间也远吗？</b><button onClick={()=>set(bend<50?100:0)}>{bend<50?'折起来':'拉直'}</button></div>
 <svg viewBox="0 0 358 178" role="img" aria-label="示意链两端标为 A 和 B，弯曲后直线距离缩短，沿链始终相隔十二段">
  <g transform={'translate('+(179-x/2)+' '+(78-Math.min(...pts.map(p=>p[1]))/2)+')'}>
   <polyline points={pts.map(p=>p.join(',')).join(' ')} fill="none" stroke="#45716c" strokeWidth="4"/>
   <path d={'M0 0L'+x+' '+y} stroke="#bd5627" strokeWidth="2.5" strokeDasharray="4 4"/>
   {pts.map(([a,b],i)=><circle key={i} cx={a} cy={b} r={i%12?6.6:8} fill={i%12?'#b8e7dc':'#ffa756'} stroke={i%12?'#21695e':'#983d17'} strokeWidth="1.65"/>)}
   <g textAnchor="middle" fontSize="13" fill="#743118" fontWeight="700"><text y="24">A</text><text x={x} y="24">B</text></g>
  </g>
 </svg>
 <div className="pe-bend">拉直<input type="range" min="0" max="100" aria-label="弯曲程度" value={bend} onChange={e=>set(+e.target.value)}/>弯曲</div>
 <div className="pe-stats">沿链 <b>12 段</b>　直线约 <b>{dist.toFixed(1)} 段长</b></div>
 <small>拖动滑块，观察 A 和 B。几何示意只比较距离，不能据此判断真实接触或表位。</small></div>
}
