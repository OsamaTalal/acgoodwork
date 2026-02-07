
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Gallery from './components/Gallery';
import WhyUs from './components/WhyUs';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import { BUSINESS_NAME_SHORT, PHONE_NUMBER, WHATSAPP_LINK, WHATSAPP_NUMBER, PHONE_LINK, BUSINESS_NAME_FULL } from './constants';

const App: React.FC = () => {
  return (
    <div className="bg-white text-gray-800">
      <Header businessName={BUSINESS_NAME_SHORT} phone={PHONE_NUMBER} phoneLink={PHONE_LINK} />
      <main>
        <Hero phoneLink={PHONE_LINK} />
        <Services />
        <Gallery />
        <WhyUs />
        <Contact phone={PHONE_NUMBER} phoneLink={PHONE_LINK} whatsappLink={WHATSAPP_LINK} />
      </main>
      <Footer businessName={BUSINESS_NAME_FULL} />
      <WhatsAppFloat whatsappLink={WHATSAPP_LINK} />
    </div>
  );
};

export default App;
