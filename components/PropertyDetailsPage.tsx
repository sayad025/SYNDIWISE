
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, NavLink } from 'react-router-dom';
import { useTranslations } from '../hooks/useTranslations';
import { useLanguage } from '../context/LanguageContext';
import { useFavorites } from '../hooks/useFavorites';
import { useReviews } from '../hooks/useReviews';
import { PROPERTIES } from '../constants';
import { Property } from '../types';
import HeartIcon from './icons/HeartIcon';
import StarRating from './StarRating';

const PropertyDetailsPage: React.FC = () => {
    const { propertyId } = useParams<{ propertyId: string }>();
    const navigate = useNavigate();
    const t = useTranslations();
    const { language } = useLanguage();
    const { isFavorite, toggleFavorite } = useFavorites();

    const [property, setProperty] = useState<Property | null>(null);
    const [mainImage, setMainImage] = useState<string>('');
    const [zoomActive, setZoomActive] = useState(false);
    const [transformOrigin, setTransformOrigin] = useState('center center');

    const numericPropertyId = propertyId ? parseInt(propertyId, 10) : null;
    const { reviews, addReview } = useReviews(numericPropertyId);

    const [newReviewAuthor, setNewReviewAuthor] = useState('');
    const [newReviewRating, setNewReviewRating] = useState(0);
    const [newReviewComment, setNewReviewComment] = useState('');
    const [formError, setFormError] = useState('');


    useEffect(() => {
        const foundProperty = PROPERTIES.find(p => p.id.toString() === propertyId);
        if (foundProperty) {
            setProperty(foundProperty);
            setMainImage(foundProperty.images[0]);
        } else {
            navigate('/properties');
        }
    }, [propertyId, navigate]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - left) / width) * 100;
        const y = ((e.clientY - top) / height) * 100;
        setTransformOrigin(`${x}% ${y}%`);
    };

    const handleSubmitReview = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newReviewAuthor || newReviewRating === 0 || !newReviewComment) {
            setFormError('Please fill out all fields and select a rating.');
            return;
        }
        addReview({
            author: newReviewAuthor,
            rating: newReviewRating,
            comment: newReviewComment,
        });
        // Reset form
        setNewReviewAuthor('');
        setNewReviewRating(0);
        setNewReviewComment('');
        setFormError('');
    };

    if (!property) {
        return (
            <div className="pt-20 min-h-screen flex items-center justify-center">
                <p>Loading property details...</p>
            </div>
        );
    }
    
    const reviewCount = reviews.length;
    const averageRating = reviewCount > 0
        ? reviews.reduce((acc, review) => acc + review.rating, 0) / reviewCount
        : 0;

    return (
        <div className="pt-20 bg-white">
            {/* Header */}
            <section className="py-10 bg-white border-b border-brand-border">
                <div className="container mx-auto px-6">
                    <h1 className="text-3xl md:text-4xl font-bold text-brand-dark font-inter">{property.title[language]}</h1>
                    <p className="text-brand-gray mt-2">{property.location}</p>
                    {reviewCount > 0 && (
                        <div className="flex items-center mt-2">
                            <StarRating rating={averageRating} size="sm" />
                            <span className="text-brand-gray ml-2 text-sm">
                                {averageRating.toFixed(1)} ({reviewCount} {t('reviews_count_text')})
                            </span>
                        </div>
                    )}
                </div>
            </section>
            
            {/* Main Content */}
            <section className="py-12">
                <div className="container mx-auto px-6 grid lg:grid-cols-5 gap-8">
                
                    {/* Image Gallery & Zoom */}
                    <div className="lg:col-span-3">
                        <div 
                            className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden cursor-zoom-in shadow-lg"
                            onMouseEnter={() => setZoomActive(true)}
                            onMouseLeave={() => setZoomActive(false)}
                            onMouseMove={handleMouseMove}
                        >
                            <img
                                src={mainImage}
                                alt="Main property view"
                                className="absolute w-full h-full object-cover transition-transform duration-300 ease-out"
                                style={{
                                    transform: zoomActive ? 'scale(1.75)' : 'scale(1)',
                                    transformOrigin: transformOrigin,
                                }}
                            />
                        </div>
                        <div className="grid grid-cols-5 gap-2 mt-4">
                            {property.images.map((img, index) => (
                                <button key={index} className="aspect-square rounded-lg overflow-hidden cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-pink focus:ring-offset-2" onClick={() => setMainImage(img)}>
                                    <img src={img} alt={`Thumbnail ${index + 1}`} className={`w-full h-full object-cover transition-opacity duration-200 ${mainImage === img ? 'opacity-100 border-2 border-brand-pink rounded-lg' : 'opacity-60 hover:opacity-100'}`} />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Property Info & Actions */}
                    <div className="lg:col-span-2">
                        <div className="bg-white p-8 rounded-2xl shadow-lg border border-brand-border sticky top-28">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <span className="bg-gray-100 text-brand-dark text-sm font-bold px-3 py-1 rounded-full">{t(property.type.toLowerCase())}</span>
                                    <span className="bg-brand-dark text-white text-sm font-bold px-3 py-1 rounded-full ml-2">{t(property.mode.toLowerCase())}</span>
                                </div>
                                <button
                                    onClick={() => toggleFavorite(property.id)}
                                    className="p-2 rounded-full text-brand-pink hover:bg-brand-pink/10 transition-colors"
                                    aria-label="Toggle Favorite"
                                >
                                    <HeartIcon filled={isFavorite(property.id)} className="w-8 h-8" />
                                </button>
                            </div>
                            
                            <p className="text-3xl font-bold text-brand-dark mb-6">
                                {property.price} {t('currency')} <span className="text-lg font-normal text-brand-gray">/ {property.mode === 'Daily' ? t('per_night') : t('per_month')}</span>
                            </p>
                            
                            <div className="grid grid-cols-3 gap-4 text-center mb-6 border-y border-brand-border py-4">
                                <div>
                                    <p className="font-bold text-xl text-brand-dark">{property.surface}</p>
                                    <p className="text-sm text-brand-gray">m² {t('surface')}</p>
                                </div>
                                <div>
                                    <p className="font-bold text-xl text-brand-dark">{property.rooms}</p>
                                    <p className="text-sm text-brand-gray">{t('rooms')}</p>
                                </div>
                                <div>
                                    <p className="font-bold text-xl text-brand-dark">{property.location}</p>
                                    <p className="text-sm text-brand-gray">{t('filter_location')}</p>
                                </div>
                            </div>
                            
                            <div>
                                <h3 className="text-xl font-bold text-brand-dark mb-3">{t('amenities')}</h3>
                                <ul className="grid grid-cols-2 gap-2 text-brand-gray">
                                    {property.amenities[language].map((amenity, index) => (
                                        <li key={index} className="flex items-center">
                                            <svg className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                                            {amenity}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            
                            <NavLink
                                to={`/booking/${property.id}`}
                                className="w-full block text-center mt-8 bg-brand-pink text-white font-bold py-3 px-4 rounded-full transition-all duration-300 transform hover:scale-105 hover:bg-opacity-90 hover:shadow-glow-pink"
                            >
                                {t('book_now')}
                            </NavLink>
                        </div>
                    </div>
                </div>
            </section>
            
            {/* Reviews Section */}
            <section className="py-12 bg-brand-light-gray">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl font-bold text-brand-dark mb-8">{t('reviews_title')} ({reviewCount})</h2>
                    <div className="grid lg:grid-cols-2 gap-12 items-start">
                        {/* Review Form */}
                        <div className="bg-white p-8 rounded-2xl shadow-lg border border-brand-border h-fit lg:sticky lg:top-28">
                            <h3 className="text-2xl font-bold text-brand-dark mb-6">{t('leave_review')}</h3>
                            <form onSubmit={handleSubmitReview} className="space-y-4" noValidate>
                                <div>
                                    <label htmlFor="reviewAuthor" className="block text-sm font-medium text-brand-dark">{t('form_your_name')}</label>
                                    <input type="text" id="reviewAuthor" value={newReviewAuthor} onChange={(e) => setNewReviewAuthor(e.target.value)} required className="mt-1 focus:ring-brand-pink focus:border-brand-pink block w-full shadow-sm sm:text-sm border-brand-border rounded-md text-brand-dark bg-white"/>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-brand-dark">{t('form_rating')}</label>
                                    <div className="mt-1">
                                        <StarRating rating={newReviewRating} onRatingChange={setNewReviewRating} size="lg" />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="reviewComment" className="block text-sm font-medium text-brand-dark">{t('form_your_comment')}</label>
                                    <textarea id="reviewComment" rows={4} value={newReviewComment} onChange={(e) => setNewReviewComment(e.target.value)} required className="mt-1 focus:ring-brand-pink focus:border-brand-pink block w-full shadow-sm sm:text-sm border-brand-border rounded-md text-brand-dark bg-white"></textarea>
                                </div>
                                {formError && <p className="text-red-500 text-sm">{formError}</p>}
                                <div>
                                    <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-full shadow-sm text-base font-medium text-white bg-brand-pink hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-pink transition-all duration-300 transform hover:scale-105">
                                        {t('form_submit_review')}
                                    </button>
                                </div>
                            </form>
                        </div>
                        {/* Reviews List */}
                        <div className="space-y-6">
                            {reviewCount > 0 ? (
                                [...reviews].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map(review => (
                                    <div key={review.id} className="bg-white p-6 rounded-2xl border border-brand-border shadow-sm">
                                        <div className="flex justify-between items-center mb-2">
                                            <h4 className="font-bold text-brand-dark">{review.author}</h4>
                                            <span className="text-xs text-brand-gray">{new Date(review.date).toLocaleDateString(language)}</span>
                                        </div>
                                        <div className="mb-3">
                                            <StarRating rating={review.rating} size="sm" />
                                        </div>
                                        <p className="text-brand-gray">{review.comment}</p>
                                    </div>
                                ))
                            ) : (
                                <div className="bg-white p-6 rounded-2xl border border-brand-border text-center">
                                    <p className="text-brand-gray">{t('no_reviews')}</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default PropertyDetailsPage;
