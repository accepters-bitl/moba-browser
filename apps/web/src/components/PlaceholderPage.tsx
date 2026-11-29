import { ArrowLeft, Construction } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
export function PlaceholderPage({
  title,
  detail,
}: {
  title: string
  detail: string
}) {
  const navigate = useNavigate()
  return (
    <main className="placeholder">
      <Construction size={56} />
      <p className="eyebrow">IN DEVELOPMENT</p>
      <h1>{title}</h1>
      <p>{detail}</p>
      <button className="button secondary" onClick={() => navigate('/lobby')}>
        <ArrowLeft /> Return to lobby
      </button>
    </main>
  )
}
