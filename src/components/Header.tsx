import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, ShoppingCart, Heart, User, Menu, X, Sun, Moon, MapPin, Phone } from 'lucide-react';
import { useApp, useCart, useWishlist } from '../store/AppContext';
import { products } from '../data/products';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<typeof products>([]);
  const [scrolled, setScrolled] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { state, dispatch } = useApp();
  const { cartCount } = useCart();
  const { wishlist } = useWishlist();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }, [location]);

  useEffect(() => {
    if (searchQuery.trim()) {
      const results = products.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
      ).slice(0, 5);
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'About', path: '/about' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
    { name: 'FAQ', path: '/faq' },
  ];

  return (
    <>
      {/* Top Bar */}
      <div className="bg-primary-700 text-white text-xs sm:text-sm py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> +1 (888) PAWS-HUB</span>
            <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> Free shipping on orders over $50</span>
          </div>
          <div className="flex items-center gap-4">
            <select
              value={state.currency}
              onChange={(e) => dispatch({ type: 'SET_CURRENCY', payload: e.target.value })}
              className="bg-transparent border-none text-white text-xs cursor-pointer outline-none"
            >
              <option value="USD" className="text-gray-900">USD $</option>
              <option value="EUR" className="text-gray-900">EUR €</option>
              <option value="GBP" className="text-gray-900">GBP £</option>
            </select>
            <select
              value={state.language}
              onChange={(e) => dispatch({ type: 'SET_LANGUAGE', payload: e.target.value })}
              className="bg-transparent border-none text-white text-xs cursor-pointer outline-none"
            >
              <option value="en" className="text-gray-900">English</option>
              <option value="es" className="text-gray-900">Español</option>
              <option value="fr" className="text-gray-900">Français</option>
            </select>
            <Link to="/track-order" className="hover:text-primary-200 transition">Track Order</Link>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-white shadow-sm'}`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 flex-shrink-0">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg">
                🐾
              </div>
              <div>
                <span className="font-display text-xl lg:text-2xl font-bold text-dark-900">Paws</span>
                <span className="font-display text-xl lg:text-2xl font-bold text-primary-600">Hub</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map(link => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium transition-colors hover:text-primary-600 ${
                    location.pathname === link.path ? 'text-primary-600' : 'text-dark-700'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Search & Actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Search */}
              <div ref={searchRef} className="relative">
                <button
                  onClick={() => setSearchOpen(!searchOpen)}
                  className="p-2 rounded-full hover:bg-gray-100 transition text-dark-600"
                >
                  <Search className="w-5 h-5" />
                </button>
                {searchOpen && (
                  <div className="absolute right-0 top-12 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden animate-fade-in-up z-50">
                    <div className="p-3">
                      <div className="flex items-center bg-gray-50 rounded-xl px-3">
                        <Search className="w-4 h-4 text-gray-400" />
                        <input
                          type="text"
                          placeholder="Search products..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && searchQuery.trim()) {
                              navigate(`/shop?search=${searchQuery}`);
                              setSearchOpen(false);
                            }
                          }}
                          className="w-full px-3 py-2.5 bg-transparent border-none outline-none text-sm"
                          autoFocus
                        />
                      </div>
                    </div>
                    {searchResults.length > 0 && (
                      <div className="border-t border-gray-100">
                        {searchResults.map(product => (
                          <Link
                            key={product.id}
                            to={`/product/${product.id}`}
                            onClick={() => setSearchOpen(false)}
                            className="flex items-center gap-3 p-3 hover:bg-gray-50 transition"
                          >
                            <img src={product.images[0]} alt={product.name} className="w-10 h-10 rounded-lg object-cover" />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-dark-900 truncate">{product.name}</p>
                              <p className="text-xs text-primary-600 font-semibold">${product.price.toFixed(2)}</p>
                            </div>
                          </Link>
                        ))}
                        <button
                          onClick={() => {
                            navigate(`/shop?search=${searchQuery}`);
                            setSearchOpen(false);
                          }}
                          className="w-full text-center text-sm text-primary-600 font-medium py-2 hover:bg-primary-50 transition"
                        >
                          View all results →
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Dark Mode Toggle */}
              <button
                onClick={() => dispatch({ type: 'TOGGLE_DARK_MODE' })}
                className="p-2 rounded-full hover:bg-gray-100 transition text-dark-600 hidden sm:block"
              >
                {state.darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              {/* Wishlist */}
              <Link to="/wishlist" className="p-2 rounded-full hover:bg-gray-100 transition text-dark-600 relative">
                <Heart className={`w-5 h-5 ${wishlist.length > 0 ? 'fill-red-500 text-red-500' : ''}`} />
                {wishlist.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <Link to="/cart" className="p-2 rounded-full hover:bg-gray-100 transition text-dark-600 relative">
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-primary-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* User */}
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="p-2 rounded-full hover:bg-gray-100 transition text-dark-600 hidden sm:block"
                >
                  <User className="w-5 h-5" />
                </button>
                {userMenuOpen && (
                  <div className="absolute right-0 top-12 w-48 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden animate-fade-in-up z-50">
                    <Link to="/login" onClick={() => setUserMenuOpen(false)} className="block px-4 py-2.5 text-sm text-dark-700 hover:bg-gray-50 transition">Login</Link>
                    <Link to="/register" onClick={() => setUserMenuOpen(false)} className="block px-4 py-2.5 text-sm text-dark-700 hover:bg-gray-50 transition">Register</Link>
                    <Link to="/dashboard" onClick={() => setUserMenuOpen(false)} className="block px-4 py-2.5 text-sm text-dark-700 hover:bg-gray-50 transition">My Account</Link>
                    <Link to="/dashboard/orders" onClick={() => setUserMenuOpen(false)} className="block px-4 py-2.5 text-sm text-dark-700 hover:bg-gray-50 transition">My Orders</Link>
                    <Link to="/admin" onClick={() => setUserMenuOpen(false)} className="block px-4 py-2.5 text-sm text-primary-600 hover:bg-primary-50 transition font-medium">Admin Panel</Link>
                  </div>
                )}
              </div>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-full hover:bg-gray-100 transition text-dark-600"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 animate-fade-in-up">
            <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
              {navLinks.map(link => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`block px-4 py-3 rounded-xl text-sm font-medium transition ${
                    location.pathname === link.path
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-dark-700 hover:bg-gray-50'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="border-t border-gray-100 pt-2 mt-2">
                <Link to="/login" className="block px-4 py-3 rounded-xl text-sm font-medium text-dark-700 hover:bg-gray-50 transition">Login / Register</Link>
                <Link to="/dashboard" className="block px-4 py-3 rounded-xl text-sm font-medium text-dark-700 hover:bg-gray-50 transition">My Account</Link>
                <Link to="/track-order" className="block px-4 py-3 rounded-xl text-sm font-medium text-dark-700 hover:bg-gray-50 transition">Track Order</Link>
                <Link to="/admin" className="block px-4 py-3 rounded-xl text-sm font-medium text-primary-600 hover:bg-primary-50 transition">Admin Panel</Link>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
