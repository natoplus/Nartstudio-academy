import { useState, type FormEvent } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import { Layout } from '../components/Layout'
import { hasSupabaseConfig, supabase } from '../lib/supabase'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  async function sendResetLink(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!supabase) {
      setMessage('Password recovery is unavailable because Supabase is not configured.')
      return
    }

    setBusy(true)
    setMessage('')
    setSent(false)
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${window.location.origin}/reset-password?recovery=1`,
      })
      if (error) {
        console.error('Could not send an Academy password reset email:', error)
        setMessage('The password reset email could not be sent. Please wait a moment and try again.')
        return
      }
      setSent(true)
      setMessage('If an account exists for that address, a password reset link is on its way. Check your inbox and spam folder.')
    } catch (error) {
      console.error('Could not send an Academy password reset email:', error)
      setMessage('The password reset email could not be sent. Please try again later.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <Layout>
      <Head>
        <title>Reset your password — Nartstudio Academy</title>
        <meta name="description" content="Request a secure link to reset your Nartstudio Academy password." />
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <section className="auth-page">
        <p className="eyebrow">ACCOUNT RECOVERY</p>
        <h1>Find your way<br /><em>back in.</em></h1>
        <p>Enter the email address on your Academy account and we’ll send a secure password reset link if an account matches.</p>
        {!hasSupabaseConfig && <p className="data-message data-error" role="alert">Password recovery is not available until Supabase is configured.</p>}
        <form className="form-panel" onSubmit={(event) => { void sendResetLink(event) }}>
          <label className="field-label">Email address
            <input type="email" autoComplete="email" required maxLength={254} value={email} onChange={(event) => setEmail(event.target.value)} />
          </label>
          <button className="button button-primary" type="submit" disabled={busy || !hasSupabaseConfig}>
            {busy ? 'Sending link…' : sent ? 'Send another reset link' : 'Email me a reset link'}
          </button>
          {message && <p className="form-message" role={sent ? 'status' : 'alert'}>{message}</p>}
        </form>
        <p className="auth-footnote"><Link href="/sign-in">Back to sign in</Link></p>
      </section>
    </Layout>
  )
}
