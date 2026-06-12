import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare } from 'lucide-react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-gradient-to-r from-primary-700 to-primary-900 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-white mb-2">Contact Us</h1>
          <p className="text-primary-200 max-w-lg mx-auto">We'd love to hear from you. Our team is always ready to help.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10 sm:py-14">
        {/* Contact Info Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {[
            { icon: Phone, title: 'Phone', info: '+1 (888) PAWS-HUB', sub: 'Mon-Fri 9am-6pm' },
            { icon: Mail, title: 'Email', info: 'hello@pawshub.com', sub: 'We reply within 24hrs' },
            { icon: MapPin, title: 'Address', info: '123 Pet Street', sub: 'Furville, NY 10001' },
            { icon: Clock, title: 'Hours', info: 'Mon-Sat: 9am-8pm', sub: 'Sun: 10am-6pm' },
          ].map((item, i) => (
            <div key={i} className="bg-white rounded-2xl p-5 border border-gray-100 text-center hover:shadow-lg transition">
              <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center mx-auto mb-3">
                <item.icon className="w-5 h-5 text-primary-600" />
              </div>
              <h3 className="font-semibold text-dark-900 text-sm">{item.title}</h3>
              <p className="text-sm text-primary-600 font-medium mt-1">{item.info}</p>
              <p className="text-xs text-gray-500 mt-0.5">{item.sub}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100">
            <h2 className="text-xl font-semibold text-dark-900 mb-1 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-primary-600" /> Send us a Message
            </h2>
            <p className="text-sm text-gray-500 mb-6">Fill out the form below and we'll get back to you soon.</p>

            {sent ? (
              <div className="text-center py-10">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Send className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-dark-900">Message Sent!</h3>
                <p className="text-sm text-gray-500 mt-1">We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-dark-700 mb-1 block">Name</label>
                    <input value={form.name} onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))} required placeholder="Your name"
                      className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-dark-700 mb-1 block">Email</label>
                    <input type="email" value={form.email} onChange={(e) => setForm(f => ({ ...f, email: e.target.value }))} required placeholder="you@example.com"
                      className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-dark-700 mb-1 block">Subject</label>
                  <input value={form.subject} onChange={(e) => setForm(f => ({ ...f, subject: e.target.value }))} required placeholder="How can we help?"
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500" />
                </div>
                <div>
                  <label className="text-sm font-medium text-dark-700 mb-1 block">Message</label>
                  <textarea value={form.message} onChange={(e) => setForm(f => ({ ...f, message: e.target.value }))} required rows={5} placeholder="Tell us more..."
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 resize-none" />
                </div>
                <button type="submit" className="w-full py-3 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition flex items-center justify-center gap-2">
                  <Send className="w-4 h-4" /> Send Message
                </button>
              </form>
            )}
          </div>

          {/* Map */}
          <div className="bg-white rounded-2xl overflow-hidden border border-gray-100">
            <div className="h-full min-h-[400px] bg-gradient-to-br from-primary-50 to-accent-50 flex items-center justify-center">
              <div className="text-center p-8">
                <MapPin className="w-16 h-16 text-primary-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-dark-900 mb-2">Visit Our Store</h3>
                <p className="text-sm text-gray-500 mb-1">123 Pet Street, Furville</p>
                <p className="text-sm text-gray-500 mb-4">New York, NY 10001</p>
                <div className="bg-white rounded-xl p-4 shadow-sm inline-block">
                  <p className="text-xs text-gray-500 mb-1">Store Hours</p>
                  <p className="text-sm font-medium text-dark-900">Mon-Sat: 9am - 8pm</p>
                  <p className="text-sm font-medium text-dark-900">Sunday: 10am - 6pm</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Live Chat */}
        <div className="mt-12 bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-display font-bold text-white mb-2">Need Instant Help? 💬</h2>
          <p className="text-primary-200 mb-4">Our live chat support is available 24/7 for quick assistance.</p>
          <button className="px-6 py-3 bg-white text-primary-700 font-semibold rounded-xl hover:bg-gray-100 transition">
            Start Live Chat
          </button>
        </div>
      </div>
    </div>
  );
}
