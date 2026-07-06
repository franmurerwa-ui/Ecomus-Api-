import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ShoppingCart, Heart, User, LogOut, Package, Menu, X, Search, ChevronDown } from 'lucide-react';
import useAuthStore from '../../store/authStore';
import useCartStore from '../../store/cartStore';
import useWishlistStore from '../../store/wishlistStore';

const Header = () => {
  const [menuOpen,   setMenuOpen]   = useState(false);
  const [userOpen,   setUserOpen]   = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchVal,  setSearchVal]  = useState('');
  const [scrolled,   setScrolled]   = useState(false);

  const navigate  = useNavigate();
  const searchRef = useRef(null);
  const userRef   = useRef(null);

  const { user, token, logout }  = useAuthStore();
  const { items, openCart }      = useCartStore();
  const wishlistItems            = useWishlistStore((s) => s.items);

  const itemCount = items.reduce((s, i) => s + (i.quantity || 1), 0);

  // Scroll shadow
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = (e) => {
      if (userRef.current && !userRef.current.contains(e.target)) setUserOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Focus search input
  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchVal.trim()) {
      navigate(`/products?q=${encodeURIComponent(searchVal.trim())}`);
      setSearchOpen(false);
      setSearchVal('');
    }
  };

  const handleLogout = () => {
    logout();
    setUserOpen(false);
    navigate('/');
  };

  return (
    <header 
      className={`sticky top-0 z-50 h-16 md:h-20 bg-white/85 backdrop-blur-sm border-b transition-all duration-200 ${
        scrolled ? 'border-border shadow-sm' : 'border-transparent'
      }`}
      role="banner"
    >
      <div className="max-w-6xl mx-auto px-4 md:px-6 h-full flex items-center justify-between gap-4 md:gap-8">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 flex-shrink-0" aria-label="Ecomus Home">
          <div className="w-9 h-9 md:w-10 md:h-10 rounded-md bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-display font-bold text-lg">
            E
          </div>
          <span className="hidden sm:block font-display font-bold text-xl md:text-2xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            ecomus
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          <NavLink 
            to="/" 
            className={({ isActive }) => 
              `text-sm font-medium transition-colors relative pb-0.5 ${
                isActive 
                  ? 'text-primary' 
                  : 'text-text-secondary hover:text-text'
              }`
            }
          >
            Home
          </NavLink>
          <NavLink 
            to="/products" 
            className={({ isActive }) => 
              `text-sm font-medium transition-colors relative pb-0.5 ${
                isActive 
                  ? 'text-primary' 
                  : 'text-text-secondary hover:text-text'
              }`
            }
          >
            Shop
          </NavLink>
          {token && (
            <NavLink 
              to="/orders" 
              className={({ isActive }) => 
                `text-sm font-medium transition-colors relative pb-0.5 ${
                  isActive 
                    ? 'text-primary' 
                    : 'text-text-secondary hover:text-text'
                }`
              }
            >
              Orders
            </NavLink>
          )}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 md:gap-4 ml-auto">
          {/* Search Button */}
          <button 
            className="p-2 hover:bg-surface-2 rounded-md transition-colors"
            onClick={() => setSearchOpen(true)} 
            aria-label="Open search"
          >
            <Search size={20} className="text-text" />
          </button>

          {/* Wishlist */}
          <Link 
            to="/wishlist" 
            className="p-2 hover:bg-surface-2 rounded-md transition-colors relative"
            aria-label={`Wishlist (${wishlistItems.length})`}
          >
            <Heart size={20} className="text-text" />
            {wishlistItems.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-error text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center" aria-hidden="true">
                {wishlistItems.length}
              </span>
            )}
          </Link>

          {/* Cart */}
          <button 
            className="p-2 hover:bg-surface-2 rounded-md transition-colors relative"
            onClick={openCart} 
            aria-label={`Shopping cart (${itemCount})`}
          >
            <ShoppingCart size={20} className="text-text" />
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center" aria-hidden="true">
                {itemCount > 99 ? '99+' : itemCount}
              </span>
            )}
          </button>

          {/* User Menu - Desktop */}
          {token ? (
            <div className="hidden md:block relative" ref={userRef}>
              <button
                className="flex items-center gap-1.5 p-2 hover:bg-surface-2 rounded-md transition-colors"
                onClick={() => setUserOpen((o) => !o)}
                aria-haspopup="true"
                aria-expanded={userOpen}
                aria-label="User menu"
              >
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary font-semibold text-sm">
                  {(user?.email?.[0] || 'U').toUpperCase()}
                </div>
                <ChevronDown size={14} className={`transition-transform ${userOpen ? 'rotate-180' : ''}`} />
              </button>
              {userOpen && (
                <div 
                  className="absolute right-0 mt-2 w-56 bg-white border border-border rounded-lg shadow-lg z-50"
                  role="menu"
                >
                  <div className="px-4 py-3 border-b border-border">
                    <p className="text-sm font-medium text-text truncate">{user?.email}</p>
                    <p className="text-xs text-text-muted capitalize">{user?.role}</p>
                  </div>
                  <Link 
                    to="/orders" 
                    className="flex items-center gap-3 px-4 py-2.5 hover:bg-surface-2 transition-colors text-sm text-text"
                    onClick={() => setUserOpen(false)} 
                    role="menuitem"
                  >
                    <Package size={16} /> My Orders
                  </Link>
                  <Link 
                    to="/wishlist" 
                    className="flex items-center gap-3 px-4 py-2.5 hover:bg-surface-2 transition-colors text-sm text-text"
                    onClick={() => setUserOpen(false)} 
                    role="menuitem"
                  >
                    <Heart size={16} /> Wishlist
                  </Link>
                  <button 
                    className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-error/5 transition-colors text-sm text-error border-t border-border"
                    onClick={handleLogout} 
                    role="menuitem"
                  >
                    <LogOut size={16} /> Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              <Link 
                to="/login" 
                className="px-3 py-1.5 text-sm font-medium text-text-secondary hover:text-text transition-colors"
              >
                Login
              </Link>
              <Link 
                to="/register" 
                className="px-3 py-1.5 text-sm font-medium bg-primary text-white rounded-md hover:bg-primary-light transition-colors"
              >
                Sign up
              </Link>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 hover:bg-surface-2 rounded-md transition-colors"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Search Overlay */}
      {searchOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:relative md:bg-transparent md:border-t md:border-border md:bg-white/95 md:backdrop-blur"
          role="dialog" 
          aria-label="Search"
          onClick={() => setSearchOpen(false)}
        >
          <div 
            className="fixed top-20 md:top-16 left-0 right-0 md:static md:py-4 md:px-6 max-w-6xl mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <form 
              className="flex items-center gap-3 bg-white md:bg-transparent px-4 md:px-0 py-3 md:py-0 rounded-lg md:rounded-none border md:border-none border-border"
              onSubmit={handleSearch}
            >
              <Search size={20} className="text-text-muted flex-shrink-0" aria-hidden="true" />
              <input
                ref={searchRef}
                type="search"
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                placeholder="Search products…"
                className="flex-1 bg-transparent text-text outline-none text-base md:text-lg placeholder-text-muted"
                aria-label="Search products"
              />
              <button 
                type="button" 
                className="p-2 hover:text-error transition-colors md:hidden"
                onClick={() => setSearchOpen(false)} 
                aria-label="Close search"
              >
                <X size={20} />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {menuOpen && (
        <nav 
          className="md:hidden absolute top-16 left-0 right-0 bg-white border-b border-border shadow-lg z-40"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col max-w-6xl mx-auto px-4">
            <NavLink 
              to="/" 
              onClick={() => setMenuOpen(false)} 
              className={({ isActive }) => `py-3 border-b border-surface-2 text-sm font-medium ${isActive ? 'text-primary' : 'text-text'}`}
            >
              Home
            </NavLink>
            <NavLink 
              to="/products" 
              onClick={() => setMenuOpen(false)} 
              className={({ isActive }) => `py-3 border-b border-surface-2 text-sm font-medium ${isActive ? 'text-primary' : 'text-text'}`}
            >
              Shop
            </NavLink>
            <NavLink 
              to="/wishlist" 
              onClick={() => setMenuOpen(false)} 
              className={({ isActive }) => `py-3 border-b border-surface-2 text-sm font-medium flex items-center justify-between ${isActive ? 'text-primary' : 'text-text'}`}
            >
              Wishlist
              <span className="text-xs bg-surface-2 px-2 py-1 rounded">{wishlistItems.length}</span>
            </NavLink>
            {token && (
              <NavLink 
                to="/orders" 
                onClick={() => setMenuOpen(false)} 
                className={({ isActive }) => `py-3 border-b border-surface-2 text-sm font-medium ${isActive ? 'text-primary' : 'text-text'}`}
              >
                My Orders
              </NavLink>
            )}
            {token ? (
              <button 
                className="py-3 text-sm font-medium text-error hover:bg-error/5 transition-colors text-left w-full"
                onClick={() => { 
                  handleLogout(); 
                  setMenuOpen(false); 
                }}
              >
                Sign Out
              </button>
            ) : (
              <>
                <NavLink 
                  to="/login" 
                  onClick={() => setMenuOpen(false)} 
                  className={({ isActive }) => `py-3 border-b border-surface-2 text-sm font-medium ${isActive ? 'text-primary' : 'text-text'}`}
                >
                  Login
                </NavLink>
                <NavLink 
                  to="/register" 
                  onClick={() => setMenuOpen(false)} 
                  className={({ isActive }) => `py-3 text-sm font-medium text-center ${isActive ? 'bg-primary text-white' : 'bg-surface-2 text-text'}`}
                >
                  Sign Up
                </NavLink>
              </>
            )}
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
