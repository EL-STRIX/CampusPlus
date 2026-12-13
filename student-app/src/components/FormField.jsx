import { useState, useRef, useEffect, useMemo } from 'react';
import PropTypes from 'prop-types';
import { AlertCircle, Check, ChevronDown, Search } from 'lucide-react';

export function Input({
  label,
  labelMeta = null,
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
        <label
          htmlFor={id || name}
          className="text-sm font-headline font-medium text-on-surface flex items-center justify-between gap-2"
        >
          <span>
            {label}
            {required && <span className="text-error ml-1">*</span>}
          </span>
          {labelMeta && (
            <span className="text-xs font-sans font-normal text-on-surface-muted">{labelMeta}</span>
          )}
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
        className={`w-full px-3.5 min-h-[44px] rounded-lg border text-sm font-sans bg-surface-container-lowest shadow-subtle transition-[border-color,box-shadow] duration-150 placeholder:text-on-surface-muted focus:outline-none focus:ring-2 focus:ring-primary/20 ${
          error
            ? 'border-error text-error focus:border-error focus:ring-error/20'
            : 'border-on-background/15 hover:border-on-background/30 focus:border-primary text-on-surface'
        } disabled:bg-surface-container-low disabled:text-on-surface-muted disabled:hover:border-on-background/15 disabled:cursor-not-allowed`}
        {...props}
      />
      {error ? (
        <span className="text-xs text-error font-medium flex items-center gap-1.5 mt-0.5">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
          {error}
        </span>
      ) : helperText ? (
        <span className="text-xs text-on-surface-variant mt-0.5">{helperText}</span>
      ) : null}
    </div>
  );
}

