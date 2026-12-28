// Resolve the relation at display time as well, so v1 cards need no migration.
export const scenes=['sampling','door','beads','fold','dock','pocket','highlight','pair','group','path','match','map','change',
 'feedback','noise','denoise','hinge','pose','flow','compare','split','merge','cycle','sequence','conserve','shop','tool','rope','earbud','fog','residue','versions']

export function visualFrame(card,step){
 const f=card.frames[step]
 if(!f)return null
 const title=card.zh+' '+card.en
 const hint=f.a+' '+f.b+' '+f.caption
 let scene=f.scene
 if(/共同演化|协同演化|协同进化|共同进化|co[- ]?evolution|双向反馈|相互塑造/i.test(title)&&
    !/共变|协变|序列比对|相关性/.test(hint))scene='feedback'
 else if(/扩散模型|diffusion model/i.test(title)&&/图|雪花|噪|像素|画|照片/.test(hint))
   scene=/从噪|去噪|生成图|逐渐清晰|还原|擦掉|逆向|denois/i.test(hint)?'denoise':'noise'
 else if(/构象|\bconformations?\b/i.test(title)&&/手臂|肘|前臂/.test(hint))scene='hinge'
 else if(/构象|\bconformations?\b/i.test(title)&&step===1&&['change','fold','pair','pose'].includes(scene))scene='pose'
 else if(['change','pair','fold'].includes(scene)){
   if(/相互影响|互相影响|彼此改变|相互改变|相互适应|互相塑造|双向反馈/.test(hint))scene='feedback'
   else if(/去噪|消除噪声/.test(hint))scene='denoise'
   else if(/加噪|加入噪声/.test(hint))scene='noise'
   else if(scene==='fold'&&!/折叠|卷曲|绳|链|盘起|fold|coil/i.test(hint))scene='flow'
   else if(scene==='change')scene='flow'
 }
 if(scene==='map'&&/店|商铺/.test(hint))scene='shop'
 if(scene==='fold'&&/绳/.test(hint))scene='rope'
 if(scene==='highlight'&&/钳子/.test(hint))scene='tool'
 if(scene==='pocket'&&/耳机/.test(hint))scene='earbud'
 if(scene==='path'&&/雾/.test(hint))scene='fog'
 if(scene==='beads'&&/残基/.test(hint)&&step===1)scene='residue'
 if(scene==='match'&&step===0&&/保守性|conservation/i.test(title))scene='versions'
 if(scene==='match'&&step===1&&/保守性|conservation/i.test(title))scene='conserve'
 if(scene==='match'&&step===1&&/多序列比对|multiple sequence alignment/i.test(title))scene='sequence'
 if(scene==='feedback'&&!f.forward&&!f.reverse){
   if(/人|行人/.test(f.a)&&/环境/.test(f.b))return {...f,scene,forward:'改变环境',reverse:'影响学习与行动'}
   if(/研究者/.test(f.a)&&/模型|助手/.test(f.b)&&/反馈/.test(f.caption))return {...f,scene,forward:'反馈推动更新',reverse:'改变研究方式'}
 }
 return {...f,scene}
}
