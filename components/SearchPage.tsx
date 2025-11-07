import React, { useState } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { useTranslations } from '../hooks/useTranslations';

interface SearchFilters {
  type: string | null;
  mode: string | null;
  location: string | null;
  price_min: number | null;
  price_max: number | null;
}

const SearchPage: React.FC = () => {
  const t = useTranslations();
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<SearchFilters | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async () => {
    if (!query) return;

    setIsLoading(true);
    setError(null);
    setFilters(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

      const responseSchema = {
        type: Type.OBJECT,
        properties: {
          type: { type: Type.STRING, description: 'The type of property, e.g., apartment, villa, studio.' },
          mode: { type: Type.STRING, description: 'The transaction mode, e.g., rent, buy, sale.' },
          location: { type: Type.STRING, description: 'The specific neighborhood or area within Tétouan, Morocco. Null if not specified.' },
          price_min: { type: Type.NUMBER, description: 'The minimum price. 0 if not specified.' },
          price_max: { type: Type.NUMBER, description: 'The maximum price. Null if not specified.' },
        },
      };

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `You are an expert real estate search filter extractor. Analyze the user's query and extract the property type, transaction mode, price range, and location. The location MUST be a neighborhood or area within Tétouan, Morocco (e.g., Martil, Wilaya, Old Medina). If no specific Tétouan location is mentioned, return null for the location. Return the result in JSON format. Query: "${query}"`,
        config: {
          responseMimeType: "application/json",
          responseSchema,
        },
      });
      
      const parsedFilters = JSON.parse(response.text);
      setFilters(parsedFilters);

    } catch (err) {
      console.error(err);
      setError("Failed to analyze the query. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="pt-20 bg-brand-light-gray min-h-screen">
      <section className="py-16 bg-white text-brand-dark text-center border-b border-brand-border">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold font-inter">{t('search_page_title')}</h1>
          <p className="mt-4 text-lg max-w-3xl mx-auto text-brand-gray">{t('search_page_subtitle')}</p>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-6 max-w-2xl">
          <div className="bg-white p-8 rounded-2xl shadow-xl border border-brand-border">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('search_placeholder')}
                className="flex-grow focus:ring-brand-pink focus:border-brand-pink block w-full shadow-sm sm:text-sm border-brand-border rounded-md p-3 text-brand-dark bg-white"
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              />
              <button
                onClick={handleSearch}
                disabled={isLoading}
                className="inline-flex justify-center py-3 px-6 border border-transparent shadow-sm text-base font-medium rounded-full text-white bg-brand-pink hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-pink transition-all duration-300 transform hover:scale-105 disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Analyzing...' : t('search_button')}
              </button>
            </div>
          </div>
          
          {isLoading && <div className="text-center mt-8">Loading...</div>}
          {error && <div className="text-center mt-8 text-red-500">{error}</div>}
          
          {filters && (
            <div className="mt-8 bg-white p-8 rounded-2xl shadow-xl border border-brand-border">
              <h2 className="text-2xl font-bold text-brand-dark mb-4">{t('search_results_title')}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-lg text-brand-dark">
                <p><strong>{t('search_result_type')}:</strong> {filters.type || 'N/A'}</p>
                <p><strong>{t('search_result_mode')}:</strong> {filters.mode || 'N/A'}</p>
                <p><strong>{t('search_result_location')}:</strong> {filters.location || 'Any in Tétouan'}</p>
                <p><strong>{t('search_result_price')}:</strong> {filters.price_min ?? 0} - {filters.price_max ?? 'Any'}</p>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default SearchPage;