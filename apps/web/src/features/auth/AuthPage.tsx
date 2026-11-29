import { useEffect, useState, type FormEvent } from 'react'
import { Gamepad2, UserRound } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { Brand } from '../../components/Brand'
import { supabase } from '../../lib/auth'

const artwork = '/assets/backgrounds/launch-page.png'
const stages = ['Loading artwork…', 'Preparing lobby…', 'Restoring session…']
async function preload(url: string) {
  const image = new Image()
  image.src = url
  await image.decode()
}

export function AuthPage({ register = false }: { register?: boolean }) {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [attempt, retry] = useState(0)
  const [failed, setFailed] = useState(false)
  const [login, setLogin] = useState(false)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  useEffect(() => {
    let active = true
    async function boot() {
      await preload(artwork)
      if (!active) return
      setStep(1)
      await preload('/assets/backgrounds/main-page.png')
      if (!active) return
      setStep(2)
      const session = await supabase?.auth.getSession()
      if (!active) return
      if (session?.error) throw session.error
      if (session?.data.session) navigate('/lobby', { replace: true })
      else setStep(3)
    }
    boot().catch(() => {
      if (active) setFailed(true)
    })
    return () => {
      active = false
    }
  }, [attempt, navigate])
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!supabase) {
      setMessage('Accounts are unavailable. Choose Play as Guest to enter.')
      return
    }
    const data = new FormData(event.currentTarget)
    const credentials = {
      email: String(data.get('email')),
      password: String(data.get('password')),
    }
    setBusy(true)
    setMessage('')
    try {
      const result = register
        ? await supabase.auth.signUp(credentials)
        : await supabase.auth.signInWithPassword(credentials)
      if (result.error) setMessage(result.error.message)
      else if (result.data.session) navigate('/lobby')
      else setMessage('Check your email to confirm your account.')
    } catch {
      setMessage('Could not reach the account service. Try again.')
    } finally {
      setBusy(false)
    }
  }
  return (
    <main className="launch game-launch">
      <img
        className="launch-background"
        src={artwork}
        alt=""
        fetchPriority="high"
      />
      <section className="launch-menu" aria-label="The Miraculors">
        <Brand />
        {step === 3 &&
          (register || login ? (
            <form className="launch-form" onSubmit={submit}>
              <label>
                Email
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                />
              </label>
              <label>
                Password
                <input
                  name="password"
                  type="password"
                  autoComplete={register ? 'new-password' : 'current-password'}
                  required
                />
              </label>
              {message && <p role="status">{message}</p>}
              <button className="button primary" disabled={busy}>
                {busy ? 'Please wait…' : register ? 'Create account' : 'Log in'}
              </button>
              <div>
                <Link
                  to={register ? '/' : '/register'}
                  onClick={() => {
                    setLogin(true)
                    setMessage('')
                  }}
                >
                  {register ? 'Log in' : 'Create account'}
                </Link>
                <button
                  type="button"
                  className="text-button"
                  onClick={() => {
                    setLogin(false)
                    setMessage('')
                    navigate('/')
                  }}
                >
                  Back
                </button>
              </div>
            </form>
          ) : (
            <div className="launch-actions">
              <button className="button primary" onClick={() => setLogin(true)}>
                <UserRound />
                Login
              </button>
              <button
                className="button guest"
                onClick={() => {
                  sessionStorage.setItem('miraculors-guest', 'true')
                  navigate('/lobby')
                }}
              >
                <Gamepad2 />
                Play as Guest
              </button>
            </div>
          ))}
      </section>
      {step < 3 && (
        <section className="launch-progress" aria-live="polite">
          {failed ? (
            <>
              <p>Couldn’t finish loading the game.</p>
              <button
                className="button guest"
                onClick={() => {
                  setFailed(false)
                  setStep(0)
                  retry(attempt + 1)
                }}
              >
                Retry
              </button>
            </>
          ) : (
            <>
              <label htmlFor="boot-progress">{stages[step]}</label>
              <progress id="boot-progress" value={step} max={3} />
            </>
          )}
        </section>
      )}
    </main>
  )
}
