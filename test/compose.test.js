import {test} from 'node:test'
import assert from 'node:assert/strict'
import {clean,readEntry} from '../core.js'
import {presentation,visibility} from '../composition.js'
import {notebook} from '../index.js'
import {mkdtempSync,rmSync} from 'node:fs'
import {join} from 'node:path'
import {tmpdir} from 'node:os'

const base={zh:'路由',en:'routing',focus:'路由',brief:'按输入分配任务。',back:'选出处理输入的专家。'}
const draw={scene:'canvas',title:'路由选择',nodes:[
 {id:'x',label:'输入',x:0,y:1},{id:'y',label:'图像',x:1,y:0},{id:'z',label:'文字',x:1,y:2}],
 edges:[{from:'x',to:'y'},{from:'x',to:'z'}],
 states:[{name:'照片',active:['x','y']},{name:'文章',active:['x','z'],hidden:['y']}]}
test('one or multiple independent drawings, no required analogy or exercise',()=>{
 for(const n of [1,2,4]){
   const c=clean({...base,frames:Array(n).fill(draw)},'路由')
   assert.equal(c.frames.length,n)
   assert.deepEqual(c.frames[0].states[1].hidden,['y'])
 }
 assert.deepEqual(clean({...base,frames:[]},'路由').frames,[])
})
test('bounded graph drops code, rejects broken references and invalid positions',()=>{
 const f=clean({...base,frames:[{...draw,script:'evil',nodes:draw.nodes.map(x=>({...x,onload:'evil'}))}]},'路由')
 assert.ok(!JSON.stringify(f).includes('evil'))
 for(const bad of [{edges:[{from:'z',to:'oops'}]},{nodes:[...draw.nodes,draw.nodes[0]]},{states:[{name:'?',active:['q']}]}]){
  assert.throws(()=>clean({...base,frames:[{...draw,...bad}]},'路由'))
 }
})
test('causal mask, custom visibility and compatibility without changing the stored card',()=>{
 const old={zh:'掩码注意力机制',en:'Masked Attention',brief:'不能偷看后续信息',frames:[{scene:'beads'}]}
 const c=presentation(old)
 assert.equal(old.frames[0].scene,'beads')
 assert.equal(c.frames[0].scene,'visibility')
 assert.equal(visibility(c.frames[0],2).join(''),'111000')
 assert.equal(visibility(c.frames[0],5).join(''),'111111')
 assert.equal(visibility({items:['一','二','三'],rule:'window',radius:1},2).join(''),'011')
 assert.equal(visibility({items:['a','b'],rule:'custom',rows:['01','10']},1).join(''),'10')
 assert.equal(presentation({...old,brief:'排除填充位置'}).frames[0].scene,'beads')
})
test('the same concept keeps different visual answers across restarts',async t=>{
 const root=mkdtempSync(join(tmpdir(),'cb-scenes-'))
 t.after(()=>rmSync(root,{recursive:true,force:true}))
 const a=readEntry({sentence:'路由',question:'输入是什么？'})
 const b={...a,question:'输出是什么？'}
 const create=(input,name)=>notebook(root).create(input,()=>clean({...base,frames:[{...draw,title:name}]},'路由'))
 const first=await create(a,'输入')
 const next=await create(b,'输出')
 assert.equal(first.card.id,next.card.id)
 assert.equal(presentation(next.card,next.reading).frames[0].title,'输出')
 const again=await notebook(root).create(a,assert.fail)
 assert.equal(presentation(again.card,again.reading).frames[0].title,'输入')
})

test('invalid drawings do not discard a valid explanation or execute generated markup',()=>{
 const dropped=clean({...base,frames:[{scene:'html',html:'<img>'},draw]},'路由',{tolerant:true})
 assert.equal(dropped.partial,true)
 assert.equal(dropped.frames.length,1)
 assert.equal(dropped.back,base.back)
 assert.throws(()=>clean({...base,frames:[{scene:'visibility',items:['a','b'],rule:'custom',rows:['1','11']}]},'路由'))
 const replay=presentation({...base,analogy:'old',frames:[]},{explanation:{visual:dropped,back:'另一种情况'}})
 assert.equal(replay.analogy,'')
})
