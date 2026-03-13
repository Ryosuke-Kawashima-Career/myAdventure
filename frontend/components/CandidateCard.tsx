'use client';
import { CandidateDTO } from '@/lib/types';
import { useCartStore } from '@/lib/store';

const TYPE_COLORS: Record<string, string> = {
  FLIGHT: 'bg-blue-100 text-blue-800',
  HOTEL: 'bg-green-100 text-green-800',
  RESTAURANT: 'bg-orange-100 text-orange-800',
  TRANSIT: 'bg-purple-100 text-purple-800',
};
const TYPE_ICONS: Record<string, string> = { FLIGHT: '✈', HOTEL: '🏨', RESTAURANT: '🍽', TRANSIT: '🚌' };

interface Props { candidate: CandidateDTO; }

export default function CandidateCard({ candidate }: Props) {
  const { addItem, removeItem, items } = useCartStore();
  const inCart = items.some(i => i.id === candidate.id);

  const dt = new Date(candidate.serviceDateTime);
  const formattedDate = dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  const formattedTime = dt.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 flex flex-col gap-2 hover:shadow-md transition">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${TYPE_COLORS[candidate.serviceType]}`}>
            {TYPE_ICONS[candidate.serviceType]} {candidate.serviceType}
          </span>
        </div>
        <span className="text-lg font-bold text-gray-900">${candidate.price} <span className="text-xs font-normal text-gray-500">{candidate.currency}</span></span>
      </div>
      <p className="font-medium text-gray-800">{candidate.summary}</p>
      <p className="text-sm text-gray-500">{candidate.details}</p>
      <p className="text-xs text-gray-400">{formattedDate} · {formattedTime}</p>
      <button
        onClick={() => inCart ? removeItem(candidate.id) : addItem(candidate)}
        className={`mt-auto w-full py-1.5 rounded-lg text-sm font-semibold transition ${inCart ? 'bg-red-50 text-red-600 border border-red-200 hover:bg-red-100' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
        {inCart ? 'Remove from Cart' : 'Add to Cart'}
      </button>
    </div>
  );
}
