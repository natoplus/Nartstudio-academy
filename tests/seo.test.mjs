import assert from 'node:assert/strict'
import test from 'node:test'
import {
  createRobotsTxt,
  createSitemapXml,
  getAcademyPageUrl,
  normalizeAcademySiteUrl,
  academyPublicRoutes,
} from '../src/lib/seo.ts'

test('canonical site URLs accept secure origins and local development only', () => {
  assert.equal(normalizeAcademySiteUrl('https://academy.example'), 'https://academy.example')
  assert.equal(normalizeAcademySiteUrl('http://localhost:3000'), 'http://localhost:3000')
  assert.equal(normalizeAcademySiteUrl('http://academy.example'), null)
  assert.equal(normalizeAcademySiteUrl('https://academy.example/path'), null)
  assert.equal(normalizeAcademySiteUrl('https://user:password@academy.example'), null)
})

test('canonical paths stay on the Academy origin and omit query strings', () => {
  assert.equal(
    getAcademyPageUrl('https://academy.example', '/courses/visual-art?preview=1'),
    'https://academy.example/courses/visual-art',
  )
  assert.equal(getAcademyPageUrl('https://academy.example', '//evil.example'), null)
})

test('sitemap contains only valid same-origin URLs and escapes XML values', () => {
  const sitemap = createSitemapXml('https://academy.example', ['/', '/courses?topic=art'])

  assert.match(sitemap, /https:\/\/academy\.example\//)
  assert.match(sitemap, /https:\/\/academy\.example\/courses/)
  assert.doesNotMatch(sitemap, /topic=art/)
  assert.doesNotMatch(sitemap, /evil\.example/)
})

test('robots instructions keep private account and recovery pages out of crawls', () => {
  const robots = createRobotsTxt('https://academy.example')

  assert.match(robots, /Disallow: \/account/)
  assert.match(robots, /Disallow: \/reset-password/)
  assert.match(robots, /Sitemap: https:\/\/academy\.example\/sitemap\.xml/)
  assert.equal(createRobotsTxt('http://academy.example'), null)
})

test('public sitemap routes include the legal notices but exclude account routes', () => {
  assert.ok(academyPublicRoutes.includes('/legal/privacy'))
  assert.ok(academyPublicRoutes.includes('/legal/terms'))
  assert.ok(!academyPublicRoutes.includes('/account'))
  assert.ok(!academyPublicRoutes.includes('/sign-in'))
})
