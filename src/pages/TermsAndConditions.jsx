import LegalPage from '../components/LegalPage';

const sections = [
  {
    intro: 'These Terms and Conditions govern your use of the KC (Know Connections) website, mobile apps and services operated by VRUDDHIMAN CONSULTANTS INDIA PRIVATE LIMITED. By accessing or using our services, you agree to be bound by these Terms.',
  },
  {
    heading: '1. Use of Services',
    subsections: [
      { heading: 'Eligibility', paragraphs: ['You must be at least 18 years of age to use our services.'] },
      { heading: 'Account Responsibilities', paragraphs: ['You are responsible for maintaining the confidentiality of your account credentials and for all activity that occurs under your account.'] },
      { heading: 'Prohibited Activities', paragraphs: ['You may not use the services for any unlawful purpose, to infringe on the rights of others, or in any way that could damage, disable or impair the platform.'] },
    ],
  },
  {
    heading: '2. Payment Terms',
    subsections: [
      { heading: 'Pricing and Payment', paragraphs: ['Payments are processed through Razorpay or other authorised payment gateways. By completing a purchase you agree to the applicable pricing displayed at checkout.'] },
      { heading: 'Refund Policy', paragraphs: ['Refunds are governed by our separate Cancellation & Refund Policy. Please review that policy before making a purchase.'] },
      { heading: 'Taxes', paragraphs: ['Prices are exclusive of applicable taxes unless stated otherwise. Users are responsible for any taxes applicable in their jurisdiction.'] },
    ],
  },
  {
    heading: '3. Intellectual Property',
    paragraphs: ['All content, trademarks, logos, and other intellectual property on the platform are owned by VRUDDHIMAN CONSULTANTS INDIA PRIVATE LIMITED. You may not reproduce, distribute, or create derivative works without prior written permission.'],
  },
  {
    heading: '4. Privacy',
    paragraphs: ['Your use of the platform is also governed by our Privacy Policy, which is incorporated into these Terms by reference. Please review our Privacy Policy to understand our practices.'],
  },
  {
    heading: '5. Limitation of Liability',
    paragraphs: ['To the maximum extent permitted by law, KnowConnections and its affiliates shall not be liable for any indirect, incidental, special, consequential or punitive damages arising out of or in connection with your use of the services.'],
  },
  {
    heading: '6. Indemnification',
    paragraphs: ['You agree to indemnify and hold harmless KnowConnections, its officers, directors, employees, and agents from any claims, damages, losses, and expenses (including reasonable legal fees) arising out of your use of the services or violation of these Terms.'],
  },
  {
    heading: '7. Termination',
    paragraphs: ['We reserve the right to terminate or suspend your access to the services at any time, without prior notice, for any reason including breach of these Terms.'],
  },
  {
    heading: '8. Governing Law',
    paragraphs: ['These Terms shall be governed by and construed in accordance with the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts of Bengaluru, Karnataka.'],
  },
  {
    heading: '9. Contact Us',
    paragraphs: ['For any questions about these Terms, please contact us:'],
    contact: {
      email: 'info@knowconnections.com',
      phone: '+91 9742314395',
      address: '2nd Floor, S.S Towers, Plot No.160, 2nd Main Rd, East of NGEF Layout, Kasturi Nagar, Bengaluru, Karnataka 560043',
    },
  },
];

export default function TermsAndConditions() {
  return (
    <LegalPage
      title="Terms & Conditions"
      subtitle="Please read these terms carefully before using our services. By accessing KnowConnections, you agree to be bound by these terms."
      sections={sections}
      seo={{
        title: 'Terms & Conditions',
        description: 'Read the KnowConnections Terms and Conditions. Understand your rights and responsibilities when using our digital business card and AI networking platform.',
        canonical: '/terms',
        keywords: 'KnowConnections terms and conditions, terms of service, networking app terms',
      }}
    />
  );
}
