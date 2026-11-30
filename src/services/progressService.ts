import { progressModules } from '../types/progress'
import type { ProgressData } from '../types/progress'
const key='sakha-demo-progress-v1'
export function loadProgress():ProgressData {
 try { const raw=JSON.parse(localStorage.getItem(key)||'{}'); const result:ProgressData={}; for(const {id} of progressModules){if(Array.isArray(raw?.[id])) result[id]=[...new Set<string>(raw[id].filter((x:unknown):x is string=>typeof x==='string'))]} return result } catch {return {}}
}
export function saveProgress(data:ProgressData):boolean {try {localStorage.setItem(key,JSON.stringify(data));return true}catch{return false}}
