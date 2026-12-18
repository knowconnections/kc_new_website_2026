import { Helmet } from 'react-helmet-async';

const BASE_URL = 'https://knowconnections.com';
const DEFAULT_IMAGE = `${BASE_URL}/logo.webp`;

export default function SEO({ title, description, canonical, image, type = 'website', keywords }) {
  const fullTitle = title
    ? `${title} | KnowConnections`
    : 'KnowConnections — Digital Business Card & Professional Networking App';
  const fullCanonical = canonical ? `${BASE_URL}${canonical}` : BASE_URL;
  const ogImage = image || DEFAULT_IMAGE;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={fullCanonical} />

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="KnowConnections" />
      <meta property="og:title" content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:image" content={ogImage} />
      <meta property="og:url" content={fullCanonical} />
      <meta property="og:locale" content="en_IN" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@knowconnections" />
      <meta name="twitter:title" content={fullTitle} />
      {description && <meta name="twitter:description" content={description} />}
      <meta name="twitter:image" content={ogImage} />
    </Helmet>
  );
}
