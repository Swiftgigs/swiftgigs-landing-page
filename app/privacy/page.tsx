import type { Metadata } from 'next';
import { PageNav, PageFooter } from '@/components/page-nav';
import { PageHeader } from '@/components/page-header';
import { LegalSummary, LegalSections, type LegalSectionData } from '@/components/legal';

export const metadata: Metadata = {
  title: 'Privacy Policy | Swiftgigs',
  description:
    'How Swiftgigs collects, uses, and protects your personal data. NDPR-compliant privacy practices for our Nigerian user base.',
  openGraph: {
    title: 'Privacy Policy | Swiftgigs',
    description: 'Our NDPR-compliant privacy policy explaining how we handle your data.',
    type: 'website',
    url: 'https://useswiftgigs.com/privacy',
  },
  alternates: { canonical: 'https://useswiftgigs.com/privacy' },
  robots: { index: true, follow: false },
};


const sections: LegalSectionData[] = [
  {
    num: '01', title: 'About This Policy',
    body: 'This Privacy Policy explains how Swiftgigs ("we", "us", or "our") collects, uses, stores, and protects your personal information when you use our platform. We are committed to compliance with the Nigeria Data Protection Regulation (NDPR) 2019 and applicable international privacy standards. By using Swiftgigs, you consent to the practices described in this policy.',
  },
  {
    num: '02', title: 'Information We Collect',
    body: 'We collect information necessary to provide and improve our services:',
    bullets: [
      'Identity data: Full name, phone number, and NIN. Your NIN is stored as a one-way hash, with the raw number encrypted only until the identity check runs',
      'Contact data: WhatsApp number, email address, and physical address',
      'Location data: The location you share, used to find workers near you and to share with your matched worker',
      'Transaction data: Payment amounts, task details, and transaction history',
      'Communication data: Messages exchanged through our WhatsApp platform or support channels',
      'Device data: IP address, browser type and device identifiers, collected when you use this website',
      'Verification data: The name and photo returned by the NIN lookup (Workers; the official record photo is shown to customers), and bank account details for payouts (Workers)',
      'Safety data: Optional emergency contact, meeting code attempts and door-check responses',
      'Media: Photos, videos and voice notes you send to describe a task or support a dispute',
    ],
  },
  {
    num: '03', title: 'WhatsApp Data Handling',
    body: 'Swiftgigs operates primarily through WhatsApp. When you interact with us via WhatsApp:',
    bullets: [
      'Your phone number and display name are shared with us by WhatsApp',
      'Messages you send are stored on our systems to fulfill and track task requests',
      'We do not have access to your WhatsApp message history outside of our conversation',
      'WhatsApp\'s own Privacy Policy also applies to your use of the app',
      'We recommend reviewing Meta\'s data practices at whatsapp.com/legal/privacy-policy',
    ],
  },
  {
    num: '04', title: 'How We Use Your Data',
    bullets: [
      'To show customers verified workers near them for requested tasks',
      'To communicate task updates, confirmations, and support messages',
      'To process payments and maintain accurate transaction records',
      'To prevent fraud, resolve disputes, and maintain platform safety',
      'To improve our services through usage analysis and feedback',
      'To send important platform updates, policy changes, or service announcements',
      'To comply with legal obligations under Nigerian law',
    ],
  },
  {
    num: '05', title: 'Data Sharing & Disclosure',
    bullets: [
      'Worker contact details are shared with the assigned Customer solely to fulfill a booked task',
      'Customer location or contact details are shared with Workers only as needed for task completion',
      'We do not sell, rent, or trade your personal data to any third party',
      'Data may be shared with trusted payment processors and technical service providers under strict confidentiality',
      'We may disclose data where required by Nigerian law, court order, or lawful regulatory request',
      'In the event of a merger or acquisition, data may transfer to the successor entity',
    ],
  },
  {
    num: '06', title: 'Data Security',
    body: 'We implement industry-standard technical and organisational measures to protect your personal data against unauthorised access, loss, or disclosure. These include encrypted data storage, access controls, and regular security reviews. However, no system is completely secure, you are responsible for safeguarding your WhatsApp account and any credentials associated with the platform.',
  },
  {
    num: '07', title: 'Data Retention',
    bullets: [
      'Account and profile data is retained for as long as your account is active',
      'Transaction records are retained for a minimum of 7 years to comply with Nigerian financial regulations',
      'Support communications and dispute records are retained for 3 years',
      'Upon account deletion, personal data is anonymised or deleted within 30 days unless retention is legally required',
      'Aggregated, non-identifiable data may be retained indefinitely for analytical purposes',
    ],
  },
  {
    num: '08', title: 'Your Rights Under the NDPR',
    body: 'Under the Nigeria Data Protection Regulation (NDPR), you have the following rights:',
    bullets: [
      'Right of Access: Request a copy of the personal data we hold about you',
      'Right to Rectification: Request correction of inaccurate or incomplete data',
      'Right to Erasure: Request deletion of your personal data where no legal basis exists for retention',
      'Right to Restriction: Request that we limit how we process your data in certain circumstances',
      'Right to Object: Object to processing of your data for direct marketing or other purposes',
      'Right to Portability: Receive your data in a structured, commonly used format',
      'To exercise any of these rights, contact us via WhatsApp or email (see Section 14)',
    ],
  },
  {
    num: '09', title: 'Cookies & Tracking Technologies',
    body: 'Our website uses cookies and similar tracking technologies to enhance user experience and analyse traffic. Types of cookies we use include:',
    bullets: [
      'Essential cookies: Required for the website to function correctly',
      'Analytics cookies: Help us understand how visitors use our site (e.g. Google Analytics)',
      'Preference cookies: Remember your settings and preferences across visits',
      'You can control or disable cookies through your browser settings at any time',
      'Disabling cookies may affect some features of our website',
    ],
  },
  {
    num: '10', title: 'Third-Party Links & Services',
    body: 'Our platform may contain links to third-party websites or services (such as payment providers). We are not responsible for the privacy practices or content of those third parties. We encourage you to read their privacy policies before sharing any personal information with them.',
  },
  {
    num: '11', title: "Children's Privacy",
    body: 'Swiftgigs is not intended for use by anyone under 18 years of age. We do not knowingly collect personal data from children. If you believe a child has provided us with personal information without parental consent, please contact us immediately and we will take steps to delete that data.',
  },
  {
    num: '12', title: 'International Data Transfers',
    body: 'Your data may be processed or stored on servers located outside Nigeria, including servers operated by international service providers (such as cloud infrastructure providers). Where such transfers occur, we ensure appropriate safeguards are in place consistent with the NDPR and applicable data protection standards.',
  },
  {
    num: '13', title: 'Changes to This Policy',
    body: 'We may update this Privacy Policy periodically to reflect changes in our practices or applicable law. When we make material changes, we will notify users through our platform or WhatsApp channel with reasonable advance notice. Your continued use of Swiftgigs following any update constitutes your acceptance of the revised policy.',
  },
  {
    num: '14', title: 'Contact & Data Requests',
    body: 'For privacy-related enquiries, data access requests, or concerns about how we handle your information, please contact us:',
    isContact: true,
  },
];

const highlights = [
  'We never sell your personal data to third parties',
  'We comply with the Nigeria Data Protection Regulation (NDPR)',
  'Your data is only shared with workers/customers to complete booked tasks',
  'You can request deletion of your account and data at any time',
  'Payments are handled through a secure escrow process',
  'You can exercise your data rights by contacting us directly',
];

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col overflow-x-clip">
      <PageNav />

      <PageHeader width="max-w-3xl" eyebrow="Privacy &amp; data" title="Privacy Policy">
        <p className="mt-5 text-sm text-foreground/50">Effective: October 2026 · Last Updated: May 2026 · Compliant with the Nigeria Data Protection Regulation (NDPR) 2019</p>
      </PageHeader>

      <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 pb-12 md:pb-20">
        <LegalSummary title="Our Commitment to You" points={highlights} />
        <LegalSections sections={sections} emailNote="Data protection enquiries" />
      </main>

      <PageFooter />
    </div>
  );
}
