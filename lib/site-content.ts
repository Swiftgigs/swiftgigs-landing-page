// Shared copy used both for on-page rendering and for structured data (JSON-LD),
// so the FAQ/How-it-works text an answer engine indexes always matches what's on screen.

export const howItWorksSteps = [
  {
    title: 'Send Us a WhatsApp Message',
    desc: 'Tell us what you need. It can be an errand, a cleaner or a small repair.',
  },
  {
    title: 'Choose a Worker',
    desc: 'See workers near you who we have checked. Pick one and agree the price in the chat.',
  },
  {
    title: 'It Gets Done',
    desc: 'We keep your money safe until you say the job is done.',
  },
];

export type Faq = {
  q: string;
  a: string;
  /** Optional related article — rendered as a link in the FAQ accordion. */
  link?: { href: string; label: string };
};

export const faqs: Faq[] = [
  {
    q: 'What is Swiftgigs?',
    a: 'Swiftgigs helps people in Nigeria find trusted workers near them, all on WhatsApp. The workers can clean, run errands, deliver, repair, do hair and beauty, wash clothes and more. You do not need to download an app.',
    link: { href: '/blog/making-help-accessible-in-nigeria', label: 'Read our story' },
  },
  {
    q: 'How does Swiftgigs work?',
    a: 'You send a WhatsApp message to tell us what you need. We show you workers near you. You choose one, agree the price in the chat, and pay through Swiftgigs. We keep the money safe until the job is done.',
    link: { href: '/blog/getting-started-with-swiftgigs', label: 'Read the step-by-step guide' },
  },
  {
    q: 'Do I need to download an app to use Swiftgigs?',
    a: 'No. Swiftgigs works on WhatsApp, the app you already use every day. There is nothing new to install.',
  },
  {
    q: 'Is Swiftgigs safe to use?',
    a: 'Yes. We built safety into every step. We check each worker’s NIN and make sure it matches the name on their bank account. Customers also check their NIN on their first job. Phone numbers are shared only after you have paid. A meeting code helps you confirm the right person has come to your door. We keep your money safe until you say the job is done. No one can remove all risk, so please always use these checks.',
  },
  {
    q: 'Which cities does Swiftgigs operate in?',
    a: 'Swiftgigs works anywhere in Nigeria where workers have joined. We look for workers within 50 km of you first. If there is nobody close, we look farther.',
  },
  {
    q: 'What services can I request on Swiftgigs?',
    a: 'There are 15 kinds of jobs. They include errands, cleaning, home repairs, fixing machines and gadgets, food orders, hair and beauty, laundry, moving and delivery, light and water, cars, tech and events.',
    link: { href: '/blog/tasks-to-delegate', label: 'See 5 tasks worth delegating' },
  },
  {
    q: 'How much does Swiftgigs cost?',
    a: 'There is no fixed price. You and the worker agree on the price in the chat before the job starts. Swiftgigs takes 10% of what the worker earns, and never more than ₦10,000.',
  },
  {
    q: 'How do I become a Swiftgigs worker?',
    a: 'Join the worker waitlist on this website. When we open for workers, you sign up on WhatsApp with your name, where you live, the work you do and your bank account. We check your NIN before your first job.',
  },
];
