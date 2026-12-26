import React,{useState,useRef} from 'react'
import {Card} from './View.jsx'
import {Entry,findTerms,demoLine,Fold,serialize} from './Entry.jsx'
import {samples} from '../samples.js'
import css from './style.css'
import layout from './workspace.css'
const text={
 [demoLine]:['模型在抗原表面寻找可能被抗体识别的氨基酸单元。','predicts 表示给出预测。原句没有报告实验验证或准确率。'],
 '序列上相隔很远的残基，折叠后能挨在一起吗？':['有可能。沿链数，两个位置隔着很多单元。把链弯起来，两个位置就可能靠得很近。','即使靠近，也不能只据此判断它们属于同一个表位。'],
 '蛋白质折叠':['一条链的连接顺序不变，各个位置在空间中重新排列。','示意图只演示距离变化，不能预测真实蛋白质的形状。']
}
function Copy({input}){
 const [state,set]=useState('')
 const line=serialize(input)
 return <div className="pw-copy"><p>想针对整句或问题获得 AI 讲解？把指令粘贴到装有 0.2 版插件的 DSH 会话。</p>
 <button onClick={async()=>{try{await navigator.clipboard.writeText(line);set('ok')}catch{set('manual')}}}>{state==='ok'?'已复制，去 DSH 粘贴':'复制 DSH 提问指令'}</button>
 {state==='manual'&&<textarea aria-label="手动复制命令" readOnly value={line} onFocus={e=>e.target.select()}/>}</div>
}
function Challenge(){
 const [choice,set]=useState(null)
 return <div className="pw-test"><b>换一句，试试能否判断</b>
 <p>The model suggests a possible contact site.</p>
 {['作者已经证实这里发生了接触。','模型给出一个候选接触位置。'].map((x,i)=><button key={i} aria-pressed={choice===i} onClick={()=>set(i)}>{x}</button>)}
 {choice!==null&&<p role="status">{choice?'对，suggests 和 possible 都在保留不确定性。':'再看看 suggests 和 possible。这两个词能支持“已经证实”吗？'}</p>}</div>
}
function Example({set}){
 return <div className="pw-first"><div><h2>试读一条 AI × 蛋白质例句</h2>
 <p>The model <b>predicts</b> <mark>epitope residues</mark> on the antigen surface.</p>
 <div>模型在预测什么？这句话能证明哪些位置真的被抗体识别吗？</div>
 <button className="cb-primary" onClick={()=>set({sentence:demoLine,source:'自写教学例句',question:'',context:'',focus:''})}>看这句怎么拆</button></div>
 <Fold/></div>
}
export function Workspace(){
 const [result,save]=useState(null),[active,select]=useState(0),[version,tick]=useState(0)
 const [entries,remember]=useState([]),[changed,flag]=useState(false)
 const pane=useRef(null)
 function inspect(data){
   let matches=findTerms(data.sentence)
   if(data.focus){
     const specific=findTerms(data.focus)
     matches=specific.length?matches.filter(m=>specific.some(s=>s.card.id===m.card.id)):[]
   }
   select(0);tick(i=>i+1);flag(false);save({data,matches})
   remember(prev=>[data,...prev.filter(e=>JSON.stringify(e)!==JSON.stringify(data))].slice(0,8))
   requestAnimationFrame(()=>pane.current?.scrollIntoView({block:'start'}))
 }
 const item=result?.matches[active],d=result?.data
 const known=d&&!d.question&&!d.context&&Object.hasOwn(text,d.sentence)?text[d.sentence]:null
 const showFold=item&&[0,1,2].some(i=>samples[i].id===item.card.id)
 return <div className="cb pw"><style>{css+layout}</style>
 <header className="pw-head"><div><svg width="31" height="33" viewBox="0 0 32 34" aria-hidden="true"><rect x="1" y="1" width="29" height="32" fill="#09665d" rx="7"/><path d="M7 1v32M11 20l6-8 8 8" stroke="#b6e3dc" strokeWidth="2.4" fill="none"/><circle cx="17" cy="12" r="3.5" fill="#ffa751"/></svg>ConceptBridge</div>
 <small>本地试读 · 10 个概念 · 未连接模型</small></header>
 <section className="pw-ask"><Entry key={version} initial={d} offline submit={inspect} onEdit={()=>flag(true)}/></section>
 {entries.length>0&&<div className="pw-trail">本次读过{entries.map((e,i)=><button key={i} title={e.sentence} onClick={()=>inspect(e)}>{e.focus||e.sentence}</button>)}<button onClick={()=>{remember([]);save(null);tick(i=>i+1)}}>清空</button></div>}
 {!result?<Example set={inspect}/>:<div ref={pane} className="pw-reading">
 <div className="pw-source">
 <strong>{known?'例句拆读':'你的输入'}</strong>{changed&&<small> · 下方仍是上次结果</small>}
 <p>{item?<>{d.sentence.slice(0,item.index)}<mark>{item.focus}</mark>{d.sentence.slice(item.index+item.focus.length)}</>:d.sentence}</p>
 {d.question&&<div>你的问题　{d.question}</div>}
 <small>{[d.source,d.context].filter(Boolean).join(' · ')}</small>
 {known&&<><div>{known[0]}</div><p className="pw-limit">{known[1]}</p></>}
 {!known&&<div>{item?'下面是匹配到的通用概念。离线版不推断这句话的含义。':'本地词库没有匹配到这个词。请把下面的指令交给 DSH，或从页底选择一个已有概念。'}</div>}
 {item&&<div className="pw-picks">先看{result.matches.map(({card},i)=><button key={i} aria-pressed={i===active} onClick={()=>select(i)}>{card.zh}</button>)}</div>}
 {!known&&<Copy key={version} input={d}/>}
 </div>
 {item&&<div className="pw-result"><div><small>概念讲解 · 第三格使用自写例句</small><Card key={item.card.id+version} card={item.card} sample/></div>
 <aside>{showFold&&<Fold/>}{known&&d.sentence===demoLine&&<Challenge/>}
 <div className="pw-related"><b>顺便补一个词</b>{(showFold?[1,2,0]:[8,6,7,4]).filter(i=>samples[i]!==item.card).slice(0,2).map(i=><details key={i}><summary>{samples[i].zh}</summary>{samples[i].brief}</details>)}</div>
 </aside></div>}</div>}
 <div className="pw-list"><b>离线词库</b>{samples.map(c=><button key={c.id} onClick={()=>inspect({sentence:c.zh,question:'',focus:'',source:'',context:''})}>{c.zh}</button>)}</div>
 <small>试读内容只在本页保留，刷新即清空。完整 AI 讲解和长期复习请使用 DSH 插件。</small>
 </div>
}
