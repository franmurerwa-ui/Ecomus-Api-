const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  fullWidth = false,
  onClick,
  type = 'button',
  className = '',
  ...rest
}) => {
  // Size styles
  const sizeClasses = {
    sm: 'px-3.5 py-1.5 text-sm',
    md: 'px-5 py-2.5 text-base',
    lg: 'px-7 py-3 text-lg',
    xl: 'px-8 py-3.5 text-xl',
  };

  // Variant styles
  const variantClasses = {
    primary: 'bg-primary text-white shadow-md hover:bg-primary-light hover:shadow-lg active:shadow-md disabled:bg-gray-400 disabled:cursor-not-allowed',
    secondary: 'bg-surface-2 text-text border border-border hover:bg-border hover:border-text-muted disabled:opacity-50',
    ghost: 'bg-transparent text-primary hover:bg-primary-subtle disabled:opacity-50',
    danger: 'bg-error text-white shadow-md hover:bg-red-600 hover:shadow-lg active:shadow-md disabled:bg-gray-400',
  };

  const baseClasses = 'inline-flex items-center justify-center gap-2 font-medium rounded-md transition-all duration-200 relative whitespace-nowrap text-decoration-none user-select-none';

  return (
    <button
      type={type}
      className={`
        ${baseClasses}
        ${sizeClasses[size]}
        ${variantClasses[variant]}
        ${fullWidth ? 'w-full' : ''}
        ${loading ? 'opacity-75' : ''}
        ${className}
      `.replace(/\s+/g, ' ').trim()}
      disabled={disabled || loading}
      onClick={onClick}
      {...rest}
    >
      {loading && (
        <span 
          className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"
          aria-hidden="true" 
        />
      )}
      <span className={loading ? 'invisible' : 'visible'}>{children}</span>
    </button>
  );
};

export default Button;
