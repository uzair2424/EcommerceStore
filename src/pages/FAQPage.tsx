import { useState } from 'react';
import { ChevronDown, Search, Truck, RotateCcw, CreditCard, HelpCircle } from 'lucide-react';

const faqCategories = [
  {
    id: 'shipping',
    icon: Truck,
    title: 'Shipping & Delivery',
    faqs: [
      { question: 'How long does shipping take?', answer: 'Standard shipping takes 3-5 business days. Express shipping is available for 1-2 business day delivery. Free shipping is available on all orders over $50.' },
      { question: 'Do you ship internationally?', answer: 'Yes! We ship to over 30 countries worldwide. International shipping typically takes 7-14 business days depending on the destination.' },
      { question: 'How can I track my order?', answer: 'Once your order ships, you\'ll receive a tracking number via email. You can also track your order on our Track Order page by entering your order ID.' },
      { question: 'What are the shipping costs?', answer: 'Standard shipping is $5.99 for orders under $50. Free standard shipping on orders over $50. Express shipping is $12.99.' },
    ]
  },
  {
    id: 'returns',
    icon: RotateCcw,
    title: 'Returns & Refunds',
    faqs: [
      { question: 'What is your return policy?', answer: 'We offer a 30-day hassle-free return policy. Items must be unused and in their original packaging. Contact our support team to initiate a return.' },
      { question: 'How do I return an item?', answer: 'Visit your order history in your account, select the order, and click "Request Return." You\'ll receive a prepaid shipping label via email.' },
      { question: 'When will I receive my refund?', answer: 'Refunds are processed within 5-7 business days after we receive the returned item. The refund will be credited to your original payment method.' },
      { question: 'Can I exchange a product?', answer: 'Yes! You can exchange products within 30 days of purchase. Simply contact our support team and we\'ll arrange the exchange.' },
    ]
  },
  {
    id: 'payment',
    icon: CreditCard,
    title: 'Payment & Security',
    faqs: [
      { question: 'What payment methods do you accept?', answer: 'We accept Visa, Mastercard, American Express, PayPal, Apple Pay, Google Pay, and debit cards. All transactions are secured with 256-bit SSL encryption.' },
      { question: 'Is my payment information secure?', answer: 'Absolutely! We use industry-leading encryption and never store your credit card information. All payments are processed through secure, PCI-compliant payment gateways.' },
      { question: 'Can I use multiple payment methods?', answer: 'Currently, we support one payment method per order. However, you can use store credit or gift cards in combination with another payment method.' },
      { question: 'Do you offer installment payments?', answer: 'Yes! We offer "Buy Now, Pay Later" options through select payment partners for orders over $50.' },
    ]
  },
  {
    id: 'general',
    icon: HelpCircle,
    title: 'General Questions',
    faqs: [
      { question: 'Are your products safe for pets?', answer: 'All our products are rigorously tested and meet the highest safety standards. Our food products are made with natural, organic ingredients and are veterinarian approved.' },
      { question: 'Do you have a loyalty program?', answer: 'Yes! PawsHub Rewards lets you earn points on every purchase. Points can be redeemed for discounts, free shipping, and exclusive products.' },
      { question: 'How do I contact customer support?', answer: 'You can reach us via email at hello@pawshub.com, phone at +1 (888) PAWS-HUB, or through our 24/7 live chat on the website.' },
      { question: 'Do you offer wholesale pricing?', answer: 'Yes, we offer wholesale pricing for pet stores and businesses. Contact our business team at wholesale@pawshub.com for more information.' },
    ]
  },
];

export default function FAQPage() {
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const toggleItem = (id: string) => {
    const newOpen = new Set(openItems);
    if (newOpen.has(id)) newOpen.delete(id);
    else newOpen.add(id);
    setOpenItems(newOpen);
  };

  const filteredCategories = faqCategories.map(cat => ({
    ...cat,
    faqs: cat.faqs.filter(faq =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(cat => {
    if (activeCategory !== 'all' && cat.id !== activeCategory) return false;
    return searchQuery ? cat.faqs.length > 0 : true;
  });

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-gradient-to-r from-primary-700 to-primary-900 py-12 sm:py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-white mb-2">Frequently Asked Questions</h1>
          <p className="text-primary-200 mb-6">Find answers to common questions about our products and services.</p>
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search FAQs..."
              className="w-full pl-10 pr-4 py-3 rounded-xl text-sm outline-none"
            />
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-10 sm:py-14">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
              activeCategory === 'all' ? 'bg-primary-600 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
          >
            All
          </button>
          {faqCategories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition flex items-center gap-1.5 ${
                activeCategory === cat.id ? 'bg-primary-600 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              <cat.icon className="w-3.5 h-3.5" /> {cat.title}
            </button>
          ))}
        </div>

        {/* FAQ Sections */}
        <div className="space-y-8">
          {filteredCategories.map(cat => (
            <div key={cat.id}>
              <h2 className="text-lg font-semibold text-dark-900 mb-3 flex items-center gap-2">
                <cat.icon className="w-5 h-5 text-primary-600" /> {cat.title}
              </h2>
              <div className="space-y-2">
                {cat.faqs.map((faq, i) => {
                  const itemId = `${cat.id}-${i}`;
                  const isOpen = openItems.has(itemId);
                  return (
                    <div key={i} className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                      <button
                        onClick={() => toggleItem(itemId)}
                        className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition"
                      >
                        <span className="text-sm font-medium text-dark-900 pr-4">{faq.question}</span>
                        <ChevronDown className={`w-4 h-4 text-gray-400 flex-shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-4 animate-fade-in-up">
                          <p className="text-sm text-gray-600 leading-relaxed">{faq.answer}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
