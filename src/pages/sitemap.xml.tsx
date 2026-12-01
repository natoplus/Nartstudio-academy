import type { GetServerSideProps } from 'next'
import { guides, tracks } from '../lib/content'
import { ACADEMY_SITE_URL, academyPublicRoutes, createSitemapXml } from '../lib/seo'
import { hasSupabaseConfig, supabase } from '../lib/supabase'

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  if (!ACADEMY_SITE_URL) {
    res.statusCode = 503
    res.setHeader('Content-Type', 'text/plain; charset=utf-8')
    res.end('Set NEXT_PUBLIC_ACADEMY_SITE_URL to the canonical Academy origin.')
    return { props: {} }
  }
  if (!hasSupabaseConfig || !supabase) {
    res.statusCode = 503
    res.setHeader('Content-Type', 'text/plain; charset=utf-8')
    res.end('The course catalog is not configured.')
    return { props: {} }
  }

  try {
    const { data: courses, error } = await supabase
      .from('academy_courses')
      .select('slug')
      .eq('is_published', true)
    if (error) {
      console.error('Could not load Academy courses for the sitemap:', error)
      res.statusCode = 503
      res.setHeader('Content-Type', 'text/plain; charset=utf-8')
      res.end('The course catalog could not be loaded.')
      return { props: {} }
    }

    const contentRoutes = [
      ...guides.map((guide) => `/guides/${guide.slug}`),
      ...tracks.map((track) => `/tracks/${track.slug}`),
      ...(courses ?? []).map((course) => `/courses/${course.slug}`),
    ]
    res.setHeader('Content-Type', 'application/xml; charset=utf-8')
    res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400')
    res.end(createSitemapXml(ACADEMY_SITE_URL, [...academyPublicRoutes, ...contentRoutes]))
    return { props: {} }
  } catch (error) {
    console.error('Could not create the Academy sitemap:', error)
    res.statusCode = 503
    res.setHeader('Content-Type', 'text/plain; charset=utf-8')
    res.end('The sitemap could not be created.')
    return { props: {} }
  }
}

export default function SitemapPage() {
  return null
}
