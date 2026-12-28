import React,{useState} from 'react'
import {Fold} from './Entry.jsx'
import entryStyle from './entry.css'
import {visualFrame} from '../visual.js'
import {presentation} from '../composition.js'
import {Composition} from './Composition.jsx'
import {Diagram} from './Diagram.jsx'
import {samples} from '../samples.js'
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
function Quiz({card}){
  const [show,set]=useState(false)
  return <div className="cb-quiz"><strong>想一想</strong><p>{card.question}</p>
    {!show?<button onClick={()=>set(true)}>查看答案</button>:<p className="cb-answer"><b>{card.answer}</b> {card.why}</p>}</div>
}
function Figure({frame}){
 const dynamic=['visibility','canvas'].includes(frame.scene)
 return <figure className="cb-stage" data-scene={frame.scene}>
  {frame.title&&<h3>{frame.title}</h3>}
  {dynamic?<Composition frame={frame}/>:<Diagram frame={frame}/>}
  {frame.caption&&<figcaption className="cb-caption">{frame.caption}</figcaption>}
 </figure>
}
export function Card({card,sample=false,reading}){
 const c=presentation(card,reading)
 const item=reading||c.history?.[0]||c.original
 const back=item?.explanation?.back||c.back
 const isPassage=item?.mode==='原句'||(!item?.mode&&item?.sentence!==item?.focus)
 return <article className="cb-card">
    <div className="cb-heading"><h2>{c.zh} <span lang="en">{c.en}</span></h2>{c.context&&<small>{c.context}</small>}</div>
    <p className="cb-brief">{c.brief}</p>
    {isPassage&&item&&<Quote item={item.explanation?item:{...item,explanation:{back}}}/>}
    {!isPassage&&item?.mode==='问题'&&back&&back!==c.brief&&<div className="cb-reading"><p>{back}</p></div>}
    {c.frames.map((f,i)=><Figure key={i} frame={f.title||['visibility','canvas'].includes(f.scene)?f:visualFrame(c,i)}/>)}
    {c.partial&&<small>部分图形无法显示，已保留文字讲解。</small>}
    {!isPassage&&item?.mode!=='问题'&&back&&back!==c.brief&&<div className="cb-reading"><p>{back}</p></div>}
    {!sample&&<details className="cb-history"><summary>原句与来源 · {c.history.length} 条</summary>{c.history.map((h,i)=><Quote key={i} item={h}/>)}</details>}
    {(c.analogy||c.limit)&&<div className="cb-notes">{c.analogy&&<div><strong>可以这样想</strong><p>{c.analogy}</p></div>}{c.limit&&<div><strong>类比的局限</strong><p>{c.limit}</p></div>}</div>}
    {c.question&&c.answer&&<Quiz card={c}/>}
  </article>
}

export function Gallery(){
  const [index,select]=useState(()=>samples.findIndex(c=>c.id==='causal'))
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
    <Card card={value.card} reading={value.reading}/>
    {['表位','蛋白质折叠','氨基酸残基'].includes(value.card.zh)&&<details><summary>拖动试试，沿链距离和空间距离一样吗？</summary><style>{entryStyle}</style><Fold/></details>}</>
}
export function Row({request,value}){
  if(value.kind==='samples')return <Gallery/>
  return <div className="cb"><style>{css}</style>
    {value.kind==='book'?<Book page={value.page} request={request}/>:<Saved value={value} request={request}/>}
  </div>
}
