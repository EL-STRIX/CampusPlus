import PropTypes from 'prop-types';

export default function SectionWrapper({
  children,
  eyebrow = null,
  title = null,
  subtitle = null,
  centered = false,
  maxWidth = 'max-w-container-max',
  className = '',
  containerClassName = '',
  ...props
}) {
  return (
    <section className={`py-12 md:py-16 px-gutter w-full ${className}`} {...props}>
      <div className={`${maxWidth} mx-auto ${containerClassName}`}>
        {(eyebrow || title || subtitle) && (
          <div className={`mb-8 md:mb-10 ${centered ? 'text-center max-w-2xl mx-auto' : 'max-w-3xl'}`}>
            {eyebrow && (
              <span className="text-xs font-headline font-medium text-primary inline-block mb-2">
                {eyebrow}
              </span>
            )}
            {title && (
              <h2 className="text-2xl md:text-3xl font-headline font-semibold text-on-surface mb-2.5 tracking-tight">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-base font-sans text-on-surface-variant leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

SectionWrapper.propTypes = {
  children: PropTypes.node.isRequired,
  eyebrow: PropTypes.string,
  title: PropTypes.string,
  subtitle: PropTypes.string,
  centered: PropTypes.bool,
  maxWidth: PropTypes.string,
  className: PropTypes.string,
  containerClassName: PropTypes.string,
};
