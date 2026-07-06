import { Link } from 'react-router-dom';

const NotFoundPage = () => (
  <div style={{ textAlign: 'center', padding: '6rem 1.5rem' }}>
    <h1 style={{ fontSize: '5rem', fontWeight: 800, margin: '0 0 0.5rem', color: '#e5e7eb' }}>404</h1>
    <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '0.75rem' }}>Page Not Found</h2>
    <p style={{ color: '#6b7280', marginBottom: '2rem' }}>The page you're looking for doesn't exist.</p>
    <Link to="/" style={{ padding: '0.65rem 1.75rem', background: '#111', color: '#fff', borderRadius: 8, textDecoration: 'none', fontWeight: 500 }}>
      Go Home
    </Link>
  </div>
);

export default NotFoundPage;
