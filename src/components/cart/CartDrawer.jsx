import { X, Trash2, ShoppingBag } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import useCartStore from '../../store/cartStore';
import { formatCurrency } from '../../utils/formatters';
import styles from './CartDrawer.module.css';

const CartDrawer = () => {
  const { items, isOpen, closeCart, removeItem, updateItem } = useCartStore();
  const navigate = useNavigate();

  const total = items.reduce((s, i) => {
    const price = i.variant?.price ?? i.product?.price ?? i.price ?? 0;
    return s + price * (i.quantity || 1);
  }, 0);

  const handleCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  if (!isOpen) return null;

  return (
    <>
      <div className={styles.backdrop} onClick={closeCart} aria-hidden="true" />
      <aside className={styles.drawer} aria-label="Shopping cart">
        <div className={styles.header}>
          <h2 className={styles.title}>Your Cart ({items.length})</h2>
          <button className={styles.closeBtn} onClick={closeCart} aria-label="Close cart">
            <X size={20} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className={styles.empty}>
            <ShoppingBag size={48} />
            <p>Your cart is empty</p>
            <Link to="/products" className={styles.shopBtn} onClick={closeCart}>Start Shopping</Link>
          </div>
        ) : (
          <>
            <ul className={styles.list}>
              {items.map((item) => {
                const id    = item.id || item._key;
                const name  = item.product?.name  ?? item.name  ?? 'Product';
                const image = item.product?.images?.[0]?.url ?? null;
                const price = item.variant?.price ?? item.product?.price ?? item.price ?? 0;
                return (
                  <li key={id} className={styles.item}>
                    {image ? (
                      <img src={image} alt={name} className={styles.itemImg} />
                    ) : (
                      <div className={styles.itemImgPlaceholder}><ShoppingBag size={20} /></div>
                    )}
                    <div className={styles.itemInfo}>
                      <p className={styles.itemName}>{name}</p>
                      {item.variant?.name && <p className={styles.itemVariant}>{item.variant.name}</p>}
                      <p className={styles.itemPrice}>{formatCurrency(price)}</p>
                      <div className={styles.itemQty}>
                        <button onClick={() => updateItem(id, Math.max(1, (item.quantity || 1) - 1))} aria-label="Decrease quantity">−</button>
                        <span>{item.quantity || 1}</span>
                        <button onClick={() => updateItem(id, (item.quantity || 1) + 1)} aria-label="Increase quantity">+</button>
                      </div>
                    </div>
                    <button className={styles.removeBtn} onClick={() => removeItem(id)} aria-label={`Remove ${name}`}>
                      <Trash2 size={16} />
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className={styles.footer}>
              <div className={styles.total}>
                <span>Total</span>
                <span>{formatCurrency(total)}</span>
              </div>
              <button className={styles.checkoutBtn} onClick={handleCheckout}>Proceed to Checkout</button>
              <Link to="/cart" className={styles.viewCartBtn} onClick={closeCart}>View Full Cart</Link>
            </div>
          </>
        )}
      </aside>
    </>
  );
};

export default CartDrawer;
