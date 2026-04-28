import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import EcommerceStores from '../components/EcommerceStores';
import TrainingAcademy from '../components/TrainingAcademy';
import TelegramChannel from '../components/TelegramChannel';
import Testimonials from '../components/Testimonials';
import CallToAction from '../components/CallToAction';

const HomePage = () => {
  return (
    <div>
      <Hero />
      <About />
      <Services />
      <EcommerceStores />
      <TrainingAcademy />
      <TelegramChannel />
      <Testimonials />
      <CallToAction />
    </div>
  );
};

export default HomePage;