export function normalizeAcademySiteUrl(value: string | undefined) {
  if (!value) return null
  try {
    const url = new URL(value)
    const isLocalDevelopmentHost = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)
    if (
      (url.protocol !== 'https:' && !(isLocalDevelopmentHost && url.protocol === 'http:'))
      || url.username
      || url.password
      || url.pathname !== '/'
      || url.search
      || url.hash
    ) return null
    return url.origin
  } catch {
    return null
  }
}

export function getAcademyPageUrl(siteUrl: string, pathname: string) {
  const site = normalizeAcademySiteUrl(siteUrl)
  if (!site || !pathname.startsWith('/') || pathname.startsWith('//')) return null
  const path = pathname.split(/[?#]/, 1)[0]
  return new URL(path, site).toString()
}

export function createSitemapXml(siteUrl: string, paths: string[]) {
  const urls = paths
    .map((path) => getAcademyPageUrl(siteUrl, path))
    .filter((url): url is string => url !== null)
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((url) => `  <url><loc>${url.replace(/&/g, '&amp;')}</loc></url>`).join('\n')}\n</urlset>`
}

export function createRobotsTxt(siteUrl: string) {
  const site = normalizeAcademySiteUrl(siteUrl)
  if (!site) return null
  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: /account',
    'Disallow: /forgot-password',
    'Disallow: /reset-password',
    'Disallow: /api/',
    `Sitemap: ${site}/sitemap.xml`,
    '',
  ].join('\n')
}

export const ACADEMY_SITE_URL = normalizeAcademySiteUrl(process.env.NEXT_PUBLIC_ACADEMY_SITE_URL)

export const academyPublicRoutes = [
  '/',
  '/courses',
  '/guides',
  '/tracks',
  '/plans',
  '/mentorship',
  '/worksheet',
  '/legal/privacy',
  '/legal/terms',
]
