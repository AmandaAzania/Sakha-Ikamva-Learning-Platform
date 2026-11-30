export type ModuleId = 'confidence'|'communication'|'reading'|'writing'|'mathematics'|'creative'
export type ProgressData = Partial<Record<ModuleId,string[]>>
export const progressModules: {id:ModuleId;title:string;total:number}[] = [
{id:'confidence',title:'My Strengths',total:7},{id:'communication',title:'Find My Voice',total:7},{id:'reading',title:'Reading',total:8},{id:'writing',title:'Writing',total:8},{id:'mathematics',title:'Mathematics',total:10},{id:'creative',title:'Create & Explore',total:10}]
