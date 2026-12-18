import LegalPage from '../components/LegalPage';

const sections = [
  {
    intro: 'KC (Know Connections) is operated by TATSYA LABS PRIVATE LIMITED. This Privacy Policy explains how we collect, use, and protect your personal data when you use our website, mobile apps, and services.',
  },
  {
    heading: '1. Information We Collect',
    subsections: [
      {
        heading: '1.1 Personal Information',
        bullets: [
          'Name, email address, phone number, and billing details',
          'Company or organisation details where applicable',
        ],
      },
      {
        heading: '1.2 Usage Information',
        bullets: [
          'IP address, browser type, operating system, and other technical data',
          'Activity on the site and app — pages visited, clicks, and interactions',
        ],
      },
      {
        heading: '1.3 Payment Information',
        paragraphs: ['Payment details required for transactions via Razorpay are collected and stored by Razorpay under their own privacy policy. We do not store full payment card details on our servers.'],
      },
    ],
  },
  {
    heading: '2. How We Use Your Information',
    bullets: [
      'Provide and continually improve our services',
      'Process payments and manage subscriptions',
      'Send updates, new feature announcements, and relevant offers',
      'Meet legal and regulatory obligations',
    ],
  },
  {
    heading: '3. Sharing of Information',
    intro: 'We do not sell your personal data. We share information only in the following limited circumstances:',
    bullets: [
      'With Razorpay for payment processing',
      'With government authorities when required by applicable law',
      'With trusted service providers who help improve our services, bound by confidentiality agreements',
    ],
  },
  {
    heading: '4. Data Security',
    paragraphs: ['We use industry-standard security measures to protect your personal and payment data. Our payment processor, Razorpay, is PCI-DSS compliant. While we strive to protect your data, no method of transmission over the internet is 100% secure.'],
  },
  {
    heading: '5. Your Rights',
    bullets: [
      'Access and update your personal data at any time',
      'Request deletion of your data, subject to applicable law',
      'Opt out of marketing communications at any time',
    ],
    paragraphs: ['To exercise any of these rights, please contact us using the details in Section 9.'],
  },
  {
    heading: '6. Cookies',
    paragraphs: ['We use cookies to improve your browsing experience. You can manage or disable cookies in your browser settings; however, disabling cookies may limit some features of our platform.'],
  },
  {
    heading: '7. Third-Party Links',
    paragraphs: ['Our platform may contain links to third-party websites. We are not responsible for the privacy practices or content of those external sites and encourage you to review their policies independently.'],
  },
  {
    heading: '8. Updates to This Policy',
    paragraphs: ['We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated effective date. Continued use of our services after any changes constitutes acceptance of the updated policy.'],
  },
  {
    heading: '9. Contact Us',
    paragraphs: ['For any questions about this Privacy Policy, please reach out to us:'],
    contact: {
      email: 'info@knowconnections.com',
      phone: '+91 9742314395',
      address: '2nd Floor, S.S Towers, Plot No.160, 2nd Main Rd, East of NGEF Layout, Kasturi Nagar, Bengaluru, Karnataka 560043',
    },
  },
];

export default function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy Policy"
      subtitle="We are committed to protecting your privacy. This policy explains how we collect, use, and safeguard your personal information."
      sections={sections}
      seo={{
        title: 'Privacy Policy',
        description: 'Read the KnowConnections Privacy Policy. Learn how we collect, use, and protect your personal data when you use our digital business card and networking app.',
        canonical: '/privacy',
        keywords: 'KnowConnections privacy policy, data protection, personal data, networking app privacy',
      }}
    />
  );
}
