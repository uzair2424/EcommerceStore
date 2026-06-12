import { Link } from 'react-router-dom';
import { CheckCircle, Package, Truck, MapPin, ArrowRight } from 'lucide-react';

export default function OrderSuccessPage() {
  const orderId = `PH-${Date.now().toString().slice(-8)}`;
  const trackingNumber = `TRACK${Math.random().toString(36).substring(2, 10).toUpperCase()}`;

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="max-w-lg w-full">
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center animate-fade-in-up">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-dark-900 mb-2">
            Order Confirmed! 🎉
          </h1>
          <p className="text-gray-500 mb-6">
            Thank you for your purchase. Your order has been placed successfully.
          </p>

          <div className="bg-gray-50 rounded-xl p-4 mb-6 space-y-2 text-left">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Order ID:</span>
              <span className="font-semibold text-dark-900">{orderId}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Tracking Number:</span>
              <span className="font-semibold text-dark-900">{trackingNumber}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Status:</span>
              <span className="font-semibold text-green-600">Processing</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Estimated Delivery:</span>
              <span className="font-semibold text-dark-900">3-5 Business Days</span>
            </div>
          </div>

          {/* Order Progress */}
          <div className="flex items-center justify-between mb-8 px-4">
            {[
              { icon: CheckCircle, label: 'Confirmed', active: true },
              { icon: Package, label: 'Packaging', active: false },
              { icon: Truck, label: 'Shipping', active: false },
              { icon: MapPin, label: 'Delivered', active: false },
            ].map((step, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-1 ${
                  step.active ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
                }`}>
                  <step.icon className="w-5 h-5" />
                </div>
                <span className={`text-xs ${step.active ? 'text-green-600 font-medium' : 'text-gray-400'}`}>
                  {step.label}
                </span>
              </div>
            ))}
          </div>

          <p className="text-sm text-gray-500 mb-6">
            A confirmation email has been sent to your email address with order details and tracking information.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              to="/track-order"
              className="flex-1 py-3 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition flex items-center justify-center gap-2"
            >
              Track Order
            </Link>
            <Link
              to="/shop"
              className="flex-1 py-3 border border-gray-200 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition flex items-center justify-center gap-2"
            >
              Continue Shopping <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
