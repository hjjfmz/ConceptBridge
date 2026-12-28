import {createRequire} from 'node:module'
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
const dir=path.dirname(fileURLToPath(import.meta.url))
const req=createRequire(path.join(process.env.CARD_BUILD_DIR||dir,'package.json'))
const {buildSync}=req('esbuild')
const version=JSON.parse(fs.readFileSync(path.join(dir,'package.json'),'utf8')).version
const options={define:{__CB_VERSION__:JSON.stringify(version)},absWorkingDir:dir,bundle:true,write:false,loader:{'.css':'text'},charset:'utf8',target:'es2022',legalComments:'inline'}
const js=buildSync({...options,entryPoints:['src/client.jsx'],external:['react'],format:'cjs'}).outputFiles[0].text
fs.writeFileSync(path.join(dir,'client.js'),"window.__ModuleLoader__.load({id:'dsh-conceptbridge',factory:(require)=>{const module={exports:{}};const exports=module.exports;\n"+js+"\nreturn module.exports;}});\n")
if(process.argv[2]){
  const preview=process.argv.includes('--gallery')
  const browser=buildSync({...options,stdin:{contents:preview?`import React from 'react';import {createRoot} from 'react-dom/client';import {Gallery} from './src/View.jsx';createRoot(document.querySelector('main')).render(<Gallery/>)`:`import React from 'react'; import {createRoot} from 'react-dom/client';import {Workspace} from './src/Workspace.jsx';createRoot(document.querySelector('main')).render(<Workspace/>)`,loader:'jsx',resolveDir:dir},
    nodePaths:[path.join(process.env.CARD_BUILD_DIR||dir,'node_modules')],minify:true,define:{...options.define,'process.env.NODE_ENV':'"production"'}}).outputFiles[0].text
  const license=fs.readFileSync(path.join(path.dirname(req.resolve('react')),'LICENSE'),'utf8')
  fs.writeFileSync(process.argv[2],`<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>ConceptBridge · 论文试读</title><style>body{margin:0;background:#f5fbff}main{padding:clamp(10px,3vw,32px) 12px}${preview?'main{max-width:730px;margin:auto}main>.cb-gallery{padding:clamp(12px,3vw,27px);border-radius:18px;box-shadow:0 12px 50px #214e7412}header{max-width:706px;margin:20px auto 0;padding:0 16px;display:flex;justify-content:space-between;align-items:center;color:#23689a;font:600 18px/1.6 Segoe UI,sans-serif}header span{font:13px Microsoft YaHei UI,sans-serif;color:#55758f}':''}</style>${preview?'<header>知桥 · ConceptBridge<span>v'+version+'　离线样卡</span></header>':''}<main></main><!-- React, React DOM, Scheduler: ${license} --><script>${browser.replaceAll('</script','<\\/script')}</script></html>`)
}
