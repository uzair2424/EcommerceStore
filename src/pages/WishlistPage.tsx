import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { useWishlist, useCart } from '../store/AppContext';
import { products } from '../data/products';

export default function WishlistPage() {
  const { wishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  const wishlistProducts = wishlist.map(id => products.find(p => p.id === id)).filter(Boolean) as typeof products;

  if (wishlistProducts.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="text-center">
          <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-display font-bold text-dark-900 mb-2">Your wishlist is empty</h2>
          <p className="text-gray-500 mb-6">Save your favorite products for later</p>
          <Link to="/shop" className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition">
            Explore Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-dark-900">My Wishlist</h1>
          <p className="text-gray-500 text-sm mt-1">{wishlistProducts.length} saved item{wishlistProducts.length !== 1 ? 's' : ''}</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {wishlistProducts.map(product => (
            <div key={product.id} className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition">
              <Link to={`/product/${product.id}`} className="block aspect-square overflow-hidden">
                <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </Link>
              <div className="p-4">
                <Link to={`/product/${product.id}`}>
                  <h3 className="font-semibold text-dark-900 text-sm line-clamp-2 hover:text-primary-600 transition">{product.name}</h3>
                </Link>
                <p className="text-lg font-bold text-dark-900 mt-2">${product.price.toFixed(2)}</p>
                <div className="flex gap-2 mt-3">
                  <button
                    onClick={() => { addToCart(product); toggleWishlist(product.id); }}
                    className="flex-1 py-2 bg-primary-600 text-white text-sm font-medium rounded-xl hover:bg-primary-700 transition flex items-center justify-center gap-1"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" /> Move to Cart
                  </button>
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-xl transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
