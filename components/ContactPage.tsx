import React from 'react';
import { useTranslations } from '../hooks/useTranslations';

const ContactPage: React.FC = () => {
  const t = useTranslations();

  return (
    <div className="pt-20 bg-white">
      <section className="py-16 bg-brand-light-gray text-brand-dark text-center border-b border-brand-border">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold font-inter">{t('contact_title')}</h1>
          <p className="mt-4 text-lg max-w-3xl mx-auto text-brand-gray">
            {t('contact_desc')}
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2 bg-brand-light-gray p-8 rounded-2xl border border-brand-border">
              <h2 className="text-2xl font-bold text-brand-dark mb-6">{t('form_send')}</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-brand-dark">{t('form_name')}</label>
                        <input type="text" name="name" id="name" className="mt-1 focus:ring-brand-pink focus:border-brand-pink block w-full shadow-sm sm:text-sm border-brand-border rounded-md text-brand-dark bg-white" />
                    </div>
                    <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-brand-dark">{t('form_phone')}</label>
                        <input type="tel" name="phone" id="phone" className="mt-1 focus:ring-brand-pink focus:border-brand-pink block w-full shadow-sm sm:text-sm border-brand-border rounded-md text-brand-dark bg-white" />
                    </div>
                </div>
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-brand-dark">{t('form_email')}</label>
                    <input type="email" name="email" id="email" className="mt-1 focus:ring-brand-pink focus:border-brand-pink block w-full shadow-sm sm:text-sm border-brand-border rounded-md text-brand-dark bg-white" />
                </div>
                <div>
                    <label htmlFor="message" className="block text-sm font-medium text-brand-dark">{t('form_message')}</label>
                    <textarea id="message" name="message" rows={5} className="mt-1 focus:ring-brand-pink focus:border-brand-pink block w-full shadow-sm sm:text-sm border-brand-border rounded-md text-brand-dark bg-white"></textarea>
                </div>
                <div>
                    <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-full shadow-sm text-base font-medium text-white bg-brand-pink hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-pink transition-all duration-300 transform hover:scale-105 hover:shadow-glow-pink">
                        {t('form_send')}
                    </button>
                </div>
              </form>
            </div>
            
            {/* Contact Details */}
            <div className="space-y-6">
                <div className="bg-brand-light-gray p-6 rounded-2xl border border-brand-border">
                    <h3 className="text-xl font-bold text-brand-dark mb-4">{t('contact_info')}</h3>
                    <ul className="space-y-3 text-brand-gray">
                        <li className="flex items-start"><span className="text-brand-pink me-3 mt-1">&#9658;</span> Avenue Hassan II, Tétouan, Morocco</li>
                        <li className="flex items-start"><span className="text-brand-pink me-3 mt-1">&#9658;</span> contact@syndiwise.com</li>
                        <li className="flex items-start"><span className="text-brand-pink me-3 mt-1">&#9658;</span> +212 682 9665 23</li>
                    </ul>
                </div>
                <div className="bg-brand-light-gray p-6 rounded-2xl border border-brand-border">
                    <h3 className="text-xl font-bold text-brand-dark mb-4">Follow Us</h3>
                    <div className="flex space-x-4">
                        <a href="https://www.facebook.com/SYNDIWISE_" className="text-brand-gray hover:text-brand-pink"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"></path></svg></a>
                        <a href="https://www.instagram.com/SYNDIWISE_" className="text-brand-gray hover:text-brand-pink"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.024.06 1.378.06 3.808s-.012 2.784-.06 3.808c-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.024.048-1.378.06-3.808.06s-2.784-.013-3.808-.06c-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.048-1.024-.06-1.378-.06-3.808s.012-2.784.06-3.808c.049-1.064.218 1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 016.345 2.525c.636-.247 1.363-.416 2.427-.465C9.795 2.013 10.148 2 12.315 2zM8.84 12a3.16 3.16 0 116.32 0 3.16 3.16 0 01-6.32 0z" clipRule="evenodd"></path><path d="M16.84 7.16a1 1 0 100-2 1 1 0 000 2z"></path></svg></a>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section>
        <div className="w-full h-96">
        <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d51968.43762888147!2d-5.388893948632808!3d35.572111900000006!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd0b424f6da5a3d7%3A0x44f913926b847849!2sT%C3%A9touan!5e0!3m2!1sen!2sma!4v1672583808465!5m2!1sen!2sma"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="SYNDIWISE Location in Tétouan"
        ></iframe>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;