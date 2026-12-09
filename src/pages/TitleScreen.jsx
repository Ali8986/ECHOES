import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Archive, Settings, Play, RotateCcw } from 'lucide-react'
import { useGame } from '../state/GameContext'
import { hydrateSave } from '../state/gameState'
import Modal from '../components/Modal'

export default function TitleScreen() {
  const navigate = useNavigate()
  const { newInvestigation } = useGame()
  const [confirmOpen, setConfirmOpen] = useState(false)
  const hasSave = Boolean(hydrateSave())

  const startNew = () => {
    newInvestigation()
    navigate('/case/the-last-frequency')
  }

  return (
    <main className="title-screen">
      <div className="title-visual" aria-hidden="true" />
      <div className="title-grain" aria-hidden="true" />
      <section className="title-content">
        <p className="case-kicker">CASE 001 · GREYHAVEN</p>
        <h1>ECHOES</h1>
        <p className="tagline">Every silence leaves a trace.</p>
        <div className="title-case">
          <span>THE LAST FREQUENCY</span>
          <p>WNDR 88.4 FM · NOVEMBER 18, 2001</p>
        </div>
        <nav className="title-actions" aria-label="Title menu">
          <button className="primary-action" type="button" onClick={() => hasSave ? setConfirmOpen(true) : startNew()}>
            <Play size={18} fill="currentColor" /> New Investigation
          </button>
          {hasSave && (
            <button className="secondary-action" type="button" onClick={() => navigate('/case/the-last-frequency')}>
              <RotateCcw size={18} /> Continue Investigation
            </button>
          )}
          <button className="text-action" type="button" onClick={() => navigate('/cases')}><Archive size={17} /> Case Files</button>
          <button className="text-action" type="button" onClick={() => navigate('/settings')}><Settings size={17} /> Settings</button>
        </nav>
      </section>
      {confirmOpen && (
        <Modal title="Begin a new investigation?" onClose={() => setConfirmOpen(false)}>
          <p>This will overwrite the investigation saved on this device. The previous progress cannot be recovered.</p>
          <div className="modal-actions">
            <button className="secondary-action" type="button" onClick={() => setConfirmOpen(false)}>Cancel</button>
            <button className="primary-action" type="button" onClick={startNew}>Overwrite &amp; Start</button>
          </div>
        </Modal>
      )}
    </main>
  )
}
