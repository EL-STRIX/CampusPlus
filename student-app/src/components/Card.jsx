export default function Card({
  children,
  padding = 'md',
  className = '',
  ...props
}) {
  const paddingStyles = {
    none: '',
    md: 'p-6',
    lg: 'p-6 sm:p-8',
  };

  return (
    <div
      className={`bg-surface-container-lowest border border-on-background/10 shadow-subtle rounded-2xl ${
        paddingStyles[padding] ?? paddingStyles.md
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
