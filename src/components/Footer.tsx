import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowRight, Globe, MessageCircle, Camera, Play } from 'lucide-react';
import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="bg-dark-900 text-gray-300">
      {/* Newsletter Banner */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800">
        <div className="max-w-7xl mx-auto px-4 py-10 sm:py-14">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mb-2">
                Join Our Pet Family! 🐾
              </h3>
              <p className="text-primary-100 text-sm sm:text-base">
                Get 15% off your first order + exclusive deals, pet care tips, and more.
              </p>
            </div>
            <form onSubmit={handleSubscribe} className="flex w-full md:w-auto gap-2">
              <div className="relative flex-1 md:w-72">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-white text-dark-900 placeholder-gray-400 text-sm outline-none focus:ring-2 focus:ring-white/30"
                  required
                />
              </div>
              <button
                type="submit"
                className="px-6 py-3 bg-dark-900 text-white rounded-xl font-medium text-sm hover:bg-dark-800 transition flex items-center gap-2 whitespace-nowrap"
              >
                {subscribed ? '✓ Subscribed!' : 'Subscribe'}
                {!subscribed && <ArrowRight className="w-4 h-4" />}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-12 sm:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                🐾
              </div>
              <div>
                <span className="font-display text-xl font-bold text-white">Paws</span>
                <span className="font-display text-xl font-bold text-primary-400">Hub</span>
              </div>
            </Link>
            <p className="text-sm text-gray-400 mb-4 leading-relaxed">
              Your trusted destination for premium pet products. We believe every pet deserves the best.
            </p>
            <div className="flex gap-3">
              {[Globe, MessageCircle, Camera, Play].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 bg-dark-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition text-gray-400 hover:text-white"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { name: 'About Us', path: '/about' },
                { name: 'Shop All', path: '/shop' },
                { name: 'Blog', path: '/blog' },
                { name: 'Contact Us', path: '/contact' },
                { name: 'FAQ', path: '/faq' },
              ].map(link => (
                <li key={link.path}>
                  <Link to={link.path} className="text-sm text-gray-400 hover:text-primary-400 transition">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Customer Service</h4>
            <ul className="space-y-2.5">
              {[
                { name: 'Track Order', path: '/track-order' },
                { name: 'Shipping Policy', path: '/faq' },
                { name: 'Refund Policy', path: '/faq' },
                { name: 'Privacy Policy', path: '/faq' },
                { name: 'Terms & Conditions', path: '/faq' },
              ].map(link => (
                <li key={link.name}>
                  <Link to={link.path} className="text-sm text-gray-400 hover:text-primary-400 transition">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Categories</h4>
            <ul className="space-y-2.5">
              {['Dog Food', 'Cat Food', 'Toys & Treats', 'Beds & Blankets', 'Collars & Leashes'].map(cat => (
                <li key={cat}>
                  <Link to="/shop" className="text-sm text-gray-400 hover:text-primary-400 transition">
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-primary-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-400">123 Pet Street, Furville, NY 10001</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary-400 flex-shrink-0" />
                <span className="text-sm text-gray-400">+1 (888) PAWS-HUB</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary-400 flex-shrink-0" />
                <span className="text-sm text-gray-400">hello@pawshub.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Payment Methods & Bottom */}
      <div className="border-t border-dark-800">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-gray-500">
              © 2024 PawsHub. All rights reserved. Made with ❤️ for pets.
            </p>
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-500">We accept:</span>
              <div className="flex gap-2">
                {['💳 Visa', '💳 MC', '🍎 Pay', '📱 GPay', '🅿️ PayPal'].map(method => (
                  <span key={method} className="text-xs bg-dark-800 text-gray-400 px-2 py-1 rounded">
                    {method}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
