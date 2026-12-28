import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readEntry,readFollowup,sentenceResult} from '../core.js'
import {generate} from '../index.js'

const sentence='Although A improved, B did not.'
const input=readEntry({sentence,mode:'原句',focus:'A',source:'private.pdf'})
const parts=[{quote:'Although A improved,',role:'让步',note:'A 有所改善。'},{quote:'B did not.',role:'主要发现',note:'B 没有改善。'}]
const result={meaning:'尽管 A 改善了，B 却没有改善。',parts,doubts:['A 指什么？','B 呢？']}
test('original text and optional focus survive intact, source is never passed on',()=>{
 assert.equal(readEntry({sentence:'A | B'}).sentence,'A | B')
 assert.throws(()=>readEntry({sentence,focus:'missing'}))
 assert.throws(()=>readEntry({sentence,question:'a'.repeat(301)}))
 assert.ok(!Object.hasOwn(input,'source'))
 const c=sentenceResult(result,input)
 assert.equal(c.passage.original,sentence)
 assert.equal(c.passage.focus,'A')
 assert.deepEqual(c.passage.parts.map(p=>sentence.slice(p.from,p.to)),parts.map(p=>p.quote))
})
test('invalid, partial, or out-of-order matches cannot attach a note to the wrong phrase',()=>{
 for(const broken of [[...parts].reverse(),[parts[0],{...parts[1],quote:'B improved.'}],[parts[0],{...parts[1],quote:'not.'}]]){
  const c=sentenceResult({...result,parts:broken},input)
  assert.equal(c.passage.parts.length,0)
  assert.equal(c.brief,result.meaning)
 }
 const duplicate=sentenceResult({...result,parts:parts.map(p=>({...p,quote:'有时'}))},{sentence:'有时，有时。'})
 assert.deepEqual(duplicate.passage.parts.map(p=>p.from),[0,3])
 const pasted='Although A\nimproved,    B did not.'
 const matched=sentenceResult(result,{sentence:pasted})
 assert.equal(matched.passage.parts.length,2)
 assert.equal(pasted.slice(matched.passage.parts[1].from),'B did not.')
 assert.throws(()=>sentenceResult({},input))
})
test('a whole-sentence answer and follow-ups have their own prompt and never request a diagram',async()=>{
 const calls=[]
 const llm={prepareCall:async()=>({async *stream(o){
   calls.push(o)
   yield {type:'block-end',block:{type:'text',text:JSON.stringify({...result,frames:[{scene:'unknown'}]})}}
   yield {type:'finish',reason:{kind:'stop'}}
 }})}
 const run=i=>generate(llm,{model:{current:()=>({model:'demo'})},session:{id:'test'}},i,new AbortController().signal)
 const c=await run(readEntry({sentence,mode:'原句'}))
 assert.equal(JSON.parse(calls[0].messages[0].content[0].text).focus,undefined)
 assert.equal(c.frames,undefined)
 assert.equal(c.passage.parts.length,2)
 const follow={op:'follow',topic:c.zh,summary:c.brief,original:sentence,selected:'B did not.',question:'did not 省略了什么？'}
 const next=await run(readFollowup(follow))
 assert.equal(calls.length,2)
 for(const o of calls){assert.match(o.system,/完整/);assert.doesNotMatch(o.system,/canvas|frames/)}
 const sent=JSON.parse(calls[1].messages[0].content[0].text)
 assert.equal(sent.prior.original,sentence)
 assert.equal(sent.prior.selected,follow.selected)
 assert.equal(next.passage.reply,true)
 assert.throws(()=>readFollowup({...follow,selected:'wrong'}))
})
