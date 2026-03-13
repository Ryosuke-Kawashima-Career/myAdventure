'use client';
import { useState, FormEvent } from 'react';
import { ServiceType } from '@/lib/types';

interface Props {
  onSearch: (params: {
    origin: string;
    destination: string;
    departureDate: string;
    returnDate?: string;
    serviceTypes: ServiceType[];
  }) => void;
  loading: boolean;
}

const ALL_TYPES: ServiceType[] = ['FLIGHT', 'HOTEL', 'RESTAURANT', 'TRANSIT'];
const LABELS: Record<ServiceType, string> = { FLIGHT: '✈ Flights', HOTEL: '🏨 Hotels', RESTAURANT: '🍽 Restaurants', TRANSIT: '🚌 Transit' };

export default function SearchForm({ onSearch, loading }: Props) {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [serviceTypes, setServiceTypes] = useState<ServiceType[]>([...ALL_TYPES]);

  const toggleType = (t: ServiceType) =>
    setServiceTypes(prev => prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearch({ origin, destination, departureDate, returnDate: returnDate || undefined, serviceTypes });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-6 space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">From</label>
          <input value={origin} onChange={e => setOrigin(e.target.value)} required
            placeholder="e.g. New York" className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">To</label>
          <input value={destination} onChange={e => setDestination(e.target.value)} required
            placeholder="e.g. Tokyo" className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Departure</label>
          <input type="date" value={departureDate} onChange={e => setDepartureDate(e.target.value)} required
            className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Return (optional)</label>
          <input type="date" value={returnDate} onChange={e => setReturnDate(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {ALL_TYPES.map(t => (
          <button key={t} type="button" onClick={() => toggleType(t)}
            className={`px-3 py-1 rounded-full text-sm font-medium border transition ${serviceTypes.includes(t) ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-600 border-gray-300'}`}>
            {LABELS[t]}
          </button>
        ))}
      </div>
      <button type="submit" disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold py-2 rounded-lg transition">
        {loading ? 'Searching…' : 'Search'}
      </button>
    </form>
  );
}
