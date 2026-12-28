import React,{useState} from 'react'
import {sentenceResult} from '../core.js'
import {Row,Gallery} from './View.jsx'
import layout from './workspace.css'
import {Positioning,Mark} from './Positioning.jsx'

// Standalone preview only. The plugin always submits the reader's own text to DSH.
const readings=[
 {meaning:'模型在熟悉的数据上表现好，换到新数据后准确率下降，标注少时尤其明显。',
  parts:[
   {quote:'Although the model performed well on familiar data,',role:'原有表现',note:'Although 先承认模型在熟悉的数据上表现好，为后面的反差做铺垫。'},
   {quote:'its accuracy dropped on new datasets,',role:'主要发现',note:'作者真正强调的是换到新数据后准确率下降。its 指前面提到的模型。'},
   {quote:'especially when few labels were available.',role:'何时更明显',note:'标注少时，下降尤其明显。其他情况下也可能下降。'}
  ]},
 {meaning:'两种方法在小样本下表现接近。数据量增加后，只有第二种方法的准确率继续提高。',
  parts:[
   {quote:'两种方法在小样本下表现相近，',role:'比较起点',note:'作者先把比较范围限定在样本量较小的情况。'},
   {quote:'但随着数据量增加，',role:'条件变化',note:'“但”引出差异，接下来的比较针对数据量逐渐增大的情况。'},
   {quote:'只有第二种方法的准确率继续上升。',role:'关键差异',note:'“只有”强调两种方法的变化趋势不同。第一种方法可能持平，也可能下降。'}
  ]}
]
export function Workspace(){
 const [at,select]=useState(0),[about,show]=useState(false)
 const item=readings[at]
 const sentence=item?.parts.map(p=>p.quote).join(at?'':' ')
 return <div className="cb-preview">
  <style>{layout}</style>
  <header><b><Mark/>知桥 ConceptBridge</b><button type="button" onClick={()=>show(!about)}>{about?'返回预览':'关于知桥'}</button></header>
  {about&&<Positioning/>}
  <div className="cb-paper" hidden={about}>
   <nav aria-label="预览内容">{['英文原句','中文原句','概念图解'].map((label,i)=><button key={i} aria-pressed={at===i} onClick={()=>select(i)}>{label}</button>)}</nav>
   {item?<Row key={at} value={{kind:'card',card:sentenceResult(item,{sentence})}}/>:<Gallery/>}
  </div>
 </div>
}
