// DSH Typert RPC. The agent lookup supplies the active model without running a chat command.
const service='conceptBridge'
function stringCodec(typeSymbol,maxLength){
 return {mode:'strict',typeSymbol,create:()=>({parse(value){
  if(typeof value!=='string'||!value.length||value.length>maxLength)throw Error('Invalid request')
  return value
 }})}
}
export const remote={
 package:'dsh-conceptbridge',
 descriptors:[{
  id:'dsh-conceptbridge#conceptBridge/request',namespace:service,service,method:'request',
  invocation:{kind:'direct'},scope:{context:'agent',wire:'agentId'},
  parameters:[
   {name:'agent',wire:'agentId',source:'lookup',lookup:'agent',codec:stringCodec('@deepseek-ai/dsh-session/types#SessionId',512)},
   {name:'payload',wire:'payload',source:'json',codec:stringCodec('dsh-conceptbridge#payload',24000)}
  ],
  cancellation:{parameter:'signal'},result:{mode:'src-json'}
 }]
}
export function register(ctx,request){
 const instance={request}
 instance.typertRemote=Object.freeze({service:instance,serviceKey:service,namespace:service})
 ctx.provide(service,instance)
 ctx.typert.register({package:remote.package,face:'host',schemas:[],model:{services:[],events:[],objects:[]},invocations:remote.descriptors})
}
