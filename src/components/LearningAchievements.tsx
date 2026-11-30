import {Star,CheckCircle2} from 'lucide-react'
export default function LearningAchievements({count,modules}:{count:number;modules:number}){
 const items=[{title:'First step',description:'Complete your first activity.',earned:count>=1},{title:'Keep exploring',description:'Complete five activities.',earned:count>=5},{title:'Curious learner',description:'Explore activities in three modules.',earned:modules>=3}]
 return <section><h2>My achievements</h2><div className="progress-grid">{items.map(item=><article className="progress-module" key={item.title}>{item.earned?<CheckCircle2 size={28}/>:<Star size={28}/>}<h3>{item.title}</h3><p>{item.description}</p><span>{item.earned?'Achieved':'Still exploring'}</span></article>)}</div></section>
}
