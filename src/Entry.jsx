import React,{useState,useRef,useEffect} from 'react'
import {samples} from '../samples.js'
import style from './entry.css'
export const demoLine='The model predicts epitope residues on the antigen surface.'
const modes=[
 ['原句',demoLine,'选中原句中的词，可指定讲解重点'],
 ['概念','例如，扩散模型（Diffusion model）','输入中文或英文术语'],
 ['问题','为什么两个系统同时变化，不一定是共同演化？','用自己的话写下疑问']
]
export function Entry({submit,initial={},offline=false,busy=false,onEdit=()=>{}}){
 const [sentence,edit]=useState(initial.sentence||''),[question,ask]=useState(initial.question||''),[focus,pick]=useState(initial.focus||''),[source,cite]=useState(initial.source||''),[context,label]=useState(initial.context||''),[more,toggle]=useState(!!(initial.question||initial.source||initial.context))
 const field=useRef(null)
 const [tab,select]=useState(0)
 const [mode,hint,tip]=modes[tab]
 const change=s=>{edit(s);pick('');onEdit()}
 const run=()=>{if(!busy&&sentence.trim())submit({mode,sentence:sentence.trim(),question:question.trim(),focus,source:source.trim(),context:context.trim()})}
 return <div className="paper-entry">
  <style>{style}</style>
  <div className="pe-modes" role="group" aria-label="输入类型">{modes.map(([name],i)=>
    <button type="button" key={name} aria-pressed={i===tab} onClick={()=>{select(i);onEdit();field.current?.focus()}}>
     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={['M4 6h16M4 12h16M4 18h10','M12 2 3 7v10l9 5 9-5V7L12 2ZM3 7l9 5 9-5M12 12v10','M21 11a9 9 0 0 1-12 8.5L3 21l1.4-5.3A9 9 0 1 1 21 11ZM9 8a3 3 0 1 1 5 2.2q-2 1-2 2.5M12 16h.01'][i]}/>
     </svg>{name}</button>)}</div>
  <label>
   <textarea ref={field} disabled={busy} value={sentence} maxLength={2400} rows={4} aria-label={mode} placeholder={hint} onChange={e=>change(e.target.value)}
    onSelect={e=>{const t=e.currentTarget,s=t.value.slice(t.selectionStart,t.selectionEnd).trim();if(!busy&&s&&s.length<=140&&s!==t.value.trim()){pick(s);onEdit()}}}
    onKeyDown={e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)&&!e.nativeEvent.isComposing){e.preventDefault();run()}}}/>
  </label>
  <div className="pe-row"><span>{focus?<button type="button" className="pe-clear" onClick={()=>{pick('');onEdit()}}>重点讲「{focus}」 ×</button>:tip}</span>
   <button type="button" aria-expanded={more} onClick={()=>toggle(!more)}>{more?'收起':'＋ 补充问题或来源'}</button></div>
  {more&&<div className="pe-extra"><label>具体想问什么？<input maxLength={300} value={question} onChange={e=>{ask(e.target.value);onEdit()}} placeholder="例如，这里的预测等于实验验证吗？"/></label>
  <label>来源与位置<input maxLength={250} value={source} onChange={e=>{cite(e.target.value);onEdit()}} placeholder="论文标题、页码或段落"/></label>
  <label>语境<input maxLength={60} value={context} onChange={e=>{label(e.target.value);onEdit()}} placeholder="例如，抗体识别"/></label></div>}
  <div className="pe-foot"><span>Ctrl + Enter</span>
   <button type="button" className="pe-go" disabled={busy||!sentence.trim()} onClick={run}>{busy?'正在讲解…':offline?'拆开看':'开始讲解'}</button></div>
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
  wait(action.op==='explain'?'正在生成讲解…':'正在读取概念本…');warn('')
  try{
    const data=await request(action)
    const result=action.op==='list'?{kind:'book',page:data}:data
    if(!['book','card'].includes(result?.kind))throw Error('没有收到卡片，请重试。')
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
    <b><svg viewBox="0 0 32 24" aria-hidden="true"><path d="M2 19V9m28 10V9M2 16Q16-6 30 16M2 19h28" stroke="#408aba" strokeWidth="2.5" fill="none" strokeLinecap="round"/><path d="M9 10v8m7-11v11m7-8v8" stroke="#8cc9f0" strokeWidth="2"/></svg>ConceptBridge <span>v{__CB_VERSION__}</span></b>
    {value&&<button type="button" onClick={()=>back()}>返回输入</button>}
    {value?.kind==='card'&&<button type="button" onClick={()=>back(true)}>新问题</button>}
    <button type="button" className="pe-close" aria-label="关闭" onClick={()=>dialog.current.close()}>×</button>
   </div>
   <div hidden={!!value} className="pe-form">
    <fieldset disabled={!!busy}>
     <Entry key={session} busy={!!busy} submit={d=>send({op:'explain',input:d})} onEdit={()=>warn('')}/>
    </fieldset>
    {busy&&<div className="pe-progress" role="status"><progress/>{busy}</div>}
    {error&&<p role="alert">{error}</p>}
    <small>提问和追问会发送给当前模型。缺图或修订首答时可能多请求一次。首次讲解保存在本机，追问只在当前窗口显示。重新提交旧版问题会更新讲解。</small>
    <div className="pe-links">
     <button type="button" disabled={!!busy} onClick={()=>{warn('');show({kind:'samples'})}} title="样卡可离线查看，选择追问时会使用当前模型">查看样卡</button>
     <button type="button" disabled={!!busy} onClick={()=>send({op:'list'})}>打开概念本</button>
    </div>
   </div>
   {value&&<div className="pe-output"><Result value={value} request={request}/></div>}
  </dialog>
 </>
}

const aliases=[['表位','抗原决定簇','epitopes?'],['残基','residues?'],['蛋白质折叠','折叠','folding','folded'],['结合口袋','binding pockets?'],['构象','conformations?'],['结构域','domains?'],['多序列比对','multiple sequence alignments?','msa'],['保守性','序列保守','conservation','conserved'],['嵌入','embeddings?'],['置信度','confidence scores?','confidence'],['共同演化','协同进化','co[- ]?evolution'],['扩散模型','diffusion models?'],['掩码注意力','因果注意力','masked attention'],['专家路由','mixture of experts'],['先进先出','fifo'],['滑动窗口注意力','sliding window attention']]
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
   <polyline points={pts.map(p=>p.join(',')).join(' ')} fill="none" stroke="#325e80" strokeWidth="4"/>
   <path d={'M0 0L'+x+' '+y} stroke="#3685bc" strokeWidth="2.5" strokeDasharray="4 4"/>
   {pts.map(([a,b],i)=><circle key={i} cx={a} cy={b} r={i%12?6.6:8} fill={i%12?'#d7eeff':'#3685bc'} stroke={i%12?'#246fa5':'#245880'} strokeWidth="1.65"/>)}
   <g textAnchor="middle" fontSize="13" fill="#245880" fontWeight="700"><text y="24">A</text><text x={x} y="24">B</text></g>
  </g>
 </svg>
 <div className="pe-bend">拉直<input type="range" min="0" max="100" aria-label="弯曲程度" value={bend} onChange={e=>set(+e.target.value)}/>弯曲</div>
 <div className="pe-stats">沿链 <b>12 段</b>　直线约 <b>{dist.toFixed(1)} 段长</b></div>
 <small>拖动滑块，观察 A 和 B。几何示意只比较距离，不能据此判断真实接触或表位。</small></div>
}
