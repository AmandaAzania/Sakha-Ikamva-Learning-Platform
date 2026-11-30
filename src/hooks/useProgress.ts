import {useState,useEffect} from 'react'
import {loadProgress,saveProgress} from '../services/progressService'
import type {ModuleId} from '../types/progress'
export function useProgress(){
 const [progress,setProgress]=useState(loadProgress)
 const [storageAvailable,setStorageAvailable]=useState(true)
 useEffect(()=>{setStorageAvailable(saveProgress(progress))},[progress])
 function complete(module:ModuleId,id:string){setProgress(old=>{const ids=old[module]||[];return ids.includes(id)?old:{...old,[module]:[...ids,id]}})}
 function reset(){setProgress({})}
 return {progress,complete,reset,storageAvailable}
}
