import React from 'react';
import { useLocation, NavLink } from 'react-router-dom';
import { useTranslations } from '../hooks/useTranslations';

const ConfirmationPage: React.FC = () => {
    const location = useLocation();
    const t = useTranslations();
    const { bookingDetails } = location.state || {};

    if (!bookingDetails) {
        return (
            <div className="pt-20 h-screen flex items-center justify-center text-center">
                <div>
                    <h1 className="text-2xl font-bold text-brand-dark">No booking details found.</h1>
                    <NavLink to="/properties" className="text-brand-pink hover:underline mt-4 inline-block">
                        Browse properties
                    </NavLink>
                </div>
            </div>
        );
    }
    
    const { propertyTitle, checkIn, checkOut, nights, guests, totalPrice, paymentMethod } = bookingDetails;
    
    const paymentMethodText = {
        cc: t('payment_cc'),
        paypal: t('payment_paypal'),
        transfer: t('payment_transfer'),
        cash: t('payment_cash'),
    };

    return (
        <div className="pt-20 bg-brand-light-gray min-h-screen">
             <section className="py-16 bg-white text-brand-dark text-center border-b border-brand-border">
                <div className="container mx-auto px-6">
                    <h1 className="text-4xl md:text-5xl font-bold font-inter">{t('confirmation_title')}</h1>
                </div>
            </section>
            <section className="py-12">
                <div className="container mx-auto px-6 max-w-2xl">
                    <div className="bg-white p-8 rounded-2xl shadow-xl border border-brand-border text-center">
                        <svg className="w-16 h-16 mx-auto text-green-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        <h2 className="text-2xl font-bold text-brand-dark">{t('confirmation_thanks')}</h2>
                        <p className="text-brand-gray mt-2 mb-6">{t('confirmation_details_sent')}</p>
                        
                        <div className="text-left bg-brand-light-gray p-6 rounded-lg border border-brand-border space-y-4">
                            <h3 className="text-xl font-semibold text-brand-dark border-b border-brand-border pb-2 mb-4">{t('booking_details')}</h3>
                             <div>
                                <span className="font-semibold text-brand-dark">{t('property')}: </span>
                                <span className="text-brand-gray">{propertyTitle}</span>
                            </div>
                             <div>
                                <span className="font-semibold text-brand-dark">{t('duration')}: </span>
                                <span className="text-brand-gray">{checkIn} &rarr; {checkOut} ({nights} {t('nights')})</span>
                            </div>
                             <div>
                                <span className="font-semibold text-brand-dark">{t('guests')}: </span>
                                <span className="text-brand-gray">{guests}</span>
                            </div>
                             <div>
                                <span className="font-semibold text-brand-dark">{t('payment_selected')}: </span>
                                <span className="text-brand-gray">{paymentMethodText[paymentMethod as keyof typeof paymentMethodText]}</span>
                            </div>
                             <div className="border-t border-brand-border pt-4 mt-4">
                                <span className="font-bold text-lg text-brand-dark">{t('total_price')}: </span>
                                <span className="font-bold text-lg text-brand-dark">{totalPrice.toFixed(2)} {t('currency')}</span>
                            </div>
                        </div>

                        <NavLink to="/" className="inline-block mt-8 bg-brand-pink text-white font-bold py-3 px-6 rounded-full transition-all duration-300 transform hover:scale-105 hover:bg-opacity-90 hover:shadow-glow-pink">
                            {t('back_to_home')}
                        </NavLink>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ConfirmationPage;