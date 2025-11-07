
import React, { useState } from 'react';
import { useTranslations } from '../hooks/useTranslations';
import SyndiwiseLogo from './icons/SyndoriaLogo';
import IosIcon from './icons/IosIcon';
import AndroidIcon from './icons/AndroidIcon';
import InvoiceIcon from './icons/InvoiceIcon';
import ExpenseIcon from './icons/ExpenseIcon';
import MeetingIcon from './icons/MeetingIcon';
import ComplaintIcon from './icons/ComplaintIcon';
import ProposalIcon from './icons/ProposalIcon';
import VoteIcon from './icons/VoteIcon';

const SyndiwiseAppPage: React.FC = () => {
    const t = useTranslations();
    const [currentSlide, setCurrentSlide] = useState(0);

    const features = [
        { id: 'invoices', icon: InvoiceIcon },
        { id: 'expenses', icon: ExpenseIcon },
        { id: 'meetings', icon: MeetingIcon },
        { id: 'complaints', icon: ComplaintIcon },
        { id: 'proposals', icon: ProposalIcon },
        { id: 'voting', icon: VoteIcon },
    ];
    
    const screenshots = [
        "https://picsum.photos/seed/app-screen1/320/568",
        "https://picsum.photos/seed/app-screen2/320/568",
        "https://picsum.photos/seed/app-screen3/320/568",
        "https://picsum.photos/seed/app-screen4/320/568",
    ];
    
    const nextSlide = () => setCurrentSlide((prev) => (prev === screenshots.length - 1 ? 0 : prev + 1));
    const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? screenshots.length - 1 : prev - 1));

    const DownloadButton = ({ href, store, Icon }: { href: string; store: string; Icon: React.ComponentType<{ className?: string }> }) => (
        <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center bg-brand-dark text-white rounded-lg px-6 py-3 hover:bg-opacity-80 transition-all duration-300 transform hover:scale-105 min-w-[200px]">
            <Icon className="w-8 h-8 me-3" />
            <div>
                <p className="text-xs">{t('download_for')}</p>
                <p className="text-lg font-semibold">{store}</p>
            </div>
        </a>
    );
    
    const FeatureCard: React.FC<{ feature: { id: string, icon: React.ComponentType<{ className?: string }> } }> = ({ feature }) => {
        const Icon = feature.icon;
        return (
            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 transform group text-center border border-brand-border">
                <div className="mx-auto bg-brand-pink/10 text-brand-pink w-16 h-16 rounded-full flex items-center justify-center mb-4 transform group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-brand-dark mb-2">{t(`feature_${feature.id}_title`)}</h3>
                <p className="text-brand-gray text-sm">{t(`feature_${feature.id}_desc`)}</p>
            </div>
        );
    };

    return (
        <div className="pt-20 bg-white">
            {/* Hero Section */}
            <section className="text-center py-16 md:py-24 bg-brand-light-gray border-b border-brand-border">
                <div className="container mx-auto px-6">
                    <SyndiwiseLogo className="w-24 h-24 mx-auto mb-4 text-brand-pink" />
                    <h1 className="text-4xl md:text-5xl font-bold text-brand-dark font-inter">{t('app_page_title')}</h1>
                    <p className="mt-4 text-lg max-w-2xl mx-auto text-brand-gray">{t('app_page_subtitle')}</p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
                        <DownloadButton href="#" store={t('download_ios')} Icon={IosIcon} />
                        <DownloadButton href="#" store={t('download_android')} Icon={AndroidIcon} />
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl md:text-4xl font-bold text-center text-brand-dark mb-12">{t('features_title')}</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {features.map(feature => <FeatureCard key={feature.id} feature={feature} />)}
                    </div>
                </div>
            </section>

            {/* Screenshots Slider Section */}
            <section className="py-20 bg-brand-dark text-white">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-12">{t('screenshots_title')}</h2>
                    <div className="relative max-w-xs mx-auto h-[568px] bg-black rounded-[40px] border-[12px] border-black shadow-2xl overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-8 bg-black z-10 flex justify-center items-end">
                            <div className="w-20 h-4 bg-gray-900 rounded-b-lg"></div>
                        </div>
                        <div className="w-full h-full flex transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
                            {screenshots.map((src, index) => (
                                <img key={index} src={src} alt={`App Screenshot ${index + 1}`} className="w-full h-full object-cover flex-shrink-0" />
                            ))}
                        </div>
                        <button onClick={prevSlide} className="absolute top-1/2 left-[-50px] transform -translate-y-1/2 bg-white/20 text-white p-2 rounded-full hover:bg-white/40 transition">
                            &#10094;
                        </button>
                        <button onClick={nextSlide} className="absolute top-1/2 right-[-50px] transform -translate-y-1/2 bg-white/20 text-white p-2 rounded-full hover:bg-white/40 transition">
                            &#10095;
                        </button>
                    </div>
                     <div className="flex justify-center mt-4 space-x-2">
                        {screenshots.map((_, index) => (
                            <button key={index} onClick={() => setCurrentSlide(index)} className={`w-3 h-3 rounded-full ${currentSlide === index ? 'bg-brand-pink' : 'bg-white/50'}`}></button>
                        ))}
                    </div>
                </div>
            </section>
            
            {/* CTA Section */}
            <section className="py-20 text-center bg-brand-light-gray border-t border-brand-border">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-4">{t('cta_title')}</h2>
                    <a href="#" className="inline-block bg-brand-pink hover:bg-opacity-90 text-white font-bold py-3 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-glow-pink">
                        {t('cta_button')}
                    </a>
                </div>
            </section>
        </div>
    );
};

export default SyndiwiseAppPage;