import type { DemoLearner } from '../types/educator'
export const moduleNames = ['My Strengths','Find My Voice','Reading','Writing','Mathematics','Create & Explore']
export const totals = [7,7,8,8,10,10]
export const learners: DemoLearner[] = Array.from({length:150}, (_,i)=>({id:`Learner ${String(i+1).padStart(3,'0')}`,completed:totals.map((t,j)=>i<128?(i*7+j*3+2)%(t+1):0)}))
export const count = (l:DemoLearner)=>l.completed.reduce((a,b)=>a+b,0)
export const total = totals.reduce((a,b)=>a+b,0)
