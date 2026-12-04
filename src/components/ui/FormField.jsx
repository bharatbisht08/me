import { forwardRef } from 'react';
import { cn } from '@/utils/cn';
import Icon from './Icon';

/** Shared control styling: visible focus state, red border when invalid. */
export const controlClass = cn(
  'block w-full rounded-btn border border-border bg-bg/60 px-3.5 text-[15px] text-fg placeholder:text-fg-muted',
  'transition-[border-color,box-shadow] duration-200',
  'hover:border-border-strong',
  'focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40 focus:ring-offset-0',
  'aria-[invalid=true]:border-danger/70 aria-[invalid=true]:focus:ring-danger/30',
);

/** Label + control + inline error. Pass the control as children. */
export function Field({ id, label, optionalLabel, error, hint, className, children }) {
  return (
    <div className={className}>
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium text-fg">
          {label}
        </label>
        {optionalLabel && <span className="text-xs text-fg-muted">{optionalLabel}</span>}
        {hint}
      </div>
      {children}
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

export function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 flex items-center gap-1.5 text-[13px] text-danger">
      <Icon name="close" size={13} className="shrink-0" />
      {message}
    </p>
  );
}

export const Input = forwardRef(function Input({ className, ...props }, ref) {
  return <input ref={ref} className={cn(controlClass, 'h-11', className)} {...props} />;
});

export const Textarea = forwardRef(function Textarea({ className, ...props }, ref) {
  return <textarea ref={ref} className={cn(controlClass, 'min-h-[140px] resize-y py-3', className)} {...props} />;
});

export const Select = forwardRef(function Select({ className, placeholder, options = [], ...props }, ref) {
  return (
    <div className="relative">
      <select
        ref={ref}
        className={cn(controlClass, 'h-11 cursor-pointer appearance-none pr-10', className)}
        {...props}
      >
        <option value="">{placeholder}</option>
        {options.map((o) => {
          // Options can be strings or { value, label } objects.
          const { value, label } = typeof o === 'string' ? { value: o, label: o } : o;
          return (
            <option key={value} value={value}>
              {label}
            </option>
          );
        })}
      </select>
      <Icon
        name="chevron-right"
        size={16}
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rotate-90 text-fg-muted"
      />
    </div>
  );
});
