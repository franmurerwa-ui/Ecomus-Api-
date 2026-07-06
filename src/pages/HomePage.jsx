import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getAllProducts } from '../api/productService';
import { getCategories } from '../api/categoryService';
import ProductCard from '../components/product/ProductCard';
import { SkeletonCard } from '../components/ui/SkeletonCard';
import styles from './HomePage.module.css';

const HomePage = () => {
  const [products,   setProducts]   = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading,    setLoading]    = useState(true);

  useEffect(() => {
    Promise.all([getAllProducts(), getCategories()])
      .then(([pd, cd]) => {
        setProducts(pd.data?.all || []);
        setCategories(cd.data?.categories || cd.data || []);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.heroBadge}>New Collection 2025</span>
          <h1 className={styles.heroTitle}>
            Shop Smarter,<br />Live Better
          </h1>
          <p className={styles.heroSub}>
            Discover curated products across fashion, accessories, and lifestyle — all in one place.
          </p>
          <div className={styles.heroCtas}>
            <Link to="/products" className={styles.ctaPrimary}>
              Shop Now <ArrowRight size={18} />
            </Link>
            <Link to="/products" className={styles.ctaSecondary}>
              Browse Categories
            </Link>
          </div>
        </div>
        <div className={styles.heroVisual} aria-hidden="true">
          <div className={styles.heroOrb} />
          <div className={styles.heroOrb2} />
        </div>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className={`container ${styles.section}`}>
          <h2 className={styles.sectionTitle}>Shop by Category</h2>
          <div className={styles.catGrid}>
            {categories.map((c) => (
              <Link
                key={c.id}
                to={`/products?cat=${c.id}`}
                className={styles.catCard}
              >
                <span className={styles.catName}>{c.name}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Featured Products */}
      <section className={`container ${styles.section}`}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Featured Products</h2>
          <Link to="/products" className={styles.seeAll}>
            See all <ArrowRight size={14} />
          </Link>
        </div>
        <div className={styles.grid}>
          {loading
            ? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
            : products.slice(0, 8).map((p) => <ProductCard key={p.id} product={p} />)
          }
        </div>
      </section>
    </div>
  );
};

export default HomePage;
