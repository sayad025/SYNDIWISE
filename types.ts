
import React from 'react';

export enum Language {
  EN = 'en',
  FR = 'fr',
  AR = 'ar'
}

export interface Service {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface Property {
  id: number;
  title: Record<Language, string>;
  type: 'Apartment' | 'Studio' | 'Duplex';
  mode: 'Daily' | 'Monthly';
  price: number;
  location: string;
  surface: number;
  rooms: number;
  amenities: Record<Language, string[]>;
  images: string[];
  lat: number;
  lng: number;
}

export interface Testimonial {
  id: number;
  name: string;
  location: string;
  quote: Record<Language, string>;
  image: string;
}

export interface Review {
  id: string;
  propertyId: number;
  author: string;
  rating: number; // 1-5
  comment: string;
  date: string; // ISO Date string
}
