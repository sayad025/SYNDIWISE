
import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslations } from '../hooks/useTranslations';
import { SERVICES, TESTIMONIALS } from '../constants';
import { useLanguage } from '../context/LanguageContext';
import { Testimonial } from '../types';

const HomePage: React.FC = () => {
  const t = useTranslations();
  const { language } = useLanguage();

  const ServiceCard: React.FC<{ service: typeof SERVICES[0] }> = ({ service }) => {
    const Icon = service.icon;
    return (
      <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 transform group text-center">
        <div className="mx-auto bg-brand-pink/10 text-brand-pink w-20 h-20 rounded-full flex items-center justify-center mb-4 transform group-hover:scale-110 transition-transform duration-300">
          <Icon className="w-10 h-10" />
        </div>
        <h3 className="text-xl font-bold text-brand-dark mb-2">{t(`service_${service.id}_title`)}</h3>
        <p className="text-brand-gray">{t(`service_${service.id}_desc`)}</p>
      </div>
    );
  };

  const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => (
    <div className="bg-white border border-brand-border p-8 rounded-2xl shadow-sm transform hover:scale-105 hover:shadow-lg transition-transform duration-300">
      <p className="italic mb-4 text-brand-gray">"{testimonial.quote[language]}"</p>
      <div className="flex items-center">
        <img src={testimonial.image} alt={testimonial.name} className="w-14 h-14 rounded-full border-2 border-brand-light-gray" />
        <div className="ms-4">
          <p className="font-bold text-brand-dark">{testimonial.name}</p>
          <p className="text-sm text-brand-gray">{testimonial.location}</p>
        </div>
      </div>
    </div>
  );
  
  return (
    <div>
      {/* Hero Section */}
      <section 
        className="h-screen bg-cover bg-center flex items-center justify-center text-white" 
        style={{ backgroundImage: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(https://picsum.photos/seed/tetouan/1920/1080)' }}
      >
        <div className="text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 font-inter leading-tight">{t('hero_slogan')}</h1>
          <p className="text-lg md:text-xl mb-8">🇲🇦 {t('hero_slogan').split('–')[1]}</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <NavLink to="/services" className="bg-brand-pink hover:bg-opacity-90 text-white font-bold py-3 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-glow-pink">
              {t('hero_cta_services')}
            </NavLink>
            <NavLink to="/properties" className="bg-white bg-opacity-20 backdrop-blur-sm border border-white hover:bg-opacity-30 text-white font-bold py-3 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105">
              {t('hero_cta_rentals')}
            </NavLink>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-brand-light-gray">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-brand-dark mb-12">{t('services_title')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {SERVICES.map(service => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-brand-dark mb-12">{t('testimonials_title')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TESTIMONIALS.map(testimonial => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;