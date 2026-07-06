import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { getOrders } from '../api/orderService';
import useAuthStore from '../store/authStore';
import Badge from '../components/ui/Badge';
import EmptyState from '../components/ui/EmptyState';
import Button from '../components/ui/Button';
import { formatCurrency, formatDate } from '../utils/formatters';
import styles from './OrdersPage.module.css';

const statusVariant = {
  PENDING: 'warning', PAID: 'primary', SHIPPED: 'accent',
  DELIVERED: 'success', CANCELLED: 'error',
};

const OrdersPage = () => {
  const [orders, setOrders]   = useState([]);
  const [loading, setLoading] = useState(true);
  const token    = useAuthStore((s) => s.token);
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) { navigate('/login', { replace: true }); return; }
    getOrders()
      .then((data) => {
        setOrders(
          data.data?.orders ??
          (Array.isArray(data.data) ? data.data : null) ??
          data.orders ?? []
        );
      })
      .catch((err) => {
        if (err.response?.status === 401) navigate('/login', { replace: true });
      })
      .finally(() => setLoading(false));
  }, [token]);

  if (loading) return (
    <div className={styles.loading}><span className={styles.spinner} /></div>
  );

  return (
    <div className={`container ${styles.page}`}>
      <h1 className={styles.title}>My Orders</h1>

      {orders.length === 0 ? (
        <EmptyState
          type="empty"
          title="No orders yet"
          description="Once you place an order it will appear here."
          action={<Button onClick={() => navigate('/products')}>Start Shopping</Button>}
        />
      ) : (
        <ul className={styles.list}>
          {orders.map((order) => (
            <li key={order.id}>
              <Link to={`/orders/${order.id}`} className={styles.card}>
                <div className={styles.cardLeft}>
                  <span className={styles.orderId}>#{order.id?.slice(-8).toUpperCase()}</span>
                  <span className={styles.orderDate}>{formatDate(order.createdAt)}</span>
                </div>
                <div className={styles.cardRight}>
                  <Badge variant={statusVariant[order.status] || 'default'}>
                    {order.status}
                  </Badge>
                  <span className={styles.orderTotal}>{formatCurrency(order.total ?? order.totalAmount)}</span>
                  <ChevronRight size={16} className={styles.chevron} />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default OrdersPage;
