import React,{useState,useLayoutEffect} from 'react'

const ink='#254c73', sky='#e0f2ff', blue='#277cb7', border='#92bfdf', violet='#7b72ba'
function Label({x,y,width=108,children,size=14,color=ink,bold=false}){
 const words=String(children||'')
 const units=[...words].reduce((n,c)=>n+(/[ -~]/.test(c) ? .56 : 1),0)
 const count=Math.ceil(units*size/width)
 const split=count>1?Math.ceil(words.length/2):words.length
 return <text x={x} y={y} textAnchor="middle" fontWeight={bold?600:400} fill={color} fontSize={Math.min(size,width/Math.max(1,units/(count>1?1.8:1)))}>
  <tspan x={x} dy={count>1?-8:0}>{words.slice(0,split)}</tspan>
  {count>1&&<tspan x={x} dy="16">{words.slice(split)}</tspan>}
 </text>
}
function Picture({frame,children}){
 return <svg viewBox="0 0 400 160" role="img" aria-label={[frame.a,frame.forward,frame.b,frame.reverse,frame.middle].filter(Boolean).join(' · ')} strokeLinejoin="round" strokeLinecap="round">{children}</svg>
}
function Glyph({name,side}){
 const person=/人|研究|作者|学生|老师|读者/.test(name)
 const trail=/环境|小路|道路/.test(name)
 const ai=/模型|AI|助手|算法|系统/i.test(name)
 return <g stroke="currentColor" fill="none" strokeWidth="2.4">
  {person?<><circle cy="-7" r="7"/><path d="M-15 14q1-12 15-12t15 12z"/></>:
   trail?<><path d="M-19 9-8-8 0 2l9-14L21 9H7Q-4 6 0 16M-19 9H-8Q-14 11-12 16"/><circle cx="-12" cy="-15" r="3"/></>:
   ai?<><rect x="-17" y="-12" width="34" height="26" rx="8"/><path d="M0-12v-6M-7-2v4M7-2v4M-4 7q4 2 8 0"/></>:
   side?<><path d="M0-19 17-9v18L0 19-17 9V-9zM0 0v18M0 0l16-9M0 0l-16-9"/></>:
   <><circle cy="-9" r="7"/><circle cx="9" cy="7" r="7"/><circle cx="-9" cy="7" r="7"/></>}
 </g>
}
function Feedback({frame:f}){
 const [active,set]=useState(0)
 const labels=[f.forward||'影响对方',f.reverse||'反过来影响']
 const colors=[blue,violet]
 return <>
  <Picture frame={f}>
   {[f.a,f.b].map((n,i)=><g key={i} transform={'translate('+(i?328:72)+' 77)'} color={colors[i]}>
    <circle r="34" fill={i?'#efeeff':sky} stroke="currentColor" strokeWidth="1.5"/>
    <Glyph name={n} side={i}/><Label x={0} y={58} width={116} bold>{n}</Label>
   </g>)}
   {labels.map((s,i)=><g key={i} opacity={active && active!==i+1 ? .26 : 1}>
    <g transform={i?'rotate(180 200 77)':undefined} fill="none" stroke={colors[i]} strokeWidth={active===i+1?3.8:2.5}>
     <path className={active===i+1?'cb-flowing':''} d="M111 62Q200 6 289 62"/>
     <path d="M277 63l12-1-5-11"/>
    </g>
    <Label x={200} y={i?144:19} width={170} size={13} color={colors[i]} bold>{s}</Label>
   </g>)}
   <Label x={200} y={82} color="#516b85" size={13}>{active?'第 '+active+' 个方向':'双向影响'}</Label>
  </Picture>
  <div className="cb-directions">{['一起看',f.a+' → '+f.b,f.b+' → '+f.a].map((v,i)=>
    <button key={i} type="button" aria-pressed={active===i} onClick={()=>set(i)}>{v}</button>)}</div>
 </>
}

