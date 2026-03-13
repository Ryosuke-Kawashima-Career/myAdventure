'use client';
import { useCartStore } from '@/lib/store';

export default function CartPage() {
  const { items, removeItem, clear } = useCartStore();
  const total = items.reduce((sum, i) => sum + Number(i.price), 0);

  if (items.length === 0) return (
    <div className="text-center py-20 text-gray-400">
      <p className="text-5xl mb-4">🛒</p>
      <p className="text-lg">Your cart is empty</p>
    </div>
  );

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Your Cart</h1>
      <div className="space-y-3">
        {items.map(item => (
          <div key={item.id} className="bg-white rounded-xl border border-gray-200 p-4 flex items-center justify-between gap-4">
            <div>
              <p className="font-medium text-gray-800">{item.summary}</p>
              <p className="text-sm text-gray-500">{item.details}</p>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <span className="font-bold text-gray-900">${item.price}</span>
              <button onClick={() => removeItem(item.id)}
                className="text-sm text-red-500 hover:text-red-700 transition">Remove</button>
            </div>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-xl border p-4 flex items-center justify-between">
        <span className="font-semibold text-gray-700">Total</span>
        <span className="text-xl font-bold text-gray-900">${total.toFixed(2)}</span>
      </div>
      <div className="flex gap-3">
        <button onClick={clear} className="border border-gray-300 px-4 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-50">Clear Cart</button>
        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700">Confirm Booking</button>
      </div>
    </div>
  );
}
