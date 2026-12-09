import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, BookOpen, LockKeyhole, LetterText, CalendarDays, Image } from 'lucide-react'
import Modal from '../components/Modal'
import DialoguePanel from '../components/DialoguePanel'
import { useGame } from '../state/GameContext'
import JournalModal from '../components/JournalModal'

const objects = [
  ['notebook','Mara’s Personal Notebook',BookOpen],
  ['letter','Handwritten Letter',LetterText],
  ['photo','Lighthouse Photograph',Image],
  ['calendar','Departure Calendar',CalendarDays],
  ['compartment','Hidden Compartment',LockKeyhole],
]

export default function MaraApartment() {
  const navigate = useNavigate()
  const { state, dispatch } = useGame()
  const [active, setActive] = useState(null)
  const [journalOpen, setJournalOpen] = useState(false)
  const [cipher, setCipher] = useState('')
  const [cipherFeedback, setCipherFeedback] = useState('')
  const solved = state.solvedPuzzles.includes('apartment-cipher')
  const canEnter = state.unlockedLocations.includes('mara-apartment')

  if (!canEnter) {
    return <main className="locked-page"><section><LockKeyhole size={34}/><p className="eyebrow">LOCATION SEALED</p><h1>Mara’s apartment is locked</h1><p>Complete WNDR’s auxiliary frequency puzzle first.</p><button className="primary-action" type="button" onClick={() => navigate('/case/the-last-frequency')}>Return to WNDR</button></section></main>
  }

  const discover = (clue, object, objective, inventory, timeline) => dispatch({ type:'DISCOVER_CLUE', clue, object, objective, inventory, timeline })

  const submitCipher = () => {
    if (cipher.trim().toUpperCase() === 'NORTHPOINT') {
      dispatch({ type:'SOLVE_PUZZLE', puzzle:'apartment-cipher' })
      setCipherFeedback('DECODED — NORTHPOINT. Mara’s direction leads to the lighthouse.')
    } else setCipherFeedback('Incorrect decode. Compare the offset in Mara’s notebook with the margin instruction.')
  }

  return (
    <main className="investigation-page apartment-page">
      <header className="scene-header">
        <button className="back-button" type="button" onClick={() => navigate('/case/the-last-frequency')}><ArrowLeft size={18}/> WNDR</button>
        <div className="scene-title"><span>GREYHAVEN · 2001</span><strong>Mara Venn’s Apartment</strong></div>
        <button className="journal-button" type="button" onClick={() => setJournalOpen(true)}><BookOpen size={18}/> Journal <span>{state.discoveredClues.length}</span></button>
      </header>
      <section className="station-layout">
        <div className="station-scene apartment-scene">
          <div className="scene-vignette"/>
          {objects.map(([key,label,Icon]) => <button key={key} type="button" className={`hotspot apartment-hotspot apartment-${key}`} aria-label={`Inspect ${label}`} onClick={() => setActive(key)}><Icon size={19}/><span>{label.replace('Mara’s ','')}</span></button>)}
          <div className="scene-caption"><span>03:41</span><strong>Mara Venn’s Apartment</strong><small>Greyhaven · after the final broadcast</small></div>
        </div>
        <aside className="objective-panel"><p className="eyebrow">FOLLOW THE TRACE</p><h2>What did Mara leave behind?</h2><div className="location-links"><button type="button" onClick={() => navigate('/case/the-last-frequency')}>← WNDR Station</button>{solved && <button type="button" onClick={() => navigate('/case/the-last-frequency/lighthouse')}>Northpoint Lighthouse →</button>}</div><DialoguePanel character="elias"/></aside>
      </section>
      <nav className="mobile-object-controls" aria-label="Apartment objects">{objects.map(([key,label,Icon]) => <button type="button" key={key} onClick={() => setActive(key)}><Icon size={18}/><span>{label}</span></button>)}</nav>

      {active && active !== 'cipher' && <Modal title={objects.find(([key]) => key === active)?.[1] || 'Apartment Evidence'} onClose={() => setActive(null)}>
        {active === 'notebook' && <article className="document-view"><div className="document-meta"><span>MARA’S NOTEBOOK</span><span>EV-004</span></div><h3>Final Page</h3><p>The final entry reads: <strong>KRUWKSRLQW</strong></p><p>Margin note: “Shift back three, as Elias taught me. The name is not a secret from Ruth.”</p><button className="primary-action" type="button" onClick={() => discover('maraNotebook','notebook','discover-apartment')}>{state.discoveredClues.includes('maraNotebook')?'Evidence Recorded':'Record as Evidence'}</button></article>}
        {active === 'letter' && <article className="document-view"><div className="document-meta"><span>UNSENT LETTER</span><span>EV-005</span></div><blockquote className="aged-letter">Elias,<br/>I chose to leave. Please conceal only the exact hour. Ruth may know why.</blockquote><button className="primary-action" type="button" onClick={() => discover('maraLetter','letter','discover-apartment','mara-letter','apartment-2001')}>{state.discoveredClues.includes('maraLetter')?'Evidence Recorded':'Record as Evidence'}</button></article>}
        {active === 'photo' && <article className="document-view"><h3>Northpoint Lighthouse Photograph</h3><div className="photo-placeholder">NORTHPOINT · 1998</div><p>Mara and Elias stand beside the lighthouse backup aerial.</p><button className="primary-action" type="button" onClick={() => discover('lighthousePhoto','photo','discover-apartment')}>{state.discoveredClues.includes('lighthousePhoto')?'Evidence Recorded':'Record as Evidence'}</button></article>}
        {active === 'calendar' && <article className="document-view"><h3>Departure Calendar</h3><p>November 18: <strong>“Signal, then leave.”</strong></p><p>A lighthouse symbol is drawn beside the entry.</p><button className="primary-action" type="button" onClick={() => discover('maraCalendar','calendar','discover-apartment')}>{state.discoveredClues.includes('maraCalendar')?'Evidence Recorded':'Record as Evidence'}</button></article>}
        {active === 'compartment' && <article className="document-view"><h3>Hidden Compartment</h3><p>A brass tag inscribed <strong>NORTHPOINT</strong> confirms Mara’s prepared destination.</p><button className="primary-action" type="button" onClick={() => discover('hiddenCompartment','compartment','discover-apartment','brass-key')}>{state.discoveredClues.includes('hiddenCompartment')?'Evidence Recorded':'Record as Evidence'}</button></article>}
      </Modal>}

      {!active && <button className="cipher-fab" type="button" onClick={() => setActive('cipher')}>{solved?'Cipher Decoded':'Decode Notebook'}</button>}
      {active === 'cipher' && <Modal title="Notebook Cipher" onClose={() => setActive(null)}><p><strong>KRUWKSRLQW</strong> — the margin says to shift each letter back three.</p><label htmlFor="cipher-answer">Decoded name</label><input id="cipher-answer" value={cipher} onChange={(event) => setCipher(event.target.value)} placeholder="Type decoded word"/><button className="primary-action" type="button" onClick={submitCipher}>Submit Decode</button>{cipherFeedback && <p role="status" className={cipherFeedback.startsWith('DECODED')?'success-feedback':'error-feedback'}>{cipherFeedback}</p>}</Modal>}
      {journalOpen && <JournalModal onClose={() => setJournalOpen(false)} />}
    </main>
  )
}
