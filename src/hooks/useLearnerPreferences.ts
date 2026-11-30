import {useState,useEffect} from 'react'
import {loadPreferences,savePreferences} from '../services/preferencesService'
export function useLearnerPreferences(){const [preferences,setPreferences]=useState(loadPreferences);const [storageAvailable,setStorageAvailable]=useState(true);useEffect(()=>{setStorageAvailable(savePreferences(preferences))},[preferences]);return {preferences,setPreferences,storageAvailable}}
