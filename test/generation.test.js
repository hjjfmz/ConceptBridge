import {test} from 'node:test'
import assert from 'node:assert/strict'
import {generate} from '../index.js'
import {clean,readEntry} from '../core.js'
import {visualFrame} from '../visual.js'
import {samples} from '../samples.js'

const first=samples[0], data=clean({...first,focus:first.original.focus},first.original.sentence)
test('all teaching cards fit the schema and use exact source spans',()=>{
  assert.ok(samples.length>=16)
  const illustrations=new Set()
  for(const s of samples){
    clean({...s,focus:s.original.focus},s.original.sentence)
    if(s.frames[0].nodes||s.frames[0].items||s.id==='whyDiffusion')continue
    const scene=visualFrame(s,0).scene
    assert.ok(!illustrations.has(scene),s.zh)
    illustrations.add(scene)
  }
})
test('request omits source, uses selected model, rejects wrong focus and handles clarification',async()=>{
  let answer=JSON.stringify(data)
  const llm={async prepareCall(route,signal,configure){
    assert.equal(route.model,'fixture')
    assert.equal(configure({},{defaultMaxTokens:1000}).maxTokens,1000)
    return {config:route,async *stream(options){
      assert.equal(options.messages.length,1)
      assert.ok(!JSON.stringify(options.messages).includes('private.pdf'))
      yield {type:'block-end',block:{type:'reasoning',text:'ignore'}}
      yield {type:'block-end',block:{type:'text',text:answer}}
      yield {type:'finish',reason:{kind:'stop'}}
    }}
  }}
  const run=()=>generate(llm,{model:{current:()=>({provider:'local',model:'fixture'})},session:{id:'test'}},readEntry({mode:'概念',sentence:'epitope',focus:'epitope',source:'private.pdf'}),new AbortController().signal)
  assert.deepEqual(await run(),{...data,level:2})
  answer=JSON.stringify({...data,focus:'other'})
  await assert.rejects(run(),/目标词/)
  answer='{"clarify":"请补充上下文"}'
  await assert.rejects(run(),/上下文/)
  answer='no json'
  await assert.rejects(run(),/格式/)
})
