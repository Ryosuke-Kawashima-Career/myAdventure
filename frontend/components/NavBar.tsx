'use client';
import Link from 'next/link';
import { useCartStore } from '@/lib/store';

export default function NavBar() {
  const count = useCartStore(s => s.items.length);
  return (
    <nav className="bg-white border-b shadow-sm sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-blue-600">myAdventure</Link>
        <div className="flex items-center gap-6 text-sm font-medium text-gray-600">
          <Link href="/" className="hover:text-blue-600 transition">Search</Link>
          <Link href="/cart" className="hover:text-blue-600 transition relative">
            Cart
            {count > 0 && (
              <span className="absolute -top-2 -right-3 bg-blue-600 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">{count}</span>
            )}
          </Link>
          <Link href="/itinerary" className="hover:text-blue-600 transition">Itinerary</Link>
        </div>
      </div>
    </nav>
  );
}
