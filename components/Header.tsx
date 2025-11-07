import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useTranslations } from '../hooks/useTranslations';
import { Language } from '../types';

const Header: React.FC = () => {
  const { language, setLanguage } = useLanguage();
  const t = useTranslations();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const navLinks = [
    { to: "/", text: t('nav_home') },
    { to: "/about", text: t('nav_about') },
    { to: "/services", text: t('nav_services') },
    { to: "/properties", text: t('nav_properties') },
    { to: "/quote", text: t('nav_quote') },
    { to: "/contact", text: t('nav_contact') },
  ];

  const LanguageSelector: React.FC = () => (
    <div className="flex items-center space-x-2 rtl:space-x-reverse bg-gray-100 p-1 rounded-full">
      {(Object.keys(Language) as Array<keyof typeof Language>).map((langKey) => (
        <button
          key={langKey}
          onClick={() => setLanguage(Language[langKey])}
          className={`px-3 py-1 text-sm rounded-full transition-colors duration-300 ${language === Language[langKey] ? 'bg-brand-pink text-white' : 'text-brand-dark hover:bg-gray-200'}`}
        >
          {langKey === 'EN' && '🇬🇧'}
          {langKey === 'FR' && '🇫🇷'}
          {langKey === 'AR' && '🇲🇦'}
        </button>
      ))}
    </div>
  );

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-sm border-b border-brand-border' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        <NavLink to="/" className={`text-3xl font-bold font-inter ${isScrolled ? 'text-brand-pink' : 'text-white'}`}>
          SYNDIWISE
        </NavLink>
        <nav className="hidden lg:flex items-center space-x-6 rtl:space-x-reverse">
          {navLinks.map(link => (
             <NavLink key={link.to} to={link.to} className={({ isActive }) => `${isScrolled ? 'text-brand-dark' : 'text-white'} hover:text-brand-pink transition-colors duration-300 pb-1 ${isActive ? (isScrolled ? 'border-b-2 border-brand-pink' : 'border-b-2 border-white') : 'border-b-2 border-transparent'}`}>
              {link.text}
            </NavLink>
          ))}
          <LanguageSelector />
        </nav>
        <div className="lg:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className={`${isScrolled ? 'text-brand-dark' : 'text-white'} focus:outline-none`}>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
                </svg>
            </button>
        </div>
      </div>
       {isMenuOpen && (
        <div className={`lg:hidden ${isScrolled ? 'bg-white' : 'bg-brand-dark bg-opacity-90'}`}>
          <nav className="flex flex-col items-center space-y-4 py-4">
            {navLinks.map(link => (
              <NavLink key={link.to} to={link.to} onClick={() => setIsMenuOpen(false)} className={({ isActive }) => `text-lg transition-colors duration-300 ${isScrolled ? 'text-brand-dark' : 'text-white'} hover:text-brand-pink ${isActive ? 'font-bold' : ''}`}>
                {link.text}
              </NavLink>
            ))}
            <LanguageSelector />
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;