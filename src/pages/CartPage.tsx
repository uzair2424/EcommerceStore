import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, Tag, ArrowRight, Truck } from 'lucide-react';
import { useCart, useApp } from '../store/AppContext';
import { useState } from 'react';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const { state, dispatch } = useApp();
  const [couponInput, setCouponInput] = useState('');
  const [shippingZip, setShippingZip] = useState('');

  const shipping = cartTotal > 50 ? 0 : 5.99;
  const tax = cartTotal * 0.08;
  const couponSavings = state.couponDiscount > 0 ? cartTotal * (state.couponDiscount / 100) : 0;
  const total = cartTotal + shipping + tax - couponSavings;

  const applyCoupon = () => {
    const coupons: Record<string, number> = { 'PAWS10': 10, 'PAWS20': 20, 'WELCOME15': 15 };
    const discount = coupons[couponInput.toUpperCase()];
    if (discount) {
      dispatch({ type: 'APPLY_COUPON', payload: { code: couponInput.toUpperCase(), discount } });
      dispatch({ type: 'ADD_NOTIFICATION', payload: { message: `Coupon applied! ${discount}% off`, type: 'success' } });
    } else {
      dispatch({ type: 'ADD_NOTIFICATION', payload: { message: 'Invalid coupon code', type: 'error' } });
    }
    setCouponInput('');
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="text-center">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-10 h-10 text-gray-400" />
          </div>
          <h2 className="text-2xl font-display font-bold text-dark-900 mb-2">Your cart is empty</h2>
          <p className="text-gray-500 mb-6">Looks like you haven't added any products yet</p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition"
          >
            <ShoppingBag className="w-4 h-4" /> Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-dark-900">Shopping Cart</h1>
          <p className="text-gray-500 text-sm mt-1">{cart.length} item{cart.length !== 1 ? 's' : ''} in your cart</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map(item => (
              <div key={item.product.id} className="bg-white rounded-2xl p-4 sm:p-6 border border-gray-100 flex gap-4">
                <Link to={`/product/${item.product.id}`} className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden flex-shrink-0">
                  <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                </Link>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <div>
                      <Link to={`/product/${item.product.id}`}>
                        <h3 className="font-semibold text-dark-900 hover:text-primary-600 transition text-sm sm:text-base line-clamp-2">
                          {item.product.name}
                        </h3>
                      </Link>
                      <p className="text-xs text-gray-500 mt-0.5">{item.product.brand}</p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="p-1.5 text-gray-400 hover:text-red-500 transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex items-end justify-between mt-3">
                    <div className="flex items-center bg-gray-100 rounded-lg">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="p-2 hover:bg-gray-200 rounded-l-lg transition"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="p-2 hover:bg-gray-200 rounded-r-lg transition"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-dark-900">${(item.product.price * item.quantity).toFixed(2)}</p>
                      {item.quantity > 1 && (
                        <p className="text-xs text-gray-500">${item.product.price.toFixed(2)} each</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <div className="flex justify-between items-center pt-4">
              <button
                onClick={clearCart}
                className="text-sm text-red-600 hover:text-red-700 font-medium transition"
              >
                Clear Cart
              </button>
              <Link to="/shop" className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1 transition">
                Continue Shopping <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>

          {/* Order Summary */}
          <div className="space-y-4">
            {/* Coupon */}
            <div className="bg-white rounded-2xl p-5 border border-gray-100">
              <h3 className="font-semibold text-dark-900 mb-3 flex items-center gap-2">
                <Tag className="w-4 h-4 text-primary-600" /> Coupon Code
              </h3>
              {state.couponCode ? (
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-xl">
                  <span className="text-sm font-medium text-green-700">
                    {state.couponCode} ({state.couponDiscount}% off)
                  </span>
                  <button
                    onClick={() => dispatch({ type: 'REMOVE_COUPON' })}
                    className="text-xs text-red-500 hover:text-red-700 font-medium"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Enter code"
                    className="flex-1 px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary-500/20"
                  />
                  <button
                    onClick={applyCoupon}
                    className="px-4 py-2.5 bg-dark-900 text-white text-sm font-medium rounded-xl hover:bg-dark-800 transition"
                  >
                    Apply
                  </button>
                </div>
              )}
              <p className="text-xs text-gray-400 mt-2">Try: PAWS10, PAWS20, WELCOME15</p>
            </div>

            {/* Shipping Estimate */}
            <div className="bg-white rounded-2xl p-5 border border-gray-100">
              <h3 className="font-semibold text-dark-900 mb-3 flex items-center gap-2">
                <Truck className="w-4 h-4 text-primary-600" /> Estimate Shipping
              </h3>
              <input
                type="text"
                value={shippingZip}
                onChange={(e) => setShippingZip(e.target.value)}
                placeholder="Enter ZIP code"
                className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary-500/20"
              />
              {cartTotal > 50 && (
                <p className="text-xs text-green-600 font-medium mt-2">🎉 You qualify for free shipping!</p>
              )}
            </div>

            {/* Summary */}
            <div className="bg-white rounded-2xl p-5 border border-gray-100">
              <h3 className="font-semibold text-dark-900 mb-4">Order Summary</h3>
              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium text-dark-900">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className={`font-medium ${shipping === 0 ? 'text-green-600' : 'text-dark-900'}`}>
                    {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax (8%)</span>
                  <span className="font-medium text-dark-900">${tax.toFixed(2)}</span>
                </div>
                {couponSavings > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Coupon Discount</span>
                    <span className="font-medium">-${couponSavings.toFixed(2)}</span>
                  </div>
                )}
                <div className="border-t border-gray-100 pt-2.5 flex justify-between">
                  <span className="font-semibold text-dark-900">Total</span>
                  <span className="font-bold text-lg text-dark-900">${total.toFixed(2)}</span>
                </div>
              </div>
              <Link
                to="/checkout"
                className="w-full mt-4 py-3.5 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition flex items-center justify-center gap-2 shadow-lg shadow-primary-600/20 block text-center"
              >
                Proceed to Checkout <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Payment Methods */}
            <div className="text-center">
              <p className="text-xs text-gray-500 mb-2">Secure payment with</p>
              <div className="flex justify-center gap-2 flex-wrap">
                {['💳 Visa', '💳 MC', '🅿️ PayPal', '🍎 Pay', '📱 GPay'].map(m => (
                  <span key={m} className="text-xs bg-gray-100 text-gray-500 px-2.5 py-1 rounded-lg">{m}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
