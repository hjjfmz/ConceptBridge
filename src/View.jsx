import React,{useState} from 'react'
import {Fold} from './Entry.jsx'
import entryStyle from './entry.css'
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
function Quiz({card,open=false}){
  const [show,set]=useState(open)
  return <div className="cb-quiz"><strong>想一想</strong><p>{card.question}</p>
    {!show?<button onClick={()=>set(true)}>查看答案</button>:<p className="cb-answer"><b>{card.answer}</b> {card.why}</p>}</div>
}
export function Card({card:c,review=false,replay=0,sample=false}){
  const [step,setStep]=useState(0)
  const f=c.frames[step]
  return <article className="cb-card">
    <div className="cb-heading"><h2>{c.zh} <span lang="en">{c.en}</span></h2>{c.context&&<small>{c.context}</small>}</div>
    <p className="cb-brief">{c.brief}</p>
    <div className="cb-stage">
      <div className="cb-steps">{['生活里','科学里','回到原句'].map((t,i)=><button key={t} onClick={()=>setStep(i)} aria-pressed={i===step}><i>{i+1}</i>{t}</button>)}</div>
      <div key={step+':'+replay} className="cb-in" aria-live="polite">
        {f?<Diagram frame={f}/>:<div className="cb-paper"><Quote item={{...c.original,explanation:null}}/></div>}
        <p className="cb-caption">{f?.caption||c.back}</p>
      </div>
      <div className="cb-nav"><button disabled={!step} onClick={()=>setStep(step-1)}>‹　上一格</button><small>{step+1} / 3</small>
      <button className="cb-primary" onClick={()=>setStep((step+1)%3)}>{step===2?'再看一遍':'下一格　›'}</button></div>
    </div>
    {!sample&&<details className="cb-history"><summary>原句与来源 · {c.history.length} 条</summary>{c.history.map((h,i)=><Quote key={i} item={h}/>)}</details>}
    <div className="cb-notes"><div><strong>可以这样想</strong><p>{c.analogy}</p></div><div><strong>类比的局限</strong><p>{c.limit}</p></div></div>
    <Quiz card={c} open={review}/>
  </article>
}

