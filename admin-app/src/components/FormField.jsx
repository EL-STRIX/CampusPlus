import PropTypes from 'prop-types';
import { AlertCircle, ChevronDown } from 'lucide-react';

export function Input({
  label,
  id,
  name,
  type = 'text',
  value,
  onChange,
  placeholder = '',
  required = false,
  disabled = false,
  error = null,
  helperText = null,
  className = '',
  ...props
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label htmlFor={id || name} className="text-xs font-headline font-medium text-on-background flex items-center justify-between">
          <span>
            {label}
            {required && <span className="text-error ml-1">*</span>}
          </span>
        </label>
      )}
      <input
        id={id || name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        className={`w-full px-3.5 min-h-[42px] rounded-lg border text-sm font-sans bg-surface-container-lowest shadow-subtle transition-[border-color,box-shadow] duration-150 placeholder:text-on-surface-muted focus:outline-none focus:ring-2 focus:ring-primary/20 ${
          error
            ? 'border-error text-error focus:border-error focus:ring-error/20'
            : 'border-on-background/15 hover:border-on-background/30 focus:border-primary text-on-background'
        } disabled:bg-surface-container-low disabled:text-on-surface-muted disabled:cursor-not-allowed`}
        {...props}
      />
      {error ? (
        <span className="text-xs text-error font-medium flex items-center gap-1.5 mt-0.5">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
          {error}
        </span>
      ) : helperText ? (
        <span className="text-xs text-on-surface-muted mt-0.5">{helperText}</span>
      ) : null}
    </div>
  );
}

export function Select({
  label,
  id,
  name,
  value,
  onChange,
  options = [],
  placeholder = 'Select an option',
  required = false,
  disabled = false,
  error = null,
  helperText = null,
  className = '',
  ...props
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label htmlFor={id || name} className="text-xs font-headline font-medium text-on-background">
          {label}
          {required && <span className="text-error ml-1">*</span>}
        </label>
      )}
      <div className="relative group">
        <select
          id={id || name}
          name={name}
          value={value}
          onChange={onChange}
          disabled={disabled}
          required={required}
          className={`w-full pl-3.5 pr-10 min-h-[42px] rounded-lg border text-sm font-sans bg-surface-container-lowest shadow-subtle appearance-none cursor-pointer transition-[border-color,box-shadow] duration-150 focus:outline-none focus:ring-2 focus:ring-primary/20 ${
            error
              ? 'border-error text-error focus:border-error focus:ring-error/20'
              : 'border-on-background/15 hover:border-on-background/30 focus:border-primary text-on-background'
          } disabled:bg-surface-container-low disabled:text-on-surface-muted disabled:cursor-not-allowed`}
          {...props}
        >
          {placeholder && (
            <option value="">
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-2 right-0 w-9 border-l border-on-background/10 flex items-center justify-center text-on-surface-muted group-hover:text-on-background transition-colors"
        >
          <ChevronDown className="w-4 h-4" strokeWidth={1.75} />
        </div>
      </div>
      {error ? (
        <span className="text-xs text-error font-medium flex items-center gap-1.5 mt-0.5">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
          {error}
        </span>
      ) : helperText ? (
        <span className="text-xs text-on-surface-muted mt-0.5">{helperText}</span>
      ) : null}
    </div>
  );
}

export function Textarea({
  label,
  id,
  name,
  value,
  onChange,
  placeholder = '',
  rows = 3,
  maxLength = 500,
  required = false,
  disabled = false,
  error = null,
  helperText = null,
  className = '',
  ...props
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <div className="flex justify-between items-center">
        {label && (
          <label htmlFor={id || name} className="text-xs font-headline font-medium text-on-background">
            {label}
            {required && <span className="text-error ml-1">*</span>}
          </label>
        )}
        {maxLength && (
          <span className="text-[11px] font-mono tabular-nums text-on-surface-muted">
            {typeof value === 'string' ? value.length : 0}/{maxLength}
          </span>
        )}
      </div>
      <textarea
        id={id || name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        maxLength={maxLength}
        disabled={disabled}
        required={required}
        className={`w-full px-3.5 py-2.5 rounded-lg border text-sm font-sans bg-surface-container-lowest shadow-subtle transition-[border-color,box-shadow] duration-150 placeholder:text-on-surface-muted focus:outline-none focus:ring-2 focus:ring-primary/20 resize-y ${
          error
            ? 'border-error text-error focus:border-error focus:ring-error/20'
            : 'border-on-background/15 hover:border-on-background/30 focus:border-primary text-on-background'
        } disabled:bg-surface-container-low disabled:text-on-surface-muted disabled:cursor-not-allowed`}
        {...props}
      />
      {error ? (
        <span className="text-xs text-error font-medium flex items-center gap-1.5 mt-0.5">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
          {error}
        </span>
      ) : helperText ? (
        <span className="text-xs text-on-surface-muted mt-0.5">{helperText}</span>
      ) : null}
    </div>
  );
}

Input.propTypes = {
  label: PropTypes.string,
  id: PropTypes.string,
  name: PropTypes.string,
  type: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onChange: PropTypes.func,
  placeholder: PropTypes.string,
  required: PropTypes.bool,
  disabled: PropTypes.bool,
  error: PropTypes.string,
  helperText: PropTypes.string,
  className: PropTypes.string,
};

Select.propTypes = {
  label: PropTypes.string,
  id: PropTypes.string,
  name: PropTypes.string,
  value: PropTypes.string,
  onChange: PropTypes.func,
  options: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    })
  ),
  placeholder: PropTypes.string,
  required: PropTypes.bool,
  disabled: PropTypes.bool,
  error: PropTypes.string,
  helperText: PropTypes.string,
  className: PropTypes.string,
};

Textarea.propTypes = {
  label: PropTypes.string,
  id: PropTypes.string,
  name: PropTypes.string,
  value: PropTypes.string,
  onChange: PropTypes.func,
  placeholder: PropTypes.string,
  rows: PropTypes.number,
  maxLength: PropTypes.number,
  required: PropTypes.bool,
  disabled: PropTypes.bool,
  error: PropTypes.string,
  helperText: PropTypes.string,
  className: PropTypes.string,
};
