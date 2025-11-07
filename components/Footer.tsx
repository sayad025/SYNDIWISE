import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslations } from '../hooks/useTranslations';

const Footer: React.FC = () => {
  const t = useTranslations();

  // FIX: Explicitly typed the component with React.FC to resolve type inference issues with the children prop.
  const SocialIcon: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-brand-gray hover:text-brand-pink transition-colors duration-300">
      {children}
    </a>
  );

  return (
    <footer className="bg-brand-light-gray text-brand-dark pt-12 pb-6 border-t border-brand-border">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About SYNDIWISE */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-brand-pink font-inter">SYNDIWISE</h3>
            <p className="text-brand-gray text-sm">{t('footer_desc')}</p>
            <div className="flex space-x-4">
               {/* FIX: Using self-closing path tag for SVG which is idiomatic for JSX and fixes the build error. */}
               <SocialIcon href="https://www.facebook.com/SYNDIWISE_">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
               </SocialIcon>
               {/* FIX: Using self-closing path tags for SVG which is idiomatic for JSX and fixes the build error. */}
               <SocialIcon href="https://www.instagram.com/SYNDIWISE_">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.024.06 1.378.06 3.808s-.012 2.784-.06 3.808c-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.024.048-1.378.06-3.808.06s-2.784-.013-3.808-.06c-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.048-1.024-.06-1.378-.06-3.808s.012-2.784.06-3.808c.049-1.064.218 1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 016.345 2.525c.636-.247 1.363-.416 2.427-.465C9.795 2.013 10.148 2 12.315 2zm-1.161 1.542a9.752 9.752 0 00-3.322.445 3.39 3.39 0 00-1.213.823 3.39 3.39 0 00-.823 1.213c-.27.87-.41 1.838-.445 3.322-.036 1.48.006 1.815.006 3.64s-.042 2.16-.006 3.64c.035 1.484.175 2.452.445 3.322a3.39 3.39 0 00.823 1.213 3.39 3.39 0 001.213.823c.87.27 1.838.41 3.322.445 1.48.036 1.815-.006 3.64-.006s2.16.042 3.64.006c1.484-.035 2.452-.175 3.322-.445a3.39 3.39 0 001.213-.823 3.39 3.39 0 00.823-1.213c.27-.87.41 1.838-.445-3.322.036-1.48-.006-1.815-.006-3.64s.042-2.16.006-3.64c-.035-1.484-.175-2.452-.445-3.322a3.39 3.39 0 00-.823-1.213 3.39 3.39 0 00-1.213-.823c-.87-.27-1.838-.41-3.322-.445-1.48-.036-1.815.006-3.64.006z" clipRule="evenodd" /><path d="M12 6.865a5.135 5.135 0 100 10.27 5.135 5.135 0 000-10.27zm-3.64 5.135a3.64 3.64 0 117.28 0 3.64 3.64 0 01-7.28 0z" /></svg>
               </SocialIcon>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-brand-dark mb-4">{t('quick_links')}</h4>
            <ul className="space-y-2">
              <li><NavLink to="/about" className="text-brand-gray hover:text-brand-pink transition-colors duration-300">{t('nav_about')}</NavLink></li>
              <li><NavLink to="/services" className="text-brand-gray hover:text-brand-pink transition-colors duration-300">{t('nav_services')}</NavLink></li>
              <li><NavLink to="/properties" className="text-brand-gray hover:text-brand-pink transition-colors duration-300">{t('nav_properties')}</NavLink></li>
              <li><NavLink to="/contact" className="text-brand-gray hover:text-brand-pink transition-colors duration-300">{t('nav_contact')}</NavLink></li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-brand-dark mb-4">{t('contact_info')}</h4>
            <ul className="space-y-2 text-brand-gray">
              <li className="flex items-start">
                <span className="mt-1 me-3 text-brand-pink">&#9658;</span>
                <span>Avenue Hassan II, Tétouan, Morocco</span>
              </li>
              <li className="flex items-start">
                <span className="mt-1 me-3 text-brand-pink">&#9658;</span>
                <a href="mailto:contact@syndoria.com" className="hover:text-brand-pink">contact@syndiwise.com</a>
              </li>
              <li className="flex items-start">
                <span className="mt-1 me-3 text-brand-pink">&#9658;</span>
                <a href="tel:+212682966523" className="hover:text-brand-pink">+212 682 9665 23</a>
              </li>
            </ul>
          </div>
          
          {/* App Download */}
          <div>
            <h4 className="text-lg font-semibold text-brand-dark mb-4">{t('footer_our_app')}</h4>
            <p className="text-brand-gray text-sm mb-4">{t('footer_app_desc')}</p>
            <NavLink
              to="/app"
              className="inline-block bg-brand-pink hover:bg-opacity-90 text-white font-bold py-2 px-5 rounded-full text-sm transition-all duration-300 transform hover:scale-105"
            >
              {t('footer_download_app')}
            </NavLink>
          </div>

        </div>

        <div className="mt-8 border-t border-brand-border pt-6 text-center text-brand-gray text-sm">
          <p>{t('copyright')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;