import { blogPosts } from '../data/products';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

export default function BlogPage() {
  const allPosts = [
    ...blogPosts,
    {
      id: 4, title: "The Complete Guide to Dog Grooming at Home", excerpt: "Save money and bond with your pet. Learn professional grooming techniques you can do at home.",
      image: "https://images.pexels.com/photos/8842205/pexels-photo-8842205.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600", category: "Grooming", date: "2024-11-28", readTime: "7 min read"
    },
    {
      id: 5, title: "5 Signs Your Pet Needs More Exercise", excerpt: "Is your pet getting enough activity? Learn the telltale signs and how to create a fun exercise routine.",
      image: "https://images.pexels.com/photos/34799219/pexels-photo-34799219.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600", category: "Health", date: "2024-11-20", readTime: "4 min read"
    },
    {
      id: 6, title: "Traveling with Pets: A Complete Checklist", excerpt: "Planning a trip with your furry friend? Don't forget these essentials for a safe and enjoyable journey.",
      image: "https://images.pexels.com/photos/13585647/pexels-photo-13585647.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600", category: "Travel", date: "2024-11-15", readTime: "6 min read"
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-gradient-to-r from-primary-700 to-primary-900 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-white mb-2">Pet Care Blog</h1>
          <p className="text-primary-200 max-w-lg mx-auto">Expert tips, guides, and stories to help you be the best pet parent.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10 sm:py-14">
        {/* Featured Post */}
        <div className="mb-12">
          <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition grid md:grid-cols-2 group">
            <div className="aspect-video md:aspect-auto overflow-hidden">
              <img src={allPosts[0].image} alt={allPosts[0].title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-6 sm:p-8 flex flex-col justify-center">
              <span className="text-xs bg-primary-50 text-primary-700 px-2.5 py-0.5 rounded-full font-medium w-fit mb-3">{allPosts[0].category}</span>
              <h2 className="text-xl sm:text-2xl font-display font-bold text-dark-900 mb-3 group-hover:text-primary-600 transition">
                {allPosts[0].title}
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">{allPosts[0].excerpt}</p>
              <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {allPosts[0].date}</span>
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {allPosts[0].readTime}</span>
              </div>
              <button className="text-primary-600 font-medium text-sm flex items-center gap-1 hover:gap-2 transition-all">
                Read More <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Posts Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {allPosts.slice(1).map(post => (
            <article key={post.id} className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition group cursor-pointer">
              <div className="aspect-[3/2] overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs bg-primary-50 text-primary-700 px-2.5 py-0.5 rounded-full font-medium">{post.category}</span>
                  <span className="text-xs text-gray-400">{post.readTime}</span>
                </div>
                <h3 className="font-semibold text-dark-900 group-hover:text-primary-600 transition line-clamp-2 mb-2">
                  {post.title}
                </h3>
                <p className="text-sm text-gray-500 line-clamp-2 mb-3">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> {post.date}
                  </span>
                  <span className="text-primary-600 font-medium text-sm flex items-center gap-1 hover:gap-2 transition-all">
                    Read <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
