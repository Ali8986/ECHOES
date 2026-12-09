import { ArrowLeft, Lock, Play } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useGame } from '../state/GameContext'

export default function CaseArchive() {
  const navigate = useNavigate()
  const { state } = useGame()
  const progress = state.currentProgress

  return (
    <main className="archive-page">
      <header className="site-header">
        <button className="back-button" type="button" onClick={() => navigate('/')}><ArrowLeft size={18} /> Title</button>
        <span className="wordmark-small">ECHOES</span>
      </header>
      <section className="archive-content">
        <p className="eyebrow">GREYHAVEN POLICE · CASE ARCHIVE</p>
        <h1>Investigations</h1>
        <div className="archive-grid">
          <article className="case-card active-case">
            <div className="case-art" aria-label="Fogbound coastal radio station" />
            <div className="case-card-content">
              <p className="case-number">CASE 001</p>
              <h2>The Last Frequency</h2>
              <p className="synopsis">Thirteen years after Mara Venn vanished during a final broadcast, a recovered recording returns to Greyhaven.</p>
              <div className="case-status"><span>{progress > 0 ? 'IN PROGRESS' : 'AVAILABLE'}</span><span>{progress}%</span></div>
              <button className="primary-action" type="button" onClick={() => navigate('/case/the-last-frequency')}>
                <Play size={17} fill="currentColor" /> {progress > 0 ? 'Continue Investigation' : 'Start Investigation'}
              </button>
            </div>
          </article>
          <article className="case-card locked-case">
            <div className="locked-art"><Lock size={28} /></div>
            <div className="case-card-content">
              <p className="case-number">CASE 002</p>
              <h2>Classified</h2>
              <p className="synopsis">This investigation is not yet available.</p>
              <div className="case-status"><span>LOCKED</span></div>
            </div>
          </article>
        </div>
      </section>
    </main>
  )
}
