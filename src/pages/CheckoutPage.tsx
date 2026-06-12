import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CreditCard, Lock, ChevronRight, Truck, MapPin } from 'lucide-react';
import { useCart, useApp } from '../store/AppContext';

export default function CheckoutPage() {
  const { cart, cartTotal, clearCart } = useCart();
  const { state } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('credit-card');
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', stateField: '', zip: '', country: 'US',
    sameAsShipping: true,
    cardNumber: '', cardName: '', cardExpiry: '', cardCVC: '',
  });

  const shipping = cartTotal > 50 ? 0 : 5.99;
  const tax = cartTotal * 0.08;
  const couponSavings = state.couponDiscount > 0 ? cartTotal * (state.couponDiscount / 100) : 0;
  const total = cartTotal + shipping + tax - couponSavings;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      clearCart();
      navigate('/order-success');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <p className="text-6xl mb-4">🛒</p>
          <h2 className="text-2xl font-bold text-dark-900 mb-2">Your cart is empty</h2>
          <Link to="/shop" className="text-primary-600 font-medium hover:text-primary-700 transition">
            Go Shopping →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 py-6">
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-dark-900">Checkout</h1>
          {/* Steps */}
          <div className="flex items-center gap-2 mt-4">
            {['Shipping', 'Payment', 'Review'].map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  step > i + 1 ? 'bg-green-500 text-white' : step === i + 1 ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-500'
                }`}>
                  {step > i + 1 ? '✓' : i + 1}
                </div>
                <span className={`text-sm font-medium ${step === i + 1 ? 'text-primary-600' : 'text-gray-500'}`}>{s}</span>
                {i < 2 && <ChevronRight className="w-4 h-4 text-gray-300" />}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-6 sm:py-8">
        <div className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit}>
              {step === 1 && (
                <div className="bg-white rounded-2xl p-6 border border-gray-100 animate-fade-in-up">
                  <h2 className="text-lg font-semibold text-dark-900 mb-4 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary-600" /> Shipping Information
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-dark-700 mb-1 block">First Name</label>
                      <input name="firstName" value={formData.firstName} onChange={handleChange} required className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-dark-700 mb-1 block">Last Name</label>
                      <input name="lastName" value={formData.lastName} onChange={handleChange} required className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-dark-700 mb-1 block">Email</label>
                      <input name="email" type="email" value={formData.email} onChange={handleChange} required className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-dark-700 mb-1 block">Phone</label>
                      <input name="phone" value={formData.phone} onChange={handleChange} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="text-sm font-medium text-dark-700 mb-1 block">Address</label>
                      <input name="address" value={formData.address} onChange={handleChange} required className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-dark-700 mb-1 block">City</label>
                      <input name="city" value={formData.city} onChange={handleChange} required className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-dark-700 mb-1 block">State</label>
                      <input name="stateField" value={formData.stateField} onChange={handleChange} required className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-dark-700 mb-1 block">ZIP Code</label>
                      <input name="zip" value={formData.zip} onChange={handleChange} required className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-dark-700 mb-1 block">Country</label>
                      <select name="country" value={formData.country} onChange={handleChange} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary-500/20">
                        <option value="US">United States</option>
                        <option value="CA">Canada</option>
                        <option value="GB">United Kingdom</option>
                      </select>
                    </div>
                  </div>
                  <button type="submit" className="w-full mt-6 py-3.5 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition flex items-center justify-center gap-2">
                    Continue to Payment <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {step === 2 && (
                <div className="bg-white rounded-2xl p-6 border border-gray-100 animate-fade-in-up">
                  <h2 className="text-lg font-semibold text-dark-900 mb-4 flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-primary-600" /> Payment Method
                  </h2>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                    {[
                      { id: 'credit-card', label: '💳 Credit Card' },
                      { id: 'paypal', label: '🅿️ PayPal' },
                      { id: 'apple-pay', label: '🍎 Apple Pay' },
                      { id: 'google-pay', label: '📱 Google Pay' },
                    ].map(m => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setPaymentMethod(m.id)}
                        className={`p-3 rounded-xl border-2 text-sm font-medium transition ${
                          paymentMethod === m.id
                            ? 'border-primary-500 bg-primary-50 text-primary-700'
                            : 'border-gray-200 hover:border-gray-300 text-gray-600'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>

                  {paymentMethod === 'credit-card' && (
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-dark-700 mb-1 block">Card Number</label>
                        <input name="cardNumber" placeholder="1234 5678 9012 3456" value={formData.cardNumber} onChange={handleChange} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary-500/20" />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-dark-700 mb-1 block">Name on Card</label>
                        <input name="cardName" value={formData.cardName} onChange={handleChange} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary-500/20" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium text-dark-700 mb-1 block">Expiry</label>
                          <input name="cardExpiry" placeholder="MM/YY" value={formData.cardExpiry} onChange={handleChange} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary-500/20" />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-dark-700 mb-1 block">CVC</label>
                          <input name="cardCVC" placeholder="123" value={formData.cardCVC} onChange={handleChange} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary-500/20" />
                        </div>
                      </div>
                    </div>
                  )}

                  {paymentMethod !== 'credit-card' && (
                    <div className="p-6 bg-gray-50 rounded-xl text-center">
                      <p className="text-gray-500 text-sm">You will be redirected to {paymentMethod.replace('-', ' ')} to complete your payment.</p>
                    </div>
                  )}

                  <div className="flex gap-3 mt-6">
                    <button type="button" onClick={() => setStep(1)} className="px-6 py-3.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition">
                      Back
                    </button>
                    <button type="submit" className="flex-1 py-3.5 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition flex items-center justify-center gap-2">
                      Review Order <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="bg-white rounded-2xl p-6 border border-gray-100 animate-fade-in-up">
                  <h2 className="text-lg font-semibold text-dark-900 mb-4">Review Your Order</h2>
                  
                  <div className="space-y-4 mb-6">
                    <div className="p-4 bg-gray-50 rounded-xl">
                      <h3 className="text-sm font-semibold text-dark-900 mb-2 flex items-center gap-2">
                        <Truck className="w-4 h-4 text-primary-600" /> Shipping to
                      </h3>
                      <p className="text-sm text-gray-600">{formData.firstName} {formData.lastName}</p>
                      <p className="text-sm text-gray-600">{formData.address}</p>
                      <p className="text-sm text-gray-600">{formData.city}, {formData.stateField} {formData.zip}</p>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-xl">
                      <h3 className="text-sm font-semibold text-dark-900 mb-2 flex items-center gap-2">
                        <CreditCard className="w-4 h-4 text-primary-600" /> Payment
                      </h3>
                      <p className="text-sm text-gray-600 capitalize">{paymentMethod.replace('-', ' ')}</p>
                    </div>

                    <div className="space-y-3">
                      {cart.map(item => (
                        <div key={item.product.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                          <img src={item.product.images[0]} alt="" className="w-12 h-12 rounded-lg object-cover" />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-dark-900 truncate">{item.product.name}</p>
                            <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                          </div>
                          <p className="text-sm font-semibold text-dark-900">${(item.product.price * item.quantity).toFixed(2)}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button type="button" onClick={() => setStep(2)} className="px-6 py-3.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition">
                      Back
                    </button>
                    <button type="submit" className="flex-1 py-3.5 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition flex items-center justify-center gap-2">
                      <Lock className="w-4 h-4" /> Place Order - ${total.toFixed(2)}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-5 border border-gray-100 sticky top-24">
              <h3 className="font-semibold text-dark-900 mb-4">Order Summary</h3>
              <div className="space-y-3 mb-4 max-h-48 overflow-y-auto">
                {cart.map(item => (
                  <div key={item.product.id} className="flex items-center gap-3">
                    <div className="relative">
                      <img src={item.product.images[0]} alt="" className="w-12 h-12 rounded-lg object-cover" />
                      <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-dark-900 truncate">{item.product.name}</p>
                    </div>
                    <p className="text-sm font-semibold">${(item.product.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-100 pt-3 space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-gray-600">Subtotal</span><span>${cartTotal.toFixed(2)}</span></div>
                <div className="flex justify-between"><span className="text-gray-600">Shipping</span><span className={shipping === 0 ? 'text-green-600' : ''}>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span></div>
                <div className="flex justify-between"><span className="text-gray-600">Tax</span><span>${tax.toFixed(2)}</span></div>
                {couponSavings > 0 && (
                  <div className="flex justify-between text-green-600"><span>Discount</span><span>-${couponSavings.toFixed(2)}</span></div>
                )}
                <div className="flex justify-between border-t border-gray-100 pt-2 font-bold text-dark-900 text-base">
                  <span>Total</span><span>${total.toFixed(2)}</span>
                </div>
              </div>
              <div className="mt-4 p-3 bg-green-50 rounded-xl text-center">
                <Lock className="w-4 h-4 text-green-600 mx-auto mb-1" />
                <p className="text-xs text-green-700 font-medium">256-bit SSL Encrypted</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
