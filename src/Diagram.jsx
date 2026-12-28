import React from 'react'
import {ExampleShape} from './Examples.jsx'
import {special} from './Relations.jsx'
const ink='#325e80',mid='#88c6f1',light='#d7eeff',accent='#3685bc',edge='#245880'
function Dot({x,y,r=9,on=false}){return <circle cx={x} cy={y} r={r} fill={on?accent:light} stroke={on?edge:ink} strokeWidth="2"/>}
function Arrow(){return <path d="M173 80h52m-8-7 8 7-8 7" fill="none" stroke={ink} strokeWidth="2"/>}
function Shape({scene}){
  switch(scene){
  case 'shop':case 'tool':case 'rope':case 'fog':case 'earbud':case 'residue':return <ExampleShape scene={scene}/>
  case 'door':return <>
    <path d="M44 137H355M62 137V41L166 19l104 22v96" fill={light} stroke={ink} strokeWidth="3"/>
    <path d="M51 43l115-26 115 26" stroke={ink} strokeWidth="7" fill="none"/>
    {[83,135,187,239].map(x=><g key={x}><path d={'M'+x+' 51h-11v22h24V51z'} fill="#fff" stroke={ink} strokeWidth="2"/><path d={'M'+x+' 51v22'} stroke={mid} strokeWidth="2"/></g>)}
    <path d="M142 137V87h48v50" fill={ink}/><path d="M166 90v47" stroke={mid} strokeWidth="2"/>
    <path d="M221 103 292 67M221 103l71 10" stroke={edge} strokeDasharray="4 4" fill="none"/>
    <rect x="205" y="95" width="26" height="16" rx="3" fill={accent} stroke={edge} strokeWidth="2"/>
    <circle cx="315" cy="89" r="39" fill="#f5fbff" stroke={edge} strokeWidth="2"/>
    <rect x="287" y="71" width="56" height="36" rx="6" fill={accent}/>
    <text x="315" y="96" fontSize="21" fontWeight="700" fill="#fff" textAnchor="middle">12</text></>
  case 'dock':return <>
    <path d="M66 88C38 57 83 20 120 35C151 4 194 23 199 46C229 36 246 48 243 68L230 84Q245 104 226 116Q215 139 177 125Q139 155 112 127Q65 139 66 88Z" fill={light} stroke={ink} strokeWidth="3"/>
    <g fill="none" stroke={mid} strokeWidth="5" strokeLinecap="round">
    <path d="M82 86Q93 48 111 71T139 102T163 68T204 79T184 111"/><path d="M112 111Q132 83 126 55T162 51T194 46"/></g>
    <g className="cb-approach"><path d="M252 62l42 32 39-51m-39 51 23 37" fill="none" stroke={ink} strokeWidth="19" strokeLinejoin="round" strokeLinecap="round"/><path d="M252 62l42 32 39-51m-39 51 23 37" fill="none" stroke={mid} strokeWidth="11" strokeLinejoin="round" strokeLinecap="round"/></g>
    {[[222,48],[237,56],[239,71]].map(([x,y])=><Dot key={x} x={x} y={y} on r={8}/>)}<circle cx="231" cy="61" r="29" fill="none" stroke={edge} strokeWidth="1.8" strokeDasharray="4 4"/></>
  case 'fold':{
    const p='256,55 256,90 291,105 325,88 326,51 292,34 287,69'
    return <><Arrow/>{['28,80 50,80 72,80 94,80 116,80 138,80 160,80',p].map((s,i)=><g key={s} className={i?'cb-in':''}>
      <polyline points={s} stroke={ink} strokeWidth="5" strokeLinejoin="round" fill="none"/>
      {s.split(' ').map((v,k)=><Dot key={k} x={v.split(',')[0]} y={v.split(',')[1]} on={k===0||k===6}/>)}</g>)}</>}
  case 'pocket':return <><path d="M65 58h86c11 0 5 48 49 48s38-48 49-48h86q25 71-33 76H98Q45 129 65 58Z" fill={light} stroke={ink} strokeWidth="3"/>
    <circle className="cb-drop" cx="200" cy="63" r="34" fill={accent} stroke={edge} strokeWidth="3"/><path d="M184 55q3-8 12-9" fill="none" stroke="#ffffff" strokeWidth="6" strokeLinecap="round"/></>
  case 'beads':return <><path d="M40 56Q200 151 360 56" fill="none" stroke={ink} strokeWidth="5"/>{Array.from({length:11},(_,k)=><Dot key={k} x={40+32*k} y={56+190*k*(10-k)/100} r={15} on={k===7}/>)}<path d="M264 40v27l-5-6m5 6 5-6" fill="none" stroke={edge} strokeWidth="2.5"/></>
  case 'match':return <>{[0,1].map(i=><g key={i}>{Array.from({length:8},(_,k)=>k===2&&i===1?<path key={k} d="M132 109h16" stroke={ink} strokeWidth="3"/>:<rect key={k} x={45+k*40} y={36+i*56} width="30" height="32" rx="6" fill={k===5?accent:(k+i)%3?light:mid} stroke={ink} strokeWidth="1.6"/>)}</g>)}<rect x="240" y="26" width="40" height="108" rx="10" stroke={edge} strokeWidth="2" strokeDasharray="5 4" fill="none"/></>
  case 'map':return <><rect x="46" y="45" width="102" height="70" rx="12" fill={light} stroke={ink} strokeWidth="3"/><path d="M60 65h74M60 80h60M60 95h47" stroke={ink} strokeWidth="4" strokeLinecap="round"/><Arrow/><path d="M254 30v95h101M254 62h59v63" fill="none" stroke={ink} strokeWidth="2" strokeDasharray="4 2"/><Dot x="313" y="62" on r={12}/></>
  case 'group':case 'highlight':return <><ellipse cx="199" cy="80" rx="147" ry="63" fill="#eaf6ff" stroke={ink} strokeWidth="2"/>{Array.from({length:21},(_,i)=><Dot key={i} x={91+(i%7)*35} y={49+Math.floor(i/7)*31} r={11} on={i===12||i===11||(scene==='group'&&(i===4||i===5))}/>)}<rect x="209" y={scene==='group'?29:59} width="78" height={scene==='group'?72:42} rx="21" fill="none" stroke={edge} strokeWidth="2" strokeDasharray="4 3"/></>
  case 'path':return <><path d="M75 98C164 148 199 27 323 52" fill="none" stroke={ink} strokeDasharray="8 7" strokeWidth="3"/><Dot x="75" y="98" r={21}/><circle cx="323" cy="52" r="43" fill="#91c0ff" fillOpacity=".45"/><Dot x="323" y="52" r={17} on/></>
  default:return <><path d="M118 80H282" stroke={ink} strokeWidth="6"/><Dot x="118" y="80" r={43}/><Dot x="282" y="80" r={43} on/></>
  }
}
export function Diagram({frame,report}){
  const Visual=special(frame.scene)
  if(Visual)return <div className="cb-diagram cb-visual" data-scene={frame.scene}><Visual frame={frame} report={report}/></div>
  return <div className="cb-diagram" data-scene={frame.scene}><svg viewBox="0 0 400 160" role="img" aria-label={frame.a+' 与 '+frame.b} strokeLinejoin="round">
    <Shape scene={frame.scene}/></svg><div className="cb-legend">{frame.scene==='dock'?<><span>{frame.a}</span><span>接触区</span><em>Y 形 · {frame.b}</em></>:['fold','match','rope','shop'].includes(frame.scene)?<em>{frame.scene==='match'?'上排':'左侧'} · {frame.a}　 {frame.scene==='match'?'下排':'右侧'} · {frame.b}</em>:<><span>{frame.a}</span><span>{frame.b}</span></>}</div></div>
}
