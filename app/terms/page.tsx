import type { Metadata } from 'next';
import { PageNav, PageFooter } from '@/components/page-nav';
import { PageHeader } from '@/components/page-header';
import { LegalSummary, LegalSections, type LegalSectionData } from '@/components/legal';

export const metadata: Metadata = {
  title: 'Terms & Conditions | Swiftgigs',
  description:
    'Swiftgigs\' Terms & Conditions, governing the relationship between customers, workers, and the platform. Updated May 2026.',
  openGraph: {
    title: 'Terms & Conditions | Swiftgigs',
    description: 'Read our Terms & Conditions for using the Swiftgigs platform.',
    type: 'website',
    url: 'https://useswiftgigs.com/terms',
  },
  alternates: { canonical: 'https://useswiftgigs.com/terms' },
  robots: { index: true, follow: false },
};


const sections: LegalSectionData[] = [
  {
    num: '01', title: 'Acceptance of Terms',
    body: 'By accessing or using Swiftgigs, whether through WhatsApp, this website, or any affiliated platform, you confirm that you have read, understood, and agree to be bound by these Terms & Conditions and our Privacy Policy. If you do not accept these terms, you may not use our services. These terms apply to all users of the platform including customers and workers.',
  },
  {
    num: '02', title: 'Platform Description',
    body: 'Swiftgigs is an on-demand task marketplace that connects customers ("Clients") with independent service providers ("Workers") for the completion of everyday tasks including errands, home cleaning, deliveries, beauty services, moving assistance, and personal help. Swiftgigs acts solely as a technology intermediary. We do not employ workers directly and we do not perform the services offered by workers on our platform.',
  },
  {
    num: '03', title: 'Eligibility',
    bullets: [
      'You must be at least 18 years of age to use Swiftgigs',
      'You must provide accurate and truthful registration information',
      'You must be legally capable of entering into binding agreements',
      'Swiftgigs reserves the right to decline service to any person at its discretion',
      'Corporate entities may use the platform with proper authorization from a designated representative',
    ],
  },
  {
    num: '04', title: 'Customer Responsibilities',
    body: 'As a Customer using Swiftgigs, you agree to:',
    bullets: [
      'Provide accurate, complete, and detailed task descriptions before booking',
      'Ensure safe and accessible working conditions for assigned workers',
      'Make the full agreed-upon payment before or immediately upon task completion',
      'Treat workers with dignity, respect, and professionalism at all times',
      'Not request illegal, harmful, or unethical services from workers',
      'Provide all necessary materials, access, or equipment required for task completion',
    ],
  },
  {
    num: '05', title: 'Worker Responsibilities',
    body: 'As a Worker on Swiftgigs, you agree to:',
    bullets: [
      'Complete accepted tasks professionally, punctually, and to a high standard',
      'Provide honest and accurate information about your skills, qualifications, and experience',
      'Treat all customers with professionalism and respect at all times',
      'Arrive at job locations on time with any required tools, equipment, or materials',
      'Not engage in any fraudulent, deceptive, abusive, or harmful conduct',
      'Maintain strict confidentiality regarding customer information, premises, and activities',
    ],
  },
  {
    num: '06', title: 'Payments, Fees & Escrow',
    bullets: [
      'Payment terms and amounts are agreed between the Customer and Worker before a task begins',
      'Swiftgigs may hold customer funds in escrow until task completion is confirmed',
      'Swiftgigs deducts a platform commission of 10% from worker payouts, capped at ₦10,000 per job. The same commission applies to refunds, so a refund is not the full escrowed amount',
      'Workers receive payment after the customer confirms the job, or automatically after 3 hours if the customer does not respond',
      'Swiftgigs reserves the right to adjust its fee structure with advance notice to users',
      'Disputed payments will be held in escrow until a customer care agent decides to release the payment, return it, or split it',
    ],
  },
  {
    num: '07', title: 'Cancellation & Refund Policy',
    bullets: [
      'Either party may cancel a booked task before it formally commences',
      'An active job can be cancelled from the job menu in WhatsApp',
      'Workers who cancel without valid cause may have their account flagged or temporarily suspended',
      'Approved refunds are returned to the original payment method, less the platform commission described above',
      'Swiftgigs determines refund eligibility at its reasonable discretion based on available evidence',
    ],
  },
  {
    num: '08', title: 'Prohibited Conduct',
    body: 'The following activities are strictly prohibited on the Swiftgigs platform:',
    bullets: [
      'Providing false, misleading, or fraudulent information during registration or task booking',
      'Using the platform to engage in, facilitate, or promote illegal activities',
      'Harassing, threatening, or behaving inappropriately toward any user of the platform',
      'Circumventing the platform to arrange payments or future work directly outside Swiftgigs',
      'Creating multiple accounts to exploit promotions, circumvent bans, or manipulate ratings',
      'Uploading, sharing, or requesting harmful, offensive, or inappropriate content or services',
    ],
  },
  {
    num: '09', title: 'Intellectual Property',
    body: 'All content on the Swiftgigs platform, including but not limited to logos, brand assets, website content, software, and trade names, is owned by or licensed to Swiftgigs and is protected under Nigerian and applicable international intellectual property laws. You may not reproduce, distribute, modify, or create derivative works from our content without express prior written permission from Swiftgigs.',
  },
  {
    num: '10', title: 'Disclaimers & Limitation of Liability',
    body: 'Swiftgigs provides its platform strictly on an "as is" and "as available" basis. We make no warranties, express or implied, regarding the quality, safety, timeliness, or fitness for purpose of services performed by workers. To the maximum extent permitted by Nigerian law, Swiftgigs shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the platform. Our total liability for any claim shall not exceed the amount you paid for the specific transaction giving rise to the claim.',
  },
  {
    num: '11', title: 'Indemnification',
    body: 'You agree to indemnify, defend, and hold harmless Swiftgigs, its directors, officers, employees, agents, and partners from and against any claims, liabilities, damages, losses, costs, or expenses (including reasonable legal fees) arising from: (i) your use of the platform; (ii) your violation of these Terms; (iii) your infringement of any third-party rights; or (iv) any dispute between you and another user of the platform.',
  },
  {
    num: '12', title: 'Dispute Resolution',
    bullets: [
      'We strongly encourage both parties to attempt informal resolution before escalating any dispute',
      'Disputes must be reported to Swiftgigs support within 48 hours of the relevant incident',
      'Swiftgigs will review evidence from both parties and provide a recommendation within 5 business days',
      'Unresolved disputes may be submitted to formal mediation in Lagos, Nigeria',
      'Swiftgigs\'s final administrative decision on platform-related matters is binding on all parties',
    ],
  },
  {
    num: '13', title: 'Governing Law',
    body: 'These Terms & Conditions shall be governed by and construed in accordance with the laws of the Federal Republic of Nigeria. Any legal proceedings arising from or related to these Terms shall be instituted exclusively in the courts of Lagos State, Nigeria, and both parties irrevocably submit to the personal jurisdiction of those courts.',
  },
  {
    num: '14', title: 'Changes to Terms',
    body: 'Swiftgigs reserves the right to update or modify these Terms at any time. Material changes will be communicated to users via our platform, website, or WhatsApp channel with reasonable advance notice. Your continued use of Swiftgigs after any modification takes effect constitutes your acceptance of the updated terms. We recommend reviewing these Terms periodically.',
  },
  {
    num: '15', title: 'Contact & Support',
    body: 'For questions, concerns, or clarifications about these Terms, please reach out through any of the following channels:',
    isContact: true,
  },
];

const tldr = [
  'Swiftgigs connects customers with independent workers for on-demand tasks',
  'Workers are independent contractors, not Swiftgigs employees',
  'You must be 18 or older to use the platform',
  'Payments are secured through our escrow system',
  'Accounts can be suspended for fraud, misconduct, or abuse',
  'These terms are governed by the laws of the Federal Republic of Nigeria',
];

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col overflow-x-clip">
      <PageNav />

      <PageHeader width="max-w-3xl" eyebrow="Legal document" title="Terms &amp; Conditions">
        <p className="mt-5 text-sm text-foreground/50">Effective: October 2026 · Last Updated: May 2026 · Version 2.0</p>
      </PageHeader>

      <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 pb-12 md:pb-20">
        <LegalSummary title="Quick Summary" points={tldr} />
        <LegalSections sections={sections} emailNote="For legal enquiries" />
      </main>

      <PageFooter />
    </div>
  );
}
