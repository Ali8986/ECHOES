import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, RotateCcw, Archive } from 'lucide-react'
import Modal from '../components/Modal'
import { useGame } from '../state/GameContext'
import { EVIDENCE, OBJECTIVES } from '../data/gameData'
import { DEDUCTIONS, ENDINGS } from '../data/storyData'

export default function Report() {
  const navigate = useNavigate()
  const { state, dispatch, newInvestigation } = useGame()
  const [resetOpen, setResetOpen] = useState(false)
  const ready = state.solvedPuzzles.includes('lighthouse-signal') && state.deductions.length >= 2

  if (!ready && !state.caseCompleted) {
    return <main className="locked-page"><header className="site-header"><button className="back-button" type="button" onClick={()=>navigate(-1)}><ArrowLeft size={18}/> Back</button></header><section><Archive size={34}/><p className="eyebrow">INVESTIGATION REPORT</p><h1>Report incomplete</h1><p>Reconstruct the lighthouse signal and complete both required deductions before concluding the case.</p><button className="primary-action" type="button" onClick={()=>navigate('/case/the-last-frequency/lighthouse')}>Return to Lighthouse</button></section></main>
  }

  const choose = (ending) => dispatch({ type:'CHOOSE_ENDING', ending })

  return (
    <main className="report-page">
      <header className="site-header"><button className="back-button" type="button" onClick={()=>navigate('/case/the-last-frequency/lighthouse')}><ArrowLeft size={18}/> Lighthouse</button><span className="wordmark-small">ECHOES</span><button className="text-action" type="button" onClick={()=>setResetOpen(true)}><RotateCcw size={17}/> New Investigation</button></header>
      <section className="report-sheet">
        <p className="eyebrow">CASE 001 · FINAL REPORT</p>
        <h1>The Last Frequency</h1>
        <p className="report-lead">Mara deliberately left Greyhaven and arranged the final transmission through Northpoint Lighthouse. Elias helped conceal the timing to respect Mara’s wish for privacy. The recovered eleven-second signal was evidence of an intentional broadcast, not a storm casualty.</p>
        <div className="report-grid">
          <section><h2>Discoveries</h2>{state.discoveredClues.map((id)=>EVIDENCE[id]?<article key={id}><span>{EVIDENCE[id].number}</span><strong>{EVIDENCE[id].title}</strong><p>{EVIDENCE[id].detail}</p></article>:null)}</section>
          <section><h2>Deductions</h2>{state.deductions.map((id)=>DEDUCTIONS[id]?<article key={id}><CheckMark/><strong>{DEDUCTIONS[id].title}</strong><p>{DEDUCTIONS[id].conclusion}</p></article>:<p key={id}>No deductions recorded.</p>)}</section>
        </div>
        <section className="report-objectives"><h2>Objectives</h2>{OBJECTIVES.map((objective)=><div className={state.completedObjectives.includes(objective.id)?'complete':''} key={objective.id}><span>{state.completedObjectives.includes(objective.id)?'✓':'○'}</span>{objective.label}</div>)}</section>
        <section className="ending-section"><p className="eyebrow">CHOOSE THE DISPOSITION</p><h2>How should the truth be handled?</h2><div className="ending-grid">{Object.entries(ENDINGS).map(([id,ending])=> <button type="button" className={state.ending===id?'selected':''} key={id} onClick={()=>choose(id)}><strong>{ending.title}</strong><span>{ending.detail}</span></button>)}</div>{state.ending && <article className="ending-result"><h2>{ENDINGS[state.ending].title}</h2><p>{ENDINGS[state.ending].conclusion}</p></article>}</section>
      </section>
      {resetOpen && <Modal title="Begin a new investigation?" onClose={()=>setResetOpen(false)}><p>This will erase the completed case and current progress on this device.</p><div className="modal-actions"><button className="secondary-action" type="button" onClick={()=>setResetOpen(false)}>Cancel</button><button className="primary-action" type="button" onClick={()=>{newInvestigation();navigate('/')}}>Overwrite &amp; Restart</button></div></Modal>}
    </main>
  )
}

function CheckMark(){return <span aria-hidden="true">✓ </span>}
