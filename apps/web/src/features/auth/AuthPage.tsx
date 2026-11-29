import { useEffect, useState, type FormEvent } from 'react'
import {
  Eye,
  EyeOff,
  Gamepad2,
  Globe2,
  LogIn,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { Brand } from '../../components/Brand'
import { isAuthConfigured, supabase } from '../../lib/auth'
import { useGameStore } from '../../stores/game-store'
export function AuthPage({ register = false }: { register?: boolean }) {
  const navigate = useNavigate(),
    sound = useGameStore((s) => s.sound),
    toggleSound = useGameStore((s) => s.toggleSound)
  const [booted, setBooted] = useState(false),
    [show, setShow] = useState(false),
    [busy, setBusy] = useState(false),
    [error, setError] = useState('')
  useEffect(() => {
    let active = true
    Promise.all([
      document.fonts.ready,
      supabase?.auth.getSession() ?? Promise.resolve(null),
    ])
      .then(([, session]) => {
        if (!active) return
        if (session && 'data' in session && session.data.session)
          navigate('/lobby', { replace: true })
        else setBooted(true)
      })
      .catch(() => setBooted(true))
    return () => {
      active = false
    }
  }, [navigate])
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget),
      email = String(data.get('email')),
      password = String(data.get('password'))
    if (!supabase) {
      setError(
        'Online accounts require Supabase configuration. Use local guest mode.',
      )
      return
    }
    setBusy(true)
    setError('')
    const result = register
      ? await supabase.auth.signUp({ email, password })
      : await supabase.auth.signInWithPassword({ email, password })
    setBusy(false)
    if (result.error) setError(result.error.message)
    else navigate('/lobby')
  }
  if (!booted)
    return (
      <main className="launch">
        <div className="shade" />
        <section className="boot">
          <Brand />
          <div className="loader">
            <i />
          </div>
          <p>Restoring player session…</p>
          <small>
            v{import.meta.env.VITE_APP_VERSION ?? '0.1.0'} · PRE-ALPHA
          </small>
        </section>
      </main>
    )
  return (
    <main className="launch">
      <div className="shade" />
      <header className="utility">
        <button aria-label="Toggle sound" onClick={toggleSound}>
          {sound ? <Volume2 /> : <VolumeX />}
        </button>
        <button aria-label="Language">
          <Globe2 />
          <span>EN</span>
        </button>
      </header>
      <section className="auth-card">
        <Brand />
        <p className="eyebrow">
          {register ? 'JOIN THE RESISTANCE' : 'WELCOME BACK, HERO'}
        </p>
        <h1>{register ? 'Create your profile' : 'Enter Lumen City'}</h1>
        <form onSubmit={submit}>
          <label>
            Email
            <input
              name="email"
              type="email"
              autoComplete="email"
              placeholder="hero@example.com"
              required
            />
          </label>
          <label>
            Password
            <span className="password">
              <input
                name="password"
                type={show ? 'text' : 'password'}
                minLength={8}
                autoComplete={register ? 'new-password' : 'current-password'}
                placeholder="At least 8 characters"
                required
              />
              <button
                type="button"
                onClick={() => setShow(!show)}
                aria-label="Show password"
              >
                {show ? <EyeOff /> : <Eye />}
              </button>
            </span>
          </label>
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          <button className="button primary" disabled={busy}>
            <LogIn />
            {busy ? 'PLEASE WAIT…' : register ? 'CREATE ACCOUNT' : 'LOG IN'}
          </button>
        </form>
        {!register && (
          <button
            className="text-button"
            onClick={() =>
              setError(
                'Password recovery requires configured Supabase email delivery.',
              )
            }
          >
            Forgot password?
          </button>
        )}
        <div className="divider">
          <span>OR</span>
        </div>
        <button
          className="button guest"
          onClick={() => {
            sessionStorage.setItem('miraculors-guest', 'true')
            navigate('/lobby')
          }}
        >
          <Gamepad2 /> PLAY AS GUEST
        </button>
        <p className="switch">
          {register ? 'Already enlisted?' : 'New to Lumen City?'}{' '}
          <Link to={register ? '/' : '/register'}>
            {register ? 'Log in' : 'Create account'}
          </Link>
        </p>
        {!isAuthConfigured && (
          <p className="dev-note">
            Development mode · online accounts are not configured
          </p>
        )}
      </section>
      <footer className="version">
        © 2026 MIRACULORS LAB · v0.1.0 PRE-ALPHA
      </footer>
    </main>
  )
}
