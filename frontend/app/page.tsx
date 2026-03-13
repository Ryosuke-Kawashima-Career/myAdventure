'use client';
import { useState } from 'react';
import SearchForm from '@/components/SearchForm';
import CandidateCard from '@/components/CandidateCard';
import { searchCandidates } from '@/lib/api';
import { CandidateDTO, ServiceType } from '@/lib/types';

const GROUP_LABELS: Record<ServiceType, string> = {
  FLIGHT: '✈ Flights', HOTEL: '🏨 Hotels', RESTAURANT: '🍽 Restaurants', TRANSIT: '🚌 Transit',
};

export default function HomePage() {
  const [results, setResults] = useState<CandidateDTO[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);

  const handleSearch = async (params: Parameters<typeof searchCandidates>[0]) => {
    setLoading(true);
    setError('');
    setSearched(true);
    try {
      const data = await searchCandidates(params);
      setResults(data);
    } catch (e) {
      setError('Search failed. Make sure the backend is running on port 8080.');
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const grouped = results.reduce<Record<string, CandidateDTO[]>>((acc, c) => {
    (acc[c.serviceType] ??= []).push(c);
    return acc;
  }, {});

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2 pt-4">
        <h1 className="text-3xl font-bold text-gray-900">Plan your next adventure</h1>
        <p className="text-gray-500">Search flights, hotels, restaurants and transit in one place</p>
      </div>

      <SearchForm onSearch={handleSearch} loading={loading} />

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-4 text-sm">{error}</div>
      )}

      {searched && !loading && results.length === 0 && !error && (
        <p className="text-center text-gray-500">No results found. Try different dates or destinations.</p>
      )}

      {Object.entries(grouped).map(([type, candidates]) => (
        <section key={type}>
          <h2 className="text-lg font-semibold text-gray-800 mb-3">{GROUP_LABELS[type as ServiceType]}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {candidates.map(c => <CandidateCard key={c.id} candidate={c} />)}
          </div>
        </section>
      ))}
    </div>
  );
}
