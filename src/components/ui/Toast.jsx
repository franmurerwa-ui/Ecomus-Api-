import { CheckCircle, XCircle, Info, AlertCircle, X } from 'lucide-react';
import useToastStore from '../../store/toastStore';
import styles from './Toast.module.css';

const icons = {
  success: CheckCircle,
  error:   XCircle,
  info:    Info,
  warning: AlertCircle,
};

const Toast = ({ id, message, type = 'info' }) => {
  const remove = useToastStore((s) => s.remove);
  const Icon = icons[type] || Info;

  return (
    <div className={`${styles.toast} ${styles[type]}`} role="alert" aria-live="polite">
      <Icon size={18} className={styles.icon} aria-hidden="true" />
      <span className={styles.message}>{message}</span>
      <button
        className={styles.close}
        onClick={() => remove(id)}
        aria-label="Close notification"
      >
        <X size={14} />
      </button>
    </div>
  );
};

export const ToastContainer = () => {
  const toasts = useToastStore((s) => s.toasts);
  return (
    <div className={styles.container} aria-label="Notifications">
      {toasts.map((t) => <Toast key={t.id} {...t} />)}
    </div>
  );
};

export default Toast;
