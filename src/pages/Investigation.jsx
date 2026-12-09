import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, BookOpen, Radio, FileText, Gauge, Disc3, CheckCircle2 } from 'lucide-react'
import Modal from '../components/Modal'
import { useGame } from '../state/GameContext'
import { OBJECTIVES } from '../data/gameData'
import JournalModal from '../components/JournalModal'

const objectLabels = {
  log: 'Transmission Log',
  chart: 'Frequency Calibration Chart',
  console: 'Radio Control Console',
  recorder: 'Reel-to-Reel Recorder',
}

export default function Investigation() {
  const navigate = useNavigate()
  const { state, dispatch } = useGame()
  const [activeObject, setActiveObject] = useState(null)
  const [journalOpen, setJournalOpen] = useState(false)
  const [frequency, setFrequency] = useState(88.4)
  const [feedback, setFeedback] = useState('')
  const solved = state.solvedPuzzles.includes('auxiliary-frequency')

  useEffect(() => {
    dispatch({ type: 'ENTER_LOCATION', location: 'wndr-station' })
  }, [dispatch])

  const openObject = (object) => {
    setActiveObject(object)
    setFeedback('')
  }

  const submitFrequency = () => {
    if (Math.abs(frequency - 89.0) < 0.001) {
      dispatch({ type: 'SOLVE_PUZZLE', puzzle: 'auxiliary-frequency' })
      setFeedback('SIGNAL ACQUIRED — recovered auxiliary transmission.')
    } else {
      setFeedback('No signal recovered at this frequency. Check the calibration chart.')
    }
  }

  const inspectEvidence = (key) => dispatch({ type: 'INSPECT_OBJECT', object: key, clue: key })

  const recorderLocked = !solved

  return (
    <main className="investigation-page">
      <header className="scene-header">
        <button className="back-button" type="button" onClick={() => navigate('/cases')}><ArrowLeft size={18} /> Case Files</button>
        <div className="scene-title"><span>WNDR 88.4 FM</span><strong>Radio Station · Greyhaven</strong></div>
        <button className="journal-button" type="button" onClick={() => setJournalOpen(true)}><BookOpen size={18} /> Journal <span>{state.discoveredClues.length}</span></button>
      </header>

      <section className="station-layout">
        <div className="station-scene">
          <div className="scene-photo" aria-label="Old coastal radio station control room at night" />
          <div className="scene-vignette" aria-hidden="true" />
          <button className="hotspot hotspot-log" type="button" aria-label="Inspect Transmission Log" onClick={() => openObject('log')}><FileText size={19} /><span>Log</span></button>
          <button className="hotspot hotspot-chart" type="button" aria-label="Inspect Frequency Calibration Chart" onClick={() => openObject('chart')}><Gauge size={19} /><span>Chart</span></button>
          <button className="hotspot hotspot-console" type="button" aria-label="Interact with Radio Control Console" onClick={() => openObject('console')}><Radio size={19} /><span>Console</span></button>
          <button className={`hotspot hotspot-recorder ${recorderLocked ? 'locked-hotspot' : ''}`} type="button" aria-label={recorderLocked ? 'Reel-to-Reel Recorder locked until auxiliary frequency is recovered' : 'Inspect Reel-to-Reel Recorder'} onClick={() => openObject(recorderLocked ? 'recorder-locked' : 'recorder')}><Disc3 size={19} /><span>Recorder</span></button>
          <div className="scene-caption"><span>23:19</span><strong>WNDR Radio Station</strong><small>Greyhaven, coastal district</small></div>
        </div>

        <aside className="objective-panel" aria-label="Investigation objectives">
          <p className="eyebrow">CURRENT OBJECTIVE</p>
          <h2>Recover Mara’s final signal</h2>
          <ul className="objective-list">
            {OBJECTIVES.map((objective) => {
              const complete = state.completedObjectives.includes(objective.id)
              return <li className={complete ? 'complete' : ''} key={objective.id}>{complete ? <CheckCircle2 size={16} /> : <span className="objective-dot" />}<span>{objective.label}</span></li>
            })}
          </ul>
          <div className="progress-track" aria-label={`${state.currentProgress}% investigation progress`}><span style={{ width: `${state.currentProgress}%` }} /></div>
          <small>{state.currentProgress}% recorded</small>
          {state.unlockedLocations.includes('mara-apartment') && <button className="primary-action location-link" type="button" onClick={() => navigate('/case/the-last-frequency/apartment')}>Visit Mara’s Apartment</button>}
        </aside>
      </section>

      <nav className="mobile-object-controls" aria-label="Inspectable objects">
        {[
          ['log', FileText, 'Transmission Log'],
          ['chart', Gauge, 'Calibration Chart'],
          ['console', Radio, 'Radio Console'],
          [recorderLocked ? 'recorder-locked' : 'recorder', Disc3, 'Reel-to-Reel'],
        ].map(([key, Icon, label]) => (
          <button type="button" key={key} onClick={() => openObject(key)}><Icon size={18} /><span>{label}</span></button>
        ))}
      </nav>

      {activeObject && (
        <Modal title={objectLabels[activeObject] || (activeObject === 'recorder-locked' ? 'Reel-to-Reel Recorder' : 'Investigation Item')} onClose={() => setActiveObject(null)} className={activeObject === 'console' ? 'console-modal' : ''}>
          {activeObject === 'log' && (
            <article className="document-view">
              <div className="document-meta"><span>WNDR ENGINEERING ARCHIVE</span><span>EV-001</span></div>
              <h3>Transmission Log · 23:17</h3>
              <dl><div><dt>Licensed carrier</dt><dd>88.4 MHz</dd></div><div><dt>Auxiliary begin</dt><dd>23:17:00</dd></div><div><dt>Final entry</dt><dd>Log ends before final recording</dd></div></dl>
              <button className="primary-action" type="button" onClick={() => inspectEvidence('transmissionLog')}>{state.discoveredClues.includes('transmissionLog') ? 'Evidence Recorded' : 'Record as Evidence'}</button>
            </article>
          )}
          {activeObject === 'chart' && (
            <article className="document-view">
              <div className="document-meta"><span>CALIBRATION PLATE · 2001</span><span>EV-002</span></div>
              <h3>Frequency Calibration Chart</h3>
              <div className="frequency-chart"><span>Licensed carrier</span><strong>88.4 MHz</strong><span className="chart-arrow">+0.6 MHz</span><strong>89.0 MHz</strong><small>Backup transmission relay</small></div>
              <button className="primary-action" type="button" onClick={() => inspectEvidence('calibrationChart')}>{state.discoveredClues.includes('calibrationChart') ? 'Evidence Recorded' : 'Record as Evidence'}</button>
            </article>
          )}
          {activeObject === 'console' && (
            <div className="tuning-console">
              <div className="console-display"><small>RX FREQUENCY</small><output>{Number(frequency).toFixed(1)} MHz</output><span className={feedback.startsWith('SIGNAL') ? 'signal-live' : ''}>CARRIER {feedback.startsWith('SIGNAL') ? 'LOCKED' : 'SEARCHING'}</span></div>
              <label htmlFor="frequency-dial">Frequency tuning dial</label>
              <input id="frequency-dial" type="range" min="88.4" max="89.6" step="0.1" value={frequency} onChange={(event) => setFrequency(Number(event.target.value))} />
              <div className="tuning-presets"><span>88.4 Licensed</span><span>89.6 Upper limit</span></div>
              <button className="primary-action" type="button" onClick={submitFrequency}>Submit Frequency</button>
              {feedback && <p className={feedback.startsWith('SIGNAL') ? 'success-feedback' : 'error-feedback'} role="status">{feedback}</p>}
              {solved && <button className="text-action" type="button" onClick={() => setActiveObject('recorder')}>Open Recovered Recorder</button>}
            </div>
          )}
          {activeObject === 'recorder-locked' && (
            <div className="locked-evidence"><Disc3 size={32} /><h3>Recorder locked</h3><p>Recover the auxiliary frequency from the radio control console to unlock this recording.</p></div>
          )}
          {activeObject === 'recorder' && (
            <article className="recording-view">
              <div className="waveform" aria-hidden="true">{Array.from({ length: 22 }).map((_, index) => <span key={index} style={{ height: `${18 + ((index * 17) % 43)}px` }} />)}</div>
              <p className="recording-label">RECOVERED · 11 SECONDS · WRITTEN TRANSCRIPT</p>
              <blockquote>Three ascending tones.<br /><strong>Then: “I chose when the signal went dark.”</strong></blockquote>
              <p>This is a transcript of the recovered segment. No voice recording is claimed to be playing.</p>
              <button className="primary-action" type="button" onClick={() => inspectEvidence('recoveredRecording')}>{state.discoveredClues.includes('recoveredRecording') ? 'Evidence Recorded' : 'Record as Evidence'}</button>
            </article>
          )}
        </Modal>
      )}

      {journalOpen && <JournalModal onClose={() => setJournalOpen(false)} />}
    </main>
  )
}