// Fixed, deterministic noise. No model call or external image when the slider moves.
const grains=Array.from({length:7},()=>[])
let state=23
for(let y=0;y<45;y++)for(let x=0;x<50;x++){
 state=(state*16807)%2147483647
 grains[state%7].push('M'+2*x+' '+2*y+'h2v2h-2z')
}
const texture=<g shapeRendering="crispEdges">{grains.map((p,i)=><path key={i} d={p.join('')} fill={['#153859','#305983','#658eb0','#93b4ce','#b3cde2','#d8edfb','#fff'][i]}/>)}</g>
function Landscape({x,noise,reverse}){
 return <g transform={'translate('+x+' 21)'}>
  <rect width="100" height="90" fill="#cceaff"/>
  <circle cx={reverse?74:25} cy="21" r="10" fill="#fff3c4"/>
  <path d={reverse?'M0 54 35 16 73 57 88 47 100 56V90H0Z':'M0 54 25 31 42 46 66 13 100 57V90H0Z'} fill="#679fc6"/>
  <path d={reverse?'M22 30 35 16 50 32 35 27Z':'M53 31 66 13 81 32 66 26Z'} fill="white"/>
  <path d="M0 52Q21 48 45 60T100 54V90H0Z" fill="#23557d"/>
  <path d="M0 70Q29 67 58 71T100 70V90H0Z" fill="#8ec6e5"/>
  <path d="M11 78h18m8 5h17m20-6h16" stroke="#d6f1ff" strokeWidth="2"/>
  <g opacity={noise}>{texture}</g>
  <rect width="100" height="90" fill="none" stroke={border}/>
 </g>
}
function Sampling({report}){
 const [step,set]=useState(2)
 useLayoutEffect(()=>report?.('多步路径当前第 '+step+' 次更新，共 3 次。一步路径只更新 1 次。'),[step,report])
 return <div className="cb-sampling">
  {['一步生成','多步生成'].map((label,row)=><div key={row} className="cb-lane">
   <b>{label}</b>
   <svg viewBox="0 0 448 100" role="img" aria-label={label+'，'+(row?'逐次减少噪声':'直接得到结果')}>
    {row?[0,1,2].map(i=><path key={i} d={'M'+(104+116*i)+' 49h12'} stroke={border} strokeWidth="2"/>):
      <path d="M104 49H345" stroke={border} strokeDasharray="5 5" strokeWidth="2"/>}
    {(row?[0,1,2,3]:[0,3]).map(i=><g key={i} transform={'translate('+(i*116+4)+' 0)'}>
     {i>0&&<path d="M-10 45l5 4-5 4" fill="none" stroke={blue} strokeWidth="2.5"/>}
     <g transform="translate(0 -17)" opacity={row&&i>step ? .22 : 1}><Landscape x={0} noise={[1,.74,.37,0][i]} reverse/></g>
     {row===1&&step===i&&<rect x="-2" y="2" width="104" height="94" rx="3" fill="none" stroke={blue} strokeWidth="3"/>}
    </g>)}
    {!row&&<g><rect x="161" y="31" width="126" height="36" rx="18" fill={sky}/><Label x={224} y={55} size={17} bold color={blue}>直接输出</Label></g>}
   </svg>
  </div>)}
  <label className="cb-scrub">多步路径<input type="range" min="0" max="3" step="1" aria-label="多步更新次数" value={step} onChange={e=>set(+e.target.value)}/><output>{step} / 3</output></label>
  <p>{['从同一份噪声出发。','第一次更新得到一个粗略结果。','第二次更新可以参考上一步留下的轮廓。','第三次更新得到示意图。每多一步，都需要再计算一次。'][step]}</p>
 </div>
}
function Noise({frame:f,report}){
 const [amount,set]=useState(50)
 const reverse=f.scene==='denoise'
 const level=reverse?100-amount:amount
 useLayoutEffect(()=>report?.((reverse?'去噪':'加噪')+'进度 '+amount+'%'),[amount,reverse,report])
 return <>
  <Picture frame={f}>
   {[0,1,2].map((i)=><Landscape key={i} x={12+138*i} noise={i===1?level/100:Number(reverse?i===0:i===2)} reverse={reverse}/>)}
   {[122,260].map(x=><path key={x} d={'M'+x+' 66h18m-6-6 6 6-6 6'} stroke={blue} strokeWidth="2" fill="none"/>)}
   <Label x={62} y={140}>{f.a}</Label><Label x={200} y={140} color={blue} bold>{reverse?'逐步去噪':'逐步加噪'}</Label><Label x={338} y={140}>{f.b}</Label>
  </Picture>
  <Slider label={reverse?'去噪进度':'加噪进度'} value={amount} set={set}/>
 </>
}
function Slider({label,value,set}){
 return <label className="cb-scrub">{label}<input type="range" aria-label={label} min="0" max="100" value={value} onChange={e=>set(+e.target.value)}/><output>{value}%</output></label>
}
function Pose({frame:f}){
 const [bend,set]=useState(80)
 const arm=f.scene==='hinge'
 return <>
  <Picture frame={f}>
   {[0,1].map(i=><g key={i} transform={'translate('+(96+i*208)+' 93)'}>
    {arm?<><path d="M-78-10Q-60-19-35-12L0-8V9L-62 14Q-87 16-78-10Z" fill="#aad7f3" stroke={ink} strokeWidth="2"/>
      <g transform={'rotate('+(-i*bend*1.12)+')'}>
       <path d="M0-9Q20-13 52-5L66-12Q72-13 67-6L80-6Q87-3 81 1Q84 7 70 10L52 6Q27 12 0 9Z" fill="#e1f2ff" stroke={ink} strokeWidth="2"/>
       <path d="M48-6v12" stroke={blue} strokeWidth="5"/>
      </g></>:<>
      <path d="M-79-9Q-75-47-51-26T-25-10L0 0" stroke="#82bce6" fill="none" strokeWidth="12"/>
      <path d="M-79-9Q-75-47-51-26T-25-10L0 0" stroke={ink} fill="none" strokeWidth="2"/>
      <g transform={'rotate('+(-i*bend*.95)+')'}>
       <path d="M0 0C30-11 21 26 43 10S48-28 70-12" stroke="#8e86c7" strokeWidth="12" fill="none"/>
       <path d="M0 0C30-11 21 26 43 10S48-28 70-12" stroke="#534c8e" strokeWidth="2" fill="none"/>
       <circle cx="70" cy="-12" r="7" fill="white" stroke={violet} strokeWidth="3"/>
      </g>
     </>}
    <circle r="8" fill="white" stroke={blue} strokeWidth="3"/>
    <circle r="3" fill={blue}/>
    <Label x={0} y={50} width={160} bold>{i?f.b:f.a}</Label>
   </g>)}
   <path d="M185 75h30m-8-8 8 8-8 8" stroke={blue} strokeWidth="2" fill="none"/>
  </Picture>
  <Slider label={arm?'屈肘程度':'转动程度'} value={bend} set={set}/>
 </>
}
function Node({x,y,text,accent=false}){
 return <g transform={'translate('+x+' '+y+')'}>
  <rect x="-56" y="-22" width="112" height="44" rx="12" stroke={accent?blue:border} strokeWidth="1.6" fill={accent?sky:'#fff'}/>
  <Label x={0} y={5} width={100} bold>{text}</Label>
 </g>
}
function Relation({frame:f}){
 const {a,b,middle:m,scene}=f
 const combine=scene==='merge'
 const compare=scene==='compare'
 const link=scene==='pair'
 return <Picture frame={f}>
 {m&&(scene==='split'||combine)?<>
   <path d="M126 80H200V36H274M200 80V124H274" stroke={blue} strokeWidth="2" fill="none"/>
   <path d={combine?'M136 73l-9 7 9 7':'M264 29l9 7-9 7M264 117l9 7-9 7'} stroke={blue} strokeWidth="2" fill="none"/>
   <Node x={70} y={80} text={combine?b:a} accent/>
   <Node x={330} y={36} text={combine?a:b}/><Node x={330} y={124} text={m}/>
 </>:<>
  <Node x={70} y={75} text={a}/><Node x={330} y={75} text={b} accent/>
  {compare?<><path d="M200 29v97" stroke={border} strokeDasharray="4 4"/>
    <Label x={70} y={124}>{f.forward}</Label><Label x={330} y={124}>{f.reverse}</Label></>:
    <><path d="M126 75H274" stroke={blue} strokeWidth="2"/>
     {m&&!link&&<path d="M134 69l8 6-8 6" stroke={blue} strokeWidth="2" fill="none"/>}
     {!link&&<path d="M264 68l9 7-9 7" stroke={blue} strokeWidth="2" fill="none"/>}
     {m?<Node x={200} y={75} text={m}/>:<Label x={200} y={58}>{f.forward||(link?'关联':'')}</Label>}
     {scene==='cycle'&&<path d="M330 99C330 164 70 164 70 99m-6 8 6-8 6 8" stroke={violet} strokeWidth="2" fill="none"/>}</>}
 </>}
 </Picture>
}
function Alignment({frame:f}){
 const fixed=f.scene==='conserve'
 const rows=f.scene==='versions'?['清晨风很轻','傍晚风渐大']:fixed?['ADKLG','CQKSA','TDKYT','LSKAV']:['ATGCA','A–GCA','ATG–A']
 return <Picture frame={f}>{rows.map((s,i)=><g key={i} transform={'translate(0 '+(fixed?8+37*i:15+47*i)+')'}>
  <Label x={55} y={21} width={85}>{i===0?f.a:i===1?f.b:(fixed?'物种':'序列')+(i===2?'丙':'丁')}</Label>
  {[...s].map((ch,j)=><g key={j} transform={'translate('+(112+j*52)+' 0)'}>
   <rect width="43" height="31" rx="6" fill={j===2?sky:'white'} stroke={j===2?blue:border}/>
   <Label x={21} y={21} color={j===2?blue:ink} bold>{ch}</Label></g>)}</g>)}</Picture>
}
export function special(scene){
 if(scene==='sampling')return Sampling
 if(scene==='feedback')return Feedback
 if(['noise','denoise'].includes(scene))return Noise
 if(['hinge','pose'].includes(scene))return Pose
 if(['conserve','sequence','versions'].includes(scene))return Alignment
 if(['change','flow','cycle','split','merge','pair','compare'].includes(scene))return Relation
 return null
}
