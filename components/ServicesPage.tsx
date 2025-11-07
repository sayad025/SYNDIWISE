
import React from 'react';
import { useTranslations } from '../hooks/useTranslations';
import { SERVICES } from '../constants';
import { Service } from '../types';

const ServicesPage: React.FC = () => {
  const t = useTranslations();

  const ServiceCard: React.FC<{ service: Service, index: number }> = ({ service, index }) => {
    const Icon = service.icon;
    const isEven = index % 2 === 0;
    return (
      <div className={`flex flex-col md:flex-row items-center gap-8 ${isEven ? 'md:flex-row-reverse' : ''}`}>
        <div className="md:w-1/2">
          <div className="relative w-full aspect-square bg-white p-8 rounded-2xl shadow-xl transition-all duration-500 transform hover:scale-105 group">
            <div className="absolute inset-4 border-2 border-dashed border-brand-pink/20 rounded-xl transition-transform duration-500 transform group-hover:rotate-6"></div>
            <div className="relative z-10 flex flex-col items-center justify-center h-full text-center">
              <div className="bg-brand-pink/10 text-brand-pink w-24 h-24 rounded-full flex items-center justify-center mb-6 transition-transform duration-500 transform group-hover:scale-110">
                <Icon className="w-12 h-12" />
              </div>
              <h3 className="text-2xl font-bold text-brand-dark">{t(`service_${service.id}_title`)}</h3>
            </div>
          </div>
        </div>
        <div className="md:w-1/2">
          <h3 className="text-3xl font-bold text-brand-dark mb-4">{t(`service_${service.id}_title`)}</h3>
          <p className="text-brand-gray leading-relaxed">{t(`service_${service.id}_desc`)}</p>
        </div>
      </div>
    );
  };
  
  return (
    <div className="pt-20 bg-white">
      <section className="py-16 bg-brand-light-gray text-brand-dark text-center border-b border-brand-border">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold font-inter">{t('nav_services')}</h1>
          <p className="mt-4 text-lg max-w-3xl mx-auto text-brand-gray">
            Comprehensive solutions for all your real estate needs in Tétouan.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-6 space-y-20">
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index}/>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;