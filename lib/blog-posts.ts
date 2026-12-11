export type BlogPost = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: { src: string; alt: string };
};

const photo = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=75`;

/* Newest first; the first entry is featured on the blog index. */
export const blogPosts: BlogPost[] = [
  {
    slug: 'making-help-accessible-in-nigeria',
    category: 'Company',
    title: 'How Swiftgigs Is Making Everyday Help More Accessible in Nigeria',
    excerpt: 'Finding someone you can trust to help you in Nigeria has always been hard, whether it is a small job or a repair shop. We built Swiftgigs to fix that, on WhatsApp.',
    date: 'May 4, 2026',
    readTime: '3 min read',
    image: { src: photo('photo-1521791136064-7986c2920216'), alt: 'Two people sealing an agreement with a handshake' },
  },
  {
    slug: 'tasks-to-delegate',
    category: 'Productivity',
    title: '5 Everyday Tasks You Should Stop Doing Yourself',
    excerpt: 'Your time is worth a lot. Here are five jobs you can hand to someone else, how to find small jobs and quick repairs near you, and why it saves you money.',
    date: 'May 4, 2026',
    readTime: '4 min read',
    image: { src: photo('photo-1454165804606-c3d57bc86b40'), alt: 'Planning the week with notes and a laptop on a desk' },
  },
  {
    slug: 'getting-started-with-swiftgigs',
    category: 'Guide',
    title: 'Your First Swiftgigs Experience: What to Expect',
    excerpt: 'Need a repair or looking for work? Here is exactly what happens, step by step, from your first WhatsApp message until the job is done.',
    date: 'May 4, 2026',
    readTime: '2 min read',
    image: { src: photo('photo-1511707171634-5f897ff02aa9'), alt: 'A hand holding a smartphone' },
  },
];
