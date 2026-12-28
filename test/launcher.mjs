// Exercise the installed client entry with no chat transcript, as on a fresh DSH session.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {buildSync} from 'esbuild'
import {chromium} from 'playwright-core'
import {sentenceResult} from '../core.js'
import {samples} from '../samples.js'

const root=fileURLToPath(new URL('../',import.meta.url))
const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge'})
try{
 const page=await browser.newPage({viewport:{width:900,height:760}})
 page.setDefaultTimeout(10000)
 const errors=[],calls=[]
 const popups=[]
 page.on('popup',p=>popups.push(p))
 page.on('pageerror',e=>errors.push(e.message))
 const sentence='The model predicts epitope residues.'
 let fail=true,finish,failFollow=true
 const pending=new Promise(resolve=>{finish=resolve})
 await page.exposeFunction('runBridge',async(id,line)=>{
  calls.push(line)
  if(fail)return {ok:true,value:{error:'请重试'}}
  await pending
  const action=JSON.parse(line)
  if(action.input?.mode==='原句'||action.original){
    const original=action.original||action.input.sentence
    const card=sentenceResult({meaning:'尽管训练时表现出色，模型在新数据上的准确率仍有下降。',parts:[
      {quote:'Although training went well,',role:'背景',note:'先交代训练情况。'},
      {quote:'accuracy fell on new data.',role:'主要发现',note:'作者强调换数据后的下降。'}],doubts:['哪个是重点？','怎样理解转折？']},
      {sentence:original,prior:action.original?{original,selected:action.selected}:undefined})
    return {ok:true,value:{data:action.original?card:{kind:'card',card,reading:action.input}}}
  }
  if(action.op==='follow'){
    if(failFollow){failFollow=false;return {ok:true,value:{error:'追问失败'}}}
    return {ok:true,value:{data:action.topic===samples[12].zh?samples[13]:samples[14]}}
  }
  if(action.op==='suggest')return {ok:true,value:{data:{doubts:['横轴和纵轴？','Query 和 Key？']}}}
  const text=JSON.stringify({kind:'card',card:{...samples[12],back:'当前原句解读',doubts:undefined},reading:action.input})
  return {ok:true,value:{data:JSON.parse(text)}}
 })
 const harness=buildSync({stdin:{contents:`
  import React from 'react'
  import {createRoot} from 'react-dom/client'
  const root=createRoot(document.querySelector('main'))
  window.__ModuleLoader__={load({factory}){
    factory(()=>React).apply({inject(keys,fn){fn(this)},remote:{$mount:async x=>{if(x.descriptors[0].namespace!=='conceptBridge')throw Error('missing RPC')},conceptBridge:{request:window.runBridge}},slots:{
      inject:(name,fn)=>fn(),
      register(opts,C){
        if(opts.name!=='conversation.input.right')return
        window.mount=id=>root.render(React.createElement(C,{key:id,...opts.inject(id)}))
        window.mount('session-one')
      }
    }})
  }}`,resolveDir:root},bundle:true,write:false,define:{'process.env.NODE_ENV':'"production"'}})
 await page.setContent('<main></main>')
 await page.addScriptTag({content:harness.outputFiles[0].text})
 await page.addScriptTag({content:readFileSync(root+'client.js','utf8')})
 const launch=page.locator('.pe-launch'),dialog=page.locator('dialog[open]'),input=dialog.locator('.paper-entry textarea')
 assert.equal(await launch.innerText(),'进入知桥')
 await launch.click()
 const hints=new Set()
 assert.doesNotMatch(await dialog.innerText(),/我知道自己哪里没懂|理解，始于/)
 assert.ok(await dialog.locator('.pe-vignette').isVisible())
 await input.fill('用于检查返回后是否保留')
 assert.equal(await dialog.locator('.pe-vignette').count(),0)
 await dialog.getByRole('button',{name:'关于知桥'}).click()
 assert.equal(await input.isVisible(),false)
 assert.ok(await dialog.locator('.pe-about').isVisible())
 await page.keyboard.press('Escape')
 await input.waitFor()
 assert.equal(await input.inputValue(),'用于检查返回后是否保留')
 await input.fill('')
 assert.equal(await input.inputValue(),'')
 assert.equal(calls.length,0)
 await dialog.locator('.pe-see').click()
 await dialog.locator('.pe-extra input').first().fill('只用于原句的内容')
 await dialog.locator('.pe-extra input').last().fill('只用于原句的语境')
 for(const name of ['原句','概念','问题']){
   await dialog.getByRole('button',{name,exact:true}).click()
   assert.equal(await input.inputValue(),'')
   assert.ok(await dialog.locator('.pe-go').isDisabled())
   assert.doesNotMatch(await dialog.innerText(),/使用当前模型|仅在窗口显示/)
   if(name!=='原句'){
     assert.equal(await dialog.locator('.pe-extra').count(),0)
     assert.doesNotMatch(await dialog.innerText(),/补充说明/)
   }
   hints.add(await input.getAttribute('placeholder'))
 }
 assert.equal(hints.size,3)
 assert.doesNotMatch(await dialog.innerText(),/概念本|收进|保存|复习|排期|填入示例|讲明白/)
 await input.fill(sentence)
 await dialog.getByRole('button',{name:'概念',exact:true}).click()
 assert.equal(await input.inputValue(),sentence)
 await dialog.getByText('查看样卡',{exact:true}).click()
 await dialog.locator('.cb-gallery').waitFor()
 assert.equal(calls.length,0)
 const choose=dialog.locator('select')
 assert.match(await dialog.locator('h2').innerText(),/为什么要用扩散模型/)
 await choose.selectOption('12')
 assert.equal(await dialog.locator('.cb-track button[data-visible="1"]').count(),3)
 await dialog.getByRole('button',{name:'后一个位置'}).click()
 assert.equal(await dialog.locator('.cb-track button[data-visible="1"]').count(),4)
 await dialog.locator('.cb-matrix button').last().click()
 assert.equal(await dialog.locator('.cb-track button[data-visible="0"]').count(),0)
 await dialog.locator('.cb-matrix button').first().click()
 assert.equal(await dialog.locator('.cb-track button[data-visible="0"]').count(),5)
 for(const [i,sample] of samples.entries()){
   await choose.selectOption(String(i))
   assert.doesNotMatch(await dialog.innerText(),/概念本|收进|保存|复习|先回忆|上一格|下一格|第三格/)
   assert.equal(await dialog.locator('.cb-stage').count(),sample.frames.length)
   for(const [j,f] of sample.frames.entries()){
     const picture=dialog.locator('.cb-stage').nth(j)
     assert.equal(await picture.getAttribute('data-scene'),f.scene)
     if(f.scene==='feedback'){
       await picture.locator('.cb-directions button').nth(1).click()
       assert.equal(await picture.locator('.cb-directions button').nth(1).getAttribute('aria-pressed'),'true')
     }
     if(f.scene==='canvas'){
       await picture.locator('.cb-modes button').last().click()
       await picture.locator('.cb-vertex').first().click()
       assert.equal(await picture.locator('.cb-vertex[aria-pressed=true]').count(),1)
       await picture.getByText('查看全图').click()
     }
     if(await picture.locator('.cb-scrub input').count()){
       const svg=picture.locator('.cb-diagram svg'),before=await svg.innerHTML()
       await picture.locator('.cb-scrub input').press('Home')
       assert.notEqual(await svg.innerHTML(),before)
     }
   }
   assert.equal(await dialog.locator('.cb-answer').count(),0)
 }
 assert.equal(calls.length,0)
 await dialog.getByText('返回输入',{exact:true}).click()
 assert.equal(await input.inputValue(),sentence)
 await dialog.locator('.pe-go').click()
 await dialog.getByRole('alert').waitFor()
 assert.equal(await input.inputValue(),sentence)
 fail=false
 await dialog.locator('.pe-go').click()
 await dialog.getByRole('status').waitFor()
 assert.ok(await dialog.locator('.pe-go').isDisabled())
 await dialog.getByRole('button',{name:'关闭'}).click()
 await launch.click()
 await dialog.getByRole('status').waitFor()
 finish()
 await dialog.getByText('当前原句解读',{exact:true}).first().waitFor()
 assert.equal(calls.length,2)
 assert.equal(JSON.parse(calls[1]).input.sentence,sentence)
 assert.deepEqual(JSON.parse(calls[1]).input,{mode:'概念',sentence})
 const active=dialog.locator('.cb-reader>section:visible')
 await active.locator('.cb-track button').nth(4).click()
 await active.locator('.cb-help').click()
 const options=active.locator('.cb-options button')
 await options.first().waitFor()
 assert.equal(JSON.parse(calls.at(-1)).op,'suggest')
 assert.equal(await options.count(),2)
 await options.last().click()
 await active.getByRole('alert').waitFor()
 assert.equal(await active.locator('.cb-track button[aria-pressed=true]').innerText(),'适合')
 await options.last().click()
 await active.locator('.cb-canvas').waitFor()
 const firstFollow=JSON.parse(calls.at(-1))
 assert.equal(firstFollow.op,'follow')
 assert.equal(firstFollow.question,'Query 和 Key？')
 assert.match(firstFollow.summary,/第5行「适合」/)
 await active.locator('.cb-vertex').first().click()
 await active.locator('.cb-help').click()
 assert.equal(calls.length,5)
 await options.first().click()
 await active.getByText('谁会先离开？').waitFor()
 assert.match(JSON.parse(calls.at(-1)).summary,/输入/)
 await dialog.locator('.cb-return').click()
 assert.equal(await active.locator('.cb-vertex[aria-pressed=true]').count(),1)
 await dialog.locator('.cb-return').click()
 assert.equal(await active.locator('.cb-track button[aria-pressed=true]').innerText(),'适合')
 assert.equal(calls.length,6)
 const custom=active.getByRole('textbox',{name:'自己追问'})
 const submit=active.getByRole('button',{name:'追问',exact:true})
 assert.ok(await submit.isDisabled())
 const question='这里的 Query 和 Key 我还是没有理解，尤其不懂为什么要算分数。换一个生活中的例子讲讲，可以吗？'
 await custom.fill(question)
 await custom.press('Shift+Enter')
 assert.equal(calls.length,6)
 await custom.press('Enter')
 await active.locator('.cb-canvas').waitFor()
 assert.equal(JSON.parse(calls.at(-1)).question,question)
 assert.equal(JSON.parse(calls.at(-1)).turn,1)
 await dialog.locator('.cb-return').click()
 assert.equal((await custom.inputValue()).trim(),question)
 await page.keyboard.press('Escape')
 await dialog.waitFor({state:'hidden'})
 await launch.click()
 await dialog.locator('.cb-card').waitFor()
 await page.setViewportSize({width:360,height:740})
 assert.ok(await dialog.evaluate(el=>el.scrollWidth<=el.clientWidth+1))
 await dialog.getByText('新问题',{exact:true}).click()
 assert.equal(await input.inputValue(),'')
 assert.equal(await dialog.getByText('查看样卡').count(),0)
 const original='Although training went well, accuracy fell on new data.'
 await input.fill(original)
 await dialog.locator('.pe-go').click()
 await dialog.locator('.cb-sentence').waitFor()
 assert.deepEqual(JSON.parse(calls.at(-1)).input,{mode:'原句',sentence:original})
 assert.equal(await dialog.locator('.cb-line').textContent(),original)
 assert.equal(await dialog.locator('.cb-stage').count(),0)
 assert.doesNotMatch(await dialog.innerText(),/概念本|收进|保存|样卡/)
 await dialog.getByText('背景',{exact:true}).click()
 assert.equal(await dialog.locator('.cb-line [aria-pressed=true]').innerText(),'Although training went well,')
 await dialog.getByText('主要发现',{exact:true}).click()
 assert.equal(await dialog.locator('.cb-line [aria-pressed=true]').innerText(),'accuracy fell on new data.')
 await active.locator('.cb-help').click()
 await options.first().click()
 await dialog.locator('.cb-return').waitFor()
 assert.equal(JSON.parse(calls.at(-1)).original,original)
 assert.equal(JSON.parse(calls.at(-1)).selected,'accuracy fell on new data.')
 await dialog.locator('.cb-return').click()
 assert.equal(await dialog.locator('.cb-line [aria-pressed=true]').innerText(),'accuracy fell on new data.')
 assert.ok(await dialog.evaluate(el=>el.scrollWidth<=el.clientWidth+1))
 await dialog.getByText('返回输入',{exact:true}).click()
 assert.equal(await input.inputValue(),original)
 await dialog.locator('.pe-see').click()
 await dialog.locator('.pe-extra input').first().fill('原句的额外问题')
 await dialog.getByRole('button',{name:'问题',exact:true}).click()
 await input.fill(sentence)
 await input.press('Control+Enter')
 await dialog.locator('.cb-card').waitFor()
 assert.deepEqual(JSON.parse(calls.at(-1)).input,{mode:'问题',sentence})
 await page.evaluate(()=>window.mount('different-session'))
 await launch.click()
 assert.equal(await input.inputValue(),'')
 assert.deepEqual(errors,[])
 assert.equal(popups.length,0)
 console.log('PASS: offline samples, draft, retry, direct result, reopen, narrow layout, session isolation')
}finally{await browser.close()}
