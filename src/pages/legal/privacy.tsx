import { LegalDocument, type LegalSection } from '../../components/LegalDocument'

const sections: LegalSection[] = [
  {
    heading: 'Who operates the Academy',
    paragraphs: [
      'Nartstudio Academy is an independent learning website for artists, storytellers, designers and other creatives. The operating legal entity and its registered address have not been supplied for this notice. For privacy questions or requests, contact hello@nartstudio.com.',
    ],
  },
  {
    heading: 'Information used to provide an account',
    paragraphs: [
      'If you create an account, you provide a username, email address and password. Supabase Authentication processes your sign-in details, email-confirmation and password-recovery requests. The Academy stores your username as account profile metadata; the password is handled by the authentication provider and is not shown in your profile.',
      'If you choose to sign in, the browser stores the authentication session needed to keep you signed in. Signing out clears that session from the application.',
    ],
  },
  {
    heading: 'Learning progress and requests',
    paragraphs: [
      'For signed-in learners, the Academy stores course lesson completion and last-activity details in Supabase so progress can be shown across visits. Course completion dates are recorded when all published lessons in a course are marked complete. These are personal progress records, not accredited qualifications.',
      'If you request mentorship, the form stores your name, account email, selected topic, goals, optional portfolio URL, optional availability and your consent record. If you request Premium early access, the plan you asked about is stored. The Academy currently collects interest only; checkout is not live and payment details are not collected.',
    ],
  },
  {
    heading: 'Information kept on your device',
    paragraphs: [
      'The chapter planner saves your draft in this browser’s local storage and does not upload it. The site also stores your light/dark theme preference and the Supabase sign-in session in browser storage. Clearing site data or using another device can remove or reset these local items.',
    ],
  },
  {
    heading: 'Service providers and analytics',
    paragraphs: [
      'Supabase provides the Academy authentication and database services. Account, progress and submitted-request data is processed there under the configured project settings. Email confirmations and password-reset links are sent using the email provider configured in Supabase Auth.',
      'No analytics or payment processor is currently integrated into the Academy. Course links may take you to third-party sites; their own privacy notices apply there.',
    ],
  },
  {
    heading: 'Retention, access and deletion requests',
    paragraphs: [
      'The Academy does not yet have a published automatic retention schedule or a self-service account deletion control. To ask to access or delete Academy account data or a submitted request, email hello@nartstudio.com from the email address associated with the account. Requests are handled manually; some records may need to be retained where required by law.',
      'The operator must confirm its retention periods, legal entity, hosting arrangements and applicable privacy obligations before public launch. Depending on where you live, you may have additional rights over your personal information.',
    ],
  },
  {
    heading: 'Changes and contact',
    paragraphs: [
      'This notice describes the current Academy features and may change if new services are added. If analytics, payments, newsletters or other data collection are introduced, this notice should be updated before they are enabled.',
      'Privacy questions: hello@nartstudio.com.',
    ],
  },
]

export default function AcademyPrivacyPage() {
  return (
    <LegalDocument
      title="Privacy notice"
      description="What information Nartstudio Academy uses to provide accounts, learning progress, mentorship requests and local tools."
      updated="1 December 2026"
      sections={sections}
      reviewNote="This plain-language notice reflects the implementation checked on 1 December 2026. The legal operator, retention schedule, Supabase/email processing terms and hosting region still need confirmation. Have the notice reviewed for the operating entity and applicable UK privacy requirements before launch."
    />
  )
}
