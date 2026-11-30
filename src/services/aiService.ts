import type {Mode,Subject} from '../types/assistant'
import {topics,sampleFor} from '../data/assistantContent'
export function getDemoResponse(question:string,mode:Mode,subject:Subject):string {
 const normalise=(s:string)=>s.toLowerCase().trim().replace(/[?.!]+$/,'')
 const q=normalise(question)
 const topic=topics.find(t=>(subject==='General'||t.subject===subject)&&(normalise(sampleFor(t.name,mode))===q||normalise(t.name)===q))
 if(!topic)return 'This demonstration uses prepared responses. Choose a sample question for your selected subject and learning mode. Please do not share personal information.'
 if(mode==='xhosa')return 'Molo! Full isiXhosa explanations are not available in this demonstration yet. Choose another learning mode for an English explanation.'
 const response={simple:topic.definition,hint:topic.hint,example:topic.example,steps:topic.steps,practice:topic.practice}[mode]
 return response
}
