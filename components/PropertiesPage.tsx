import React, { useState, useMemo } from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslations } from '../hooks/useTranslations';
import { useLanguage } from '../context/LanguageContext';
import { useFavorites } from '../hooks/useFavorites';
import { PROPERTIES } from '../constants';
import { Property } from '../types';
import HeartIcon from './icons/HeartIcon';
import PropertiesMap from './PropertiesMap';
import GridIcon from './icons/GridIcon';
import MapIcon from './icons/MapIcon';
import ChevronLeftIcon from './icons/ChevronLeftIcon';
import ChevronRightIcon from './icons/ChevronRightIcon';
import usePersistentState from '../hooks/usePersistentState';


interface PropertyCardProps {
    property: Property;
    isFavorite: boolean;
    onToggleFavorite: (id: number) => void;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property, isFavorite, onToggleFavorite }) => {
    const t = useTranslations();
    const { language } = useLanguage();
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const handleNextImage = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setCurrentImageIndex((prevIndex) => (prevIndex + 1) % property.images.length);
    };

    const handlePrevImage = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setCurrentImageIndex((prevIndex) => (prevIndex - 1 + property.images.length) % property.images.length);
    };
    
    const handleToggleFavorite = (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      onToggleFavorite(property.id);
    }

    return (
      <NavLink to={`/properties/${property.id}`} className="group cursor-pointer">
          <div className="relative aspect-square w-full overflow-hidden rounded-xl">
              <img 
                  src={property.images[currentImageIndex]} 
                  alt={property.title[language]} 
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <button
                  onClick={handleToggleFavorite}
                  className="absolute top-3 right-3 z-10 p-1 rounded-full bg-black/10 backdrop-blur-sm"
                  aria-label="Toggle Favorite"
              >
                  <HeartIcon filled={isFavorite} className="w-6 h-6 text-white" />
              </button>

              <button 
                  onClick={handlePrevImage} 
                  className="absolute top-1/2 left-2 transform -translate-y-1/2 bg-white/80 p-1 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10 hover:scale-110"
              >
                  <ChevronLeftIcon className="w-5 h-5 text-brand-dark" />
              </button>
              <button 
                  onClick={handleNextImage} 
                  className="absolute top-1/2 right-2 transform -translate-y-1/2 bg-white/80 p-1 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10 hover:scale-110"
              >
                  <ChevronRightIcon className="w-5 h-5 text-brand-dark" />
              </button>

              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex space-x-1.5 z-10">
                  {property.images.map((_, index) => (
                      <div 
                          key={index}
                          className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${currentImageIndex === index ? 'bg-white scale-110' : 'bg-white/50'}`} 
                      />
                  ))}
              </div>
          </div>
          <div className="mt-2">
              <h3 className="text-md font-semibold text-brand-dark truncate">{property.title[language]}</h3>
              <p className="text-sm text-brand-gray">{property.location}</p>
              <p className="text-md mt-1">
                  <span className="font-semibold text-brand-dark">{property.price} {t('currency')}</span>
                  <span className="text-brand-gray"> / {property.mode === 'Daily' ? t('per_night') : t('per_month')}</span>
              </p>
          </div>
      </NavLink>
    );
};


const PropertiesPage: React.FC = () => {
  const t = useTranslations();
  const { language } = useLanguage();
  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  
  const [showFavorites, setShowFavorites] = usePersistentState<boolean>('properties_show_favorites', false);
  const [view, setView] = usePersistentState<'grid' | 'map'>('properties_view', 'grid');

  const [filters, setFilters] = usePersistentState('properties_filters', {
    type: 'All',
    mode: 'All',
    location: '',
    price: 1000
  });

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({ 
      ...prev, 
      [name]: name === 'price' ? parseInt(value, 10) : value 
    }));
  };
  
  const filteredProperties = useMemo(() => {
    return PROPERTIES.filter(prop => {
        const typeMatch = filters.type === 'All' || prop.type === filters.type;
        const modeMatch = filters.mode === 'All' || prop.mode === filters.mode;
        const priceMatch = prop.price <= filters.price;
        const locationMatch = filters.location === '' || prop.location.toLowerCase().includes(filters.location.toLowerCase());
        const favoriteMatch = !showFavorites || favorites.includes(prop.id);
        return typeMatch && modeMatch && priceMatch && locationMatch && favoriteMatch;
    });
  }, [filters, favorites, showFavorites]);

  return (
    <div className="pt-20 bg-white">
      <section className="py-8 bg-white text-brand-dark text-center">
        <div className="container mx-auto px-6">
          <h1 className="text-3xl md:text-4xl font-bold font-inter">{t('properties_title')}</h1>
        </div>
      </section>

      {/* Filters Section */}
      <section className="sticky top-[76px] bg-white shadow-sm z-40 py-3 border-y border-brand-border">
        <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 items-center">
                <select name="type" onChange={handleFilterChange} value={filters.type} className="w-full text-sm border-brand-border focus:outline-none focus:ring-1 focus:ring-brand-pink focus:border-brand-pink rounded-lg text-brand-dark bg-white">
                    <option value="All">{t('all_types')}</option>
                    <option value="Apartment">{t('apartment')}</option>
                    <option value="Studio">{t('studio')}</option>
                    <option value="Duplex">{t('duplex')}</option>
                </select>
                <select name="mode" onChange={handleFilterChange} value={filters.mode} className="w-full text-sm border-brand-border focus:outline-none focus:ring-1 focus:ring-brand-pink focus:border-brand-pink rounded-lg text-brand-dark bg-white">
                    <option value="All">{t('all_modes')}</option>
                    <option value="Daily">{t('daily')}</option>
                    <option value="Monthly">{t('monthly')}</option>
                </select>
                 <input type="text" name="location" value={filters.location} onChange={handleFilterChange} className="w-full text-sm focus:ring-1 focus:ring-brand-pink focus:border-brand-pink shadow-sm border-brand-border rounded-lg text-brand-dark bg-white" placeholder={t('filter_location')} />
                 <div className="lg:col-span-2 flex items-center gap-3">
                    <input type="range" name="price" min="50" max="1000" step="50" value={filters.price} onChange={handleFilterChange} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer" />
                    <span className="text-sm text-brand-gray whitespace-nowrap">&le; {filters.price} {t('currency')}</span>
                </div>
                 <div className="flex items-center justify-end h-full space-x-2">
                    <label htmlFor="favorites" className="flex items-center cursor-pointer p-2 rounded-lg hover:bg-brand-light-gray" title={t('filter_favorites')}>
                        <HeartIcon filled={showFavorites} className={`w-5 h-5 transition-colors ${showFavorites ? 'text-brand-pink' : 'text-gray-500'}`}/>
                        <input type="checkbox" id="favorites" className="sr-only" checked={showFavorites} onChange={(e) => setShowFavorites(e.target.checked)} />
                    </label>
                    <div className="flex items-center space-x-1 bg-brand-light-gray p-1 rounded-lg">
                        <button onClick={() => setView('grid')} className={`p-1.5 rounded-md transition-colors ${view === 'grid' ? 'bg-white shadow-sm text-brand-dark' : 'text-brand-gray hover:bg-gray-200'}`} aria-label="Grid View">
                            <GridIcon className="w-5 h-5" />
                        </button>
                        <button onClick={() => setView('map')} className={`p-1.5 rounded-md transition-colors ${view === 'map' ? 'bg-white shadow-sm text-brand-dark' : 'text-brand-gray hover:bg-gray-200'}`} aria-label="Map View">
                            <MapIcon className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Properties Content */}
      <section className="py-12">
        <div className="container mx-auto px-6">
          {view === 'grid' ? (
             <>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-6 gap-y-10">
                  {filteredProperties.map(prop => (
                    <PropertyCard 
                      key={prop.id} 
                      property={prop} 
                      isFavorite={isFavorite(prop.id)}
                      onToggleFavorite={toggleFavorite}
                    />
                  ))}
                </div>
                {filteredProperties.length === 0 && (
                    <div className="col-span-full text-center py-12">
                        <p className="text-xl text-brand-gray">No properties match your criteria.</p>
                    </div>
                )}
             </>
          ) : (
            <PropertiesMap properties={filteredProperties} language={language} t={t} />
          )}
        </div>
      </section>
    </div>
  );
};

export default PropertiesPage;