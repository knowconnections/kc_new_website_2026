import LegalPage from '../components/LegalPage';

const sections = [
  {
    intro: 'KC (Know Connections) aims to provide a smooth and transparent experience for all users. This policy sets out the conditions under which cancellations and refunds can be processed. By using our services, you agree to this policy.',
    contact: {
      email: 'info@knowconnections.com',
      phone: '+91 9742314395',
    },
  },
  {
    heading: '1. Cancellation Policy',
    subsections: [
      {
        heading: '1.1 Subscription Cancellations',
        paragraphs: ['You may cancel your subscription at any time from your account settings. The cancellation will take effect at the end of the current billing cycle, and you will retain access to the service until that date.'],
      },
      {
        heading: '1.2 Enterprise Plans',
        paragraphs: ['Cancellation of an Enterprise plan requires a minimum of 30 days\' prior written notice to our support team.'],
      },
      {
        heading: '1.3 Trial Periods',
        paragraphs: ['If you are on a free trial, you may cancel at any time during the trial period to avoid being charged at the end of the trial.'],
      },
      {
        heading: '1.4 Improper Use or Breach of Terms',
        paragraphs: ['KnowConnections reserves the right to suspend or cancel a subscription without prior notice in the event of a violation of our Terms & Conditions or policies.'],
      },
    ],
  },
  {
    heading: '2. Refund Policy',
    subsections: [
      {
        heading: '2.1 Refund Eligibility',
        bullets: [
          'Billing errors that resulted in an incorrect charge being applied to your account',
          'Technical issues on our end that prevent you from accessing the service',
        ],
      },
      {
        heading: '2.2 Non-Refundable Cases',
        bullets: [
          'Cancellations made after the billing cycle has already started',
          'Partial use of a monthly or annual subscription',
          'Enterprise plans, which are governed by the terms of your specific agreement',
        ],
      },
      {
        heading: '2.3 Refund Process',
        paragraphs: [
          'To request a refund, please email us at info@knowconnections.com with your account details and the reason for your request.',
          'All refund requests are reviewed within 7 business days. Approved refunds are processed within 14 business days and credited to the original payment method.',
        ],
      },
    ],
  },
  {
    heading: '3. Payment Disputes',
    paragraphs: ['If you believe you have been charged incorrectly or wish to dispute a payment, please contact our support team immediately at info@knowconnections.com or call +91 9742314395. We will investigate and resolve disputes as quickly as possible.'],
  },
  {
    heading: '4. Changes to This Policy',
    paragraphs: ['KnowConnections may update this Cancellation & Refund Policy at any time. Changes will be posted on this page. Continued use of our services after any update constitutes acceptance of the revised policy.'],
  },
  {
    heading: '5. Contact Us',
    paragraphs: ['For any questions about cancellations or refunds, please reach out through any of these channels:'],
    contact: {
      email: 'info@knowconnections.com',
      phone: '+91 9742314395',
      address: '2nd Floor, S.S Towers, Plot No.160, 2nd Main Rd, East of NGEF Layout, Kasturi Nagar, Bengaluru, Karnataka 560043',
    },
  },
];

export default function CancellationRefund() {
  return (
    <LegalPage
      title="Cancellation & Refund Policy"
      subtitle="We want you to be happy with KnowConnections. Here's everything you need to know about cancellations and refunds."
      sections={sections}
      seo={{
        title: 'Cancellation & Refund Policy',
        description: 'KnowConnections Cancellation and Refund Policy. Learn about our refund process, eligibility conditions, and how to request a cancellation.',
        canonical: '/cancellation-refund',
        keywords: 'KnowConnections refund policy, cancellation policy, subscription refund',
      }}
    />
  );
}
