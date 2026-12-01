import { useEffect, useState } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import { Layout } from '../components/Layout'
import { hasSupabaseConfig, supabase } from '../lib/supabase'
import { useSupabaseUser } from '../lib/useSupabaseUser'

type Membership = { plan_key: string; status: string; current_period_end: string | null }
type Progress = { course_slug: string; completed_lesson_ids: string[]; completed_at: string | null; last_seen_at: string }
type CourseSummary = { slug: string; title: string; lesson_count: number; access_tier: 'free' | 'premium' }

function membershipIsActive(membership: Membership | null) {
  if (!membership || !['premium_monthly', 'premium_annual'].includes(membership.plan_key)) return false
  if (!['active', 'trialing'].includes(membership.status)) return false
  return !membership.current_period_end || new Date(membership.current_period_end).getTime() > Date.now()
}

export default function AccountPage() {
  const { user, loading, error: authError } = useSupabaseUser()
  const [membership, setMembership] = useState<Membership | null>(null)
  const [progress, setProgress] = useState<Progress[]>([])
  const [courses, setCourses] = useState<CourseSummary[]>([])
  const [accountError, setAccountError] = useState('')
  const [signingOut, setSigningOut] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (!supabase || !user) return
    let active = true

    async function loadAccount() {
      setAccountError('')
      const [membershipResult, progressResult, coursesResult] = await Promise.all([
        supabase!.from('academy_memberships').select('plan_key, status, current_period_end').eq('user_id', user!.id).maybeSingle(),
        supabase!.from('academy_course_progress').select('course_slug, completed_lesson_ids, completed_at, last_seen_at').eq('user_id', user!.id).order('last_seen_at', { ascending: false }),
        supabase!.from('academy_courses').select('slug, title, lesson_count, access_tier').eq('is_published', true),
      ])
      if (!active) return
      if (membershipResult.error) {
        console.error('Could not load Academy membership:', membershipResult.error)
        setAccountError('Your plan details could not be loaded.')
      } else {
        setMembership(membershipResult.data as Membership | null)
      }
      if (progressResult.error) {
        console.error('Could not load saved course progress:', progressResult.error)
        setAccountError((current) => current ? `${current} Course progress could not be loaded.` : 'Course progress could not be loaded.')
      } else {
        setProgress((progressResult.data ?? []) as Progress[])
      }
      if (coursesResult.error) {
        console.error('Could not load Academy course details for saved progress:', coursesResult.error)
        setAccountError((current) => current ? `${current} Course details could not be loaded.` : 'Course details could not be loaded.')
      } else {
        setCourses((coursesResult.data ?? []) as CourseSummary[])
      }
    }

    void loadAccount().catch((loadError: unknown) => {
      if (!active) return
      console.error('Could not load Academy account:', loadError)
      setAccountError('Your account details could not be loaded. Please refresh the page.')
    })

    return () => {
      active = false
    }
  }, [user])

  async function signOut() {
    if (!supabase) return
    setSigningOut(true)
    try {
      const { error } = await supabase.auth.signOut()
      if (error) {
        console.error('Could not sign out of the Academy:', error)
        setMessage('Sign out failed. Please try again.')
      }
    } catch (error) {
      console.error('Could not sign out of the Academy:', error)
      setMessage('Sign out failed. Please try again.')
    } finally {
      setSigningOut(false)
    }
  }

  const progressRows = progress.flatMap((item) => {
    const course = courses.find((candidate) => candidate.slug === item.course_slug)
    if (!course || (course.access_tier === 'premium' && !membershipIsActive(membership))) return []
    const completedCount = Math.min(course.lesson_count, new Set(item.completed_lesson_ids).size)
    return [{
      item,
      course,
      completedCount,
      isComplete: course.lesson_count > 0 && completedCount === course.lesson_count,
      percent: course.lesson_count > 0 ? Math.round((completedCount / course.lesson_count) * 100) : 0,
    }]
  })
  const nextCourse = progressRows.find((row) => !row.isComplete)
  const username = typeof user?.user_metadata?.username === 'string' ? user.user_metadata.username : ''

  return (
    <Layout>
      <Head><title>My learning — Nartstudio Academy</title><meta name="description" content="View your course progress and Academy membership." /><meta name="robots" content="noindex, nofollow" /></Head>
      <section className="account-page">
        <p className="eyebrow">YOUR ACADEMY</p>
        <h1>My learning<br /><em>and progress.</em></h1>
        {!hasSupabaseConfig && <p className="data-message data-error" role="alert">Supabase is not configured. Add the Academy environment keys and apply the SQL setup files.</p>}
        {loading && <p className="data-message" role="status">Checking your sign-in…</p>}
        {authError && <p className="data-message data-error" role="alert">{authError}</p>}
        {!loading && !user && hasSupabaseConfig && (
          <div className="form-panel">
            <p>Create a free account and confirm your email before signing in to save course progress.</p>
            <Link className="button button-primary" href="/sign-up">Create a free account</Link>
            <Link className="under-link" href="/sign-in">Already have an account? Sign in ↗</Link>
          </div>
        )}
        {user && (
          <>
            <div className="account-summary">
              <article className="account-card">
                <p className="eyebrow">ACCOUNT</p>
                <h2>{user.email}</h2>
                {username && <p>Username: {username}</p>}
                <p>Use this email to access your saved learning and requests.</p>
                <button className="button button-secondary" type="button" disabled={signingOut} onClick={() => { void signOut() }}>
                  {signingOut ? 'Signing out…' : 'Sign out'}
                </button>
              </article>
              <article className="account-card">
                <p className="eyebrow">YOUR PLAN</p>
                <h2>{membershipIsActive(membership) ? 'Premium' : 'Free'}</h2>
                <p>{membershipIsActive(membership) ? `Membership status: ${membership?.status}.` : 'Free courses remain available without a subscription.'}</p>
                {!membershipIsActive(membership) && <Link className="under-link" href="/plans">Compare plans and request Premium ↗</Link>}
              </article>
            </div>
            {accountError && <p className="data-message data-error" role="alert">{accountError}</p>}
            <section className="account-progress">
              <div className="section-heading"><div><p className="eyebrow">SAVED TO YOUR ACCOUNT</p><h2>Course progress</h2></div><Link href="/courses">Find another course ↗</Link></div>
              {nextCourse && (
                <Link className="account-continue" href={`/courses/${nextCourse.course.slug}`}>
                  <span><b>CONTINUE LEARNING</b>{nextCourse.course.title}</span>
                  <span>{nextCourse.percent}% <span aria-hidden="true">↗</span></span>
                </Link>
              )}
              {progressRows.length ? (
                <ul className="account-course-list">{progressRows.map(({ item, course, completedCount, isComplete, percent }) => (
                  <li key={item.course_slug} className="account-course-progress">
                    <div className="account-course-progress__details">
                      <Link href={`/courses/${item.course_slug}`}>{course.title}</Link>
                      <span>{isComplete ? 'Course complete' : `${completedCount} of ${course.lesson_count} lessons complete`}</span>
                      <progress max={100} value={percent} aria-label={`${course.title}: ${percent}% complete`} />
                      {isComplete && item.completed_at && (
                        <time dateTime={item.completed_at}>
                          Completed {new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(new Date(item.completed_at))}
                        </time>
                      )}
                    </div>
                    <Link className="button button-secondary account-course-progress__action" href={`/courses/${item.course_slug}`}>
                      {isComplete ? 'Review course' : 'Continue learning'}
                    </Link>
                  </li>
                ))}</ul>
              ) : <p>No course progress saved yet. Open a free course and mark lessons complete as you work through them.</p>}
              {!!progressRows.length && <p className="account-completion-note">Course completion records track your self-reported lesson progress. They are not accredited certificates.</p>}
            </section>
            <div className="account-actions">
              <Link className="button button-secondary" href="/mentorship">Request mentorship</Link>
              <span role="status">{message}</span>
            </div>
          </>
        )}
      </section>
    </Layout>
  )
}
