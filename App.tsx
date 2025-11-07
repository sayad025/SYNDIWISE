import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';

import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import AboutPage from './components/AboutPage';
import ServicesPage from './components/ServicesPage';
import PropertiesPage from './components/PropertiesPage';
import QuotePage from './components/QuotePage';
import ContactPage from './components/ContactPage';
import WhatsAppButton from './components/WhatsAppButton';
import BookingPage from './components/BookingPage';
import ConfirmationPage from './components/ConfirmationPage';
import SyndiwiseAppPage from './components/SyndoriaAppPage';
import SearchPage from './components/SearchPage';
import PropertyDetailsPage from './components/PropertyDetailsPage';

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <HashRouter>
        <div className="bg-white text-brand-dark font-inter">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/properties" element={<PropertiesPage />} />
              <Route path="/properties/:propertyId" element={<PropertyDetailsPage />} />
              <Route path="/app" element={<SyndiwiseAppPage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/quote" element={<QuotePage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/booking/:propertyId" element={<BookingPage />} />
              <Route path="/confirmation" element={<ConfirmationPage />} />
            </Routes>
          </main>
          <Footer />
          <WhatsAppButton />
        </div>
      </HashRouter>
    </LanguageProvider>
  );
};

export default App;