import React,{useState,useLayoutEffect,useRef} from 'react'
import {visibility} from '../composition.js'

function Mask({frame:f,report}){
 const [at,set]=useState(f.current)
 const words=f.items, mask=visibility(f,at), count=mask.reduce((a,b)=>a+b,0)
 const current=words[at]
 useLayoutEffect(()=>report?.('第'+(at+1)+'行「'+current+'」，列依次为 '+words.join('、')+'，该行可见性 '+mask.join('')+'（1 可见）'),[at,report])
 const describe=i=>'第 '+(i+1)+' 个位置，'+words[i]
 return <div className="cb-mask" style={{'--count':words.length}}>
  <div className="cb-track" role="group" aria-label="选择观察位置">
   {words.map((w,i)=><button key={i} type="button" aria-label={describe(i)}
     aria-pressed={at===i} data-visible={mask[i]} onClick={()=>set(i)}>
    <span>{mask[i]?w:<svg width="16" height="18" viewBox="0 0 16 18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><rect x="2" y="7" width="12" height="9" rx="2"/><path d="M5 7V5a3 3 0 0 1 6 0v2M8 10v3"/></svg>}</span>
   </button>)}
  </div>
  <div className="cb-transport">
   <button type="button" aria-label="前一个位置" disabled={!at} onClick={()=>set(at-1)}>‹</button>
   <span aria-live="polite">当前位置 <b>{current}</b>　可见 {count} / {words.length}</span>
   <button type="button" aria-label="后一个位置" disabled={at===words.length-1} onClick={()=>set(at+1)}>›</button>
  </div>
  <div className="cb-matrix-wrap">
   <div className="cb-matrix" role="group" aria-label="按行切换观察位置">
    <div className="cb-columns"><span/>{words.map((w,i)=><span key={i}>{w}</span>)}</div>
    {words.map((w,i)=><button type="button" key={i} aria-pressed={at===i} aria-label={describe(i)+'，可见位置 '+visibility(f,i).flatMap((v,k)=>v?[k+1]:[]).join('、')} onClick={()=>set(i)}>
     <span>{w}</span>
     {visibility(f,i).map((v,j)=><i key={j} data-visible={v} data-current={i===at&&j===at}/>)}
    </button>)}
   </div>
   <div className="cb-readout">
    <strong>读第 {at+1} 行</strong>
    <p>{count?'可用的信息有「'+words.filter((_,i)=>mask[i]).join(' · ')+'」。':'这一行没有可用信息。'}</p>
    <p>{count===words.length?'这一行没有被挡住的位置。':f.rule==='causal'?'右边的 '+(words.length-count)+' 个位置被遮住了。':'其余位置都被遮住了。'}</p>
    <div className="cb-key"><span>可见</span><span>遮挡</span></div>
    <small>蓝色深浅用于突出当前行，不代表权重。</small>
   </div>
  </div>
 </div>
}

const themes={blue:['#e1f2ff','#2475ab'],slate:['#f0f4f8','#536882'],violet:['#f0edff','#7060b6'],amber:['#fff0d4','#92601f']}
function direction(dx,dy){
 const d=Math.hypot(dx,dy)||1
 return [dx/d,dy/d]
}
// Intersect each connector with the node boundary so arrows stay outside the label.
function port(n,dx,dy){
 const [x,y]=direction(dx,dy)
 const r=n.shape==='circle'?37:n.shape==='dot'?12:n.shape==='diamond'?1/(Math.abs(x)/59+Math.abs(y)/42):
   Math.min(53/Math.abs(x),26/Math.abs(y))
 return {x:n.x+x*(r+3),y:n.y+y*(r+3)}
}
function Arrow({end,from,color}){
 const [x,y]=direction(end.x-from.x,end.y-from.y)
 const a=end.x-x*9,b=end.y-y*9
 return <path d={'M'+end.x+' '+end.y+'L'+(a-y*4.5)+' '+(b+x*4.5)+'L'+(a+y*4.5)+' '+(b-x*4.5)+'Z'} fill={color}/>
}
function Wire({a,b,edge,lit,offset}){
 const dx=b.x-a.x,dy=b.y-a.y
 const [ux,uy]=direction(dx,dy)
 const via={x:(a.x+b.x)/2-uy*offset,y:(a.y+b.y)/2+ux*offset}
 const p=port(a,via.x-a.x,via.y-a.y),q=port(b,via.x-b.x,via.y-b.y)
 const color=lit?'#3287c5':'#9abacf'
 const x=(p.x+q.x+2*via.x)/4,y=(p.y+q.y+2*via.y)/4
 const width=Math.min(118,edge.label.length*13+10)
 return <g opacity={lit?1:.5}>
  <path d={'M'+p.x+' '+p.y+' Q'+via.x+' '+via.y+' '+q.x+' '+q.y} stroke={color} strokeWidth={lit?2.5:1.7} strokeDasharray={edge.line==='dashed'?'5 4':undefined} fill="none"/>
  {edge.line!=='link'&&<Arrow end={q} from={via} color={color}/>}
  {edge.line==='both'&&<Arrow end={p} from={via} color={color}/>}
  {edge.label&&<g transform={'translate('+(x+(Math.abs(dx)<1?(x>166?-1:1)*(width/2+6):0))+' '+(y-(Math.abs(dx)>0?14:0))+')'}>
    <rect x={-width/2} y="-10" width={width} height="20" rx="6" fill="#f8fcff"/>
    <text textAnchor="middle" y="4" fontSize={Math.min(13,108/edge.label.length)} fill="#375b76">{edge.label}</text>
  </g>}
 </g>
}
function Vertex({n,selected,active,muted,onPick}){
 const [bg,ink]=themes[n.tone]
 const line=selected?3:active?2:1.4
 const label=Array.from(n.label)
 const capacity=n.shape==='circle'||n.shape==='diamond'?4:7
 const parts=n.label.match(/^(.{1,7})\s+(.{1,7})$/u)
 const lines=label.length>capacity&&parts?[parts[1],parts[2]]:label.length<=capacity?[n.label]:[label.slice(0,Math.ceil(label.length/2)).join(''),label.slice(Math.ceil(label.length/2)).join('')]
 return <g role="button" tabIndex={0} aria-label={n.label} aria-pressed={selected} className="cb-vertex" style={{transform:'translate('+n.x+'px,'+n.y+'px)',opacity:muted ? .54 : 1}} onClick={onPick} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();onPick()}}}>
  <g stroke={ink} strokeWidth={line} fill={selected?ink:bg}>
   {n.shape==='circle'?<circle r="37"/>:n.shape==='dot'?<circle r="12"/>:n.shape==='diamond'?<path d="M0-42 59 0 0 42-59 0Z"/>:<rect x="-53" y="-26" width="106" height="52" rx="12"/>}
  </g>
  <text textAnchor="middle" fontSize={Math.min(15,capacity*14/Math.ceil(label.length/lines.length))} fill={selected&&n.shape!=='dot'?'white':ink} fontWeight="600">
   {lines.map((s,i)=><tspan x="0" y={(n.shape==='dot'?33:5)+(i-(lines.length-1)/2)*16} key={i}>{s}</tspan>)}
  </text>
 </g>
}
function Canvas({frame:f,report}){
 const [at,set]=useState(0),[pick,choose]=useState('')
 const state=f.states[at],active=state?.active||[]
 const positions=[...f.nodes,...f.states.flatMap(s=>s.move)]
 const xs=[...new Set(positions.map(n=>n.x))].sort((a,b)=>a-b)
 const ys=[...new Set(positions.map(n=>n.y))].sort((a,b)=>a-b)
 const host=useRef(null)
 const [compact,resize]=useState(false)
 useLayoutEffect(()=>{
   const observer=new ResizeObserver(entries=>{
     const width=entries[0].contentRect.width
     if(width>0)resize(width<500)
   })
   observer.observe(host.current)
   return ()=>observer.disconnect()
 },[])
 const rotate=compact&&xs.length>ys.length&&!(f.caption+f.states.map(s=>s.note).join('')).match(/左|右|上方|下方|横向|纵向/)
 const cols=rotate?ys:xs,rows=rotate?xs:ys
 const sx=compact?142:166,sy=compact?115:126
 const w=cols.length*sx+20,h=rows.length*sy+14
 const shown=f.nodes.filter(n=>!state?.hidden.includes(n.id)).map(n=>{
   const pos=state?.move.find(m=>m.id===n.id)||n
   return {...n,x:10+sx*(cols.indexOf(rotate?pos.y:pos.x)+.5),y:7+sy*(rows.indexOf(rotate?pos.x:pos.y)+.5)}
 })
 const nodes=new Map(shown.map(n=>[n.id,n]))
 const edges=f.edges.filter(e=>nodes.has(e.from)&&nodes.has(e.to))
 const related=pick?edges.filter(e=>[e.from,e.to].includes(pick)).flatMap(e=>[e.from,e.to]):active
 const selected=nodes.get(pick)
 useLayoutEffect(()=>report?.([state?.name,state?.note,selected?.label,selected?.note].filter(Boolean).join('，')),[at,pick,report])
 const lit=id=>pick?pick===id||related.includes(id):!active.length||active.includes(id)
 const links=edges.filter(e=>[e.from,e.to].includes(pick)).map(e=>nodes.get(e.from).label+' '+(e.label||(e.line==='link'?'—':e.line==='both'?'↔':'→'))+' '+nodes.get(e.to).label)
 return <div className="cb-canvas">
  {f.states.length>1&&<div className="cb-modes" role="group" aria-label="切换图中状态">{f.states.map((s,i)=><button key={i} type="button" aria-pressed={at===i} onClick={()=>{choose('');set(i)}}>{s.name}</button>)}</div>}
  <div className="cb-scroll" ref={host}>
   <svg viewBox={'0 0 '+w+' '+h} role="group" aria-label={f.title} style={{width:Math.min(740,w*1.18),maxWidth:'100%',minWidth:Math.round((compact ? .64 : .76)*w)}}>
    {edges.map((e,i)=>{
      const a=nodes.get(e.from),b=nodes.get(e.to)
      const crossed=shown.some(n=>n!==a&&n!==b&&(n.x-a.x)*(b.y-a.y)===(n.y-a.y)*(b.x-a.x)&&(n.x-a.x)*(n.x-b.x)+(n.y-a.y)*(n.y-b.y)<0)
      const side=a.x===b.x?Math.sign(b.y-a.y)*(a.x<=w/2?1:-1):Math.sign(b.x-a.x)*(a.y<=h/2?-1:1)
      const offset=crossed?side*110:edges.some(r=>e.from===r.to&&e.to===r.from)?40:0
      return <Wire key={i} a={a} b={b} edge={e} offset={offset} lit={pick?[e.from,e.to].includes(pick):lit(e.from)&&lit(e.to)}/>
    })}
    {shown.map(n=><Vertex key={n.id} n={n} selected={pick===n.id} active={lit(n.id)} muted={!lit(n.id)} onPick={()=>choose(pick===n.id?'':n.id)}/>)}
   </svg>
  </div>
  <div className="cb-inspect" aria-live="polite">{selected?<><b>{selected.label}</b>　{selected.note||links.join('，')||'当前选中的对象'} <button type="button" onClick={()=>choose('')}>查看全图</button></>:state?.note||'点击图中对象，查看它和其他对象的联系。'}</div>
 </div>
}
export function Composition({frame,report}){
 return frame.scene==='canvas'?<Canvas frame={frame} report={report}/>:<Mask frame={frame} report={report}/>
}
