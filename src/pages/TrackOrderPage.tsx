import { useState } from 'react';
import { Search, Package, Truck, CheckCircle, MapPin, Clock } from 'lucide-react';

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState('');
  const [tracked, setTracked] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (orderId.trim()) setTracked(true);
  };

  const trackingSteps = [
    { icon: CheckCircle, label: 'Order Confirmed', date: 'Dec 20, 2024 - 10:30 AM', done: true },
    { icon: Package, label: 'Packed & Ready', date: 'Dec 21, 2024 - 2:15 PM', done: true },
    { icon: Truck, label: 'In Transit', date: 'Dec 22, 2024 - 8:00 AM', done: true },
    { icon: MapPin, label: 'Out for Delivery', date: 'Estimated Dec 23, 2024', done: false },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-gradient-to-r from-primary-700 to-primary-900 py-12">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-white mb-2">Track Your Order</h1>
          <p className="text-primary-200 text-sm sm:text-base mb-6">Enter your order ID to see real-time shipping updates</p>
          <form onSubmit={handleTrack} className="flex gap-2 max-w-md mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                placeholder="Enter Order ID (e.g., PH-12345678)"
                className="w-full pl-10 pr-4 py-3 rounded-xl text-sm outline-none"
              />
            </div>
            <button type="submit" className="px-6 py-3 bg-dark-900 text-white font-medium rounded-xl hover:bg-dark-800 transition text-sm">
              Track
            </button>
          </form>
        </div>
      </div>

      {tracked && (
        <div className="max-w-2xl mx-auto px-4 py-8 animate-fade-in-up">
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
              <div>
                <p className="text-sm text-gray-500">Order ID</p>
                <p className="font-bold text-dark-900">{orderId || 'PH-12345678'}</p>
              </div>
              <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded-full flex items-center gap-1">
                <Clock className="w-3 h-3" /> In Transit
              </span>
            </div>

            <div className="space-y-0">
              {trackingSteps.map((step, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      step.done ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
                    }`}>
                      <step.icon className="w-5 h-5" />
                    </div>
                    {i < trackingSteps.length - 1 && (
                      <div className={`w-0.5 h-12 ${step.done ? 'bg-green-300' : 'bg-gray-200'}`} />
                    )}
                  </div>
                  <div className="pb-8">
                    <p className={`font-semibold text-sm ${step.done ? 'text-dark-900' : 'text-gray-400'}`}>
                      {step.label}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">{step.date}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 p-4 bg-primary-50 rounded-xl">
              <p className="text-sm text-primary-700 font-medium">📦 Your package is on its way!</p>
              <p className="text-xs text-primary-600 mt-1">Expected delivery: Dec 23, 2024</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
