import Head from 'next/head'
import { Layout } from './Layout'

export type LegalSection = { heading: string; paragraphs: string[] }

export function LegalDocument({
  title,
  description,
  updated,
  sections,
  reviewNote,
}: {
  title: string
  description: string
  updated: string
  sections: LegalSection[]
  reviewNote: string
}) {
  return (
    <Layout>
      <Head>
        <title>{title} — Nartstudio Academy</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={`${title} — Nartstudio Academy`} />
        <meta property="og:description" content={description} />
      </Head>
      <article className="legal-document">
        <header className="legal-document__header">
          <p className="eyebrow">NARTSTUDIO ACADEMY · LEGAL INFORMATION</p>
          <h1>{title}</h1>
          <p>{description}</p>
          <p className="legal-document__updated">Last updated: {updated}</p>
        </header>
        <div className="legal-document__sections">
          {sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </section>
          ))}
          <aside className="legal-document__review" role="note">
            <b>Before launch</b>
            <p>{reviewNote}</p>
          </aside>
        </div>
      </article>
    </Layout>
  )
}
