import {ArrowRight} from 'lucide-react'
export default function ProgressCard({title,count,total,onOpen}:{title:string;count:number;total:number;onOpen:()=>void}){
 const percent=Math.min(100,Math.round(count/total*100))
 return <article className="progress-module"><h3>{title}</h3><p>{Math.min(count,total)} of {total} activities completed</p><progress value={percent} max={100} aria-label={`${title} progress`}/><strong>{percent}%</strong><button className="secondary-button" onClick={onOpen}>Explore module <ArrowRight size={16}/></button></article>
}
