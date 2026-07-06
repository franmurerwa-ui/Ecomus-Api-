import styles from './SkeletonCard.module.css';

export const SkeletonCard = () => (
  <div className={styles.card} aria-hidden="true">
    <div className={`skeleton ${styles.image}`} />
    <div className={styles.body}>
      <div className={`skeleton ${styles.tag}`} />
      <div className={`skeleton ${styles.title}`} />
      <div className={`skeleton ${styles.titleShort}`} />
      <div className={styles.footer}>
        <div className={`skeleton ${styles.price}`} />
        <div className={`skeleton ${styles.btn}`} />
      </div>
    </div>
  </div>
);

export const SkeletonGrid = ({ count = 8 }) => (
  <div className={styles.grid}>
    {Array.from({ length: count }).map((_, i) => (
      <SkeletonCard key={i} />
    ))}
  </div>
);

export const SkeletonProductDetail = () => (
  <div className={styles.detail} aria-hidden="true">
    <div className={`skeleton ${styles.detailImage}`} />
    <div className={styles.detailInfo}>
      {[100, 60, 80, 90, 70, 50].map((w, i) => (
        <div key={i} className={`skeleton ${styles.detailLine}`} style={{ width: `${w}%` }} />
      ))}
    </div>
  </div>
);
