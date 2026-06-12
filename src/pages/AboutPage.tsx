import { Heart, Award, Leaf, Shield } from 'lucide-react';

export default function AboutPage() {
  const team = [
    { name: 'Sarah Johnson', role: 'Founder & CEO', img: 'https://images.pexels.com/photos/7752806/pexels-photo-7752806.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=300' },
    { name: 'Mike Chen', role: 'Head of Product', img: 'https://images.pexels.com/photos/30909555/pexels-photo-30909555.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=300' },
    { name: 'Emily Davis', role: 'Veterinary Advisor', img: 'https://images.pexels.com/photos/28683175/pexels-photo-28683175.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=300' },
    { name: 'James Wilson', role: 'Customer Success', img: 'https://images.pexels.com/photos/29112297/pexels-photo-29112297.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=300' },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero */}
      <div className="relative h-[400px] sm:h-[500px] overflow-hidden">
        <img
          src="https://images.pexels.com/photos/27636744/pexels-photo-27636744.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1400"
          alt="Happy pets"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-dark-900/40 to-transparent flex items-end">
          <div className="max-w-7xl mx-auto px-4 pb-12 w-full">
            <h1 className="text-3xl sm:text-5xl font-display font-bold text-white mb-3">Our Story</h1>
            <p className="text-gray-300 max-w-xl text-sm sm:text-base leading-relaxed">
              Born from a passion for pets, PawsHub was created to bring premium, sustainable pet products to families everywhere.
            </p>
          </div>
        </div>
      </div>

      {/* Mission */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <span className="text-primary-600 font-medium text-sm tracking-wide uppercase">Our Mission</span>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-dark-900 mt-2 mb-4">
                Making Every Pet's Life Extraordinary
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                At PawsHub, we believe that every pet deserves the highest quality products that support their health, happiness, and well-being. We work directly with trusted manufacturers and veterinarians to curate a collection of premium, sustainable pet essentials.
              </p>
              <p className="text-gray-600 leading-relaxed">
                From organic nutrition to eco-friendly toys, every product in our store is carefully selected to meet our rigorous standards for quality, safety, and sustainability.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Heart, title: 'Pet First', desc: 'Every decision centers on pet well-being' },
                { icon: Leaf, title: 'Sustainable', desc: 'Eco-friendly packaging & products' },
                { icon: Shield, title: 'Vet Approved', desc: 'All products veterinarian tested' },
                { icon: Award, title: 'Premium Quality', desc: 'Only the finest for your pets' },
              ].map((item, i) => (
                <div key={i} className="bg-white rounded-2xl p-5 border border-gray-100 hover:shadow-lg transition">
                  <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center mb-3">
                    <item.icon className="w-5 h-5 text-primary-600" />
                  </div>
                  <h3 className="font-semibold text-dark-900 text-sm mb-1">{item.title}</h3>
                  <p className="text-xs text-gray-500">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-14 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { num: '50K+', label: 'Happy Customers' },
              { num: '500+', label: 'Premium Products' },
              { num: '98%', label: 'Satisfaction Rate' },
              { num: '24/7', label: 'Customer Support' },
            ].map((stat, i) => (
              <div key={i}>
                <p className="text-3xl sm:text-4xl font-bold text-white">{stat.num}</p>
                <p className="text-primary-200 text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <span className="text-primary-600 font-medium text-sm tracking-wide uppercase">Our Team</span>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-dark-900 mt-2">
              Meet the Pet Lovers Behind PawsHub
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition group">
                <div className="aspect-square overflow-hidden">
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-4 text-center">
                  <h3 className="font-semibold text-dark-900">{member.name}</h3>
                  <p className="text-sm text-primary-600">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-14 bg-gradient-to-br from-primary-50 to-warm-50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-dark-900 mb-8">Our Core Values</h2>
          <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {[
              { emoji: '🐾', title: 'Pet Happiness', desc: 'Every product is designed to bring joy and comfort to your beloved companions.' },
              { emoji: '🌍', title: 'Sustainability', desc: "We're committed to eco-friendly practices and reducing our environmental footprint." },
              { emoji: '💝', title: 'Community', desc: "We donate 5% of profits to animal shelters and rescue organizations." },
            ].map((val, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100">
                <span className="text-4xl">{val.emoji}</span>
                <h3 className="font-semibold text-dark-900 mt-3 mb-2">{val.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
