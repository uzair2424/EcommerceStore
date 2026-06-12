import { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, MapPin, Package, Heart, CreditCard, LogOut, Edit, Plus, Star, Gift, Award } from 'lucide-react';
import { useApp, useWishlist } from '../store/AppContext';
import { products } from '../data/products';

export default function DashboardPage() {
  const { state, dispatch } = useApp();
  const { wishlist } = useWishlist();
  const [activeTab, setActiveTab] = useState('profile');

  const mockOrders = [
    { id: 'PH-12345678', date: '2024-12-10', status: 'delivered', items: 3, total: 124.97 },
    { id: 'PH-12345679', date: '2024-12-15', status: 'shipped', items: 2, total: 74.98 },
    { id: 'PH-12345680', date: '2024-12-20', status: 'processing', items: 1, total: 49.99 },
  ];

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'orders', label: 'Orders', icon: Package },
    { id: 'addresses', label: 'Addresses', icon: MapPin },
    { id: 'wishlist', label: 'Wishlist', icon: Heart },
    { id: 'payments', label: 'Payments', icon: CreditCard },
    { id: 'rewards', label: 'Rewards', icon: Gift },
  ];

  const userName = state.user?.name || 'John Doe';
  const userEmail = state.user?.email || 'john@example.com';

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-gradient-to-r from-primary-700 to-primary-900 py-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-white text-2xl font-bold">
              {userName.charAt(0)}
            </div>
            <div>
              <h1 className="text-2xl font-display font-bold text-white">{userName}</h1>
              <p className="text-primary-200 text-sm">{userEmail}</p>
              <div className="flex items-center gap-1 mt-1">
                <Award className="w-4 h-4 text-yellow-400" />
                <span className="text-primary-200 text-xs">{state.user?.loyaltyPoints || 250} Points</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar */}
          <aside className="lg:w-56 flex-shrink-0">
            <nav className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition ${
                    activeTab === tab.id
                      ? 'bg-primary-50 text-primary-700 border-l-4 border-primary-600'
                      : 'text-gray-600 hover:bg-gray-50 border-l-4 border-transparent'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
              <button
                onClick={() => dispatch({ type: 'LOGOUT' })}
                className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 border-l-4 border-transparent transition"
              >
                <LogOut className="w-4 h-4" /> Logout
              </button>
            </nav>
          </aside>

          {/* Content */}
          <div className="flex-1">
            {activeTab === 'profile' && (
              <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold text-dark-900">Profile Information</h2>
                  <button className="text-sm text-primary-600 font-medium flex items-center gap-1 hover:text-primary-700">
                    <Edit className="w-3.5 h-3.5" /> Edit
                  </button>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { label: 'Full Name', value: userName },
                    { label: 'Email', value: userEmail },
                    { label: 'Phone', value: '+1 (555) 123-4567' },
                    { label: 'Member Since', value: 'January 2024' },
                  ].map(field => (
                    <div key={field.label} className="p-3 bg-gray-50 rounded-xl">
                      <label className="text-xs text-gray-500 font-medium">{field.label}</label>
                      <p className="text-sm text-dark-900 font-medium mt-0.5">{field.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <h2 className="text-lg font-semibold text-dark-900 mb-4">Order History</h2>
                <div className="space-y-3">
                  {mockOrders.map(order => (
                    <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                      <div>
                        <p className="font-semibold text-dark-900 text-sm">{order.id}</p>
                        <p className="text-xs text-gray-500">{order.date} • {order.items} items</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-dark-900">${order.total.toFixed(2)}</p>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                          order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                          order.status === 'shipped' ? 'bg-blue-100 text-blue-700' :
                          'bg-yellow-100 text-yellow-700'
                        }`}>
                          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'addresses' && (
              <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-dark-900">Saved Addresses</h2>
                  <button className="text-sm text-primary-600 font-medium flex items-center gap-1"><Plus className="w-3.5 h-3.5" /> Add New</button>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-4 border-2 border-primary-200 bg-primary-50 rounded-xl relative">
                    <span className="absolute top-2 right-2 text-xs bg-primary-600 text-white px-2 py-0.5 rounded-full">Default</span>
                    <p className="font-semibold text-dark-900 text-sm">Home</p>
                    <p className="text-sm text-gray-600 mt-1">123 Pet Street, Furville, NY 10001</p>
                  </div>
                  <div className="p-4 border border-gray-200 rounded-xl">
                    <p className="font-semibold text-dark-900 text-sm">Office</p>
                    <p className="text-sm text-gray-600 mt-1">456 Business Ave, Suite 200, NY 10002</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'wishlist' && (
              <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <h2 className="text-lg font-semibold text-dark-900 mb-4">My Wishlist ({wishlist.length} items)</h2>
                {wishlist.length === 0 ? (
                  <div className="text-center py-10">
                    <Heart className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-500">Your wishlist is empty</p>
                    <Link to="/shop" className="text-primary-600 text-sm font-medium mt-2 inline-block">Browse Products →</Link>
                  </div>
                ) : (
                  <div className="grid sm:grid-cols-2 gap-4">
                    {wishlist.map(id => {
                      const p = products.find(prod => prod.id === id);
                      if (!p) return null;
                      return (
                        <Link key={id} to={`/product/${id}`} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
                          <img src={p.images[0]} alt="" className="w-14 h-14 rounded-lg object-cover" />
                          <div>
                            <p className="text-sm font-medium text-dark-900 line-clamp-2">{p.name}</p>
                            <p className="text-sm text-primary-600 font-semibold">${p.price.toFixed(2)}</p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'payments' && (
              <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-dark-900">Saved Payment Methods</h2>
                  <button className="text-sm text-primary-600 font-medium flex items-center gap-1"><Plus className="w-3.5 h-3.5" /> Add New</button>
                </div>
                <div className="space-y-3">
                  <div className="p-4 border border-gray-200 rounded-xl flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">💳</span>
                      <div>
                        <p className="text-sm font-medium text-dark-900">Visa ending in 4242</p>
                        <p className="text-xs text-gray-500">Expires 12/25</p>
                      </div>
                    </div>
                    <span className="text-xs bg-primary-100 text-primary-700 px-2 py-0.5 rounded-full font-medium">Default</span>
                  </div>
                  <div className="p-4 border border-gray-200 rounded-xl flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">🅿️</span>
                      <div>
                        <p className="text-sm font-medium text-dark-900">PayPal</p>
                        <p className="text-xs text-gray-500">john@example.com</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'rewards' && (
              <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <h2 className="text-lg font-semibold text-dark-900 mb-4">Rewards & Loyalty</h2>
                <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-xl p-6 text-white mb-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-primary-200 text-sm">Your Points Balance</p>
                      <p className="text-3xl font-bold mt-1">{state.user?.loyaltyPoints || 250}</p>
                    </div>
                    <Award className="w-12 h-12 text-primary-300" />
                  </div>
                  <div className="mt-4 bg-white/20 rounded-full h-2">
                    <div className="bg-white rounded-full h-2" style={{ width: '50%' }}></div>
                  </div>
                  <p className="text-primary-200 text-xs mt-2">250 more points to Gold status</p>
                </div>
                <div className="grid sm:grid-cols-3 gap-4">
                  {[
                    { points: 100, reward: '$5 off coupon' },
                    { points: 250, reward: 'Free shipping' },
                    { points: 500, reward: '$25 off coupon' },
                  ].map(r => (
                    <div key={r.points} className="p-4 bg-gray-50 rounded-xl text-center">
                      <Star className="w-6 h-6 text-primary-600 mx-auto mb-2" />
                      <p className="text-sm font-semibold text-dark-900">{r.reward}</p>
                      <p className="text-xs text-gray-500 mt-1">{r.points} points</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