export function Select({
  label,
  labelMeta = null,
  id,
  name,
  value,
  onChange,
  options = [],
  groups = [],
  placeholder = 'Select an option',
  required = false,
  disabled = false,
  error = null,
  helperText = null,
  className = '',
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef(null);
  const searchInputRef = useRef(null);

  const normalizedSections = useMemo(() => {
    const sections = [];
    groups.forEach((grp) => {
      if (grp?.options?.length) {
        sections.push({ label: grp.label, options: grp.options });
      }
    });
    if (options?.length) {
      sections.push({ label: groups.length > 0 ? 'More options' : null, options });
    }
    return sections;
  }, [groups, options]);

  const flatOptions = useMemo(
    () => normalizedSections.flatMap((s) => s.options),
    [normalizedSections]
  );

  const totalCount = flatOptions.length;
  const showSearch = totalCount >= 8;

  const filteredSections = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return normalizedSections;
    return normalizedSections
      .map((sec) => ({
        ...sec,
        options: sec.options.filter((opt) => opt.label.toLowerCase().includes(q)),
      }))
      .filter((sec) => sec.options.length > 0);
  }, [normalizedSections, query]);

  const flatFiltered = useMemo(
    () => filteredSections.flatMap((s) => s.options),
    [filteredSections]
  );

  const selectedOption = flatOptions.find((opt) => opt.value === value);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      setActiveIndex(-1);
      return;
    }

    if (showSearch) {
      setTimeout(() => searchInputRef.current?.focus(), 0);
    }

    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, showSearch]);

  const handleSelectOption = (opt) => {
    if (onChange) {
      onChange({ target: { name, value: opt.value } });
    }
    setIsOpen(false);
  };

  const handleKeyDown = (e) => {
    if (disabled) return;
    if (e.key === 'Escape') {
      setIsOpen(false);
      return;
    }
    if (!isOpen && (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      setIsOpen(true);
      return;
    }
    if (!isOpen) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1 < flatFiltered.length ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : flatFiltered.length - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (activeIndex >= 0 && flatFiltered[activeIndex]) {
        handleSelectOption(flatFiltered[activeIndex]);
      }
    }
  };

  const fieldId = id || name;

  return (
    <div ref={containerRef} className={`flex flex-col gap-1.5 relative ${className}`} onKeyDown={handleKeyDown}>
      {label && (
        <label
          htmlFor={fieldId}
          className="text-sm font-headline font-medium text-on-surface flex items-center justify-between gap-2"
        >
          <span>
            {label}
            {required && <span className="text-error ml-1">*</span>}
          </span>
          {labelMeta && (
            <span className="text-xs font-sans font-normal text-on-surface-muted">{labelMeta}</span>
          )}
        </label>
      )}

      <div className="relative">
        <button
          id={fieldId}
          type="button"
          disabled={disabled}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-controls={`${fieldId}-listbox`}
          onClick={() => !disabled && setIsOpen((prev) => !prev)}
          className={`w-full pl-3.5 pr-11 min-h-[44px] rounded-lg border text-sm font-sans bg-surface-container-lowest shadow-subtle text-left flex items-center transition-[border-color,box-shadow] duration-150 focus:outline-none focus:ring-2 focus:ring-primary/20 ${
            error
              ? 'border-error text-error focus:border-error focus:ring-error/20'
              : isOpen
              ? 'border-primary ring-2 ring-primary/20'
              : 'border-on-background/15 hover:border-on-background/30'
          } disabled:bg-surface-container-low disabled:text-on-surface-muted disabled:hover:border-on-background/15 disabled:cursor-not-allowed`}
        >
          <span
            className={`truncate ${
              selectedOption ? 'text-on-background font-medium' : 'text-on-surface-muted'
            }`}
          >
            {selectedOption ? selectedOption.label : placeholder}
          </span>

          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-2 right-0 w-9 border-l border-on-background/10 flex items-center justify-center transition-colors ${
              isOpen ? 'text-primary' : 'text-on-surface-muted'
            }`}
          >
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`}
              strokeWidth={1.75}
            />
          </span>
        </button>

        {isOpen && !disabled && (
          <div
            id={`${fieldId}-listbox`}
            role="listbox"
            aria-label={label || placeholder}
            className="absolute left-0 right-0 mt-1.5 z-40 rounded-xl border border-on-background/15 bg-surface-container-lowest shadow-modal overflow-hidden animate-fadeIn"
          >
            {showSearch && (
              <div className="p-2 border-b border-on-background/10 bg-surface-container-low/60">
                <div className="relative flex items-center">
                  <Search
                    className="w-3.5 h-3.5 text-on-surface-muted absolute left-2.5 pointer-events-none"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setActiveIndex(0);
                    }}
                    placeholder="Filter options..."
                    aria-label={`Filter ${label || 'options'}`}
                    className="w-full h-8 pl-8 pr-2.5 rounded-md border border-on-background/10 bg-surface-container-lowest text-xs font-sans text-on-background placeholder:text-on-surface-muted focus:outline-none focus:border-primary"
                  />
                </div>
              </div>
            )}

            <div className="max-h-60 overflow-y-auto p-1.5 space-y-1">
              {filteredSections.length === 0 ? (
                <div className="px-3 py-4 text-center text-xs text-on-surface-muted">
                  No matching options
                </div>
              ) : (
                filteredSections.map((sec, secIdx) => (
                  <div key={sec.label || `sec-${secIdx}`}>
                    {sec.label && (
                      <div className="px-2.5 py-1.5 text-[11px] font-headline font-medium text-on-surface-muted">
                        {sec.label}
                      </div>
                    )}
                    <div className="flex flex-col gap-0.5">
                      {sec.options.map((opt) => {
                        const isSelected = opt.value === value;
                        const flatIdx = flatFiltered.indexOf(opt);
                        const isHighlighted = flatIdx === activeIndex;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            onMouseEnter={() => setActiveIndex(flatIdx)}
                            onClick={() => handleSelectOption(opt)}
                            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-sans flex items-center justify-between gap-2 transition-colors duration-100 ${
                              isSelected
                                ? 'bg-primary/10 text-primary font-medium'
                                : isHighlighted
                                ? 'bg-surface-container text-on-background'
                                : 'text-on-background hover:bg-surface-container-low'
                            }`}
                          >
                            <span className="truncate">{opt.label}</span>
                            {isSelected && (
                              <Check className="w-4 h-4 text-primary shrink-0" strokeWidth={2} aria-hidden="true" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>

      {error ? (
        <span className="text-xs text-error font-medium flex items-center gap-1.5 mt-0.5">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
          {error}
        </span>
      ) : helperText ? (
        <span className="text-xs text-on-surface-variant mt-0.5">{helperText}</span>
      ) : null}
    </div>
  );
}

export function Textarea({
  label,
  labelMeta = null,
  id,
  name,
  value,
  onChange,
  placeholder = '',
  rows = 4,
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
      <div className="flex justify-between items-center gap-2">
        {label && (
          <label htmlFor={id || name} className="text-sm font-headline font-medium text-on-surface">
            {label}
            {required && <span className="text-error ml-1">*</span>}
          </label>
        )}
        <div className="flex items-center gap-2.5 ml-auto">
          {labelMeta && (
            <span className="text-xs font-sans text-on-surface-muted">{labelMeta}</span>
          )}
          {maxLength && (
            <span className="text-xs font-mono tabular-nums text-outline">
              {typeof value === 'string' ? value.length : 0}/{maxLength}
            </span>
          )}
        </div>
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
            : 'border-on-background/15 hover:border-on-background/30 focus:border-primary text-on-surface'
        } disabled:bg-surface-container-low disabled:text-on-surface-muted disabled:cursor-not-allowed`}
        {...props}
      />
      {error ? (
        <span className="text-xs text-error font-medium flex items-center gap-1.5 mt-0.5">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
          {error}
        </span>
      ) : helperText ? (
        <span className="text-xs text-on-surface-variant mt-0.5">{helperText}</span>
      ) : null}
    </div>
  );
}

Input.propTypes = {
  label: PropTypes.string,
  labelMeta: PropTypes.string,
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
  labelMeta: PropTypes.string,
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
  groups: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      options: PropTypes.arrayOf(
        PropTypes.shape({
          value: PropTypes.string.isRequired,
          label: PropTypes.string.isRequired,
        })
      ).isRequired,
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
  labelMeta: PropTypes.string,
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
