import { useState, useEffect, useCallback } from 'react';

const FAVORITES_KEY = 'syndiwise_favorites';

export const useFavorites = () => {
    const [favorites, setFavorites] = useState<number[]>([]);

    useEffect(() => {
        try {
            const storedFavorites = localStorage.getItem(FAVORITES_KEY);
            if (storedFavorites) {
                setFavorites(JSON.parse(storedFavorites));
            }
        } catch (error) {
            console.error("Failed to parse favorites from localStorage", error);
            setFavorites([]);
        }
    }, []);

    const saveFavorites = (newFavorites: number[]) => {
        try {
            localStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites));
            setFavorites(newFavorites);
        } catch (error) {
            console.error("Failed to save favorites to localStorage", error);
        }
    };

    const toggleFavorite = useCallback((propertyId: number) => {
        const newFavorites = favorites.includes(propertyId)
            ? favorites.filter(id => id !== propertyId)
            : [...favorites, propertyId];
        saveFavorites(newFavorites);
    }, [favorites]);

    const isFavorite = useCallback((propertyId: number): boolean => {
        return favorites.includes(propertyId);
    }, [favorites]);

    return { favorites, toggleFavorite, isFavorite };
};