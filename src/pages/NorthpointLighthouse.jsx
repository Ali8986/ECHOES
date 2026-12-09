import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, BookOpen, RadioTower, Gauge, FileText, Waves, LockKeyhole } from 'lucide-react'
import Modal from '../components/Modal'
import JournalModal from '../components/JournalModal'
import DialoguePanel from '../components/DialoguePanel'
import { useGame } from '../state/GameContext'

export default function NorthpointLighthouse() {
  const navigate = useNavigate()
  const { state, dispatch } = useGame()
  const [active, setActive] = useState(null)
  const [journalOpen, setJournalOpen] = useState(false)
  const [sequence, setSequence] = useState([])
  const [feedback, setFeedback] = useState('')
  const unlocked = state.unlockedLocations.includes('northpoint-lighthouse')

  if (!unlocked) return <main className="locked-page"><section><LockKeyhole size={34}/><p className="eyebrow">LOCATION SEALED</p><h1>Northpoint Lighthouse is locked</h1><p>Decode Mara’s notebook in the apartment first.</p><button className="primary-action" type="button" onClick={() => navigate('/case/the-last-frequency/apartment')}>Return to Apartment</button></section></main>

  const addTone = (tone) => setSequence((current) => [...current, tone])
  const submitSignal = () => {
    if (sequence.join('-') === '1-2-3') {
      dispatch({ type:'SOLVE_PUZZLE', puzzle:'lighthouse-signal' })
      setFeedback('SIGNAL RECONSTRUCTED — three tones confirmed at 89.0 MHz.')
    } else setFeedback('Sequence rejected. The recovered recording establishes ascending tones: low, middle, high.')
  }
  const discover = (clue, object, objective) => dispatch({ type:'DISCOVER_CLUE', clue, object, objective })

  return (
    <main className="investigation-page lighthouse-page">
      <header className="scene-header"><button className="back-button" type="button" onClick={() => navigate('/case/the-last-frequency/apartment')}><ArrowLeft size={18}/> Apartment</button><div className="scene-title"><span>NORTHPOINT · GREYHAVEN</span><strong>The Lighthouse</strong></div><button className="journal-button" type="button" onClick={() => setJournalOpen(true)}><BookOpen size={18}/> Journal <span>{state.discoveredClues.length}</span></button></header>
      <section className="station-layout">
        <div className="station-scene lighthouse-scene"><div className="scene-vignette"/>
          <button className="hotspot lighthouse-hotspot lighthouse-apparatus" type="button" aria-label="Inspect Lighthouse Signal Apparatus" onClick={() => setActive('apparatus')}><RadioTower size={19}/><span>Apparatus</span></button>
          <button className="hotspot lighthouse-hotspot lighthouse-records" type="button" aria-label="Inspect Lighthouse Maintenance Records" onClick={() => setActive('records')}><FileText size={19}/><span>Records</span></button>
          <button className="hotspot lighthouse-hotspot lighthouse-backup" type="button" aria-label="Inspect Backup Transmission Equipment" onClick={() => setActive('backup')}><Gauge size={19}/><span>Backup Relay</span></button>
          <button className="hotspot lighthouse-hotspot lighthouse-control" type="button" aria-label="Operate Lighthouse Signal Control" onClick={() => setActive('control')}><Waves size={19}/><span>Signal Control</span></button>
          <div className="scene-caption"><span>23:19</span><strong>Northpoint Lighthouse</strong><small>Greyhaven outer coast</small></div>
        </div>
        <aside className="objective-panel"><p className="eyebrow">FINAL LOCATION</p><h2>Reconstruct Mara’s signal</h2><DialoguePanel character="ruth"/>{state.deductions.length >= 1 && <button className="primary-action report-link" type="button" onClick={() => navigate('/case/the-last-frequency/report')}>Open Final Report</button>}</aside>
      </section>
      <nav className="mobile-object-controls" aria-label="Lighthouse objects"><button type="button" onClick={() => setActive('apparatus')}><RadioTower size={18}/><span>Apparatus</span></button><button type="button" onClick={() => setActive('records')}><FileText size={18}/><span>Records</span></button><button type="button" onClick={() => setActive('backup')}><Gauge size={18}/><span>Backup</span></button><button type="button" onClick={() => setActive('control')}><Waves size={18}/><span>Control</span></button></nav>

      {active && <Modal title={{apparatus:'Lighthouse Signal Apparatus',records:'Maintenance Records',backup:'Backup Transmission Equipment',control:'Signal Reconstruction'}[active]} onClose={() => setActive(null)}>
        {active === 'apparatus' && <article className="document-view"><h3>Three-Tone Signal Apparatus</h3><p>The apparatus plate confirms relay 89.0 MHz and three ascending activation positions.</p><button className="primary-action" type="button" onClick={() => discover('backupTransmission','apparatus','reconstruct-signal')}>{state.discoveredClues.includes('backupTransmission')?'Evidence Recorded':'Record as Evidence'}</button></article>}
        {active === 'records' && <article className="document-view"><div className="document-meta"><span>NORTHPOINT MAINTENANCE</span><span>EV-010</span></div><h3>Relay Test · November 18</h3><p>Backup relay tested 23:15–23:21. Three-tone sequence: 1, 2, 3.</p><button className="primary-action" type="button" onClick={() => discover('lighthouseMaintenance','records')}>{state.discoveredClues.includes('lighthouseMaintenance')?'Evidence Recorded':'Record as Evidence'}</button></article>}
        {active === 'backup' && <article className="document-view"><h3>Backup Transmission</h3><p>The recovered 89.0 MHz carrier corresponds to the Northpoint relay shown in Mara’s photograph.</p><button className="primary-action" type="button" onClick={() => discover('lighthouseRecord','backup')}>{state.discoveredClues.includes('lighthouseRecord')?'Evidence Recorded':'Record as Evidence'}</button></article>}
        {active === 'control' && <div className="signal-control"><p>Reconstruct the three ascending tones from the WNDR recording.</p><div className="tone-buttons"><button type="button" onClick={() => addTone(1)}>Tone 1 · Low</button><button type="button" onClick={() => addTone(2)}>Tone 2 · Middle</button><button type="button" onClick={() => addTone(3)}>Tone 3 · High</button></div><div className="sequence-display" aria-label="Selected tone sequence">{sequence.length?sequence.join(' · '):'No tones entered'}</div><button className="secondary-action" type="button" onClick={() => setSequence([])}>Reset</button><button className="primary-action" type="button" onClick={submitSignal}>Transmit Sequence</button>{feedback && <p role="status" className={feedback.startsWith('SIGNAL')?'success-feedback':'error-feedback'}>{feedback}</p>}</div>}
      </Modal>}
      {journalOpen && <JournalModal onClose={() => setJournalOpen(false)} />}
    </main>
  )
}
