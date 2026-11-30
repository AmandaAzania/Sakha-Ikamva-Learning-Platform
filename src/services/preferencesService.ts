import { defaults, languages, methods } from '../data/onboardingContent'
import type { LearnerPreferences } from '../types/learner'
const key = 'sakha-preferences-v1'
export function loadPreferences(): LearnerPreferences { try { const p = JSON.parse(localStorage.getItem(key) || '{}'); return {language:languages.includes(p.language)?p.language:defaults.language,methods:Array.isArray(p.methods)?methods.filter(m=>p.methods.includes(m)):[],largeText:p.largeText===true,highContrast:p.highContrast===true,reducedDistractions:p.reducedDistractions===true,completed:p.completed===true} } catch { return {...defaults} } }
export function savePreferences(p: LearnerPreferences): boolean { try {localStorage.setItem(key,JSON.stringify(p));return true} catch {return false} }
