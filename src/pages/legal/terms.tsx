import { LegalDocument, type LegalSection } from '../../components/LegalDocument'

const sections: LegalSection[] = [
  {
    heading: 'About the service',
    paragraphs: [
      'Nartstudio Academy provides self-paced creative-learning materials, public guides and tools. Creating an account is optional for reading public materials; an account is used for saved course progress and private requests.',
    ],
  },
  {
    heading: 'Your account',
    paragraphs: [
      'Provide an email address you control, keep your password private and contact hello@nartstudio.com if you think your account has been used without your permission. You are responsible for activity carried out through your account, subject to rights that cannot be excluded by law.',
    ],
  },
  {
    heading: 'Learning materials',
    paragraphs: [
      'Academy lessons and guides are educational resources for creative practice. They are not professional, legal, financial, medical or career advice, and they do not guarantee a particular outcome, qualification or employment result.',
      'Unless a page says otherwise, the Academy’s original written material and artwork remain the property of their respective rights holders. You may use the exercises for your own practice; copying or commercially distributing Academy materials requires permission.',
    ],
  },
  {
    heading: 'Your work and requests',
    paragraphs: [
      'You retain rights to work you create while using the Academy. Do not submit material you do not have permission to share. Mentorship requests are reviewed by a person and are not an appointment, promise of availability or paid service.',
    ],
  },
  {
    heading: 'Plans and payments',
    paragraphs: [
      'Premium plans and listed amounts are indicative previews only. Checkout and recurring billing are not live, no payment is currently taken, and an early-access request is not a purchase, reservation or subscription.',
    ],
  },
  {
    heading: 'Availability and external links',
    paragraphs: [
      'The Academy may update or temporarily make learning materials unavailable to maintain the service. Links to external websites are provided for convenience; those sites are operated independently and have their own terms.',
    ],
  },
  {
    heading: 'Questions',
    paragraphs: [
      'Contact hello@nartstudio.com with questions about these draft terms.',
    ],
  },
]

export default function AcademyTermsPage() {
  return (
    <LegalDocument
      title="Terms of use"
      description="A plain-language draft for using Nartstudio Academy, its learning materials, accounts and tools."
      updated="1 December 2026"
      sections={sections}
      reviewNote="These are draft terms, not a complete legal agreement. The operating legal entity and registered address have not been provided. You asked to leave the governing-law jurisdiction unspecified; no governing-law or courts clause has been added. Obtain review for the correct UK jurisdiction and consumer-law requirements before launch."
    />
  )
}
