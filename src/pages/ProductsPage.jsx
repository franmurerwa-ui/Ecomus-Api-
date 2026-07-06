import { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import { getAllProducts } from '../api/productService';
import { getCategories } from '../api/categoryService';
import ProductCard from '../components/product/ProductCard';
import { SkeletonGrid } from '../components/ui/SkeletonCard';
import EmptyState from '../components/ui/EmptyState';
import Button from '../components/ui/Button';
import styles from './ProductsPage.module.css';

const SORT_OPTIONS = [
  { value: 'default',   label: 'Featured' },
  { value: 'price_asc', label: 'Price: Low → High' },
  { value: 'price_desc',label: 'Price: High → Low' },
  { value: 'name_asc',  label: 'Name: A → Z' },
  { value: 'name_desc', label: 'Name: Z → A' },
];

function useDebounce(value, delay = 350) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [allProducts, setAllProducts] = useState([]);
  const [categories, setCategories]   = useState([]);
  const [loading, setLoading]         = useState(true);
  const [error, setError]             = useState(null);
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Filter state — driven by URL params
  const [search,   setSearch]   = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('cat') || '');
  const [sort,     setSort]     = useState(searchParams.get('sort') || 'default');

  const debouncedSearch = useDebounce(search);

  // Sync URL params
  useEffect(() => {
    const p = {};
    if (debouncedSearch) p.q   = debouncedSearch;
    if (category)        p.cat = category;
    if (sort !== 'default') p.sort = sort;
    setSearchParams(p, { replace: true });
  }, [debouncedSearch, category, sort]);

  // Fetch products + categories once
  useEffect(() => {
    Promise.all([getAllProducts(), getCategories()])
      .then(([prodData, catData]) => {
        setAllProducts(prodData.data?.all || []);
        setCategories(catData.data?.categories || catData.data || []);
      })
      .catch(() => setError('Failed to load products. Please try again.'))
      .finally(() => setLoading(false));
  }, []);

  // Client-side filter + sort
  const filtered = useCallback(() => {
    let list = [...allProducts];

    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase();
      list = list.filter(
        (p) => p.name?.toLowerCase().includes(q) || p.description?.toLowerCase().includes(q) || p.brand?.toLowerCase().includes(q)
      );
    }

    if (category) {
      list = list.filter((p) => p.categoryId === category || p.category?.name === category);
    }

    switch (sort) {
      case 'price_asc':  list.sort((a, b) => (a.price ?? 0) - (b.price ?? 0)); break;
      case 'price_desc': list.sort((a, b) => (b.price ?? 0) - (a.price ?? 0)); break;
      case 'name_asc':   list.sort((a, b) => a.name.localeCompare(b.name)); break;
      case 'name_desc':  list.sort((a, b) => b.name.localeCompare(a.name)); break;
      default: break;
    }
    return list;
  }, [allProducts, debouncedSearch, category, sort]);

  const results = filtered();
  const hasFilters = debouncedSearch || category || sort !== 'default';

  const clearFilters = () => {
    setSearch('');
    setCategory('');
    setSort('default');
  };

  return (
    <div className={`container ${styles.page}`}>
      {/* Page header */}
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.title}>
            {debouncedSearch ? `Results for "${debouncedSearch}"` : category ? categories.find(c => c.id === category)?.name || 'Products' : 'All Products'}
          </h1>
          <p className={styles.count}>
            {loading ? 'Loading…' : `${results.length} product${results.length !== 1 ? 's' : ''}`}
          </p>
        </div>

        <div className={styles.controls}>
          {/* Sort */}
          <select
            className={styles.select}
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Sort products"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>

          {/* Mobile filter toggle */}
          <button className={styles.filterToggle} onClick={() => setFiltersOpen((o) => !o)} aria-label="Toggle filters">
            <SlidersHorizontal size={18} />
            Filters
          </button>
        </div>
      </div>

      {/* Active filter chips */}
      {hasFilters && (
        <div className={styles.chips}>
          {debouncedSearch && (
            <span className={styles.chip}>
              Search: "{debouncedSearch}"
              <button onClick={() => setSearch('')} aria-label="Clear search"><X size={12} /></button>
            </span>
          )}
          {category && (
            <span className={styles.chip}>
              {categories.find(c => c.id === category)?.name || category}
              <button onClick={() => setCategory('')} aria-label="Clear category"><X size={12} /></button>
            </span>
          )}
          {sort !== 'default' && (
            <span className={styles.chip}>
              {SORT_OPTIONS.find(o => o.value === sort)?.label}
              <button onClick={() => setSort('default')} aria-label="Clear sort"><X size={12} /></button>
            </span>
          )}
          <button className={styles.clearAll} onClick={clearFilters}>Clear all</button>
        </div>
      )}

      <div className={styles.layout}>
        {/* Sidebar */}
        <aside className={`${styles.sidebar} ${filtersOpen ? styles.sidebarOpen : ''}`}>
          <div className={styles.sidebarHeader}>
            <h2 className={styles.sidebarTitle}>Filters</h2>
            <button className={styles.sidebarClose} onClick={() => setFiltersOpen(false)} aria-label="Close filters">
              <X size={18} />
            </button>
          </div>

          {/* Search */}
          <div className={styles.filterGroup}>
            <label className={styles.filterLabel} htmlFor="search-input">Search</label>
            <input
              id="search-input"
              type="search"
              className={styles.searchInput}
              placeholder="Search products…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search products"
            />
          </div>

          {/* Categories */}
          <div className={styles.filterGroup}>
            <p className={styles.filterLabel}>Category</p>
            <ul className={styles.catList}>
              <li>
                <button
                  className={`${styles.catBtn} ${!category ? styles.catActive : ''}`}
                  onClick={() => setCategory('')}
                >
                  All Categories
                </button>
              </li>
              {categories.map((c) => (
                <li key={c.id}>
                  <button
                    className={`${styles.catBtn} ${category === c.id ? styles.catActive : ''}`}
                    onClick={() => setCategory(c.id)}
                  >
                    {c.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Backdrop for mobile */}
        {filtersOpen && <div className={styles.backdrop} onClick={() => setFiltersOpen(false)} aria-hidden="true" />}

        {/* Grid */}
        <main className={styles.main} id="main-products">
          {loading ? (
            <SkeletonGrid count={12} />
          ) : error ? (
            <EmptyState
              type="error"
              title="Something went wrong"
              description={error}
              action={<Button onClick={() => window.location.reload()}>Try Again</Button>}
            />
          ) : results.length === 0 ? (
            <EmptyState
              type="search"
              title="No products found"
              description={hasFilters ? 'Try adjusting your filters or search term.' : 'No products available right now.'}
              action={hasFilters ? <Button variant="secondary" onClick={clearFilters}>Clear Filters</Button> : null}
            />
          ) : (
            <div className={styles.grid}>
              {results.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default ProductsPage;
