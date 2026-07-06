import { PackageOpen, AlertCircle, SearchX } from 'lucide-react';
import styles from './EmptyState.module.css';

const icons = {
  empty:  PackageOpen,
  error:  AlertCircle,
  search: SearchX,
};

const EmptyState = ({
  type = 'empty',
  title = 'Nothing here yet',
  description,
  action,
}) => {
  const Icon = icons[type] || PackageOpen;
  return (
    <div className={styles.wrapper} role="status">
      <div className={`${styles.icon} ${styles[type]}`}>
        <Icon size={36} aria-hidden="true" />
      </div>
      <h3 className={styles.title}>{title}</h3>
      {description && <p className={styles.desc}>{description}</p>}
      {action && <div className={styles.action}>{action}</div>}
    </div>
  );
};

export default EmptyState;
