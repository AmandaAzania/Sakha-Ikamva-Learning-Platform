import { Sprout } from 'lucide-react'
import PortalCard from '../components/PortalCard'
import type { Portal } from '../types/portal'
import './PortalSelection.css'
export default function PortalSelection({ onSelect }: { onSelect: (portal: Portal) => void }) {
  return <main className="portal-selection">
    <header className="portal-hero">
      <Sprout size={48} aria-hidden="true" />
      <p className="portal-brand">Sakha Ikamva</p>
      <p className="portal-tagline">Building our future</p>
      <h1>Every learner has potential.</h1>
      <p>An inclusive learning space designed to help you discover, create and grow at your own pace.</p>
    </header>
    <section className="portal-options" aria-labelledby="portal-heading">
      <h2 id="portal-heading">Choose your learning space</h2>
      <div className="portal-grid"><PortalCard portal="learner" onSelect={onSelect} /><PortalCard portal="educator" onSelect={onSelect} /></div>
      <p className="portal-motto">Different ways to learn. Endless possibilities to grow.</p>
    </section>
    <footer className="portal-footer"><p>Sakha Ikamva Pilot Programme · Demonstration platform</p><small>An initiative by Sokhana International Industries (Pty) Ltd</small></footer>
  </main>
}
