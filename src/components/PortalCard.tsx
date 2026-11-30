import { GraduationCap, Presentation, ArrowRight } from 'lucide-react'
import type { Portal } from '../types/portal'
export default function PortalCard({ portal, onSelect }: { portal: Portal; onSelect: (portal: Portal) => void }) {
  const learner = portal === 'learner'
  const Icon = learner ? GraduationCap : Presentation
  return <button type="button" className={`portal-card portal-${portal}`} onClick={() => onSelect(portal)}>
    <Icon size={42} aria-hidden="true" />
    <h2>{learner ? 'Learner Portal' : 'Educator Portal'}</h2>
    <p>{learner ? 'Discover your strengths, explore new ideas and build your confidence.' : 'Support learners, explore their progress and access learning insights.'}</p>
    <span className="portal-action">{learner ? 'Start learning' : 'Enter portal'} <ArrowRight size={19} aria-hidden="true" /></span>
  </button>
}
