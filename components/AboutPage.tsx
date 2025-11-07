import React from 'react';
import { useTranslations } from '../hooks/useTranslations';

const AboutPage: React.FC = () => {
  const t = useTranslations();

  const TeamMemberCard = ({ name, role, image }: { name: string; role: string; image: string }) => (
    <div className="text-center group">
        <div className="relative inline-block">
            <img src={image} alt={name} className="w-48 h-48 rounded-full object-cover shadow-lg mx-auto transition-transform duration-300 transform group-hover:scale-105" />
            <div className="absolute inset-0 rounded-full bg-brand-pink opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
        </div>
        <h3 className="text-xl font-bold text-brand-dark mt-4">{name}</h3>
        <p className="text-brand-pink">{role}</p>
    </div>
  );

  return (
    <div className="pt-20 bg-white">
      {/* Header Section */}
      <section className="py-16 bg-brand-light-gray text-brand-dark text-center border-b border-brand-border">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold font-inter">{t('nav_about')}</h1>
          <p className="mt-4 text-lg max-w-3xl mx-auto text-brand-gray">
            {t('footer_desc')}
          </p>
        </div>
      </section>

      {/* Mission and Values Section */}
      <section className="py-20">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img src="https://picsum.photos/seed/about/800/600" alt="Tétouan Cityscape" className="rounded-2xl shadow-xl w-full" />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-brand-dark">Our Mission</h2>
            <p className="text-brand-gray leading-relaxed">
              At SYNDIWISE, our mission is to provide unparalleled real estate management services in Tétouan, built on a foundation of professionalism, trust, and personalized service. We strive to enhance the value of your assets while ensuring a seamless and stress-free experience for property owners and tenants alike.
            </p>
            <h2 className="text-3xl font-bold text-brand-dark">Our Values</h2>
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="text-brand-pink text-2xl me-3 mt-1">&#10003;</span>
                <div>
                    <h4 className="font-semibold text-brand-dark">Integrity</h4>
                    <p className="text-brand-gray">We operate with transparency and honesty in all our dealings.</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-brand-pink text-2xl me-3 mt-1">&#10003;</span>
                <div>
                    <h4 className="font-semibold text-brand-dark">Excellence</h4>
                    <p className="text-brand-gray">We are committed to delivering the highest quality of service and exceeding client expectations.</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-brand-pink text-2xl me-3 mt-1">&#10003;</span>
                <div>
                    <h4 className="font-semibold text-brand-dark">Client-Centered</h4>
                    <p className="text-brand-gray">Our clients are at the heart of everything we do. We listen, we understand, and we deliver tailored solutions.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>
      
      {/* Team Section */}
      <section className="py-20 bg-brand-light-gray">
          <div className="container mx-auto px-6 text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-12">Meet Our Team</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
                  <TeamMemberCard name="HICHAM SAYYAD" role="General Manager" image="https://picsum.photos/seed/team1/400/400" />
                  <TeamMemberCard name="MOHAMED EL ARFAOUI" role="Operations Manager" image="https://picsum.photos/seed/team2/400/400" />
                  <TeamMemberCard name="AMR KSIKS" role="Client Relations Manager" image="https://picsum.photos/seed/team3/400/400" />
              </div>
          </div>
      </section>
    </div>
  );
};

export default AboutPage;