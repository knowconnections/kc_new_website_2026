import LegalPage from '../components/LegalPage';

const sections = [
  {
    intro: 'KnowConnections primarily provides digital products and services that require no physical shipping. This policy applies to any physical items — such as promotional merchandise — that may be offered through the platform.',
    contact: {
      email: 'info@knowconnections.com',
      phone: '+91 9742314395',
    },
  },
  {
    heading: '1. Scope of Policy',
    bullets: [
      'Covers physical items purchased through the platform',
      'Covers promotional merchandise offered through campaigns or rewards',
      'Core digital services and subscriptions are delivered online and are not subject to shipping',
    ],
  },
  {
    heading: '2. Shipping Process',
    subsections: [
      {
        heading: '2.1 Order Processing Time',
        paragraphs: ['Orders are processed within 1–3 business days of purchase. A confirmation email is sent once the order has been dispatched.'],
      },
      {
        heading: '2.2 Delivery Time',
        paragraphs: [
          'Delivery times vary by location and method of delivery.',
          'Domestic orders: approximately 5–10 business days.',
          'International orders: approximately 10–15 business days.',
        ],
      },
      {
        heading: '2.3 Delays',
        paragraphs: ['Delays may occur due to weather conditions, customs clearance, or courier issues. We will notify you promptly if your order is affected.'],
      },
    ],
  },
  {
    heading: '3. Shipping Charges',
    subsections: [
      {
        heading: '3.1 Domestic Shipping',
        paragraphs: ['Shipping fees are calculated based on order weight and destination, and are displayed at checkout before you confirm your purchase.'],
      },
      {
        heading: '3.2 International Shipping',
        paragraphs: ['Shipping fees for international orders depend on the destination country and are displayed at checkout. Any applicable customs duties or import taxes are the responsibility of the customer.'],
      },
    ],
  },
  {
    heading: '4. Delivery Address',
    paragraphs: ['Please ensure that your delivery address is accurate and complete at the time of checkout. KnowConnections is not liable for delays or failed deliveries caused by an incorrect or incomplete address.'],
  },
  {
    heading: '5. Tracking Your Order',
    paragraphs: ['Once your order has been dispatched, a tracking number will be sent to your registered email address. You can use this number to track the status of your delivery through the courier\'s website.'],
  },
  {
    heading: '6. Returns and Refunds',
    paragraphs: ['For information on returning physical goods and the applicable refund process, please refer to our Cancellation & Refund Policy.'],
  },
  {
    heading: '7. Changes to This Policy',
    paragraphs: ['KnowConnections may update this Shipping & Delivery Policy at any time. Changes will be posted on this page. Continued use of our services after any update constitutes acceptance of the revised policy.'],
  },
  {
    heading: '8. Contact Us',
    paragraphs: ['For any questions about shipping or delivery, please contact us:'],
    contact: {
      email: 'info@knowconnections.com',
      phone: '+91 9742314395',
      address: '2nd Floor, S.S Towers, Plot No.160, 2nd Main Rd, East of NGEF Layout, Kasturi Nagar, Bengaluru, Karnataka 560043',
    },
  },
];

export default function ShippingDelivery() {
  return (
    <LegalPage
      title="Shipping & Delivery Policy"
      subtitle="KnowConnections is a digital-first platform. This policy covers shipping for any physical items we may offer."
      sections={sections}
      seo={{
        title: 'Shipping & Delivery Policy',
        description: 'KnowConnections Shipping and Delivery Policy. As a digital platform, most services are instant. Read about delivery timelines for any physical items.',
        canonical: '/shipping-delivery',
        keywords: 'KnowConnections shipping policy, delivery policy, digital product delivery',
      }}
    />
  );
}
