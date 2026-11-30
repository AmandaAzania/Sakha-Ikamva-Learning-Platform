import type {ReactNode} from 'react'
export default function OnboardingStep({title,children}:{title:string;children:ReactNode}){return <section className="onboarding-step"><h2>{title}</h2>{children}</section>}
