import type { LearnerPreferences } from '../types/learner'
export const defaults: LearnerPreferences = {language:'English',methods:[],largeText:false,highContrast:false,reducedDistractions:false,completed:false}
export const methods = ['Visual examples','Listening to explanations','Reading instructions','Hands-on activities','Step-by-step guidance']
export const languages = ['English','isiXhosa','Both English and isiXhosa']
