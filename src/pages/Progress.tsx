import {useState} from 'react'
import {ArrowLeft,ChartNoAxesColumn} from 'lucide-react'
import {progressModules} from '../types/progress'
import type {ProgressData,ModuleId} from '../types/progress'
import ProgressCard from '../components/ProgressCard'
import LearningAchievements from '../components/LearningAchievements'
import './Progress.css'
export default function Progress({progress,onBack,onNavigate,onReset,storageAvailable=true}:{progress:ProgressData;onBack:()=>void;onNavigate:(id:ModuleId)=>void;onReset:()=>void;storageAvailable?:boolean}){
 const [confirm,setConfirm]=useState(false)
 const counts=progressModules.map(m=>Math.min(m.total,progress[m.id]?.length||0));const count=counts.reduce((a,b)=>a+b,0);const total=progressModules.reduce((a,m)=>a+m.total,0)
 return <div className="progress-page"><button className="secondary-button" onClick={onBack}><ArrowLeft size={18}/> Back to home</button><section className="progress-hero"><ChartNoAxesColumn size={36}/><h1>Every small step matters.</h1><p>Celebrate what you have explored, at your own pace.</p></section><section className="progress-module"><h2>My learning journey</h2><p>{count} of {total} activities completed</p><progress max={total} value={count} aria-label="Overall progress"/><strong>{Math.round(count/total*100)}%</strong><p>Activities completed do not measure grades or ability.</p></section><h2>My learning modules</h2><div className="progress-grid">{progressModules.map((m,i)=><ProgressCard key={m.id} title={m.title} count={counts[i]} total={m.total} onOpen={()=>onNavigate(m.id)}/>)}</div><LearningAchievements count={count} modules={counts.filter(n=>n>0).length}/><section className="progress-module"><p>{storageAvailable?'Demo progress is saved in this browser only. Anyone using this browser may see it.':'Browser storage is unavailable. Progress will reset on refresh.'} Do not use real learner records.</p>{confirm?<div><p>Clear all demo progress on this browser?</p><button className="secondary-button" onClick={()=>{onReset();setConfirm(false)}}>Clear progress</button> <button className="secondary-button" onClick={()=>setConfirm(false)}>Cancel</button></div>:<button className="secondary-button" onClick={()=>setConfirm(true)}>Reset demo progress</button>}</section></div>
}
