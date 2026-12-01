import { useEffect, useState, type FormEvent } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { Layout } from '../components/Layout'
import { hasSupabaseConfig, supabase } from '../lib/supabase'

export default function ResetPasswordPage() {
  const router = useRouter()
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [ready, setReady] = useState(false)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [recoverySession, setRecoverySession] = useState(false)

  useEffect(() => {
    if (!router.isReady || router.query.recovery !== '1' || !supabase) return
    let active = true
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return
      setRecoverySession(Boolean(session))
      if (session) setMessage('')
      setReady(true)
    })

    void supabase.auth.getSession().then(({ data, error }) => {
      if (!active) return
      if (error) {
        console.error('Could not verify an Academy password reset session:', error)
        setMessage('This password reset link could not be verified. Request a new link and try again.')
      } else {
        setRecoverySession(Boolean(data.session))
        if (!data.session) {
          setMessage('This reset link has expired or has already been used. Request a new link to continue.')
        }
      }
      setReady(true)
    }).catch((error: unknown) => {
      if (!active) return
      console.error('Could not verify an Academy password reset session:', error)
      setMessage('This password reset link could not be verified. Request a new link and try again.')
      setReady(true)
    })

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [router.isReady, router.query.recovery])

  async function updatePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!supabase || !recoverySession) {
      setMessage('Request a new password reset link to continue.')
      return
    }
    if (password !== confirmPassword) {
      setMessage('The passwords do not match.')
      return
    }

    setBusy(true)
    setMessage('')
    try {
      const { error } = await supabase.auth.updateUser({ password })
      if (error) {
        console.error('Could not update the Academy password:', error)
        setMessage('Your password could not be updated. Check the password requirements and try again.')
        return
      }
      const { error: signOutError } = await supabase.auth.signOut()
      if (signOutError) {
        console.error('Could not end the Academy password reset session:', signOutError)
        setRecoverySession(false)
        setMessage('Your password was updated, but we could not end the recovery session. Close this page, then sign in with your new password.')
        return
      }
      await router.replace('/sign-in?password=updated')
    } catch (error) {
      console.error('Could not complete the Academy password reset:', error)
      setMessage('Your password could not be updated. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  const hasRecoveryLink = router.isReady && router.query.recovery === '1'

  return (
    <Layout>
      <Head>
        <title>Choose a new password — Nartstudio Academy</title>
        <meta name="description" content="Choose a new password for your Nartstudio Academy account." />
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <section className="auth-page">
        <p className="eyebrow">ACCOUNT RECOVERY</p>
        <h1>A fresh start<br /><em>for your account.</em></h1>
        {!hasSupabaseConfig && <p className="data-message data-error" role="alert">Password recovery is not available until Supabase is configured.</p>}
        {!hasRecoveryLink && <p>Open the reset link from your email to choose a new password.</p>}
        {hasRecoveryLink && !ready && <p className="data-message" role="status">Verifying your password reset link…</p>}
        {hasRecoveryLink && ready && recoverySession && (
          <form className="form-panel" onSubmit={(event) => { void updatePassword(event) }}>
            <label className="field-label">New password
              <input type="password" autoComplete="new-password" required minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} />
              <small>Use at least 8 characters.</small>
            </label>
            <label className="field-label">Confirm new password
              <input type="password" autoComplete="new-password" required minLength={8} value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} />
            </label>
            <button className="button button-primary" type="submit" disabled={busy}>
              {busy ? 'Updating password…' : 'Update password'}
            </button>
          </form>
        )}
        {message && <p className="data-message" role="status">{message}</p>}
        {(!recoverySession || !hasRecoveryLink) && <Link className="button button-secondary" href="/forgot-password">Request a new reset link</Link>}
      </section>
    </Layout>
  )
}
