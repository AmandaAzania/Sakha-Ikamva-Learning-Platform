import { ArrowLeft, Presentation } from 'lucide-react'
import EducatorStats from '../components/EducatorStats'
import ModuleAnalytics from '../components/ModuleAnalytics'
import LearnerTable from '../components/LearnerTable'
import EducatorReports from '../components/EducatorReports'
import './EducatorDashboard.css'
export default function EducatorDashboard({onBack}:{onBack:()=>void}){return <div className="edu-page"><button className="secondary-button" onClick={onBack}><ArrowLeft size={18}/> Back to home</button><section className="edu-hero"><Presentation size={36}/><p>SAKHA IKAMVA · EDUCATOR PORTAL</p><h1>Learning overview</h1><p>Grade 9 · Hector Peterson Secondary School</p></section><p className="edu-notice" role="note">Demonstration only — all 150 learner records are fictional. No real learner information or secure educator login is connected.</p><EducatorStats/><ModuleAnalytics/><LearnerTable/><EducatorReports/></div>}
