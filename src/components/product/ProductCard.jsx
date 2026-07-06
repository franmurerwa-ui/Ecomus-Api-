import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Heart, Eye } from 'lucide-react';
import useCartStore from '../../store/cartStore';
import useWishlistStore from '../../store/wishlistStore';
import useAuthStore from '../../store/authStore';
import useToastStore from '../../store/toastStore';
import { formatCurrency } from '../../utils/formatters';

const ProductCard = ({ product }) => {
  const [addingToCart, setAddingToCart] = useState(false);
  const navigate = useNavigate();

  const { addItem }              = useCartStore();
  const { toggle, isWishlisted } = useWishlistStore();
  const { token }                = useAuthStore();
  const toast                    = useToastStore();

  if (!product) return null;

  const image      = product.images?.[0]?.url || null;
  const wishlisted = isWishlisted(product.id);
  const hasVariants = product.variants?.length > 0;
  // Display price: cheapest variant or base price
  const displayPrice = hasVariants
    ? Math.min(...product.variants.map((v) => v.price ?? product.price))
    : product.price;

  const handleAddToCart = async (e) => {
    e.preventDefault();
    if (!token) {
      toast.info('Please login to add items to cart');
      navigate('/login');
      return;
    }
    if (hasVariants) {
      navigate(`/products/${product.id}`);
      return;
    }
    setAddingToCart(true);
    const result = await addItem(product.id, null, 1, product);
    setAddingToCart(false);
    result?.success
      ? toast.success(`${product.name} added to cart!`)
      : toast.error(result?.message || 'Failed to add to cart');
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    toggle(product);
    toast.success(wishlisted ? 'Removed from wishlist' : 'Added to wishlist!');
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    navigate(`/products/${product.id}`);
  };

  return (
    <article className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow-sm hover:shadow-lg transition-shadow duration-200 flex flex-col h-full">
      {/* Image wrapper — single <a>, no nested links */}
      <Link
        to={`/products/${product.id}`}
        className="relative block aspect-square overflow-hidden bg-gray-100 group"
        aria-label={`View ${product.name}`}
      >
        {image ? (
          <img 
            src={image} 
            alt={product.name} 
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" 
            loading="lazy" 
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-subtle to-surface-2">
            <span className="text-6xl font-display font-bold text-primary opacity-35 select-none leading-none">
              {product.name?.[0]?.toUpperCase() ?? '?'}
            </span>
          </div>
        )}

        {/* Overlay — buttons only, no nested Link */}
        <div className="absolute top-2 right-2 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200" aria-hidden="true">
          <button
            className={`w-8 h-8 rounded-full bg-white border-none cursor-pointer flex items-center justify-center shadow-md text-gray-700 transition-colors ${
              wishlisted ? 'text-error' : 'hover:bg-gray-100'
            }`}
            onClick={handleWishlist}
            title={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart size={16} fill={wishlisted ? 'currentColor' : 'none'} />
          </button>
          <button 
            className="w-8 h-8 rounded-full bg-white border-none cursor-pointer flex items-center justify-center shadow-md text-gray-700 hover:bg-gray-100 transition-colors"
            onClick={handleQuickView} 
            title="Quick view"
          >
            <Eye size={16} />
          </button>
        </div>

        {product.stock !== undefined && product.stock <= 5 && product.stock > 0 && (
          <span className="absolute bottom-2 left-2 bg-warning text-white text-xs px-2 py-1 rounded-full font-semibold">
            Only {product.stock} left
          </span>
        )}
        {product.stock === 0 && (
          <span className="absolute bottom-2 left-2 bg-gray-500 text-white text-xs px-2 py-1 rounded-full font-semibold">
            Out of stock
          </span>
        )}
      </Link>

      <div className="px-3.5 py-3 flex flex-col gap-1 flex-1">
        {product.category?.name && (
          <span className="text-xs text-gray-500 uppercase tracking-wide">
            {product.category.name}
          </span>
        )}
        <Link 
          to={`/products/${product.id}`} 
          className="font-semibold text-sm text-text hover:underline"
        >
          {product.name}
        </Link>
        {product.brand && <p className="text-xs text-gray-600">{product.brand}</p>}

        <div className="flex justify-between items-center mt-auto pt-2 border-t border-surface-2">
          <span className="font-bold text-base text-text">
            {hasVariants && 'From '}{formatCurrency(displayPrice)}
          </span>
          <button
            className="w-8.5 h-8.5 rounded-lg bg-text text-white border-none cursor-pointer flex items-center justify-center hover:bg-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            onClick={handleAddToCart}
            disabled={addingToCart || product.stock === 0}
            aria-label={`Add ${product.name} to cart`}
          >
            {addingToCart ? (
              <span className="inline-block w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <ShoppingCart size={16} />
            )}
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
