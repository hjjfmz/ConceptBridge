import {test} from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,rmSync,writeFileSync} from 'node:fs'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
import {readEntry,clean} from '../core.js'
import {notebook} from '../index.js'
import {samples} from '../samples.js'
function setup(t){
 const root=mkdtempSync(join(tmpdir(),'read-test-'))
 t.after(()=>rmSync(root,{recursive:true,force:true}))
 return notebook(root)
}
const sentence='The model predicts epitope residues.'
const make=(word,back)=>clean({anchor:'predicts',...samples[word==='epitope'?0:1],focus:word,back,boundary:'不能据此断定已验证。'},sentence)
test('structured input validates focus while preserving literal pipes',()=>{
 assert.equal(readEntry({sentence:'A | B'}).sentence,'A | B')
 assert.throws(()=>readEntry({sentence,focus:'missing'}))
 assert.throws(()=>readEntry({sentence,question:'a'.repeat(301)}))
})
test('one concept stores different answers for different readings and reuses exact answers',async t=>{
 const db=setup(t)
 const a=readEntry({sentence,focus:'epitope',question:'预测对象？'})
 const first=await db.create(a,()=>make('epitope','对象'))
 const next=await db.create({...a,question:'证据？'},()=>make('epitope','证据'))
 const again=await db.create(a,assert.fail)
 assert.equal(next.card.id,first.card.id)
 assert.equal(next.reading.explanation.anchor,'predicts')
 assert.equal(clean({...make('epitope','预测'),anchor:'verifies'},sentence).anchor,undefined)
 assert.equal(next.card.history.length,2)
 assert.equal(next.reading.explanation.back,'证据')
 assert.equal(again.reading.explanation.back,'对象')
 assert.equal(db.list({query:'证据？'}).total,1)
 assert.ok(!('due' in next.card))
})
test('different targets in the same sentence have independent cards',async t=>{
 const db=setup(t)
 const a=await db.create(readEntry({sentence,question:'什么是表位'}),()=>make('epitope','表位'))
 const b=await db.create(readEntry({sentence,question:'什么是残基'}),()=>make('residues','残基'))
 assert.notEqual(a.card.id,b.card.id)
 assert.equal((await db.create(readEntry({sentence,question:'什么是表位'}),assert.fail)).card.id,a.card.id)
})

test('opening a legacy card stays local and explicit resubmission refreshes it once',async t=>{
 const root=mkdtempSync(join(tmpdir(),'legacy-card-'))
 t.after(()=>rmSync(root,{recursive:true,force:true}))
 const db=notebook(root),input=readEntry({sentence:'表位',mode:'概念'})
 const legacy={zh:'表位',en:'Epitope',focus:'表位',brief:'旧版',back:'旧版内容',frames:[]}
 const prior=await db.create(input,()=>legacy)
 const {card}=prior
 delete card.guideVersion
 delete card.history[0].explanation.visual.guideVersion
 writeFileSync(join(root,card.id+'.json'),JSON.stringify(card))
 assert.equal(db.action({op:'open',id:prior.card.id}).brief,'旧版')
 await assert.rejects(db.create(input,()=>{throw Error('offline')}),/offline/)
 assert.deepEqual(db.action({op:'open',id:prior.card.id}).history[0].explanation.visual.frames,[])
 const current=await db.create(input,()=>({...legacy,points:[{title:'新',text:'内容'}],doubts:['问题一？','问题二？']}))
 assert.equal(current.card.id,prior.card.id)
 const cached=await db.create(input,assert.fail)
 assert.deepEqual(cached.reading.explanation.visual.doubts,['问题一？','问题二？'])
 assert.equal(db.list().total,1)
})
