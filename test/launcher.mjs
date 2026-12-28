// Exercise the installed client entry with no chat transcript, as on a fresh DSH session.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {buildSync} from 'esbuild'
import {chromium} from 'playwright-core'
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
 let fail=true,finish
 const pending=new Promise(resolve=>{finish=resolve})
 await page.exposeFunction('runBridge',async(id,line)=>{
  calls.push(line)
  if(fail)return {ok:true,value:{error:'请重试'}}
  await pending
  const original={sentence,focus:'epitope',source:'',explanation:{back:'当前原句解读',boundary:'仅预测'}}
  const text=JSON.stringify({kind:'card',card:{...samples[0],original,history:[original]},reading:original})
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
 const launch=page.locator('.pe-launch'),dialog=page.locator('dialog[open]'),input=dialog.locator('textarea')
 assert.equal(await launch.innerText(),'进入知桥')
 await launch.click()
 const hints=new Set()
 for(const name of ['原句','概念','问题']){
   await dialog.getByRole('button',{name,exact:true}).click()
   assert.equal(await input.inputValue(),'')
   assert.ok(await dialog.locator('.pe-go').isDisabled())
   hints.add(await input.getAttribute('placeholder'))
 }
 assert.equal(hints.size,3)
 assert.doesNotMatch(await dialog.innerText(),/复习|排期|填入示例|讲明白/)
 await input.fill(sentence)
 await dialog.getByRole('button',{name:'概念',exact:true}).click()
 assert.equal(await input.inputValue(),sentence)
 await dialog.getByText('查看样卡',{exact:true}).click()
 await dialog.locator('.cb-gallery').waitFor()
 assert.equal(calls.length,0)
 const choose=dialog.locator('select')
 assert.equal(await dialog.locator('.cb-track button[data-visible="1"]').count(),3)
 await dialog.getByRole('button',{name:'后一个位置'}).click()
 assert.equal(await dialog.locator('.cb-track button[data-visible="1"]').count(),4)
 await dialog.locator('.cb-matrix button').last().click()
 assert.equal(await dialog.locator('.cb-track button[data-visible="0"]').count(),0)
 await dialog.locator('.cb-matrix button').first().click()
 assert.equal(await dialog.locator('.cb-track button[data-visible="0"]').count(),5)
 for(const [i,sample] of samples.entries()){
   await choose.selectOption(String(i))
   assert.doesNotMatch(await dialog.innerText(),/复习|先回忆|上一格|下一格|第三格/)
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
 assert.equal(JSON.parse(calls[1]).input.mode,'概念')
 await page.keyboard.press('Escape')
 await dialog.waitFor({state:'hidden'})
 await launch.click()
 await dialog.locator('.cb-card').waitFor()
 await page.setViewportSize({width:360,height:740})
 assert.ok(await dialog.evaluate(el=>el.scrollWidth<=el.clientWidth+1))
 await dialog.getByText('新问题',{exact:true}).click()
 assert.equal(await input.inputValue(),'')
 await input.fill(sentence)
 await page.evaluate(()=>window.mount('different-session'))
 await launch.click()
 assert.equal(await input.inputValue(),'')
 assert.deepEqual(errors,[])
 assert.equal(popups.length,0)
 console.log('PASS: offline samples, draft, retry, direct result, reopen, narrow layout, session isolation')
}finally{await browser.close()}
