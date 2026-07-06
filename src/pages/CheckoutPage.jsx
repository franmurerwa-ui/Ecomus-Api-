import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ShoppingBag } from 'lucide-react';
import { placeOrderFromCart } from '../api/orderService';
import useCartStore from '../store/cartStore';
import useToastStore from '../store/toastStore';
import { formatCurrency } from '../utils/formatters';
import Button from '../components/ui/Button';
import styles from './CheckoutPage.module.css';

const CheckoutPage = () => {
  const [loading, setLoading] = useState(false);
  
  const { items, fetchCart }  = useCartStore();
  const toast                 = useToastStore();
  const navigate              = useNavigate();

  const total = items.reduce((s, i) => {
    const price = i.variant?.price ?? i.product?.price ?? i.price ?? 0;
    return s + price * (i.quantity || 1);
  }, 0);

  const handlePlaceOrder = async () => {
    setLoading(true);
    try {
      const data  = await placeOrderFromCart();
      const order = data.data?.order || data.order || data;
      await fetchCart();
      navigate(`/order-success/${order.id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`container ${styles.page}`}>
      <Link to="/cart" className={styles.back}>
        <ArrowLeft size={16} /> Back to Cart
      </Link>

      <h1 className={styles.title}>Checkout</h1>

      <div className={styles.layout}>
        {/* Order summary */}
        <div className={styles.summary}>
          <h2 className={styles.summaryTitle}>
            Order Summary
            <span className={styles.itemCount}>{items.length} item{items.length !== 1 ? 's' : ''}</span>
          </h2>

          <ul className={styles.itemList}>
            {items.map((item) => {
              const id    = item.id || item._key;
              const name  = item.product?.name ?? item.name ?? 'Product';
              const image = item.product?.images?.[0]?.url ?? null;
              const price = item.variant?.price ?? item.product?.price ?? item.price ?? 0;
              return (
                <li key={id} className={styles.item}>
                  <div className={styles.itemImg}>
                    {image
                      ? <img src={image} alt={name} />
                      : <ShoppingBag size={18} />
                    }
                  </div>
                  <div className={styles.itemInfo}>
                    <span className={styles.itemName}>{name}</span>
                    {item.variant?.name && <span className={styles.itemVariant}>{item.variant.name}</span>}
                    <span className={styles.itemQty}>× {item.quantity || 1}</span>
                  </div>
                  <span className={styles.itemPrice}>{formatCurrency(price * (item.quantity || 1))}</span>
                </li>
              );
            })}
          </ul>

          <div className={styles.totals}>
            <div className={styles.totalRow}>
              <span>Subtotal</span>
              <span>{formatCurrency(total)}</span>
            </div>
            <div className={styles.totalRow}>
              <span>Shipping</span>
              <span className={styles.free}>Free</span>
            </div>
            <div className={styles.divider} />
            <div className={`${styles.totalRow} ${styles.grandTotal}`}>
              <span>Total</span>
              <span>{formatCurrency(total)}</span>
            </div>
          </div>
        </div>

        {/* Place order */}
        <div className={styles.placeOrder}>
          <div className={styles.notice}>
            <p>By placing your order you agree to our terms of service.</p>
          </div>
          <Button
            fullWidth
            size="lg"
            loading={loading}
            disabled={items.length === 0}
            onClick={handlePlaceOrder}
          >
            Place Order — {formatCurrency(total)}
          </Button>
          <Link to="/cart" className={styles.editCart}>Edit cart</Link>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
