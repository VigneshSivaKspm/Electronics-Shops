import { useEffect, useState } from 'react';
import AOS from 'aos';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import ProductCategories from './sections/ProductCategories';
import FeaturedProducts from './sections/FeaturedProducts';
import ProductComparison from './sections/ProductComparison';
import SmartLiving from './sections/SmartLiving';
import HomeAppliances from './sections/HomeAppliances';
import Productivity from './sections/Productivity';
import Entertainment from './sections/Entertainment';
import About from './sections/About';
import DeviceFinder from './sections/DeviceFinder';
import Accessories from './sections/Accessories';
import WhyChooseUs from './sections/WhyChooseUs';
import BuyingGuides from './sections/BuyingGuides';
import CustomerSupport from './sections/CustomerSupport';
import DeviceCare from './sections/DeviceCare';
import Showroom from './sections/Showroom';
import BrandStats from './sections/BrandStats';
import Testimonials from './sections/Testimonials';
import Gallery from './sections/Gallery';
import FAQ from './sections/FAQ';
import CTA from './sections/CTA';
import Contact from './sections/Contact';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion) {
      AOS.init({
        duration: 750,
        offset: 80,
        easing: 'ease-out-cubic',
        once: true,
        disable: () =>
          window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FC] text-[#171C27]">
      <Header onSelectCategory={setSelectedCategory} />

      <main className="flex-1">
        <Hero />
        <ProductCategories
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
        <FeaturedProducts />
        <ProductComparison />
        <SmartLiving />
        <HomeAppliances />
        <Productivity />
        <Entertainment />
        <About />
        <DeviceFinder />
        <Accessories />
        <WhyChooseUs />
        <BuyingGuides />
        <CustomerSupport />
        <DeviceCare />
        <Showroom />
        <BrandStats />
        <Testimonials />
        <Gallery />
        <FAQ />
        <CTA />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
