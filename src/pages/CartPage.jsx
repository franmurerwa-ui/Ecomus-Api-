import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowLeft } from 'lucide-react';
import useCartStore from '../store/cartStore';
import { formatCurrency } from '../utils/formatters';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';
import styles from './CartPage.module.css';

const CartPage = () => {
  const { items, fetchCart, removeItem, updateItem, isLoading } = useCartStore();
  const navigate = useNavigate();

  useEffect(() => { fetchCart(); }, []);

  const total = items.reduce((s, i) => {
    const price = i.variant?.price ?? i.product?.price ?? i.price ?? 0;
    return s + price * (i.quantity || 1);
  }, 0);

  if (isLoading) return (
    <div className={styles.loading}>
      <span className={styles.spinner} />
    </div>
  );

  return (
    <div className={`container ${styles.page}`}>
      <div className={styles.pageHeader}>
        <Link to="/products" className={styles.back}>
          <ArrowLeft size={16} /> Continue Shopping
        </Link>
        <h1 className={styles.title}>Shopping Cart</h1>
      </div>

      {items.length === 0 ? (
        <EmptyState
          type="empty"
          title="Your cart is empty"
          description="Looks like you haven't added anything yet."
          action={<Button onClick={() => navigate('/products')}>Browse Products</Button>}
        />
      ) : (
        <div className={styles.layout}>
          {/* Items */}
          <ul className={styles.list}>
            {items.map((item) => {
              const id    = item.id || item._key;
              const name  = item.product?.name ?? item.name ?? 'Product';
              const image = item.product?.images?.[0]?.url ?? null;
              const price = item.variant?.price ?? item.product?.price ?? item.price ?? 0;
              const initial = name[0]?.toUpperCase();
              return (
                <li key={id} className={styles.item}>
                  <div className={styles.itemImg}>
                    {image
                      ? <img src={image} alt={name} />
                      : <span className={styles.itemInitial}>{initial}</span>
                    }
                  </div>
                  <div className={styles.itemInfo}>
                    <p className={styles.itemName}>{name}</p>
                    {item.variant?.name && <p className={styles.itemVariant}>{item.variant.name}</p>}
                    <p className={styles.itemPrice}>{formatCurrency(price)}</p>
                  </div>
                  <div className={styles.itemActions}>
                    <div className={styles.qty}>
                      <button onClick={() => updateItem(id, Math.max(1, (item.quantity || 1) - 1))} aria-label="Decrease">−</button>
                      <span>{item.quantity || 1}</span>
                      <button onClick={() => updateItem(id, (item.quantity || 1) + 1)} aria-label="Increase">+</button>
                    </div>
                    <p className={styles.subtotal}>{formatCurrency(price * (item.quantity || 1))}</p>
                    <button className={styles.removeBtn} onClick={() => removeItem(id)} aria-label={`Remove ${name}`}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Summary */}
          <aside className={styles.summary}>
            <h2 className={styles.summaryTitle}>Order Summary</h2>
            <div className={styles.summaryRow}>
              <span>Subtotal ({items.length} item{items.length !== 1 ? 's' : ''})</span>
              <span>{formatCurrency(total)}</span>
            </div>
            <div className={styles.summaryRow}>
              <span>Shipping</span>
              <span className={styles.free}>Free</span>
            </div>
            <div className={styles.summaryDivider} />
            <div className={`${styles.summaryRow} ${styles.summaryTotal}`}>
              <span>Total</span>
              <span>{formatCurrency(total)}</span>
            </div>
            <Button fullWidth size="lg" onClick={() => navigate('/checkout')}>
              Proceed to Checkout
            </Button>
          </aside>
        </div>
      )}
    </div>
  );
};

export default CartPage;
