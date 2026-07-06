import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ShoppingCart, Heart, Star, ArrowLeft, Package } from 'lucide-react';
import { getProductById } from '../api/productService';
import useCartStore from '../store/cartStore';
import useWishlistStore from '../store/wishlistStore';
import useAuthStore from '../store/authStore';
import useToastStore from '../store/toastStore';
import { formatCurrency } from '../utils/formatters';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import { SkeletonProductDetail } from '../components/ui/SkeletonCard';
import styles from './ProductDetailPage.module.css';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct]         = useState(null);
  const [avgRating, setAvgRating]     = useState(null);
  const [loading, setLoading]         = useState(true);
  const [notFound, setNotFound]       = useState(false);
  const [selectedVariant, setVariant] = useState(null);
  const [qty, setQty]                 = useState(1);
  const [adding, setAdding]           = useState(false);
  const [activeImg, setActiveImg]     = useState(0);

  const { addItem }              = useCartStore();
  const { toggle, isWishlisted } = useWishlistStore();
  const { token }                = useAuthStore();
  const toast                    = useToastStore();

  useEffect(() => {
    setLoading(true);
    setNotFound(false);
    getProductById(id)
      .then((data) => {
        const p = data.data?.product || data.product || data;
        if (!p?.id) { setNotFound(true); return; }
        setProduct(p);
        setAvgRating(data.data?.avgRating ?? null);
        if (p.variants?.length) setVariant(p.variants[0]);
      })
      .catch((err) => {
        if (err.response?.status === 404) setNotFound(true);
        else toast.error('Failed to load product');
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = async () => {
    if (!token) {
      toast.info('Please login to add items to cart');
      navigate('/login', { state: { from: `/products/${id}` } });
      return;
    }
    if (product.variants?.length > 0 && !selectedVariant) {
      toast.error('Please select a variant');
      return;
    }
    setAdding(true);
    const result = await addItem(product.id, selectedVariant?.id || null, qty, product);
    setAdding(false);
    result?.success
      ? toast.success(`${product.name} added to cart!`)
      : toast.error(result?.message || 'Failed to add to cart');
  };

  if (loading) {
    return (
      <div className="container" style={{ padding: 'var(--space-8) var(--space-6)' }}>
        <SkeletonProductDetail />
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="container" style={{ padding: 'var(--space-16)', textAlign: 'center' }}>
        <Package size={64} color="var(--color-text-muted)" style={{ margin: '0 auto var(--space-4)' }} />
        <h1 style={{ fontSize: 'var(--text-2xl)', marginBottom: 'var(--space-2)' }}>Product Not Found</h1>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-6)' }}>
          This product doesn't exist or has been removed.
        </p>
        <Button onClick={() => navigate('/products')}>Browse Products</Button>
      </div>
    );
  }

  const images     = product.images?.length ? product.images : null;
  const price      = selectedVariant?.price ?? product.price ?? 0;
  const wishlisted = isWishlisted(product.id);
  const inStock    = product.stock === undefined || product.stock > 0;

  const stockBadge = product.stock === 0
    ? <Badge variant="error">Out of Stock</Badge>
    : product.stock <= 10
    ? <Badge variant="warning">Only {product.stock} left</Badge>
    : <Badge variant="success">In Stock</Badge>;

  return (
    <div className={`container ${styles.page}`}>
      {/* Breadcrumb */}
      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <Link to="/products" className={styles.breadcrumbLink}>
          <ArrowLeft size={14} /> All Products
        </Link>
        {product.category?.name && (
          <>
            <span className={styles.breadcrumbSep}>/</span>
            <span className={styles.breadcrumbCurrent}>{product.category.name}</span>
          </>
        )}
      </nav>

      <div className={styles.grid}>
        {/* Images */}
        <div className={styles.imageSection}>
          <div className={styles.mainImage}>
            {images ? (
              <img
                src={images[activeImg]?.url}
                alt={product.name}
                className={styles.img}
              />
            ) : (
              <div className={styles.imgPlaceholder}>
                <span className={styles.imgInitial}>{product.name?.[0]?.toUpperCase()}</span>
              </div>
            )}
          </div>
          {images?.length > 1 && (
            <div className={styles.thumbs}>
              {images.map((img, i) => (
                <button
                  key={i}
                  className={`${styles.thumb} ${activeImg === i ? styles.thumbActive : ''}`}
                  onClick={() => setActiveImg(i)}
                  aria-label={`Image ${i + 1}`}
                >
                  <img src={img.url} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className={styles.info}>
          <div className={styles.infoTop}>
            {product.category?.name && (
              <Badge variant="primary">{product.category.name}</Badge>
            )}
            {stockBadge}
          </div>

          <h1 className={styles.name}>{product.name}</h1>

          {product.brand && (
            <p className={styles.brand}>by {product.brand}</p>
          )}

          {/* Rating */}
          {avgRating !== null && (
            <div className={styles.rating}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  fill={i < Math.round(avgRating) ? 'var(--color-warning)' : 'none'}
                  color={i < Math.round(avgRating) ? 'var(--color-warning)' : 'var(--color-border)'}
                />
              ))}
              <span className={styles.ratingVal}>{avgRating.toFixed(1)}</span>
            </div>
          )}

          <p className={styles.price}>{formatCurrency(price)}</p>

          {product.description && (
            <p className={styles.description}>{product.description}</p>
          )}

          {/* Variants */}
          {product.variants?.length > 0 && (
            <div className={styles.variantSection}>
              <p className={styles.variantLabel}>Options</p>
              <div className={styles.variants}>
                {product.variants.map((v) => (
                  <button
                    key={v.id}
                    className={`${styles.variantBtn} ${selectedVariant?.id === v.id ? styles.variantActive : ''}`}
                    onClick={() => setVariant(v)}
                  >
                    <span>{v.name}</span>
                    <span className={styles.variantPrice}>{formatCurrency(v.price)}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div className={styles.qtySection}>
            <p className={styles.variantLabel}>Quantity</p>
            <div className={styles.qty}>
              <button
                className={styles.qtyBtn}
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >−</button>
              <span className={styles.qtyVal}>{qty}</span>
              <button
                className={styles.qtyBtn}
                onClick={() => setQty((q) => Math.min(product.stock || 99, q + 1))}
                aria-label="Increase quantity"
              >+</button>
            </div>
          </div>

          {/* Actions */}
          <div className={styles.actions}>
            <Button
              size="lg"
              fullWidth
              loading={adding}
              disabled={!inStock}
              onClick={handleAddToCart}
            >
              <ShoppingCart size={18} />
              {!inStock ? 'Out of Stock' : 'Add to Cart'}
            </Button>
            <button
              className={`${styles.wishlistBtn} ${wishlisted ? styles.wishlisted : ''}`}
              onClick={() => {
                toggle(product);
                toast.success(wishlisted ? 'Removed from wishlist' : 'Added to wishlist!');
              }}
              aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <Heart size={20} fill={wishlisted ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
