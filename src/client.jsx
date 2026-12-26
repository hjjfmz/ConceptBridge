import React from 'react'
import {Launcher} from './Entry.jsx'
import {Row} from './View.jsx'
export const name='dsh-conceptbridge'
export const inject=['slots','remote','remote.commands']
export function apply(ctx){
  const bind=sessionId=>{
    async function execute(cmd){
      const reply=await ctx.remote.commands.execute(sessionId,cmd,[])
      if(!reply?.ok||!reply.value)throw Error(reply?.error?.message||'未找到概念本命令，请确认插件已启用。')
      const {result}=reply.value
      if(result?.kind!=='success')throw Error(result?.text||'没有收到讲解，请重试。')
      let data
      try{data=JSON.parse(result.text)}catch{throw Error('未收到有效的讲解，请重试。')}
      if(!['card','book','samples','local'].includes(data?.kind))throw Error('无法识别结果，请重试。')
      return data
    }
    return {sessionKey:sessionId,execute,request:async action=>(await execute('/card ~'+JSON.stringify(action))).payload}
  }
  const tool='conversation.input.right'
  function Button(props){
    return <Launcher key={props.sessionKey} {...props} Result={Row}/>
  }
  ctx.slots.inject(tool,()=>ctx.slots.register({name:tool,id:'concept-book-entry',inject:bind},Button))
  const slot='conversation.chat.commandview'
  ctx.slots.inject(slot,()=>ctx.slots.register({name:slot,key:'card',inject:id=>({request:bind(id).request})},Row))
}
