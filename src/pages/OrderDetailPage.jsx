import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ShoppingBag } from 'lucide-react';
import { getOrderById } from '../api/orderService';
import useAuthStore from '../store/authStore';
import Badge from '../components/ui/Badge';
import { formatCurrency, formatDate } from '../utils/formatters';
import styles from './OrderDetailPage.module.css';

const statusVariant = {
  PENDING: 'warning', PAID: 'primary', SHIPPED: 'accent',
  DELIVERED: 'success', CANCELLED: 'error',
};

const OrderDetailPage = () => {
  const { id } = useParams();
  const [order, setOrder]     = useState(null);
  const [loading, setLoading] = useState(true);
  const token    = useAuthStore((s) => s.token);
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) { navigate('/login', { replace: true }); return; }
    getOrderById(id)
      .then((data) => setOrder(data.data?.order || data.order || data))
      .catch((err) => {
        if (err.response?.status === 401) navigate('/login', { replace: true });
      })
      .finally(() => setLoading(false));
  }, [id, token]);

  if (loading) return (
    <div className={styles.loading}><span className={styles.spinner} /></div>
  );
  if (!order) return (
    <div className={styles.notFound}>
      <p>Order not found.</p>
      <Link to="/orders">← Back to Orders</Link>
    </div>
  );

  const items = order.items || order.orderItems || [];

  return (
    <div className={`container ${styles.page}`}>
      <Link to="/orders" className={styles.back}>
        <ArrowLeft size={16} /> Back to Orders
      </Link>

      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Order #{order.id?.slice(-8).toUpperCase()}</h1>
          <p className={styles.date}>Placed on {formatDate(order.createdAt)}</p>
        </div>
        <Badge variant={statusVariant[order.status] || 'default'} size="md">
          {order.status}
        </Badge>
      </div>

      <div className={styles.card}>
        <h2 className={styles.cardTitle}>Items</h2>
        <ul className={styles.itemList}>
          {items.map((item, i) => {
            const name  = item.product?.name ?? item.name ?? 'Product';
            const image = item.product?.images?.[0]?.url ?? null;
            const price = item.variant?.price ?? item.price ?? item.unitPrice ?? 0;
            return (
              <li key={i} className={styles.item}>
                <div className={styles.itemImg}>
                  {image
                    ? <img src={image} alt={name} />
                    : <ShoppingBag size={20} />
                  }
                </div>
                <div className={styles.itemInfo}>
                  <p className={styles.itemName}>{name}</p>
                  {item.variant?.name && <p className={styles.itemVariant}>{item.variant.name}</p>}
                </div>
                <div className={styles.itemRight}>
                  <span className={styles.itemQty}>× {item.quantity || 1}</span>
                  <span className={styles.itemPrice}>{formatCurrency(price * (item.quantity || 1))}</span>
                </div>
              </li>
            );
          })}
        </ul>

        <div className={styles.totals}>
          <div className={styles.totalRow}>
            <span>Shipping</span>
            <span className={styles.free}>Free</span>
          </div>
          <div className={styles.divider} />
          <div className={`${styles.totalRow} ${styles.grandTotal}`}>
            <span>Total</span>
            <span>{formatCurrency(order.total ?? order.totalAmount)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailPage;
