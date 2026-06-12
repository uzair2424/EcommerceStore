import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Star, Eye } from 'lucide-react';
import { Product } from '../data/products';
import { useCart, useWishlist } from '../store/AppContext';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
  layout?: 'grid' | 'list';
}

export default function ProductCard({ product, layout = 'grid' }: ProductCardProps) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [hovered, setHovered] = useState(false);
  const inWishlist = isInWishlist(product.id);

  if (layout === 'list') {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 hover:shadow-xl transition-all duration-300 p-4 flex gap-4">
        <Link to={`/product/${product.id}`} className="w-32 h-32 flex-shrink-0">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover rounded-xl"
            loading="lazy"
          />
        </Link>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs text-primary-600 font-medium mb-1">{product.category}</p>
              <Link to={`/product/${product.id}`}>
                <h3 className="font-semibold text-dark-900 hover:text-primary-600 transition line-clamp-2">{product.name}</h3>
              </Link>
            </div>
            <button
              onClick={() => toggleWishlist(product.id)}
              className="p-1.5 rounded-full hover:bg-red-50 transition"
            >
              <Heart className={`w-4 h-4 ${inWishlist ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
            </button>
          </div>
          <div className="flex items-center gap-1 mt-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'}`} />
            ))}
            <span className="text-xs text-gray-500 ml-1">({product.ratingCount})</span>
          </div>
          <p className="text-sm text-gray-500 mt-1 line-clamp-2">{product.shortDescription}</p>
          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-dark-900">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <span className="text-sm text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
              )}
            </div>
            <button
              onClick={() => addToCart(product)}
              className="px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-xl hover:bg-primary-700 transition flex items-center gap-1.5"
            >
              <ShoppingCart className="w-4 h-4" /> Add
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="group bg-white rounded-2xl border border-gray-100 hover:shadow-2xl hover:border-primary-100 transition-all duration-500 overflow-hidden"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-square bg-gray-50">
        <Link to={`/product/${product.id}`}>
          <img
            src={hovered && product.images[1] ? product.images[1] : product.images[0]}
            alt={product.name}
            className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-110 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
            loading="lazy"
            onLoad={() => setImageLoaded(true)}
          />
          {!imageLoaded && (
            <div className="absolute inset-0 bg-gray-100 animate-pulse" />
          )}
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.discount && (
            <span className="px-2.5 py-1 bg-red-500 text-white text-xs font-bold rounded-lg">
              -{product.discount}%
            </span>
          )}
          {product.isNew && (
            <span className="px-2.5 py-1 bg-secondary-500 text-white text-xs font-bold rounded-lg">
              NEW
            </span>
          )}
          {product.isBestSeller && (
            <span className="px-2.5 py-1 bg-primary-600 text-white text-xs font-bold rounded-lg">
              BESTSELLER
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-300">
          <button
            onClick={() => toggleWishlist(product.id)}
            className={`p-2 rounded-xl shadow-lg transition ${
              inWishlist ? 'bg-red-500 text-white' : 'bg-white text-dark-600 hover:bg-red-50 hover:text-red-500'
            }`}
          >
            <Heart className={`w-4 h-4 ${inWishlist ? 'fill-current' : ''}`} />
          </button>
          <Link
            to={`/product/${product.id}`}
            className="p-2 bg-white rounded-xl shadow-lg text-dark-600 hover:bg-primary-50 hover:text-primary-600 transition"
          >
            <Eye className="w-4 h-4" />
          </Link>
        </div>

        {/* Quick Add */}
        <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
          <button
            onClick={() => addToCart(product)}
            className="w-full py-2.5 bg-primary-600 text-white text-sm font-semibold rounded-xl hover:bg-primary-700 transition flex items-center justify-center gap-2 shadow-lg"
          >
            <ShoppingCart className="w-4 h-4" /> Add to Cart
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="text-xs text-primary-600 font-medium mb-1">{product.category}</p>
        <Link to={`/product/${product.id}`}>
          <h3 className="font-semibold text-dark-900 hover:text-primary-600 transition line-clamp-2 text-sm leading-snug min-h-[2.5rem]">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-1 mt-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'}`} />
          ))}
          <span className="text-xs text-gray-500 ml-1">({product.ratingCount})</span>
        </div>

        <div className="flex items-center gap-2 mt-2">
          <span className="text-lg font-bold text-dark-900">${product.price.toFixed(2)}</span>
          {product.originalPrice && (
            <span className="text-sm text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
          )}
        </div>

        {product.stockQuantity < 20 && (
          <p className="text-xs text-red-500 mt-1 font-medium">Only {product.stockQuantity} left!</p>
        )}
      </div>
    </div>
  );
}
