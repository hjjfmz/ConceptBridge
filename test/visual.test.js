import {test} from 'node:test'
import assert from 'node:assert/strict'
import {visualFrame} from '../visual.js'
import {clean} from '../core.js'
import {samples} from '../samples.js'

test('old change illustrations match the concept and step without changing the record',()=>{
 for(const [zh,a,b,scene] of [
   ['共同演化','人','环境','feedback'],['共同演化','研究者','大语言模型','feedback'],
   ['扩散模型','干净图像','噪声图像','noise'],['扩散模型','初始噪声','生成图像','denoise'],
   ['构象','手臂伸展','手臂弯曲','hinge'],['构象','姿态甲','姿态乙','pose'],
   ['转换','输入','输出','flow']
 ]){
   const frame=Object.freeze({scene:'change',a,b,caption:''})
   assert.equal(visualFrame({zh,frames:[frame,frame]},1).scene,scene)
 }
})
test('only supported illustration parameters pass to the renderer',()=>{
 const sample=samples[10]
 const result=clean({...sample,focus:sample.original.focus,frames:sample.frames.map(f=>({...f,svg:'<script>',middle:{},onClick:'bad'}))},sample.original.sentence)
 assert.deepEqual(result.frames,sample.frames)
 assert.equal(visualFrame(result,2),null)
})
