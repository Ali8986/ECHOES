import { ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useGame } from '../state/GameContext'

export default function Settings() {
  const navigate = useNavigate()
  const { state, dispatch } = useGame()
  const { settings } = state

  const update = (value) => dispatch({ type: 'UPDATE_SETTINGS', settings: value })

  return (
    <main className="settings-page">
      <header className="site-header"><button className="back-button" type="button" onClick={() => navigate(-1)}><ArrowLeft size={18} /> Back</button><span className="wordmark-small">ECHOES</span></header>
      <section className="settings-panel">
        <p className="eyebrow">DISPLAY &amp; ACCESSIBILITY</p>
        <h1>Settings</h1>
        <label className="setting-row">
          <span><strong>Reduced motion</strong><small>Minimize interface transitions and visual effects.</small></span>
          <input type="checkbox" checked={settings.reducedMotion} onChange={(event) => update({ reducedMotion: event.target.checked })} />
        </label>
        <fieldset className="setting-row text-size-row">
          <legend><strong>Text size</strong><small>Adjust interface and evidence readability.</small></legend>
          <div className="segmented">
            {[['small', 'Small'], ['default', 'Default'], ['large', 'Large']].map(([value, label]) => (
              <button className={settings.textSize === value ? 'selected' : ''} type="button" key={value} onClick={() => update({ textSize: value })}>{label}</button>
            ))}
          </div>
        </fieldset>
        <p className="settings-note">Preferences are saved on this device.</p>
      </section>
    </main>
  )
}
