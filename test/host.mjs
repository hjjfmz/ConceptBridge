import {Context} from '@deepseek-ai/cordis'
import Commands from '@deepseek-ai/dsh-commands'
import Llm,{LlmAdapter} from '@deepseek-ai/dsh-llm'
import * as plugin from '../index.js'
import {samples} from '../samples.js'
import assert from 'node:assert/strict'
import {mkdtempSync,rmSync} from 'node:fs'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
const c=new Context()
await c.plugin(Commands)
await c.plugin(Llm)
const events=[],agent={session:{id:'test',append:(type,data)=>events.push({type,data})},model:{current:()=>({provider:'test',model:'fake'})}}
let calls=0
class Fixture extends LlmAdapter {
 async *stream(opts){
  calls++
  const text=JSON.stringify({...samples[0],focus:'epitope'})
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
 for(const s of ['/card 示例','/card epitope','/card','/card 表位']){
  const {result}=await c.commands.execute(agent,s,[],new AbortController().signal)
  console.log(s,result.kind,result.text.slice(0,90))
  assert.equal(result.kind,'success')
 }
 assert.equal(events.length,8)
 assert.equal(calls,1)
 assert.ok(JSON.parse(events.at(-1).data.text).reused)
}finally{rmSync(root,{recursive:true,force:true})}
