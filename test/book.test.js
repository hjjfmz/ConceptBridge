import {test} from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,rmSync,readdirSync,writeFileSync,readFileSync} from 'node:fs'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
import {notebook,generate} from '../index.js'
import {day,parse,clean,schedule} from '../core.js'
import {samples} from '../samples.js'

const first=samples[0], data=clean({...first,focus:first.original.focus},first.original.sentence)
function setup(t){
  const dir=mkdtempSync(join(tmpdir(),'card-test-'))
  t.after(()=>rmSync(dir,{recursive:true,force:true}))
  let d=new Date(2026,11,31,23)
  const clock=()=>d
  return {dir,db:notebook(dir,clock),reopen:()=>notebook(dir,clock),tomorrow:()=>d=new Date(2027,0,1,10)}
}
test('all teaching cards fit the schema and use exact source spans',()=>{
  assert.equal(samples.length,10)
  for(const s of samples)clean({...s,focus:s.original.focus},s.original.sentence)
})
test('parser preserves source, selected word and context',()=>{
  assert.deepEqual(parse('My 【term】 here ｜ 文献一 p.2 | 计算'),{sentence:'My term here',focus:'term',source:'文献一 p.2',context:'计算'})
  assert.throws(()=>parse('a|b|c|d'))
})
test('repeat across languages, preserve first passage, record sightings, separate context',async t=>{
  const {db,dir,reopen}=setup(t)
  const {card}=await db.create(parse(first.original.sentence+' | A'),()=>data)
  const old=await reopen().create(parse('表位'),assert.fail)
  const again=await db.create(parse('Some 【Epitope】 text | B p.2'),assert.fail)
  assert.ok(old.reused&&again.reused)
  assert.equal(again.card.original.sentence,first.original.sentence)
  assert.equal(again.card.history.length,3)
  assert.equal(old.card.id,card.id)
  for(const q of ['表位','EPITOPE','some','surface','B p.2'])assert.equal(db.list({query:q}).total,1)
  const alt=await db.create(parse('epitope||另一语境'),()=>data)
  assert.notEqual(alt.card.id,card.id)
  assert.equal(readdirSync(dir).length,2)
})
test('scheduling across new year and restart, stale writes, forgetting, deletion',async t=>{
  const {db,tomorrow,reopen}=setup(t)
  const {card}=await db.create(parse('epitope'),()=>data)
  assert.equal(card.due,'2027-01-01')
  const action={id:card.id,op:'rate',rev:card.rev,remember:false}
  assert.throws(()=>db.action(action))
  tomorrow()
  assert.equal(reopen().list({dueOnly:true}).rows.length,1)
  const updated=db.action(action)
  assert.equal(updated.due,'2027-01-02')
  assert.equal(reopen().action({op:'open',id:card.id}).remembered,false)
  assert.throws(()=>db.action(action))
  assert.throws(()=>db.action({...action,op:'remove',rev:updated.rev}))
  db.action({...action,op:'remove',rev:updated.rev,confirm:card.id})
  assert.equal(reopen().list().total,0)
})
test('one day first then 3, 7, 14 and 30. Forget resets',()=>{
  let c={level:0,rev:0}
  const now=new Date(2026,2,7,22)
  for(const days of [3,7,14,30,30,1,3]){
    c=schedule(c,days!==1,now)
    assert.equal(c.due,day(now,days))
  }
})
test('invalid ids, unknown scenes, fabricated quotes and wrong formats rejected',t=>{
  const {db}=setup(t)
  assert.throws(()=>db.action({op:'open',id:'../other'}))
  assert.throws(()=>clean({...data,frames:[{},{}]},'epitope'))
  assert.throws(()=>clean(data,'unrelated'))
  assert.throws(()=>clean({...data,question:[]},'epitope'))
})
test('damaged record is never overwritten',async t=>{
  const {db,dir}=setup(t)
  const {card}=await db.create(parse('epitope'),()=>data)
  const f=join(dir,card.id+'.json')
  writeFileSync(f,'broken')
  await assert.rejects(db.create(parse('epitope'),()=>data))
  assert.equal(readFileSync(f,'utf8'),'broken')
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
  const run=()=>generate(llm,{model:{current:()=>({provider:'local',model:'fixture'})},session:{id:'test'}},parse('【epitope】 | private.pdf'),new AbortController().signal)
  assert.deepEqual(await run(),data)
  answer=JSON.stringify({...data,focus:'other'})
  await assert.rejects(run(),/目标词/)
  answer='{"clarify":"请补充上下文"}'
  await assert.rejects(run(),/上下文/)
  answer='no json'
  await assert.rejects(run(),/格式/)
})
