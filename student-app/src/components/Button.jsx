import { isValidElement } from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import { Loader2 } from 'lucide-react';

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  to = undefined,
  disabled = false,
  loading = false,
  icon = null,
  onClick,
  className = '',
  ...props
}) {
  const baseStyles =
    'inline-flex items-center justify-center font-headline font-medium transition-[background-color,border-color,color,box-shadow,transform] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none select-none active:scale-[0.98]';

  const variantStyles = {
    primary:
      'bg-primary text-on-primary hover:bg-primary-container shadow-subtle',
    secondary:
      'bg-surface-container text-on-background hover:bg-surface-container-high border border-on-background/10',
    outline:
      'border border-on-background/20 bg-surface-container-lowest text-on-background hover:border-primary hover:text-primary hover:bg-surface-container-low',
    surface:
      'bg-surface-container-lowest text-primary shadow-subtle hover:bg-white border border-on-background/10',
    ghost:
      'text-on-surface-variant hover:text-primary hover:bg-primary/5',
    danger:
      'bg-status-rejected text-white hover:bg-red-800 shadow-subtle',
  };

  const sizeStyles = {
    sm: 'text-xs px-3.5 min-h-[36px] rounded-lg gap-1.5',
    md: 'text-sm px-5 min-h-[44px] rounded-lg gap-2',
    lg: 'text-sm sm:text-base px-6 min-h-[48px] rounded-lg gap-2',
  };

  const classes = `${baseStyles} ${variantStyles[variant] || variantStyles.primary} ${
    sizeStyles[size] || sizeStyles.md
  } ${className}`;

  const renderIcon = () => {
    if (loading) {
      return <Loader2 className="w-4 h-4 animate-spin shrink-0" strokeWidth={1.75} />;
    }
    if (!icon) return null;
    if (isValidElement(icon)) return icon;
    const IconComponent = icon;
    return <IconComponent className="w-4 h-4 shrink-0" strokeWidth={1.75} />;
  };

  if (to) {
    return (
      <Link to={to} onClick={onClick} className={classes} {...props}>
        {renderIcon()}
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={classes}
      {...props}
    >
      {renderIcon()}
      {children}
    </button>
  );
}

Button.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['primary', 'secondary', 'outline', 'surface', 'ghost', 'danger']),
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
  to: PropTypes.string,
  disabled: PropTypes.bool,
  loading: PropTypes.bool,
  icon: PropTypes.oneOfType([PropTypes.elementType, PropTypes.node]),
  onClick: PropTypes.func,
  className: PropTypes.string,
};
