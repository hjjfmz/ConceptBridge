import React from 'react'
import {Launcher} from './Entry.jsx'
import {Row} from './View.jsx'
import {remote} from '../remote.js'
export const name='dsh-conceptbridge'
export const inject=['slots','remote']
export async function apply(ctx){
  await ctx.remote.$mount(remote)
  ctx.inject(['remote.conceptBridge'],mount)
}
function mount(ctx){
  const bind=sessionKey=>({
    sessionKey,
    async request(action){
      const reply=await ctx.remote.conceptBridge.request(sessionKey,JSON.stringify(action))
      if(!reply?.ok)throw Error(reply?.error?.message||'无法连接知桥，请检查插件版本并重启 DSH。')
      if(reply.value?.error)throw Error(reply.value.error)
      if(!reply.value?.data)throw Error('未收到讲解，请重试。')
      return reply.value.data
    }
  })
  const tool='conversation.input.right'
  function Button(props){
    return <Launcher key={props.sessionKey} {...props} Result={Row}/>
  }
  ctx.slots.inject(tool,()=>ctx.slots.register({name:tool,id:'concept-bridge-entry',inject:bind},Button))
  // Suppress v1 command snapshots without modifying existing sessions.
  const slot='conversation.chat.commandview'
  ctx.slots.inject(slot,()=>ctx.slots.register({name:slot,key:'card'},()=>null))
}
