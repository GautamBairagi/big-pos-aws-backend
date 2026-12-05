import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const HOMEPAGE_SEED_SECTIONS = [
  {
    sectionKey: 'hero',
    title: 'Home / Hero',
    content: {
      badge: 'Advancing Rwanda Through Innovation & Technology',
      companyName: 'Big Innovation Group Ltd',
      slogan: 'Smart Living Simplified',
      introText:
        'A leading Rwandan technology conglomerate transforming digital distribution, retail connectivity, and clean cooking through LPG solutions.',
      primaryCtaLabel: 'Explore Our Services',
      secondaryCtaLabel: 'Watch Company Vision',
      backgroundImage: '',
      logoAlt: 'BIG Logo',
    },
  },
  {
    sectionKey: 'about',
    title: 'About Company',
    content: {
      badge: 'Our Story',
      headingPrefix: 'About',
      headingHighlight: 'Big Innovation Group Ltd',
      paragraphs: [
        'Big Innovation Group Ltd is a Rwanda-based innovation company founded in 2023. The company was established with a vision to promote digital transformation across Africa by developing practical solutions that support digital sales, smart agriculture, clean cooking adoption, environmental protection, and efficient distribution systems.',
        'Located at KK39 Ave, Kigali, Rwanda, Big Innovation Group Ltd focuses on building technology-driven platforms that connect customers, retailers, and wholesalers through organized account management, digital wallet services, NFC card access, product ordering, inventory visibility, and transaction monitoring.',
        'Through its digital distribution platform, the company aims to improve access to products and services, strengthen supply chain visibility, support business growth for retailers and wholesalers, and create a more transparent and efficient marketplace. In addition, Big Innovation Group Ltd promotes clean cooking solutions as part of its commitment to environmental protection, reduced household pollution, and sustainable community development.',
      ],
      missionQuote:
        'The company’s mission is to use innovation and technology to solve real market challenges while contributing to Africa’s digital economy, sustainable agriculture, and cleaner energy future.',
      highlights: [
        { value: '2023', label: 'Founded' },
        { value: 'Africa', label: 'Our Vision' },
        { value: 'Digital', label: 'Transformation' },
      ],
      imageUrl: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=1200',
      imageAlt: 'Company Innovation',
      badgeNumber: '100%',
      badgeLabel: 'Rwandan',
    },
  },
  {
    sectionKey: 'analytics',
    title: 'Analytics & Public Statistics',
    content: {
      heading: 'Powerful Dashboard Analytics',
      subheading: 'Real-time insights into your business with beautiful visualizations',
      showDashboardPreview: true,
      stats: [
        { value: 547, label: 'Active Retailers', suffix: '+', prefix: '', visible: true },
        { value: 12500, label: 'Products Listed', suffix: '+', prefix: '', visible: true },
        { value: 30, label: 'Districts Covered', suffix: '', prefix: '', visible: true },
        { value: 2800000, label: 'Monthly GMV', suffix: '', prefix: 'RWF ', visible: true },
      ],
    },
  },
  {
    sectionKey: 'services',
    title: 'Services & Business Solutions',
    content: {
      heading: 'Integrated Business Solutions',
      subheading:
        'We leverage advanced technology to streamline complex business operations and drive economic growth across Rwanda.',
      items: [
        {
          id: 'svc-1',
          title: 'LPG & Clean Cooking',
          description:
            'Promoting sustainable energy through smart LPG distribution and automated gas metering for Rwandan households.',
          icon: 'fire',
          gradient: 'from-indigo-600 to-purple-600',
          link: '#services',
          order: 1,
        },
        {
          id: 'svc-2',
          title: 'Free Gas Program',
          description:
            "Loyalty-based 'Free Gas' rewards for our consistent customers, making clean energy affordable for everyone.",
          icon: 'gift',
          gradient: 'from-orange-600 to-amber-600',
          link: '#services',
          order: 2,
        },
        {
          id: 'svc-3',
          title: 'Wholesaler Management',
          description:
            'Comprehensive tools for wholesaler networks to manage retailers, bulk orders, and credit approvals.',
          icon: 'team',
          gradient: 'from-blue-600 to-indigo-600',
          link: '#services',
          order: 3,
        },
        {
          id: 'svc-4',
          title: 'Real-time Monitoring',
          description:
            'Advanced transaction monitoring and analytics to track distribution and sales across all 30 districts.',
          icon: 'chart',
          gradient: 'from-pink-600 to-rose-600',
          link: '#services',
          order: 4,
        },
        {
          id: 'svc-5',
          title: 'Digital Wallets & NFC',
          description:
            'Seamless wallet-based purchasing and tap-to-pay NFC card technology for instant, secure transactions.',
          icon: 'wallet',
          gradient: 'from-purple-600 to-pink-600',
          link: '#services',
          order: 5,
        },
        {
          id: 'svc-6',
          title: 'Enterprise Solutions',
          description:
            'Bank-grade security and decentralized data management ensuring absolute business continuity and growth.',
          icon: 'shield',
          gradient: 'from-rose-600 to-orange-600',
          link: '#services',
          order: 6,
        },
      ],
    },
  },
  {
    sectionKey: 'projects',
    title: 'Projects',
    content: {
      eyebrow: 'Our Initiatives',
      heading: 'Projects',
      subheading: 'Ongoing digital distribution, clean cooking, and smart-metering initiatives across Rwanda.',
      items: [
        {
          id: 'proj-1',
          title: 'Smart LPG Metering Rollout',
          summary: 'Kigali, Rwanda',
          description:
            'Deploying connected pay-as-you-cook LPG meters for safer, affordable clean cooking in households.',
          status: 'Active',
          date: '2026-01-01',
          image: '',
          imageAlt: 'Smart LPG Metering Rollout',
          link: '',
        },
        {
          id: 'proj-2',
          title: 'Retail & Wholesaler Digital Network',
          summary: 'Nationwide',
          description:
            'Connecting local retailers and wholesalers with real-time inventory, credit, and digital payments.',
          status: 'Active',
          date: '2026-01-01',
          image: '',
          imageAlt: 'Retail & Wholesaler Digital Network',
          link: '',
        },
        {
          id: 'proj-3',
          title: 'Gas Rewards Ecosystem',
          summary: 'Consumer Program',
          description:
            'Rewarding everyday retail purchases with free gas units redeemable directly on customer meters.',
          status: 'Active',
          date: '2026-01-01',
          image: '',
          imageAlt: 'Gas Rewards Ecosystem',
          link: '',
        },
      ],
    },
  },
  {
    sectionKey: 'partners',
    title: 'Partners',
    content: {
      eyebrow: 'Ecosystem',
      heading: 'Partners',
      subheading:
        'Collaborating with payment providers, energy suppliers, and retail networks to deliver reliable service.',
      items: [
        {
          id: 'part-1',
          name: 'Payment & Mobile Money Partners',
          category: 'Fintech & Payments',
          description:
            'Seamless wallet top-ups and checkout integrations powered by authorized Rwandan payment networks.',
          logo: '',
          logoAlt: 'Payment & Mobile Money Partners',
          website: '',
          order: 1,
        },
        {
          id: 'part-2',
          name: 'LPG Supply & Metering Partners',
          category: 'Clean Energy',
          description: 'Certified LPG distributors and smart-meter hardware partners supporting clean energy access.',
          logo: '',
          logoAlt: 'LPG Supply & Metering Partners',
          website: '',
          order: 2,
        },
        {
          id: 'part-3',
          name: 'Retail & Wholesale Merchants',
          category: 'Distribution Network',
          description: 'Local shops and wholesale distributors serving communities through the BIG digital platform.',
          logo: '',
          logoAlt: 'Retail & Wholesale Merchants',
          website: '',
          order: 3,
        },
      ],
    },
  },
  {
    sectionKey: 'contact',
    title: 'Contact & Footer',
    content: {
      companyDescription:
        'Empowering businesses and communities in Rwanda through transformative technology and sustainable innovation platforms.',
      slogan: 'Smart Living Simplified',
      address: 'KK39 Ave, Kigali, Rwanda',
      email: 'info@big.co.rw',
      phone: '+250788541239',
      openingHours: '',
      socialLinks: {
        facebook: '',
        twitter: '',
        linkedin: '',
        instagram: '',
      },
      copyright: 'Big Innovation Group Ltd. All rights reserved.',
      privacyPolicyUrl: '/privacy-policy',
      termsOfServiceUrl: '/terms-of-service',
      quickLinks: [
        { label: 'Home', href: '#home' },
        { label: 'About Us', href: '#about' },
        { label: 'Services', href: '#services' },
        { label: 'News & Insights', href: '#news' },
        { label: 'Projects', href: '#projects' },
        { label: 'Partners', href: '#partners' },
        { label: 'Portal Access', href: '#portals' },
      ],
    },
  },
];

async function main() {
  console.log('Seeding website homepage sections (non-destructive)...');
  for (const sec of HOMEPAGE_SEED_SECTIONS) {
    const existing = await prisma.siteContentSection.findUnique({
      where: { sectionKey: sec.sectionKey },
    });
    if (existing) {
      console.log(`- Skipping "${sec.sectionKey}" (already exists in DB)`);
      continue;
    }
    await prisma.siteContentSection.create({
      data: {
        sectionKey: sec.sectionKey,
        title: sec.title,
        contentJson: JSON.stringify(sec.content),
        status: 'published',
        updatedByName: 'Initial Seed Migration',
      },
    });
    console.log(`+ Seeded "${sec.sectionKey}"`);
  }
  console.log('Done.');
}

main()
  .catch((err) => {
    console.error('Seed failed:', err);
    throw err;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
