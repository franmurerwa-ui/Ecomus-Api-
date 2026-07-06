import { Link, useParams } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

const OrderSuccessPage = () => {
  const { id } = useParams();
  return (
    <div style={{ textAlign: 'center', padding: '5rem 1.5rem' }}>
      <CheckCircle size={64} color="#22c55e" style={{ marginBottom: '1rem' }} />
      <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.5rem' }}>Order Placed!</h1>
      <p style={{ color: '#6b7280', marginBottom: '0.5rem' }}>Your order has been successfully placed.</p>
      <p style={{ color: '#9ca3af', fontSize: '0.9rem', marginBottom: '2rem' }}>Order ID: <strong>{id}</strong></p>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        <Link to={`/orders/${id}`} style={{ padding: '0.65rem 1.5rem', background: '#111', color: '#fff', borderRadius: 8, textDecoration: 'none', fontWeight: 500 }}>
          View Order
        </Link>
        <Link to="/products" style={{ padding: '0.65rem 1.5rem', border: '1px solid #111', borderRadius: 8, textDecoration: 'none', color: '#111', fontWeight: 500 }}>
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default OrderSuccessPage;
