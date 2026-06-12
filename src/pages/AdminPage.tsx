import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard, Package, FolderOpen, ShoppingCart, Users, Tag, Star, BarChart3,
  DollarSign, Eye, ArrowUpRight, ArrowDownRight, Settings, Bell, Search, Menu
} from 'lucide-react';
import { products, categories } from '../data/products';

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'categories', label: 'Categories', icon: FolderOpen },
    { id: 'orders', label: 'Orders', icon: ShoppingCart },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'coupons', label: 'Coupons', icon: Tag },
    { id: 'reviews', label: 'Reviews', icon: Star },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
  ];

  const stats = [
    { label: 'Total Revenue', value: '$48,592', change: '+12.5%', up: true, icon: DollarSign },
    { label: 'Total Orders', value: '1,284', change: '+8.2%', up: true, icon: ShoppingCart },
    { label: 'Total Customers', value: '3,421', change: '+15.3%', up: true, icon: Users },
    { label: 'Page Views', value: '52,847', change: '-2.1%', up: false, icon: Eye },
  ];

  const recentOrders = [
    { id: 'PH-001', customer: 'Sarah M.', date: '2024-12-20', total: 124.97, status: 'delivered' },
    { id: 'PH-002', customer: 'John D.', date: '2024-12-20', total: 89.99, status: 'shipped' },
    { id: 'PH-003', customer: 'Emily R.', date: '2024-12-19', total: 49.99, status: 'processing' },
    { id: 'PH-004', customer: 'Mike T.', date: '2024-12-19', total: 199.97, status: 'delivered' },
    { id: 'PH-005', customer: 'Lisa K.', date: '2024-12-18', total: 74.98, status: 'shipped' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'fixed inset-0 z-50' : 'hidden'} lg:block lg:relative lg:z-auto`}>
        {sidebarOpen && <div className="fixed inset-0 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)} />}
        <div className={`${sidebarOpen ? 'fixed left-0 top-0 h-full z-50' : ''} w-64 bg-dark-900 text-white flex flex-col min-h-screen`}>
          <div className="p-4 border-b border-dark-800">
            <Link to="/" className="flex items-center gap-2">
              <span className="text-2xl">🐾</span>
              <div>
                <span className="font-display text-lg font-bold">PawsHub</span>
                <span className="text-xs text-gray-400 block">Admin Panel</span>
              </div>
            </Link>
          </div>
          <nav className="flex-1 p-3 space-y-1">
            {sidebarItems.map(item => (
              <button
                key={item.id}
                onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                  activeTab === item.id
                    ? 'bg-primary-600 text-white'
                    : 'text-gray-400 hover:bg-dark-800 hover:text-white'
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </button>
            ))}
          </nav>
          <div className="p-4 border-t border-dark-800">
            <Link to="/" className="text-sm text-gray-400 hover:text-white transition flex items-center gap-2">
              ← Back to Store
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0">
        {/* Top Bar */}
        <header className="bg-white border-b border-gray-100 px-4 sm:px-6 py-3 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 hover:bg-gray-100 rounded-lg">
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-lg font-semibold text-dark-900 capitalize">{activeTab}</h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center text-primary-700 font-bold text-sm">A</div>
          </div>
        </header>

        <main className="p-4 sm:p-6">
          {activeTab === 'dashboard' && (
            <div className="space-y-6 animate-fade-in-up">
              {/* Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, i) => (
                  <div key={i} className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-100">
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center">
                        <stat.icon className="w-5 h-5 text-primary-600" />
                      </div>
                      <span className={`text-xs font-medium flex items-center gap-0.5 ${stat.up ? 'text-green-600' : 'text-red-500'}`}>
                        {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                        {stat.change}
                      </span>
                    </div>
                    <p className="text-2xl font-bold text-dark-900">{stat.value}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
                  </div>
                ))}
              </div>

              {/* Revenue Chart Placeholder */}
              <div className="bg-white rounded-2xl p-5 border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-semibold text-dark-900">Revenue Overview</h2>
                  <select className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 outline-none">
                    <option>Last 7 days</option>
                    <option>Last 30 days</option>
                    <option>Last 3 months</option>
                  </select>
                </div>
                <div className="h-48 flex items-end gap-2 px-2">
                  {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((h, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                      <div
                        className="w-full bg-gradient-to-t from-primary-600 to-primary-400 rounded-t-md transition-all hover:from-primary-700 hover:to-primary-500 cursor-pointer"
                        style={{ height: `${h}%` }}
                      />
                      <span className="text-[10px] text-gray-400">{['J','F','M','A','M','J','J','A','S','O','N','D'][i]}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Orders */}
              <div className="bg-white rounded-2xl p-5 border border-gray-100">
                <h2 className="font-semibold text-dark-900 mb-4">Recent Orders</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-left text-gray-500 border-b border-gray-100">
                        <th className="pb-3 font-medium">Order ID</th>
                        <th className="pb-3 font-medium">Customer</th>
                        <th className="pb-3 font-medium">Date</th>
                        <th className="pb-3 font-medium">Total</th>
                        <th className="pb-3 font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentOrders.map(order => (
                        <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50">
                          <td className="py-3 font-medium text-dark-900">{order.id}</td>
                          <td className="py-3 text-gray-600">{order.customer}</td>
                          <td className="py-3 text-gray-600">{order.date}</td>
                          <td className="py-3 font-semibold text-dark-900">${order.total.toFixed(2)}</td>
                          <td className="py-3">
                            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                              order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                              order.status === 'shipped' ? 'bg-blue-100 text-blue-700' :
                              'bg-yellow-100 text-yellow-700'
                            }`}>
                              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="bg-white rounded-2xl p-5 border border-gray-100">
                  <h3 className="text-sm font-semibold text-dark-900 mb-3">Top Categories</h3>
                  <div className="space-y-2">
                    {categories.slice(0, 4).map((cat) => (
                      <div key={cat.id} className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">{cat.icon} {cat.name}</span>
                        <span className="text-xs text-gray-400">{cat.productCount}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-white rounded-2xl p-5 border border-gray-100">
                  <h3 className="text-sm font-semibold text-dark-900 mb-3">Top Products</h3>
                  <div className="space-y-2">
                    {products.slice(0, 4).map(p => (
                      <div key={p.id} className="flex items-center gap-2">
                        <img src={p.images[0]} alt="" className="w-8 h-8 rounded-lg object-cover" />
                        <span className="text-sm text-gray-600 truncate flex-1">{p.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-white rounded-2xl p-5 border border-gray-100">
                  <h3 className="text-sm font-semibold text-dark-900 mb-3">Quick Actions</h3>
                  <div className="space-y-2">
                    {['Add Product', 'Create Coupon', 'View Reports', 'Manage Orders'].map(action => (
                      <button key={action} className="w-full text-left text-sm text-primary-600 hover:text-primary-700 py-1 font-medium">
                        → {action}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'products' && (
            <div className="animate-fade-in-up">
              <div className="flex items-center justify-between mb-4">
                <div className="relative flex-1 max-w-xs">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input placeholder="Search products..." className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl text-sm outline-none" />
                </div>
                <button className="px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-xl hover:bg-primary-700 transition">
                  + Add Product
                </button>
              </div>
              <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-left text-gray-500 bg-gray-50">
                        <th className="px-4 py-3 font-medium">Product</th>
                        <th className="px-4 py-3 font-medium">SKU</th>
                        <th className="px-4 py-3 font-medium">Price</th>
                        <th className="px-4 py-3 font-medium">Stock</th>
                        <th className="px-4 py-3 font-medium">Category</th>
                        <th className="px-4 py-3 font-medium">Rating</th>
                        <th className="px-4 py-3 font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map(p => (
                        <tr key={p.id} className="border-t border-gray-50 hover:bg-gray-50">
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              <img src={p.images[0]} alt="" className="w-10 h-10 rounded-lg object-cover" />
                              <span className="font-medium text-dark-900 truncate max-w-[200px]">{p.name}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-gray-500">{p.sku}</td>
                          <td className="px-4 py-3 font-semibold">${p.price.toFixed(2)}</td>
                          <td className="px-4 py-3">
                            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                              p.stockQuantity > 50 ? 'bg-green-100 text-green-700' :
                              p.stockQuantity > 10 ? 'bg-yellow-100 text-yellow-700' :
                              'bg-red-100 text-red-700'
                            }`}>
                              {p.stockQuantity}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-gray-500">{p.category}</td>
                          <td className="px-4 py-3 text-gray-500">⭐ {p.rating}</td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <button className="text-xs text-primary-600 font-medium hover:text-primary-700">Edit</button>
                              <button className="text-xs text-red-600 font-medium hover:text-red-700">Delete</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'categories' && (
            <div className="animate-fade-in-up">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-dark-900">All Categories</h2>
                <button className="px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-xl hover:bg-primary-700 transition">
                  + Add Category
                </button>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {categories.map(cat => (
                  <div key={cat.id} className="bg-white rounded-2xl p-4 border border-gray-100 hover:shadow-lg transition">
                    <div className="aspect-video rounded-xl overflow-hidden mb-3">
                      <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                    </div>
                    <h3 className="font-semibold text-dark-900">{cat.icon} {cat.name}</h3>
                    <p className="text-xs text-gray-500 mt-0.5">{cat.productCount} products</p>
                    <div className="flex gap-2 mt-3">
                      <button className="text-xs text-primary-600 font-medium">Edit</button>
                      <button className="text-xs text-red-600 font-medium">Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(activeTab !== 'dashboard' && activeTab !== 'products' && activeTab !== 'categories') && (
            <div className="animate-fade-in-up bg-white rounded-2xl p-10 border border-gray-100 text-center">
              <Settings className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-dark-900 mb-2 capitalize">{activeTab} Management</h2>
              <p className="text-gray-500 text-sm">This section is ready for backend integration.</p>
              <p className="text-gray-400 text-xs mt-2">Connect your API to manage {activeTab} data.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
