import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslations } from '../hooks/useTranslations';
import { useLanguage } from '../context/LanguageContext';
import { PROPERTIES } from '../constants';
import { Property } from '../types';
import CreditCardIcon from './icons/CreditCardIcon';
import PayPalIcon from './icons/PayPalIcon';
import BankIcon from './icons/BankIcon';
import CashIcon from './icons/CashIcon';

const BookingPage: React.FC = () => {
    const { propertyId } = useParams<{ propertyId: string }>();
    const navigate = useNavigate();
    const t = useTranslations();
    const { language } = useLanguage();

    const [property, setProperty] = useState<Property | null>(null);
    const [checkIn, setCheckIn] = useState('');
    const [checkOut, setCheckOut] = useState('');
    const [guests, setGuests] = useState(1);
    const [totalPrice, setTotalPrice] = useState(0);
    const [nights, setNights] = useState(0);
    const [paymentMethod, setPaymentMethod] = useState('cc');

    useEffect(() => {
        const foundProperty = PROPERTIES.find(p => p.id.toString() === propertyId);
        if (foundProperty) {
            setProperty(foundProperty);
        } else {
            navigate('/properties');
        }
    }, [propertyId, navigate]);
    
    useEffect(() => {
        if (property && checkIn && checkOut) {
            const date1 = new Date(checkIn);
            const date2 = new Date(checkOut);
            const timeDiff = date2.getTime() - date1.getTime();
            
            if (timeDiff > 0) {
                const dayDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
                setNights(dayDiff);
                if (property.mode === 'Daily') {
                    setTotalPrice(dayDiff * property.price);
                } else {
                    // Simplified monthly calculation
                    setTotalPrice((dayDiff / 30) * property.price);
                }
            } else {
                setNights(0);
                setTotalPrice(0);
            }
        }
    }, [property, checkIn, checkOut]);

    const handleBookingConfirmation = (e: React.FormEvent) => {
        e.preventDefault();
        if (!property || nights <= 0) {
            alert('Please select valid dates.');
            return;
        }

        const bookingDetails = {
            propertyTitle: property.title[language],
            checkIn,
            checkOut,
            nights,
            guests,
            totalPrice,
            paymentMethod,
        };

        navigate('/confirmation', { state: { bookingDetails } });
    };

    if (!property) {
        return <div>Loading...</div>; // Or a proper loader
    }
    
    const paymentOptions = [
        { id: 'cc', icon: CreditCardIcon, title: t('payment_cc'), desc: t('payment_cc_desc')},
        { id: 'paypal', icon: PayPalIcon, title: t('payment_paypal'), desc: t('payment_paypal_desc')},
        { id: 'transfer', icon: BankIcon, title: t('payment_transfer'), desc: t('payment_transfer_desc')},
        { id: 'cash', icon: CashIcon, title: t('payment_cash'), desc: t('payment_cash_desc')},
    ];

    return (
        <div className="pt-20 bg-brand-light-gray">
            <section className="py-16 bg-white text-brand-dark text-center border-b border-brand-border">
                <div className="container mx-auto px-6">
                    <h1 className="text-4xl md:text-5xl font-bold font-inter">{t('booking_title')}</h1>
                </div>
            </section>
            <section className="py-12">
                <div className="container mx-auto px-6">
                    <form onSubmit={handleBookingConfirmation} className="grid lg:grid-cols-3 gap-8 items-start">
                        <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-lg border border-brand-border space-y-8">
                            {/* Dates and Guests */}
                            <div>
                                <h2 className="text-2xl font-bold text-brand-dark mb-4">{t('booking_summary')}</h2>
                                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-brand-dark">{t('check_in')}</label>
                                        <input type="date" value={checkIn} onChange={e => setCheckIn(e.target.value)} required className="mt-1 block w-full border-brand-border rounded-md shadow-sm focus:ring-brand-pink focus:border-brand-pink text-brand-dark dark:[color-scheme:dark]"/>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-brand-dark">{t('check_out')}</label>
                                        <input type="date" value={checkOut} onChange={e => setCheckOut(e.target.value)} required className="mt-1 block w-full border-brand-border rounded-md shadow-sm focus:ring-brand-pink focus:border-brand-pink text-brand-dark dark:[color-scheme:dark]"/>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-brand-dark">{t('guests')}</label>
                                        <input type="number" value={guests} onChange={e => setGuests(parseInt(e.target.value, 10))} min="1" required className="mt-1 block w-full border-brand-border rounded-md shadow-sm focus:ring-brand-pink focus:border-brand-pink text-brand-dark"/>
                                    </div>
                                </div>
                            </div>

                             {/* User Info */}
                            <div>
                                <h2 className="text-2xl font-bold text-brand-dark mb-4">{t('your_information')}</h2>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-medium text-brand-dark">{t('form_name')}</label>
                                        <input type="text" id="name" required className="mt-1 block w-full border-brand-border rounded-md shadow-sm focus:ring-brand-pink focus:border-brand-pink text-brand-dark"/>
                                    </div>
                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium text-brand-dark">{t('form_email')}</label>
                                        <input type="email" id="email" required className="mt-1 block w-full border-brand-border rounded-md shadow-sm focus:ring-brand-pink focus:border-brand-pink text-brand-dark"/>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Payment Method */}
                            <div>
                                <h2 className="text-2xl font-bold text-brand-dark mb-4">{t('payment_method')}</h2>
                                <div className="space-y-4">
                                    {paymentOptions.map(option => {
                                        const Icon = option.icon;
                                        return (
                                        <div key={option.id} onClick={() => setPaymentMethod(option.id)} className={`p-4 border rounded-lg cursor-pointer transition-all duration-200 ${paymentMethod === option.id ? 'border-brand-pink ring-2 ring-brand-pink' : 'border-brand-border'}`}>
                                            <div className="flex items-center">
                                                <input type="radio" name="paymentMethod" value={option.id} checked={paymentMethod === option.id} readOnly className="h-4 w-4 text-brand-pink focus:ring-brand-pink border-brand-border" />
                                                <div className="ms-4 flex items-center">
                                                    <Icon className="w-8 h-8 text-brand-gray me-3"/>
                                                    <div>
                                                        <span className="font-semibold text-brand-dark">{option.title}</span>
                                                        <p className="text-sm text-brand-gray">{option.desc}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )})}
                                </div>
                            </div>
                        </div>

                        {/* Summary Sidebar */}
                        <div className="bg-white p-6 rounded-2xl shadow-lg border border-brand-border sticky top-28">
                            <img src={property.images[0]} alt={property.title[language]} className="w-full h-40 object-cover rounded-lg mb-4" />
                            <h3 className="text-xl font-bold text-brand-dark">{property.title[language]}</h3>
                            <p className="text-brand-gray mb-4">{property.location}</p>
                            <hr className="my-4 border-brand-border"/>
                            <h4 className="text-lg font-semibold mb-2 text-brand-dark">{t('price_details')}</h4>
                            <div className="space-y-2 text-brand-gray">
                                <div className="flex justify-between">
                                    <span>{property.price} {t('currency')} x {nights} {t('nights')}</span>
                                    <span>{(property.price * nights).toFixed(2)} {t('currency')}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Service Fee</span>
                                    <span>0.00 {t('currency')}</span>
                                </div>
                            </div>
                             <hr className="my-4 border-brand-border"/>
                             <div className="flex justify-between font-bold text-xl text-brand-dark">
                                <span>{t('total_price')}</span>
                                <span>{totalPrice.toFixed(2)} {t('currency')}</span>
                             </div>
                             <button type="submit" className="w-full mt-6 bg-brand-pink text-white font-bold py-3 px-4 rounded-full transition-all duration-300 transform hover:scale-105 hover:bg-opacity-90 hover:shadow-glow-pink">
                                {t('confirm_booking')}
                             </button>
                        </div>
                    </form>
                </div>
            </section>
        </div>
    );
};

export default BookingPage;