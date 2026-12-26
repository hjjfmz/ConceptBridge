import {Launcher} from './Entry.jsx'
import {Row} from './View.jsx'
export const name='dsh-conceptbridge'
export const inject=['slots','remote','remote.commands']
export function apply(ctx){
  const tool='conversation.input.right'
  ctx.slots.inject(tool,()=>ctx.slots.register({name:tool,id:'concept-book-entry',inject:sessionId=>({
    execute:async cmd=>{
      const reply=await ctx.remote.commands.execute(sessionId,cmd,[])
      if(!reply.ok||!reply.value)throw Error(reply.error?.message||'未找到概念本命令，请确认插件已启用。')
      if(reply.value.result.kind!=='success')throw Error(reply.value.result.text)
    }
  })},Launcher))
  const slot='conversation.chat.commandview'
  ctx.slots.inject(slot,()=>ctx.slots.register({name:slot,key:'card',
    inject:sessionId=>({request:async action=>{
      const reply=await ctx.remote.commands.execute(sessionId,'/card ~'+JSON.stringify(action),[])
      if(!reply.ok||!reply.value)throw Error(reply.error?.message||'无法连接本地概念本。')
      const {result}=reply.value
      if(result.kind!=='success')throw Error(result.text)
      return JSON.parse(result.text).payload
    }})
  },Row))
}
