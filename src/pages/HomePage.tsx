import React, { useEffect } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import HeroBanner from '../components/home/HeroBanner';
import Categories from '../components/home/Categories';
import FeaturedProducts from '../components/home/FeaturedProducts';
import StatsSection from '../components/home/StatsSection';
import Testimonials from '../components/home/Testimonials';
import PromotionSection from '../components/home/PromotionSection';

const HomePage: React.FC = () => {
  // Remonter en haut de la page lors du chargement initial
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        <HeroBanner />
        <Categories />
        <FeaturedProducts />
        <StatsSection />
        <PromotionSection />
        <Testimonials />
      </main>
      
      <Footer />
    </div>
  );
};

export default HomePage;
