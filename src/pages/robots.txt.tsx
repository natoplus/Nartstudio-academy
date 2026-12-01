import type { GetServerSideProps } from 'next'
import { ACADEMY_SITE_URL, createRobotsTxt } from '../lib/seo'

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const robots = ACADEMY_SITE_URL ? createRobotsTxt(ACADEMY_SITE_URL) : null
  if (!robots) {
    res.statusCode = 503
    res.setHeader('Content-Type', 'text/plain; charset=utf-8')
    res.end('Set NEXT_PUBLIC_ACADEMY_SITE_URL to the canonical Academy origin.')
    return { props: {} }
  }
  res.setHeader('Content-Type', 'text/plain; charset=utf-8')
  res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=3600')
  res.end(robots)
  return { props: {} }
}

export default function RobotsPage() {
  return null
}
