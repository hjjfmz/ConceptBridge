import React,{useId} from 'react'
import style from './positioning.css'

export function Mark(){
 return <svg aria-hidden="true" viewBox="0 0 40 38" width="40" height="38" fill="none">
<path d="M2 28V12.5c7 .4 13 3.9 18 10.8 5-6.9 11-10.4 18-10.8V28c-6-1.2-12 .3-18 5-6-4.7-12-6.2-18-5Z" fill="#2872DB"/>
<path d="M2 28V12.5c7 .4 13 3.9 18 10.8V33c-6-4.7-12-6.2-18-5Z" fill="#64B4FA"/>
<path d="M2 25Q20-2 38 25" stroke="#fff" strokeWidth="3.5"/>
<path d="M2.5 20Q20-10 37.5 20" stroke="#2773DB" strokeWidth="3.5" strokeLinecap="round"/>
</svg>
}

// Hand-drawn landscape. Keep IDs local when a preview and the dialog share the page.
export function Bridge({compact=false}){
 const key=useId().replace(/:/g,'')
 const ref=name=>'url(#'+key+name+')'
 const posts=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16]
 const revision=compact?'pe-vignette':'pe-landscape'
 return <svg className={revision} aria-hidden="true" viewBox={compact?'95 5 525 246':'0 0 640 268'} fill="none">
  <defs>
    <linearGradient id={key+'lake'} x2="0" y2="1">
     <stop stopColor="#C3E5FF"/><stop offset="1" stopColor="#F4FAFF" stopOpacity="0"/>
    </linearGradient>
    <linearGradient id={key+'mount'} x2="0.08" y2="1">
     <stop stopColor="#80BDF5"/><stop offset="1" stopColor="#DAF0FF"/>
    </linearGradient>
    <linearGradient id={key+'mist'}>
     <stop stopColor="white" stopOpacity={compact?0:1}/><stop offset=".36" stopColor="white"/>
    </linearGradient>
    <mask id={key+'fade'}><rect width="640" height="268" fill={ref('mist')}/></mask>
    <g id={key+'span'}>
     <path d="M162 184Q328 58 494 184L494 192Q328 72 162 192Z" fill="#327ED3"/>
     {posts.map(i=>{
       const x=162+i*20.75,top=121+63*((i-8)/8)**2
       return <path key={i} d={'M'+x+' 117V'+top} stroke="#5399DC" strokeWidth={i%4===0?3:1.6}/>
     })}
     <path d="M0 115H613V120H0Z" fill="#286AC1"/>
     <path d="M0 111H613" stroke="#498FDD" strokeWidth="1.25"/>
     {Array.from({length:68},(_,i)=><path key={i} d={'M'+(7+9*i)+' 111v4'} stroke="#448ADD"/>)}
     {[116,155,501,540].map(x=><path key={x} d={'M'+(x-6)+' 120h12l-3 6v62h-6v-62z'} fill="#377FCE"/>)}
    </g>
  </defs>
  <g mask={ref('fade')}>
   <circle cx="430" cy="78" r="37" fill={compact?'#D9EFFF':'#FFE6B4'}/>
   <path d="M0 101Q64 90 93 102T164 107L206 86Q221 79 238 92L264 103Q277 110 295 98L332 76Q346 64 366 79L398 99Q429 121 472 84L519 48Q535 34 551 44L601 70 640 57V186H0Z" fill="#E7F4FF"/>
   <path d="M0 78L54 95Q86 111 133 94Q159 85 183 102L251 133Q279 141 317 121Q345 106 369 117Q418 144 466 109L514 80Q535 64 568 78T640 69V186H0Z" fill="#D1E9FE"/>
   <path d="M0 89Q54 91 130 129Q145 136 178 131T253 136Q272 143 302 156Q323 167 388 142L439 124Q476 117 499 102T552 92L640 59V186H0Z" fill={ref('mount')}/>
   <path d="M295 64q6-3 13 4 2-9 10-11m14-16q5-1 10 4 3-7 9-9m-25 39q5-1 8 3 2-6 7-7" stroke="#408AD3" strokeWidth="2.2" strokeLinecap="round"/>
   <rect y="184" width="640" height="84" fill={ref('lake')}/>
   <use href={'#'+key+'span'}/>
   <path d="M176 188Q328 289 480 188M214 187l16 10m210 0 16-10" stroke="#96CCF5" strokeWidth="3" opacity=".43" strokeDasharray="13 4 3 4"/>
   <path d="M0 93Q45 104 93 144T166 163L214 182 126 188H0ZM640 79Q568 96 536 134T466 173L440 183 517 186H640Z" fill="#659FDA"/>
   <path d="M0 147Q37 139 90 166T190 193Q56 190 0 206ZM640 125Q605 128 556 167T454 194L640 206Z" fill="#3273BC"/>
   {[[21,162,44],[54,172,58],[81,174,36],[92,177,24],[117,177,34],[134,182,21],[532,183,29],[551,176,46],[570,166,38],[584,165,63],[602,168,86],[628,156,51]].map(([x,y,h])=>
    <path key={x} transform={'translate('+x+' '+y+') scale('+h/50+')'} d="M-2 0v-9h-10l7-13h-5l7-12h-4L0-50l7 16H4l6 12H6l7 13H2v9Z" fill="#367BC5"/>)}
   <g stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round">
    <path d="M140 197h81m19-3h80m76 2h112m-260 11h58m32 4h58m27 10h69m-180 6h41m-158-7h38m84 19h71M66 212h35m321 25h41"/>
   </g>
   <g stroke="#80BAEB" strokeWidth="1.6" strokeLinecap="round">
    <path d="M211 200h25m151 15h35m-213 13h64m22-30h29m91 30h27m-139 17h29m-7-29h21"/>
   </g>
   <g transform="translate(371 168)"><path d="M-18 17h38l-6 5h-26Z" fill="#305FAD"/><path d="M0-10V15h-14Z" fill="#fff"/><path d="M3-4V15h10Z" fill="#F9BE67"/></g>
  </g>
 </svg>
}

export function Positioning(){
 return <section className="pe-about" aria-label="关于知桥">
   <style>{style}</style>
   <div className="pe-story">
    <h2>理解，始于更清晰的疑问。</h2>
    <p>拆开一句话，画出一个概念。<br/>沿着没读懂的地方，继续问下去。</p>
   </div>
   <Bridge/>
   <small>知桥　ConceptBridge　v{__CB_VERSION__}</small>
 </section>
}
