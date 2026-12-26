import React,{useState} from 'react'
import {Fold} from './Entry.jsx'
import entryStyle from './entry.css'
import {visualFrame} from '../visual.js'
import {Diagram} from './Diagram.jsx'
import {samples} from '../samples.js'
import css from './style.css'

function Quote({item}){
  const [evidence,toggle]=useState(false)
  const fragment=evidence&&item.explanation?.anchor||item.focus
  const i=item.sentence.indexOf(fragment)
  return <div className="cb-quote"><div>{i<0?item.sentence:<>{item.sentence.slice(0,i)}<mark>{fragment}</mark>{item.sentence.slice(i+fragment.length)}</>}</div>
    <small>{item.source||'未注明来源'}</small>
    {item.question&&<p>提问　{item.question}</p>}
    {item.explanation&&<div className="cb-reading"><p>{item.explanation.back}</p>
      {item.explanation.anchor&&<button type="button" aria-pressed={evidence} onClick={()=>toggle(!evidence)}>{evidence?'标回概念词':'定位判断用词 · '+item.explanation.anchor}</button>}
      <p><strong>判断边界　</strong>{item.explanation.boundary}</p>
      {item.explanation.prerequisite&&<details><summary>补一个前置概念</summary>{item.explanation.prerequisite}</details>}</div>}</div>
}
function Quiz({card}){
  const [show,set]=useState(false)
  return <div className="cb-quiz"><strong>想一想</strong><p>{card.question}</p>
    {!show?<button onClick={()=>set(true)}>查看答案</button>:<p className="cb-answer"><b>{card.answer}</b> {card.why}</p>}</div>
}
export function Card({card:c,sample=false}){
  const [step,setStep]=useState(0)
  const f=visualFrame(c,step)
  return <article className="cb-card">
    <div className="cb-heading"><h2>{c.zh} <span lang="en">{c.en}</span></h2>{c.context&&<small>{c.context}</small>}</div>
    <p className="cb-brief">{c.brief}</p>
    <div className="cb-stage">
      <div className="cb-steps">{['生活里','科学里','回到原句'].map((t,i)=><button key={t} onClick={()=>setStep(i)} aria-pressed={i===step}><i>{i+1}</i>{t}</button>)}</div>
      <div key={step} className="cb-in" aria-live="polite">
        {f?<Diagram frame={f}/>:<div className="cb-paper"><Quote item={{...c.original,explanation:null}}/></div>}
        <p className="cb-caption">{f?.caption||c.back}</p>
      </div>
      <div className="cb-nav"><button disabled={!step} onClick={()=>setStep(step-1)}>‹　上一格</button><small>{step+1} / 3</small>
      <button className="cb-primary" onClick={()=>setStep((step+1)%3)}>{step===2?'再看一遍':'下一格　›'}</button></div>
    </div>
    {!sample&&<details className="cb-history"><summary>原句与来源 · {c.history.length} 条</summary>{c.history.map((h,i)=><Quote key={i} item={h}/>)}</details>}
    <div className="cb-notes"><div><strong>可以这样想</strong><p>{c.analogy}</p></div><div><strong>类比的局限</strong><p>{c.limit}</p></div></div>
    <Quiz card={c}/>
  </article>
}

export function Gallery(){
  const [index,select]=useState(0)
  const c=samples[index]
  return <div className="cb cb-gallery"><style>{css}</style>
    <div className="cb-main">
      <select aria-label="选择样卡" value={index} onChange={e=>select(+e.target.value)}>{samples.map((s,i)=><option key={i} value={i}>样卡 {i+1} · {s.zh} / {s.en}</option>)}</select>
      <Card key={c.id} card={c} sample/>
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
      <Card key={card.id} card={card}/>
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
  return <><div className="cb-header"><small>{value.reused?'已找到旧卡':'已收进概念本'}</small>
    <button onClick={async()=>{try{set(await request({op:'list'}))}catch(e){warn(e.message)}}}>打开概念本</button></div>
    {error&&<p role="alert">{error}</p>}
    {value.reading?.explanation&&<><strong>读回这句话</strong><Quote item={value.reading}/></>}
    {!value.reading?.explanation&&value.reused&&value.card.history[0].sentence!==value.card.original.sentence&&<><Quote item={value.card.history[0]}/><small>沿用首次讲解。词义不同时，可返回输入并补充新语境。</small></>}
    {value.reused&&value.reading?.explanation&&<small>下方沿用收藏的概念图，第三格已切换到这次的原句。</small>}
    <Card card={value.reading?.explanation?{...value.card,original:value.reading,back:value.reading.explanation.back}:value.card}/>
    {['表位','蛋白质折叠','氨基酸残基'].includes(value.card.zh)&&<details><summary>拖动试试，沿链距离和空间距离一样吗？</summary><style>{entryStyle}</style><Fold/></details>}</>
}
export function Row({request,value}){
  if(value.kind==='samples')return <Gallery/>
  return <div className="cb"><style>{css}</style>
    {value.kind==='book'?<Book page={value.page} request={request}/>:<Saved value={value} request={request}/>}
  </div>
}