export function Gallery({standalone=false,embedded=false}){
  const [index,select]=useState(0),[recall,mode]=useState(false),[hidden,hide]=useState(false)
  const pick=i=>{select(i);hide(recall)}
  const c=samples[index]
  return <div className={'cb '+(standalone?'cb-demo':'cb-gallery')}><style>{css}</style>
    <header className="cb-header"><div>{!embedded&&<b>ConceptBridge</b>}<small>教学样卡 · {index+1} / {samples.length}</small></div>
      <button onClick={()=>{mode(!recall);hide(!recall)}}>{recall?'退出回忆':'试试先回忆'}</button></header>
    <div className="cb-layout">
      <aside>{samples.map((s,i)=><button key={s.id} aria-pressed={i===index} onClick={()=>pick(i)}>{s.zh}</button>)}</aside>
      <div className="cb-main"><select aria-label="选择样卡" value={index} onChange={e=>pick(+e.target.value)}>{samples.map((s,i)=><option key={i} value={i}>{i+1} · {s.zh} / {s.en}</option>)}</select>
      {hidden?<Recall c={c} reveal={()=>hide(false)}/>:<Card key={c.id} card={c} review={recall} sample/>}
      <div className="cb-samplefoot"><small>自写例句 · 仅作示意 · 不计入复习</small>
      <button onClick={()=>pick((index+1)%samples.length)}>下一张样卡 ›</button></div></div>
    </div>
  </div>
}
function Recall({c,reveal}){
  return <div className="cb-recall"><small>先回忆一下，这个词在原句里是什么意思？</small>
    <h2>{c.zh} <span>{c.en}</span></h2><Quote item={{...c.original,explanation:null}}/><p>{c.question}</p>
    <button className="cb-primary" onClick={reveal}>看卡片</button></div>
}
function Book({page,request}){
  const [p,update]=useState(page),[query,search]=useState(page.query),[card,open]=useState(null)
  const [reveal,show]=useState(false),[confirm,ask]=useState(false),[busy,wait]=useState(false)
  const [msg,note]=useState(''),[error,warn]=useState(''),[rated,done]=useState(false),[replay,play]=useState(0)
  const run=async fn=>{if(busy)return;wait(true);warn('');note('');try{await fn()}catch(e){warn(e.message)}finally{wait(false)}}
  const list=async(dueOnly=p.dueOnly,offset=0,q=query)=>{
    const next=await request({op:'list',query:q,dueOnly,offset})
    update(next);search(q);open(null);ask(false)
  }
  const select=async row=>{
    const c=await request({op:'open',id:row.id})
    open(c);done(false);ask(false);show(!p.dueOnly||c.due>p.today)
  }
  const rate=remember=>run(async()=>{
    const saved=await request({op:'rate',id:card.id,rev:card.rev,remember})
    open(saved);done(true);note('已记录，下次复习在 '+saved.due)
    if(!remember) play(x=>x+1)
  })
  const remove=()=>run(async()=>{
    await request({op:'remove',id:card.id,rev:card.rev,confirm:card.id})
    open(null);await list();note('已从概念本移除，历史聊天中的快照仍保留。')
  })
  return <div className="cb-book">
    <div className="cb-header"><b>概念本</b><button disabled={busy} onClick={()=>run(()=>card?list(p.dueOnly,p.start,p.query):list(p.dueOnly,0,''))}>{card?'‹ 返回列表':'刷新'}</button></div>
    {error&&<p role="alert">{error}</p>}
    {busy&&<progress aria-label="正在读写概念本"/>}{msg&&<p role="status">{msg}</p>}
    {card?<div>
      {reveal?<Card key={card.id+':'+replay} card={card} review={p.dueOnly}/>:<Recall c={card} reveal={()=>show(true)}/>}
      {reveal&&p.dueOnly&&!rated&&card.due<=p.today&&<div className="cb-actions">
        <button disabled={busy} onClick={()=>rate(false)}>忘了，再看一遍</button>
        <button className="cb-primary" disabled={busy} onClick={()=>rate(true)}>记得</button></div>}
      {rated&&<button className="cb-primary" disabled={busy} onClick={()=>run(async()=>{
        const next=await request({op:'list',dueOnly:true,query:p.query})
        update(next);open(null)
        if(next.rows.length)await select(next.rows[0])
        else note('这组卡片今天复习完了。')
      })}>继续复习 ›</button>}
      {!p.dueOnly&&<div className="cb-actions"><small>下次复习 {card.due}</small>
      {confirm?<><button onClick={()=>ask(false)}>取消</button><button disabled={busy} onClick={remove}>确认从概念本删除</button></>:<button onClick={()=>ask(true)}>删除</button>}</div>}
    </div>:<>
      <form onSubmit={e=>{e.preventDefault();run(()=>list())}}><input aria-label="搜索" placeholder="中文、英文、原句或来源" value={query} onChange={e=>search(e.target.value)}/><button disabled={busy}>搜索</button></form>
      <div className="cb-tabs"><button aria-pressed={!p.dueOnly} disabled={busy} onClick={()=>run(()=>list(false))}>全部 {p.total}</button>
        <button aria-pressed={p.dueOnly} disabled={busy} onClick={()=>run(()=>list(true))}>今天待复习 {p.due}</button></div>
      <div className="cb-rows">{p.rows.map(r=><button key={r.id} disabled={busy} onClick={()=>run(()=>select(r))}>
        <span><b>{r.zh}</b> {r.en} {r.context&&'· '+r.context}<small>{r.source}</small></span><small>{r.due<=p.today?'待复习':r.due} ›</small></button>)}</div>
      {!p.rows.length&&<p>{p.query?'没找到匹配项。清空搜索框后再搜索。':p.dueOnly?'今天没有到期的卡片。':'还没有卡片。试试在对话框输入 /card 表位'}</p>}
      <div className="cb-actions">{p.start>0&&<button disabled={busy} onClick={()=>run(()=>list(p.dueOnly,p.start-20,p.query))}>上一页</button>}
      {p.start+20<(p.dueOnly?p.due:p.total)&&<button disabled={busy} onClick={()=>run(()=>list(p.dueOnly,p.start+20,p.query))}>下一页</button>}</div>
      <small>输入 /card 加原句来制卡，或输入 /card 示例 看教学样卡。历史列表请点刷新。</small>
    </>}
  </div>
}
function Saved({value,request}){
  const [page,set]=useState(null),[error,warn]=useState('')
  if(page)return <><button onClick={()=>set(null)}>‹ 回到这张卡</button><Book page={page} request={request}/></>
  return <><div className="cb-header"><small>{value.reused?'已找到旧卡':'已收进概念本'} · 当时排期 {value.card.due}</small>
    <button onClick={async()=>{try{set(await request({op:'list'}))}catch(e){warn(e.message)}}}>打开概念本</button></div>
    {error&&<p role="alert">{error}</p>}
    {value.reading?.explanation&&<><strong>读回这句话</strong><Quote item={value.reading}/></>}
    {!value.reading?.explanation&&value.reused&&value.card.history[0].sentence!==value.card.original.sentence&&<><Quote item={value.card.history[0]}/><small>沿用首次讲解。词义不同可用 /card 原句 | 来源 | 新语境 另存。</small></>}
    {value.reused&&value.reading?.explanation&&<small>下方沿用收藏的概念图，第三格已切换到这次的原句。</small>}
    <Card card={value.reading?.explanation?{...value.card,original:value.reading,back:value.reading.explanation.back}:value.card}/>
    {['表位','蛋白质折叠','氨基酸残基'].includes(value.card.zh)&&<details><summary>拖动试试，沿链距离和空间距离一样吗？</summary><style>{entryStyle}</style><Fold/></details>}</>
}
export function Row({node,request,value}){
  if(node?.args?.trim().startsWith('~{'))return null
  let v=value
  if(node?.outcome?.kind==='success')try{v=JSON.parse(node.outcome.text)}catch{}
  if(v?.kind==='local')return null
  if(v?.kind==='samples')return <Gallery embedded={!!value}/>
  return <div className="cb"><style>{css}</style>
    {!value&&!node?.outcome?<div role="status">正在整理概念卡… <progress/></div>:
    v?.kind==='book'?<Book page={v.page} request={request}/>:v?.kind==='card'?<Saved value={v} request={request}/>:
    <p role="alert">{node?.outcome?.text||'卡片暂时无法显示。'}</p>}
  </div>
}
