import Hero from './components/Hero';
import Features from './components/Features';
import WhyChoose from './components/WhyChoose';
import AppShowcase from './components/AppShowcase';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <Features />
      <WhyChoose />
      <AppShowcase />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;
