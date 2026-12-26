import React from 'react'

// Small illustrations for everyday objects, kept separate from scientific views.
const line='#315d80',pale='#d9edff',blue='#3488bd',soft='#89c3e5'
function Pin({x,y}){
 return <g transform={'translate('+x+' '+y+')'} fill={blue}>
  <path d="M0 0C-5-9-17-20-17-31a17 17 0 1 1 34 0C17-20 5-9 0 0Z"/>
  <circle cy="-31" r="7" fill="#fff"/>
 </g>
}
function Shapes({scene}){
 switch(scene){
 case 'shop':return <>
  <rect x="40" y="60" width="104" height="69" rx="4" fill={pale}/>
  <path d="M42 32h100l13 31H29Z" fill={soft}/>
  <path d="M57 33l-7 29h18l4-29m19 0v29h19l-4-29M126 33l7 29" fill="#fff" stroke="#fff"/>
  <path d="M29 63q10 20 21 0 10 20 21 0 10 20 21 0 10 20 21 0 10 20 21 0 10 20 21 0" fill={soft}/>
  <path d="M52 85h41v28H52zM105 129V85h26v44" fill="white"/>
  <path d="M178 80h38l-8-8m8 8-8 8" fill="none"/>
  <path d="M241 40l39-10 43 9 40-8v92l-40 10-43-9-39 9Z" fill={pale}/>
  <path d="M280 30v94m43-85v94M243 85l43 9 44-20 31 11" stroke="#fff" strokeWidth="5" fill="none"/>
  <Pin x={314} y={91}/>
 </>
 case 'tool':return <>
  <path d="M180 83Q121 88 57 138M180 83Q121 78 57 28" fill="none" stroke={line} strokeWidth="24"/>
  <path d="M180 83Q121 88 57 138M180 83Q121 78 57 28" fill="none" stroke={soft} strokeWidth="18"/>
  <path d="M140 72 180 68 228 38 312 51 310 66 235 62 190 99 140 94Z" fill={pale}/>
  <path d="M140 93 180 98 228 128 312 114 310 99 235 103 190 66 140 72Z" fill={pale}/>
  <path d="M228 38 312 51 310 66 235 62M228 128 312 114 310 99 235 103" fill={blue}/>
  <circle cx="178" cy="83" r="12" fill="white"/><circle cx="270" cy="83" r="63" strokeDasharray="5 5" stroke={blue} fill="none"/>
 </>
 case 'rope':return <>
  <path d="M23 93Q52 70 96 87T163 75M252 105C179 6 380 4 364 87C352 153 233 142 277 73C299 39 342 88 292 100" fill="none" strokeWidth="12"/>
  <path d="M23 93Q52 70 96 87T163 75M252 105C179 6 380 4 364 87C352 153 233 142 277 73C299 39 342 88 292 100" fill="none" stroke={soft} strokeWidth="9" strokeDasharray="3 3"/>
  {[[23,93],[163,75],[252,105],[292,100]].map(([x,y])=><circle key={x} cx={x} cy={y} r="11" fill={blue}/>)}
  <path d="M183 82h33l-8-8m8 8-8 8" fill="none"/>
 </>
 case 'earbud':return <>
  <rect x="99" y="12" width="202" height="66" rx="30" fill={pale}/>
  <rect x="107" y="20" width="186" height="50" rx="25" fill="#f3faff" stroke={soft}/>
  <path d="M95 82H305V111Q305 150 268 150H132Q95 150 95 111Z" fill={pale}/>
  <rect x="91" y="64" width="218" height="62" rx="31" fill="white"/>
  {[151,249].map(x=><g key={x} transform={'translate('+x+' 95)'}>
   <path d="M-22 10Q-36-22-4-19L23-11Q40 13 8 17Q-14 23-22 10Z" fill="#a9cfe8" stroke={soft}/>
  </g>)}
  <g className="cb-drop"><path d="M235 81q-17 6-6 23 6 7 22 0l16 6q15 2 10-12l-23-14q-7-10-19-3Z" fill={blue}/>
  <path d="M235 88q-7 2-3 8" stroke="white" strokeWidth="4"/></g>
  <circle cx="200" cy="137" r="2" fill={line}/>
 </>
 case 'fog':return <>
   <path d="M18 109 88 26 137 90 205 18 284 96 333 39 390 109" fill={pale} stroke={soft}/>
   <path d="M62 145Q235 109 180 95T211 64H226Q159 82 215 96T162 145Z" fill={blue}/>
   {[0,1,2].map(i=><g key={i} transform={'translate('+(80+i*38)+' '+(21+i*20)+')'} stroke="white" strokeWidth="14" opacity=".9">
    <path d="M0 6h202M44 14h173"/>
   </g>)}
   <path d="M140 124Q202 116 200 98T217 69" stroke={line} strokeDasharray="4 5" fill="none"/>
 </>
 case 'residue':return <>
   <path d="M34 84H363" strokeWidth="5"/>
   {['G','A','L','S','V','R','T'].map((ch,i)=><g key={i} transform={'translate('+(47+i*51)+' 84)'}>
     <rect x="-20" y="-20" width="40" height="40" rx="8" fill={i===3?blue:pale}/>
     <text y="7" fontSize="21" textAnchor="middle" stroke="none" fill={i===3?'white':line}>{ch}</text>
   </g>)}
   <path d="M200 20v32l-7-7m7 7 7-7" stroke={blue} fill="none" strokeWidth="3"/>
 </>
 }
}
export function ExampleShape({scene}){
 return <g stroke={line} strokeWidth="2" strokeLinecap="round"><Shapes scene={scene}/></g>
}
