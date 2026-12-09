import { useState } from 'react'
import Modal from './Modal'
import { useGame } from '../state/GameContext'
import { EVIDENCE } from '../data/gameData'
import { DEDUCTIONS, TIMELINE, DIALOGUE } from '../data/storyData'
import { CheckCircle2 } from 'lucide-react'

export default function JournalModal({ onClose }) {
  const { state, dispatch } = useGame()
  const [tab, setTab] = useState('Evidence')
  const [deduction, setDeduction] = useState('')
  const [selectedEvidence, setSelectedEvidence] = useState([])
  const [deductionFeedback, setDeductionFeedback] = useState('')

  const toggleEvidence = (id) => setSelectedEvidence((current) => current.includes(id) ? current.filter((value) => value !== id) : [...current, id])

  const evaluate = () => {
    const valid = Object.values(DEDUCTIONS).find((item) => item.id === deduction)
    if (!valid) {
      setDeductionFeedback('Choose a conclusion to evaluate.')
      return
    }
    const exact = valid.evidence.length === selectedEvidence.length && valid.evidence.every((id) => selectedEvidence.includes(id))
    if (exact) {
      dispatch({ type:'DEDUCT', deduction:valid.id, objective:valid.objective, timeline:valid.timeline })
      setDeductionFeedback(valid.conclusion)
    } else setDeductionFeedback('These items do not support that conclusion. Check the evidence relationships.')
  }

  return (
    <Modal title="Investigation Journal" onClose={onClose} className="journal-modal">
      <div className="journal-tabs" role="tablist" aria-label="Journal sections">
        {['Evidence','People','Timeline','Deductions'].map((name)=><button type="button" role="tab" aria-selected={tab===name} className={tab===name?'selected':''} key={name} onClick={()=>setTab(name)}>{name}</button>)}
      </div>
      {tab === 'Evidence' && <section className="journal-section">{state.discoveredClues.length === 0 ? <p className="empty-journal">No evidence discovered.</p> : state.discoveredClues.map((key) => {
        const evidence = EVIDENCE[key]
        return evidence ? <article className="evidence-card" key={key}><span>{evidence.number}</span><h3>{evidence.title}</h3><small>{evidence.timestamp}</small><p>{evidence.detail}</p></article> : null
      })}</section>}
      {tab === 'People' && <section className="journal-section people-grid">{Object.entries(DIALOGUE).map(([key,person]) => <article className="evidence-card" key={key}><h3>{person.name}</h3><p>{person.role}</p><small>{(state.dialogueProgress[key] || []).length} questions answered</small></article>).concat(<article className="evidence-card" key="mara"><h3>Mara Venn</h3><p>Radio host and deliberate departure planner.</p><small>{state.discoveredClues.includes('maraLetter')?'Letter discovered':'Details remain undiscovered'}</small></article>)}</section>}
      {tab === 'Timeline' && <section className="journal-section timeline-list">{state.timeline.length ? state.timeline.map((id) => {
        const event = TIMELINE[id]
        return event ? <article key={id}><span>{event.year} · {event.time}</span><h3>{event.title}</h3><p>{event.detail}</p></article> : null
      }) : <p className="empty-journal">Discover evidence to reconstruct the timeline.</p>}</section>}
      {tab === 'Deductions' && <section className="journal-section deductions">
        <p>Choose an explanation and connect only the evidence listed in your journal.</p>
        <label htmlFor="deduction-choice">Conclusion</label>
        <select id="deduction-choice" value={deduction} onChange={(event)=>setDeduction(event.target.value)}><option value="">Select a conclusion</option>{Object.values(DEDUCTIONS).map((item)=><option value={item.id} key={item.id}>{item.title}</option>)}</select>
        <fieldset><legend>Evidence to connect</legend>{state.discoveredClues.map((key)=>EVIDENCE[key]?<label key={key}><input type="checkbox" checked={selectedEvidence.includes(key)} onChange={()=>toggleEvidence(key)}/>{EVIDENCE[key].title}</label>:null)}</fieldset>
        <button className="primary-action" type="button" onClick={evaluate}>Evaluate Deduction</button>
        {deductionFeedback && <p role="status" className={state.deductions.includes(deduction) ? 'success-feedback':'error-feedback'}>{deductionFeedback}</p>}
        {state.deductions.map((id)=><div className="deduction-complete" key={id}><CheckCircle2 size={16}/>{DEDUCTIONS[id].conclusion}</div>)}
      </section>}
    </Modal>
  )
}
