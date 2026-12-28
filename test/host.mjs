import {Context} from '@deepseek-ai/cordis'
import Llm,{LlmAdapter} from '@deepseek-ai/dsh-llm'
import * as plugin from '../index.js'
import {samples} from '../samples.js'
import assert from 'node:assert/strict'
import {mkdtempSync,rmSync} from 'node:fs'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
const c=new Context()
let descriptor
c.provide('typert',{register(contribution){descriptor=contribution.invocations[0]}})
await c.plugin(Llm)
const events=[],agent={session:{id:'test',append:(type,data)=>events.push({type,data})},model:{current:()=>({provider:'test',model:'fake'})}}
let calls=0
class Fixture extends LlmAdapter {
 async *stream(opts){
  calls++
  const user=JSON.parse(opts.messages[0].content[0].text)
  assert.ok(!JSON.stringify(user).includes('private.pdf'))
  assert.equal(user.mode,'问题')
  assert.ok(opts.system.includes('doubts'))
  if(user.prior){
   assert.equal(user.prior.topic,'表位')
   assert.equal(user.prior.summary,'当前示意内容')
  }
  const text=JSON.stringify({...samples[user.prior?1:0],focus:'epitope',boundary:'仅表示预测',
    frames:[{scene:'canvas',title:'范围变化',nodes:[{id:'a',label:'整体',x:0,y:0},{id:'b',label:'局部',x:1,y:0}],edges:[{from:'a',to:'b'}]}]})
  yield {type:'block-start',index:0,blockType:'text'}
  yield {type:'text-delta',index:0,text}
  yield {type:'block-end',index:0,block:{type:'text',text}}
  yield {type:'finish',reason:{kind:'stop'}}
 }
}
c.llm.registerAdapter(['test'],new Fixture())
const root=mkdtempSync(join(tmpdir(),'dsh-concept-test-'))
process.env.DSH_HOME=root
try{
 await c.plugin(plugin)
 assert.equal(descriptor.namespace,'conceptBridge')
 const run=action=>c.conceptBridge.request(agent,JSON.stringify(action),new AbortController().signal)
 const input={mode:'问题',sentence:'What does epitope mean?'}
 const first=(await run({op:'explain',input})).data.card
 assert.equal(first.frames.length,1)
 assert.equal(first.frames[0].nodes[0].label,'整体')
 assert.ok((await run({op:'explain',input})).data.reused)
 assert.equal((await run({op:'list',query:'表位'})).data.total,1)
 assert.equal((await run({op:'open',id:first.id})).data.en,'Epitope')
 assert.ok((await run({op:'rate',id:first.id})).error)
 assert.equal(calls,1)
 const ctx={topic:'表位',summary:'当前示意内容',source:'private.pdf'}
 const prev=(await run({op:'open',id:first.id})).data
 const suggested=(await run({...ctx,op:'suggest'})).data
 assert.equal(suggested.doubts.length,2)
 const next=(await run({...ctx,op:'follow',question:'什么是残基？'})).data
 assert.equal(next.zh,'氨基酸残基')
 assert.equal(next.focus,'什么是残基？')
 assert.equal(next.frames[0].scene,'canvas')
 assert.ok((await run({op:'follow',...ctx})).error)
 assert.equal(calls,3)
 assert.deepEqual((await run({op:'open',id:first.id})).data,prev)
 assert.equal((await run({op:'list'})).data.total,1)
 assert.deepEqual(events,[])
 console.log('PASS: model fixture, local lookup and search, no command or session events')
}finally{rmSync(root,{recursive:true,force:true})}
