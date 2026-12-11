import type { Metadata } from 'next';
import { PageNav, PageFooter } from '@/components/page-nav';
import { PageHeader } from '@/components/page-header';
import { LegalSection, BulletList, ContactLinks } from '@/components/legal';

export const metadata: Metadata = {
  title: 'Data Deletion Instructions | Swiftgigs',
  description:
    'How to request deletion of your Swiftgigs account and personal data, including data received through Facebook, Instagram, or WhatsApp.',
  openGraph: {
    title: 'Data Deletion Instructions | Swiftgigs',
    description: 'Request deletion of your Swiftgigs account and personal data.',
    type: 'website',
    url: 'https://useswiftgigs.com/data-deletion',
  },
  alternates: { canonical: 'https://useswiftgigs.com/data-deletion' },
  robots: { index: true, follow: false },
};

const steps = [
  {
    title: 'Send a deletion request',
    body: 'Email customercare@useswiftgigs.com with the subject "Data Deletion Request", or message us on WhatsApp. Include the phone number or email address linked to your Swiftgigs account so we can find your records.',
  },
  {
    title: 'Verify your identity',
    body: 'To protect your account, we may ask you to confirm ownership, for example by replying from the registered email address or WhatsApp number.',
  },
  {
    title: 'We process your request',
    body: 'Once verified, we delete or anonymise your personal data within 30 days, and confirm by email or WhatsApp when it is complete.',
  },
];

const deleted = [
  'Profile and identity data (name, phone number, profile photo)',
  'Contact details (WhatsApp number, email, address)',
  'Location data used for worker matching',
  'Messages exchanged with Swiftgigs on WhatsApp and support channels',
  'Any information received from Facebook, Instagram, or Meta login or messaging integrations',
  'Verification documents submitted by Workers',
];

const retained = [
  'Transaction records, retained for up to 7 years to meet Nigerian financial regulations',
  'Dispute and support records where required by law, retained for up to 3 years',
  'Anonymised, non-identifiable data used for analytics',
];

export default function DataDeletionPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col overflow-x-clip">
      <PageNav />

      <PageHeader
        width="max-w-3xl"
        eyebrow="Privacy &amp; data"
        title="Data Deletion Instructions"
        intro="You can ask us to delete your Swiftgigs account and the personal data we hold about you at any time. This applies to data we received directly from you and through Facebook, Instagram, or WhatsApp."
      />

      <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 pb-12 md:pb-20 border-t border-border">
        <LegalSection title="How to Request Deletion">
          <ol className="space-y-5">
            {steps.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span className="font-display font-bold text-primary tabular-nums">{i + 1}</span>
                <div>
                  <p className="font-semibold text-foreground">{step.title}</p>
                  <p className="text-[15px]">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </LegalSection>

        <LegalSection title="Where to Send Your Request">
          <ContactLinks
            email={{ address: 'customercare@useswiftgigs.com', href: 'mailto:customercare@useswiftgigs.com?subject=Data%20Deletion%20Request' }}
            emailNote="Subject: Data Deletion Request"
          />
        </LegalSection>

        <LegalSection title="What We Delete">
          <BulletList items={deleted} />
        </LegalSection>

        <LegalSection title="What We May Retain">
          <p>Some data cannot be deleted immediately because the law requires us to keep it:</p>
          <BulletList items={retained} />
        </LegalSection>

        <LegalSection title="Timeline">
          <p>
            We complete verified deletion requests within 30 days. Deletion is permanent and cannot be undone, and you will need to sign up again to use Swiftgigs afterwards.
          </p>
        </LegalSection>

        <LegalSection title="Facebook, Instagram &amp; WhatsApp Users">
          <p>
            If you connected to Swiftgigs through a Meta product, you can also remove Swiftgigs from your Facebook account under Settings → Apps and Websites. Removing the app stops further data sharing with us, but to have the data we already hold erased, send a deletion request using the steps above. See our{' '}
            <a href="/privacy" className="text-primary font-medium hover:underline">Privacy Policy</a>{' '}
            for more on how we handle your data.
          </p>
        </LegalSection>
      </main>

      <PageFooter />
    </div>
  );
}
