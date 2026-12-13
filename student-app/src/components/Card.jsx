import PropTypes from 'prop-types';

export default function Card({
  children,
  variant = 'default',
  padding = 'md',
  className = '',
  ...props
}) {
  const variantStyles = {
    default:
      'bg-surface-container-lowest border border-on-background/10 shadow-subtle rounded-2xl',
    flat:
      'bg-surface-container-low border border-on-background/10 rounded-2xl',
    elevated:
      'bg-surface-container-lowest shadow-card rounded-2xl border border-on-background/10',
    interactive:
      'bg-surface-container-lowest border border-on-background/10 shadow-subtle rounded-2xl hover:border-primary/40 hover:shadow-card transition-[border-color,box-shadow] duration-150 ease-out cursor-pointer',
  };

  const paddingStyles = {
    none: '',
    sm: 'p-4 sm:p-5',
    md: 'p-6',
    lg: 'p-6 sm:p-8',
  };

  return (
    <div
      className={`${variantStyles[variant] || variantStyles.default} ${
        paddingStyles[padding] ?? paddingStyles.md
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

Card.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['default', 'flat', 'elevated', 'interactive']),
  padding: PropTypes.oneOf(['none', 'sm', 'md', 'lg']),
  className: PropTypes.string,
};
