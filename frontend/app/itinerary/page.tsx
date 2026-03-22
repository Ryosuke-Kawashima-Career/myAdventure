'use client';
import { useEffect, useState } from 'react';
import ItineraryTimeline from '@/components/ItineraryTimeline';
import { getItinerary } from '@/lib/api';
import { ItineraryItem } from '@/lib/types';

// Using a fixed demo session ID until Phase 4 (Cart & Booking) wires up real sessions
const SESSION_ID = 'demo-session';

export default function ItineraryPage() {
  const [items, setItems] = useState<ItineraryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getItinerary(SESSION_ID)
      .then(setItems)
      .catch(() =>
        setError('Could not load itinerary. Make sure the backend is running on port 8080.')
      )
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="text-center py-20 text-gray-400">
        <p className="text-lg animate-pulse">Loading itinerary…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-4 text-sm">
        {error}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-20 text-gray-400">
        <p className="text-5xl mb-4">🗓</p>
        <p className="text-lg font-medium">No confirmed reservations yet</p>
        <p className="text-sm mt-2">
          Search for services and add them to your cart to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Your Itinerary</h1>
      <ItineraryTimeline items={items} />
    </div>
  );
}
