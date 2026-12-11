import type { Metadata } from 'next';
import { WaitlistClient } from '@/components/waitlist-client';

export const metadata: Metadata = {
  title: 'Worker Waitlist | Earn With Your Skills on Swiftgigs',
  description:
    'We are opening for workers across Nigeria soon. Join the waitlist with your email or WhatsApp number and be first to earn from jobs near you, with safe payment.',
  openGraph: {
    title: 'Swiftgigs Worker Waitlist',
    description:
      'Be first in line to earn from jobs near you, on WhatsApp.',
    type: 'website',
    url: 'https://useswiftgigs.com/waitlist',
  },
  twitter: {
    title: 'Swiftgigs Worker Waitlist',
    description: 'Be first in line to earn with your skills on Swiftgigs.',
  },
  alternates: { canonical: 'https://useswiftgigs.com/waitlist' },
};

export default function WaitlistPage() {
  return <WaitlistClient />;
}
