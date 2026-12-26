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
 page.setDefaultTimeout(2300)
 const errors=[],calls=[]
 page.on('pageerror',e=>errors.push(e.message))
 const sentence='The model predicts epitope residues.'
 let fail=true,finish
 const pending=new Promise(resolve=>{finish=resolve})
 await page.exposeFunction('runCommand',async(id,line)=>{
  calls.push(line)
  if(fail)return {ok:true,value:{result:{kind:'error',text:'请重试'}}}
  await pending
  const original={sentence,focus:'epitope',source:'',explanation:{back:'当前原句解读',boundary:'仅预测'}}
  const text=JSON.stringify({kind:'card',card:{...samples[0],original,history:[original]},reading:original})
  return {ok:true,value:{result:{kind:'success',text}}}
 })
 const harness=buildSync({stdin:{contents:`
  import React from 'react'
  import {createRoot} from 'react-dom/client'
  const root=createRoot(document.querySelector('main'))
  window.__ModuleLoader__={load({factory}){
    factory(()=>React).apply({remote:{commands:{execute:window.runCommand}},slots:{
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
 await launch.click()
 await input.fill(sentence)
 await dialog.getByText('查看样卡',{exact:true}).click()
 await dialog.locator('.cb-gallery').waitFor()
 assert.equal(calls.length,0)
 await dialog.locator('.cb-nav .cb-primary').click()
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
 assert.equal(JSON.parse(calls[1].slice('/card @'.length)).sentence,sentence)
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
 console.log('PASS: offline samples, draft, retry, direct result, reopen, narrow layout, session isolation')
}finally{await browser.close()}
