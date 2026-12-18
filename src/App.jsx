import { Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingDownload from './components/FloatingDownload';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import FloatingCall from './components/FloatingCall';
import Hero from './components/Hero';
import DialpadSpotlight from './components/DialpadSpotlight';
import WebKCVideo from './components/WebKCVideo';
import FeatureBento from './components/FeatureBento';
import ProductShowcase from './components/ProductShowcase';
import UseCases from './components/UseCases';
import AskAI from './components/AskAI';
import BetterThan from './components/BetterThan';
import CompareTable from './components/CompareTable';
import CardPreview from './components/CardPreview';
import FAQ from './components/FAQ';
import Download from './components/Download';
import About from './pages/About';
import Features from './pages/Features';
import Contact from './pages/Contact';
import Blogs from './pages/Blogs';
import BlogPost from './pages/BlogPost';
import UseCasesPage from './pages/UseCasesPage';
import UseCasePage from './pages/UseCasePage';
import TermsAndConditions from './pages/TermsAndConditions';
import PrivacyPolicy from './pages/PrivacyPolicy';
import CancellationRefund from './pages/CancellationRefund';
import ShippingDelivery from './pages/ShippingDelivery';
import Events from './pages/Events';
import ScrollReveal from './components/ScrollReveal';
import ScrollTree from './components/ScrollTree';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';

function Home() {
  return (
    <main>
      <Hero />
      <HowItWorks />
      <ScrollReveal delay={50}><CardPreview /></ScrollReveal>
      <Testimonials />
      <ScrollReveal><DialpadSpotlight /></ScrollReveal>
      <ScrollReveal delay={50}><WebKCVideo /></ScrollReveal>
      <ScrollReveal delay={50}><FeatureBento /></ScrollReveal>
      <ScrollReveal delay={50}><ProductShowcase /></ScrollReveal>
      <ScrollReveal delay={50}><UseCases /></ScrollReveal>
      <ScrollReveal delay={50}><AskAI /></ScrollReveal>
      <ScrollReveal delay={50}><BetterThan /></ScrollReveal>
      <ScrollReveal delay={50}><CompareTable /></ScrollReveal>
      <ScrollReveal delay={50}><FAQ /></ScrollReveal>
      <ScrollReveal delay={50}><Download /></ScrollReveal>
    </main>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <Navbar />
      <ScrollTree />
      <FloatingDownload />
      <FloatingCall />
      <FloatingWhatsApp />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/features" element={<Features />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/blogs/:slug" element={<BlogPost />} />
        <Route path="/use-cases" element={<UseCasesPage />} />
        <Route path="/use-cases/:slug" element={<UseCasePage />} />
        <Route path="/terms" element={<TermsAndConditions />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/cancellation-refund" element={<CancellationRefund />} />
        <Route path="/shipping-delivery" element={<ShippingDelivery />} />
        <Route path="/events" element={<Events />} />
      </Routes>
      <Footer />
    </HelmetProvider>
  );
}
