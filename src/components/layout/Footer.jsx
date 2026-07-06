import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="bg-text text-white py-12 md:py-16" role="contentinfo">
    <div className="max-w-6xl mx-auto px-4 md:px-6">
      {/* Main Footer Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-8 md:mb-12">
        {/* Brand Section */}
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-md bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-display font-bold text-xl flex-shrink-0">
            E
          </div>
          <div>
            <p className="font-display font-bold text-xl md:text-2xl">ecomus</p>
            <p className="text-gray-400 text-sm md:text-base mt-1">Your premium shopping destination.</p>
          </div>
        </div>

        {/* Links Section */}
        <div className="grid grid-cols-2 gap-8">
          <div>
            <h4 className="font-semibold text-base md:text-lg mb-3 md:mb-4">Shop</h4>
            <ul className="space-y-2">
              <li><Link to="/products" className="text-gray-300 hover:text-white transition-colors text-sm md:text-base">All Products</Link></li>
              <li><Link to="/products?sort=price_asc" className="text-gray-300 hover:text-white transition-colors text-sm md:text-base">New Arrivals</Link></li>
              <li><Link to="/wishlist" className="text-gray-300 hover:text-white transition-colors text-sm md:text-base">Wishlist</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-base md:text-lg mb-3 md:mb-4">Account</h4>
            <ul className="space-y-2">
              <li><Link to="/orders" className="text-gray-300 hover:text-white transition-colors text-sm md:text-base">Orders</Link></li>
              <li><Link to="/login" className="text-gray-300 hover:text-white transition-colors text-sm md:text-base">Login</Link></li>
              <li><Link to="/register" className="text-gray-300 hover:text-white transition-colors text-sm md:text-base">Register</Link></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-700 pt-6 md:pt-8">
        <p className="text-gray-400 text-xs md:text-sm">© {new Date().getFullYear()} Ecomus. Built for the Frontend Developer Assignment.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
