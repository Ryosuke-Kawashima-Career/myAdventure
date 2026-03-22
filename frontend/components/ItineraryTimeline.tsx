'use client';
import { ItineraryItem, ServiceType } from '@/lib/types';

const TYPE_ICONS: Record<ServiceType, string> = {
  FLIGHT: '✈',
  HOTEL: '🏨',
  RESTAURANT: '🍽',
  TRANSIT: '🚌',
};

const DOT_COLORS: Record<ServiceType, string> = {
  FLIGHT: 'ring-blue-500 bg-blue-500',
  HOTEL: 'ring-green-500 bg-green-500',
  RESTAURANT: 'ring-orange-500 bg-orange-500',
  TRANSIT: 'ring-purple-500 bg-purple-500',
};

const BADGE_COLORS: Record<ServiceType, string> = {
  FLIGHT: 'bg-blue-100 text-blue-800',
  HOTEL: 'bg-green-100 text-green-800',
  RESTAURANT: 'bg-orange-100 text-orange-800',
  TRANSIT: 'bg-purple-100 text-purple-800',
};

interface Props {
  items: ItineraryItem[];
}

export default function ItineraryTimeline({ items }: Props) {
  if (items.length === 0) return null;

  // Group by date (YYYY-MM-DD)
  const grouped: Record<string, ItineraryItem[]> = {};
  for (const item of items) {
    const date = item.serviceDateTime.split('T')[0];
    (grouped[date] ??= []).push(item);
  }
  const sortedDates = Object.keys(grouped).sort();

  return (
    <div className="space-y-10">
      {sortedDates.map((date) => (
        <section key={date}>
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-widest mb-4">
            {new Date(date + 'T00:00:00').toLocaleDateString('en-US', {
              weekday: 'long',
              month: 'long',
              day: 'numeric',
              year: 'numeric',
            })}
          </h2>

          <div className="relative">
            {/* Vertical timeline rail */}
            <div className="absolute left-5 top-2 bottom-2 w-px bg-gray-200" aria-hidden />

            <div className="space-y-4">
              {grouped[date].map((item) => {
                const time = new Date(item.serviceDateTime).toLocaleTimeString('en-US', {
                  hour: '2-digit',
                  minute: '2-digit',
                });

                return (
                  <div key={item.id} className="relative pl-12">
                    {/* Timeline dot */}
                    <div
                      className={`absolute left-3 top-4 w-4 h-4 rounded-full border-2 border-white ring-2 ${DOT_COLORS[item.serviceType]}`}
                      aria-hidden
                    />

                    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
                      {/* Header row */}
                      <div className="flex items-start justify-between gap-4">
                        <div className="space-y-1 flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span
                              className={`text-xs font-semibold px-2 py-0.5 rounded-full ${BADGE_COLORS[item.serviceType]}`}
                            >
                              {TYPE_ICONS[item.serviceType]} {item.serviceType}
                            </span>
                            <span className="text-sm text-gray-500">{time}</span>
                          </div>
                          <p className="font-medium text-gray-900">{item.summary}</p>
                          <p className="text-sm text-gray-500">{item.details}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="font-bold text-gray-900">${item.price}</p>
                          <p className="text-xs text-gray-400">{item.currency}</p>
                        </div>
                      </div>

                      {/* Procedure checklist */}
                      {item.procedures.length > 0 && (
                        <div className="mt-3 pt-3 border-t border-gray-100">
                          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">
                            Checklist
                          </p>
                          <ul className="space-y-1">
                            {item.procedures.map((p, i) => (
                              <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                                <span className="text-gray-300 mt-0.5 select-none">☐</span>
                                <span>{p}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
