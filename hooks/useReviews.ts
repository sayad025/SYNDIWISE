import { useState, useCallback } from 'react';
import { Review } from '../types';

const REVIEWS_KEY = 'syndiwise_reviews';

const getAllReviews = (): Review[] => {
    try {
        if (typeof window === 'undefined' || !window.localStorage) {
            return [];
        }
        const storedReviews = localStorage.getItem(REVIEWS_KEY);
        return storedReviews ? JSON.parse(storedReviews) : [];
    } catch (error) {
        console.error("Failed to parse reviews from localStorage", error);
        return [];
    }
};

const saveAllReviews = (reviews: Review[]) => {
    try {
         if (typeof window === 'undefined' || !window.localStorage) {
            return;
        }
        localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviews));
    } catch (error) {
        console.error("Failed to save reviews to localStorage", error);
    }
};


export const useReviews = (propertyId: number | null) => {
    const [allReviews, setAllReviews] = useState<Review[]>(getAllReviews);

    const reviewsForProperty = propertyId !== null ? allReviews.filter(r => r.propertyId === propertyId) : [];

    const addReview = useCallback((reviewData: Omit<Review, 'id' | 'date' | 'propertyId'>) => {
        if (propertyId === null) return;

        const newReview: Review = {
            ...reviewData,
            id: new Date().toISOString() + Math.random(),
            date: new Date().toISOString(),
            propertyId,
        };
        
        const updatedReviews = [...allReviews, newReview];
        saveAllReviews(updatedReviews);
        setAllReviews(updatedReviews);
    }, [allReviews, propertyId]);

    return { reviews: reviewsForProperty, addReview };
};
