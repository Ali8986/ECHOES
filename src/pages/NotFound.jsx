import { ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function NotFound() {
  const navigate = useNavigate()
  return (
    <main className="locked-page"><section><p className="eyebrow">SIGNAL LOST · 404</p><h1>No trace at this frequency.</h1><p>This route does not exist in the Greyhaven case file.</p><button className="primary-action" type="button" onClick={() => navigate('/')}><ArrowLeft size={18} /> Return to Title</button></section></main>
  )
}
