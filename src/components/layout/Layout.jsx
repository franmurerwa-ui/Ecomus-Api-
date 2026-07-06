import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import CartDrawer from '../cart/CartDrawer';
import { ToastContainer } from '../ui/Toast';

const Layout = () => (
  <>
    <Header />
    <main id="main-content" tabIndex="-1" style={{ minHeight: 'calc(100vh - var(--header-h))' }}>
      <Outlet />
    </main>
    <Footer />
    <CartDrawer />
    <ToastContainer />
  </>
);

export default Layout;
