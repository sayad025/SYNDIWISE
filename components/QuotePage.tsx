import React, { useState } from 'react';
import { useTranslations } from '../hooks/useTranslations';
import { SERVICES } from '../constants';

const QuotePage: React.FC = () => {
    const t = useTranslations();
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        if (form.checkValidity()) {
            setSubmitted(true);
        } else {
            form.reportValidity();
        }
    };

    if (submitted) {
        return (
            <div className="pt-20 bg-brand-light-gray min-h-[80vh] flex items-center">
                <section className="py-20 w-full">
                    <div className="container mx-auto px-6 max-w-2xl text-center">
                        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl">
                            <svg className="w-16 h-16 mx-auto text-green-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                            <h2 className="text-3xl font-bold text-brand-dark mb-3">{t('form_success_title')}</h2>
                            <p className="text-brand-gray mb-8">{t('form_success_message')}</p>
                            <button
                                onClick={() => setSubmitted(false)}
                                className="inline-flex justify-center py-3 px-8 border border-transparent shadow-sm text-base font-medium rounded-full text-white bg-brand-pink hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-pink transition-all duration-300 transform hover:scale-105"
                            >
                                {t('form_success_button')}
                            </button>
                        </div>
                    </div>
                </section>
            </div>
        );
    }

    return (
        <div className="pt-20 bg-brand-light-gray">
            <section className="py-16 bg-white text-brand-dark text-center border-b border-brand-border">
                <div className="container mx-auto px-6">
                    <h1 className="text-4xl md:text-5xl font-bold font-inter">{t('nav_quote')}</h1>
                    <p className="mt-4 text-lg max-w-3xl mx-auto text-brand-gray">
                        Tell us about your needs, and we'll provide you with a personalized quote.
                    </p>
                </div>
            </section>
            
            <section className="py-20">
                <div className="container mx-auto px-6 max-w-4xl">
                    <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-brand-border">
                        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-brand-dark">{t('form_name')}</label>
                                    <input type="text" name="name" id="name" required placeholder={t('form_name_placeholder')} className="mt-1 focus:ring-brand-pink focus:border-brand-pink block w-full shadow-sm sm:text-sm border-brand-border rounded-md text-brand-dark bg-white" />
                                </div>
                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-brand-dark">{t('form_phone')}</label>
                                    <input type="tel" name="phone" id="phone" required placeholder={t('form_phone_placeholder')} className="mt-1 focus:ring-brand-pink focus:border-brand-pink block w-full shadow-sm sm:text-sm border-brand-border rounded-md text-brand-dark bg-white" />
                                </div>
                            </div>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-brand-dark">{t('form_email')}</label>
                                    <input type="email" name="email" id="email" required placeholder={t('form_email_placeholder')} className="mt-1 focus:ring-brand-pink focus:border-brand-pink block w-full shadow-sm sm:text-sm border-brand-border rounded-md text-brand-dark bg-white" />
                                </div>
                                <div>
                                    <label htmlFor="service" className="block text-sm font-medium text-brand-dark">Service Type</label>
                                    <select id="service" name="service" required className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-brand-border focus:outline-none focus:ring-brand-pink focus:border-brand-pink sm:text-sm rounded-md text-brand-dark bg-white">
                                        <option value="">Select a service...</option>
                                        {SERVICES.map(service => (
                                            <option key={service.id} value={service.id}>{t(`service_${service.id}_title`)}</option>
                                        ))}
                                    </select>
                                </div>
                             </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-brand-dark">{t('form_message')}</label>
                                <textarea id="message" name="message" rows={4} required placeholder={t('form_message_placeholder')} className="mt-1 focus:ring-brand-pink focus:border-brand-pink block w-full shadow-sm sm:text-sm border-brand-border rounded-md text-brand-dark bg-white"></textarea>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-brand-dark">
                                    Upload a File (Optional)
                                </label>
                                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-brand-border border-dashed rounded-md">
                                    <div className="space-y-1 text-center">
                                        <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                                            <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                        <div className="flex text-sm text-brand-gray">
                                            <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-brand-pink hover:text-pink-700 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-brand-pink">
                                                <span>Upload a file</span>
                                                <input id="file-upload" name="file-upload" type="file" className="sr-only" />
                                            </label>
                                            <p className="ps-1">or drag and drop</p>
                                        </div>
                                        <p className="text-xs text-gray-500">
                                            PNG, JPG, PDF up to 10MB
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="text-center">
                                <button type="submit" className="inline-flex justify-center py-3 px-8 border border-transparent shadow-sm text-base font-medium rounded-full text-white bg-brand-pink hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-pink transition-all duration-300 transform hover:scale-105 hover:shadow-glow-pink">
                                    {t('form_send')}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default QuotePage;