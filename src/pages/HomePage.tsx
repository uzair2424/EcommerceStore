import { Link } from 'react-router-dom';
import { ArrowRight, Star, Truck, Shield, RotateCcw, Headphones, ChevronLeft, ChevronRight, TrendingUp, Sparkles, Award } from 'lucide-react';
import { useState, useEffect } from 'react';
import { products, categories, testimonials, blogPosts } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  

  const heroSlides = [
    {
      title: "Premium Pet Products",
      subtitle: "Your Pet Deserves the Best",
      description: "Discover our curated collection of organic food, luxury beds, and stylish accessories for your beloved companions.",
      cta: "Shop Now",
      image: "https://images.pexels.com/photos/25695963/pexels-photo-25695963.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1400",
      badge: "🐾 New Collection 2024"
    },
    {
      title: "Up to 40% Off",
      subtitle: "Winter Sale is Here!",
      description: "Keep your pets warm and cozy with our winter essentials. Jackets, beds, and blankets at incredible prices.",
      cta: "Shop Sale",
      image: "https://images.pexels.com/photos/11249182/pexels-photo-11249182.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1400",
      badge: "❄️ Winter Sale"
    },
    {
      title: "Healthy & Happy Pets",
      subtitle: "Organic & Natural Products",
      description: "100% natural ingredients, veterinarian approved. Give your pet the nutrition they deserve.",
      cta: "Explore",
      image: "https://images.pexels.com/photos/34799219/pexels-photo-34799219.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1400",
      badge: "🌿 100% Organic"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const featuredProducts = products.filter(p => p.isFeatured);
  const bestSellers = products.filter(p => p.isBestSeller);
  const newArrivals = products.filter(p => p.isNew);

  const features = [
    { icon: Truck, title: 'Free Shipping', desc: 'On orders over $50' },
    { icon: Shield, title: 'Secure Payment', desc: '100% secure checkout' },
    { icon: RotateCcw, title: 'Easy Returns', desc: '30-day return policy' },
    { icon: Headphones, title: '24/7 Support', desc: 'Always here to help' },
  ];

  const instagramImages = [
    "https://images.pexels.com/photos/37220239/pexels-photo-37220239.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=300",
    "https://images.pexels.com/photos/13701757/pexels-photo-13701757.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=300",
    "https://images.pexels.com/photos/15375962/pexels-photo-15375962.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=300",
    "https://images.pexels.com/photos/16278274/pexels-photo-16278274.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=300",
    "https://images.pexels.com/photos/9952105/pexels-photo-9952105.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=300",
    "https://images.pexels.com/photos/20736349/pexels-photo-20736349.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=300",
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="relative h-[500px] sm:h-[600px] lg:h-[700px]">
          {heroSlides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-all duration-1000 ${
                index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-dark-900/80 via-dark-900/50 to-transparent z-10" />
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 z-20 flex items-center">
                <div className="max-w-7xl mx-auto px-4 w-full">
                  <div className="max-w-xl">
                    <span className="inline-block px-4 py-1.5 bg-primary-500/20 backdrop-blur-sm text-primary-200 text-sm font-medium rounded-full mb-4 border border-primary-400/30">
                      {slide.badge}
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-6xl font-display font-bold text-white mb-2 leading-tight">
                      {slide.subtitle}
                    </h2>
                    <h1 className="text-lg sm:text-xl lg:text-2xl font-semibold text-primary-300 mb-4">
                      {slide.title}
                    </h1>
                    <p className="text-sm sm:text-base text-gray-300 mb-6 leading-relaxed max-w-md">
                      {slide.description}
                    </p>
                    <div className="flex items-center gap-3">
                      <Link
                        to="/shop"
                        className="px-6 sm:px-8 py-3 sm:py-3.5 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition-all shadow-lg shadow-primary-600/30 flex items-center gap-2 text-sm sm:text-base"
                      >
                        {slide.cta} <ArrowRight className="w-4 h-4" />
                      </Link>
                      <Link
                        to="/about"
                        className="px-6 sm:px-8 py-3 sm:py-3.5 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-xl hover:bg-white/20 transition border border-white/20 text-sm sm:text-base"
                      >
                        Learn More
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Slide Controls */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`transition-all duration-300 rounded-full ${
                  i === currentSlide ? 'w-8 h-2.5 bg-primary-500' : 'w-2.5 h-2.5 bg-white/50 hover:bg-white/80'
                }`}
              />
            ))}
          </div>

          {/* Arrow Controls */}
          <button
            onClick={() => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition text-white hidden sm:block"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition text-white hidden sm:block"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Features Strip */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-dark-900 text-sm">{feature.title}</h4>
                  <p className="text-xs text-gray-500">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 sm:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <span className="text-primary-600 font-medium text-sm tracking-wide uppercase">Browse</span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-dark-900 mt-1">
              Shop by Category
            </h2>
            <p className="text-gray-500 mt-2 text-sm sm:text-base max-w-lg mx-auto">
              Find everything your pet needs in our carefully curated categories
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/shop?category=${cat.slug}`}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-dark-900/20 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <span className="text-2xl mb-1 block">{cat.icon}</span>
                  <h3 className="text-white font-bold text-base sm:text-lg">{cat.name}</h3>
                  <p className="text-gray-300 text-xs mt-0.5">{cat.productCount} Products</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="w-4 h-4 text-primary-500" />
                <span className="text-primary-600 font-medium text-sm tracking-wide uppercase">Handpicked</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-dark-900">
                Featured Products
              </h2>
            </div>
            <Link to="/shop" className="text-primary-600 font-medium text-sm hover:text-primary-700 transition flex items-center gap-1">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {featuredProducts.slice(0, 4).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
            <div className="relative rounded-2xl overflow-hidden h-64 group">
              <img
                src="https://images.pexels.com/photos/14084426/pexels-photo-14084426.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800"
                alt="Dog Products"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-dark-900/70 to-transparent flex items-center">
                <div className="p-6 sm:p-8">
                  <span className="text-primary-300 text-sm font-medium">Dog Collection</span>
                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mt-1">Up to 30% Off</h3>
                  <p className="text-gray-300 text-sm mt-2 mb-4">Premium food & accessories</p>
                  <Link
                    to="/shop"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-600 text-white text-sm font-medium rounded-xl hover:bg-primary-700 transition"
                  >
                    Shop Dogs <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden h-64 group">
              <img
                src="https://images.pexels.com/photos/37220239/pexels-photo-37220239.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800"
                alt="Cat Products"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-dark-900/70 to-transparent flex items-center">
                <div className="p-6 sm:p-8">
                  <span className="text-primary-300 text-sm font-medium">Cat Collection</span>
                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mt-1">New Arrivals</h3>
                  <p className="text-gray-300 text-sm mt-2 mb-4">Toys, food & more</p>
                  <Link
                    to="/shop"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-600 text-white text-sm font-medium rounded-xl hover:bg-primary-700 transition"
                  >
                    Shop Cats <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-12 sm:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <TrendingUp className="w-4 h-4 text-primary-500" />
                <span className="text-primary-600 font-medium text-sm tracking-wide uppercase">Top Rated</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-dark-900">
                Best Sellers
              </h2>
            </div>
            <Link to="/shop" className="text-primary-600 font-medium text-sm hover:text-primary-700 transition flex items-center gap-1">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {bestSellers.slice(0, 4).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Award className="w-4 h-4 text-primary-500" />
                <span className="text-primary-600 font-medium text-sm tracking-wide uppercase">Just In</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-dark-900">
                New Arrivals
              </h2>
            </div>
            <Link to="/shop" className="text-primary-600 font-medium text-sm hover:text-primary-700 transition flex items-center gap-1">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {newArrivals.slice(0, 4).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-12 sm:py-16 bg-gradient-to-br from-primary-50 to-warm-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <span className="text-primary-600 font-medium text-sm tracking-wide uppercase">Happy Customers</span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-dark-900 mt-1">
              What Pet Parents Say
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((t) => (
              <div key={t.id} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100">
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < t.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'}`} />
                  ))}
                </div>
                <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-3">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
                  <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <h4 className="font-semibold text-dark-900 text-sm">{t.name}</h4>
                    <p className="text-xs text-gray-500">{t.petName} • {t.petType}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <div>
              <span className="text-primary-600 font-medium text-sm tracking-wide uppercase">Pet Care Tips</span>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-dark-900 mt-1">
                From Our Blog
              </h2>
            </div>
            <Link to="/blog" className="text-primary-600 font-medium text-sm hover:text-primary-700 transition flex items-center gap-1">
              All Articles <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {blogPosts.map(post => (
              <Link key={post.id} to="/blog" className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300">
                <div className="aspect-[3/2] overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs bg-primary-50 text-primary-700 px-2.5 py-0.5 rounded-full font-medium">{post.category}</span>
                    <span className="text-xs text-gray-400">{post.readTime}</span>
                  </div>
                  <h3 className="font-semibold text-dark-900 group-hover:text-primary-600 transition line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-gray-500 mt-2 line-clamp-2">{post.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Feed */}
      <section className="py-12 sm:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <span className="text-primary-600 font-medium text-sm tracking-wide uppercase">Follow Us</span>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-dark-900 mt-1">
              @PawsHub on Instagram
            </h2>
            <p className="text-gray-500 mt-2 text-sm">Share your pet's moments with #PawsHubFamily</p>
          </div>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2 sm:gap-4">
            {instagramImages.map((img, i) => (
              <a key={i} href="#" className="group relative aspect-square rounded-xl overflow-hidden">
                <img src={img} alt={`Instagram ${i + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                <div className="absolute inset-0 bg-dark-900/0 group-hover:bg-dark-900/40 transition flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <span className="text-white text-2xl">📸</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Loyalty Program Banner */}
      <section className="py-12 sm:py-16 bg-gradient-to-r from-primary-700 via-primary-600 to-warm-600">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
                Join PawsHub Rewards 🏆
              </h2>
              <p className="text-primary-100 mt-2 max-w-md text-sm sm:text-base">
                Earn points on every purchase, get exclusive deals, and unlock free products. Your pet deserves it!
              </p>
            </div>
            <div className="flex gap-3">
              <Link
                to="/register"
                className="px-6 py-3 bg-white text-primary-700 font-semibold rounded-xl hover:bg-gray-100 transition text-sm"
              >
                Join Free Today
              </Link>
              <Link
                to="/about"
                className="px-6 py-3 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition border border-white/20 text-sm"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
