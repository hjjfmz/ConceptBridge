import {test} from 'node:test'
import assert from 'node:assert/strict'
import {doubtsOf,pointsOf,clean,readFollowup} from '../core.js'
import {samples,previewAnswer} from '../samples.js'
import {presentation} from '../composition.js'

test('suggestion labels and points are bounded, distinct, plain text',()=>{
 const points=[null,{title:'动机',text:'一',html:'bad'},{text:'一'},{text:42},{text:'二'},{text:'三'},{text:'四'}]
 assert.deepEqual(pointsOf(points),[{title:'动机',text:'一'},{title:'',text:'二'},{title:'',text:'三'}])
 assert.deepEqual(doubtsOf([{},'Query？',' query? ','Key','Value','四']),['Query？','Key？'])
 assert.deepEqual(doubtsOf(['轴','轴?']),[])
 assert.throws(()=>readFollowup({op:'follow',question:{},summary:'abc',topic:'abc'}))
 assert.throws(()=>readFollowup({op:'follow',question:'hi',summary:'x'.repeat(5001),topic:'abc'}))
})
test('a new reading never borrows questions from an older one or overwrites a custom drawing',()=>{
 const base=samples[12]
 const other=clean({...samples[13],zh:'因果掩码',focus:'图'},'图')
 const card=presentation(base,{explanation:{visual:other,back:'另一张图'}})
 assert.deepEqual(card.doubts,other.doubts)
 assert.deepEqual(card.points,other.points)
 assert.equal(card.frames[0].scene,'canvas')
 const old=presentation(base,{explanation:{visual:{frames:[],zh:'其他',en:'Other'},back:'旧的解读'}})
 assert.equal(old.doubts,undefined)
 assert.equal(old.points,undefined)
})
test('all offline suggestions open diagrams, with multi-step mask explanation',()=>{
 for(const c of samples){
   assert.ok(c.points.length>=1&&c.points.length<=3)
   assert.deepEqual(c.doubts,doubtsOf(c.doubts))
   for(const q of c.doubts)assert.ok(previewAnswer(c,q).frames.length)
 }
 const c=previewAnswer(samples[12],'Query 和 Key？')
 assert.equal(previewAnswer(c,c.doubts[0]).frames[0].scene,'visibility')
})

import {guidance,generate} from '../index.js'
import {diffusionFigure} from '../composition.js'
test('difficulty follows the question and can reverse direction',()=>{
 const ask=(sentence,level)=>guidance({sentence,prior:{level}}).level
 assert.equal(ask('分多步相比一步好在哪？',1),3)
 assert.equal(ask('没懂，简单一点',3),1)
 assert.equal(ask('用公式讲讲',2),4)
 assert.equal(ask('公式怎么推导？',1),4)
 assert.equal(ask('还是没懂',4),3)
 assert.equal(ask('不要公式，用大白话讲',4),1)
 const follow=q=>readFollowup({op:'follow',topic:'扩散模型',summary:'去噪',question:q,level:3,turn:5})
 assert.equal(follow('a'.repeat(600)).sentence.length,600)
 assert.equal(follow('例子').prior.turn,5)
 assert.throws(()=>follow('a'.repeat(601)))
 assert.throws(()=>follow('    '))
})
test('a saved empty diffusion answer receives a relevant figure without writing data',()=>{
 const old={zh:'扩散模型',en:'Diffusion model',brief:'根据噪声生成图像',frames:[]}
 assert.equal(presentation(old).frames[0].scene,'denoise')
 assert.equal(old.frames.length,0)
 assert.equal(diffusionFigure(old,'一步和多步有什么区别').scene,'sampling')
 assert.equal(diffusionFigure(old,'音频扩散模型'),undefined)
 assert.equal(diffusionFigure({zh:'热传导'}),undefined)
})
async function runFixture(input,answers){
 const calls=[]
 const llm={prepareCall:async()=>({async *stream(opts){
   calls.push(opts)
   const answer=answers.shift()
   if(!answer)throw Error('offline')
   yield {type:'block-end',block:{type:'text',text:JSON.stringify(answer)}}
   yield {type:'finish',reason:{kind:'stop'}}
 }})}
 const agent={model:{current:()=>({model:'demo',provider:'demo'})},session:{id:'test'}}
 const card=await generate(llm,agent,input,new AbortController().signal)
 return {card,calls}
}
const initial={zh:'嵌入',en:'Embedding',brief:'不是单个标签，而是一组数字。',back:'模型用数字表示对象。',focus:'嵌入',frames:[]}
test('one repair handles both missing diagrams and wordy openings',async()=>{
 const input={sentence:'什么是嵌入',mode:'问题'}
 const {card,calls}=await runFixture(input,[initial,{brief:'嵌入用一组数字表示一个对象。',back:'可以用这些数字比较对象的相似程度。',frames:samples[12].frames}])
 assert.equal(calls.length,2)
 assert.equal(card.frames.length,1)
 assert.ok(!card.brief.includes('而是'))
 const failed=await runFixture(input,[initial])
 assert.ok(failed.card.partial)
 assert.equal(failed.card.brief,initial.brief)
 assert.equal(failed.calls.length,2)
})
test('long custom questions survive intact and carry the current difficulty',async()=>{
 const text='请推导公式，'+'我想知道具体计算过程。'.repeat(20)
 const input=readFollowup({op:'follow',summary:'第 3 行',topic:'注意力',question:text,turn:2,level:1})
 const {card,calls}=await runFixture(input,[{...initial,level:1,brief:'当前查询与键配对打分。',frames:samples[12].frames}])
 assert.equal(card.level,4)
 const sent=JSON.parse(calls[0].messages[0].content[0].text)
 assert.equal(sent.sentence,text)
 assert.equal(sent.prior.level,1)
 assert.match(calls[0].system,/本轮难度建议 4/)
 assert.equal(calls.length,1)
})

test('first diffusion answer with zero frames has an immediate illustration',async()=>{
 const response={zh:'扩散模型',en:'Diffusion Model',brief:'分解图像生成任务。',back:'逐步更新图像。',focus:'扩散模型',frames:[]}
 const result=await runFixture({mode:'问题',sentence:'为什么要用扩散模型？'},[response])
 assert.equal(result.card.frames[0].scene,'denoise')
 assert.equal(result.calls.length,1)
 const next=await runFixture(readFollowup({op:'follow',topic:'扩散模型',question:'多步比一步好在哪？',summary:'去噪'}),[{...response,zh:'逐步更新',en:'Updates'}])
 assert.equal(next.card.frames[0].scene,'sampling')
 assert.equal(next.card.level,3)
})
