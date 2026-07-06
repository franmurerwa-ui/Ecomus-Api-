import { useNavigate } from 'react-router-dom';
import { Heart } from 'lucide-react';
import useWishlistStore from '../store/wishlistStore';
import ProductCard from '../components/product/ProductCard';
import EmptyState from '../components/ui/EmptyState';
import Button from '../components/ui/Button';
import styles from './WishlistPage.module.css';

const WishlistPage = () => {
  const items    = useWishlistStore((s) => s.items);
  const navigate = useNavigate();

  return (
    <div className={`container ${styles.page}`}>
      <div className={styles.header}>
        <Heart size={24} className={styles.icon} />
        <h1 className={styles.title}>Wishlist</h1>
        <span className={styles.count}>{items.length} item{items.length !== 1 ? 's' : ''}</span>
      </div>

      {items.length === 0 ? (
        <EmptyState
          type="empty"
          title="Your wishlist is empty"
          description="Save items you love and come back to them later."
          action={<Button onClick={() => navigate('/products')}>Browse Products</Button>}
        />
      ) : (
        <div className={styles.grid}>
          {items.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
};

export default WishlistPage;
