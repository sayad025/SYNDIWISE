import React, { useEffect, useRef } from 'react';
import { Property, Language } from '../types';

// This is needed because Leaflet is loaded from a CDN script, not as a module
declare var L: any; 

interface PropertiesMapProps {
    properties: Property[];
    language: Language;
    t: (key: string) => string;
}

const PropertiesMap: React.FC<PropertiesMapProps> = ({ properties, language, t }) => {
    const mapContainerRef = useRef<HTMLDivElement>(null);
    const mapRef = useRef<any>(null); // To hold the map instance
    const markersRef = useRef<any[]>([]); // To hold marker instances

    // Initialize map
    useEffect(() => {
        if (mapContainerRef.current && !mapRef.current) {
            mapRef.current = L.map(mapContainerRef.current).setView([35.578, -5.368], 13); // Centered on Tétouan
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            }).addTo(mapRef.current);
        }
    }, []);

    // Update markers when properties change
    useEffect(() => {
        if (!mapRef.current) return;

        // Clear existing markers
        markersRef.current.forEach(marker => marker.remove());
        markersRef.current = [];

        // Add new markers
        properties.forEach(property => {
            const priceText = `${property.price} ${t('currency')}`;
            const popupContent = `
                <div class="w-64 font-inter text-sm">
                    <a href="#/properties/${property.id}" class="block">
                        <img src="${property.images[0]}" alt="${property.title[language]}" class="w-full h-32 object-cover rounded-lg mb-2" />
                        <h4 class="font-semibold truncate text-brand-dark">${property.title[language]}</h4>
                    </a>
                    <p class="text-brand-gray">${property.location}</p>
                    <p class="mt-1">
                        <span class="font-semibold text-brand-dark">${priceText}</span> 
                        <span class="text-brand-gray">/ ${property.mode === 'Daily' ? t('per_night') : t('per_month')}</span>
                    </p>
                </div>
            `;

            const marker = L.marker([property.lat, property.lng])
                .addTo(mapRef.current)
                .bindPopup(popupContent, { closeButton: false, minWidth: 256 });
            
            markersRef.current.push(marker);
        });

    }, [properties, language, t]);

    return <div ref={mapContainerRef} className="w-full h-[75vh] rounded-lg shadow-lg z-0" />;
};

export default PropertiesMap;