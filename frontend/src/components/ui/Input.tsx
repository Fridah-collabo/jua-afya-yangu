import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from "react";

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "id"> {
  label: string;
  hideLabel?: boolean;
  hint?: string;
  error?: string;
  leading?: ReactNode;
  wrapperClassName?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, hideLabel = false, hint, error, leading, wrapperClassName = "", className = "", ...rest },
  ref,
) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(" ") || undefined;

  return (
    <div className={wrapperClassName}>
      <label htmlFor={id} className={hideLabel ? "sr-only" : "mb-2 block text-base font-semibold text-ink"}>
        {label}
      </label>
      <div className="relative">
        {leading ? (
          <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-muted">{leading}</span>
        ) : null}
        <input
          ref={ref}
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={`min-h-[48px] w-full rounded-xl border border-ink/20 bg-white py-2.5 pr-4 text-base text-ink placeholder:text-muted focus-visible:ring-2 focus-visible:ring-[#0F5C3F] focus-visible:ring-offset-2 ${
            leading ? "pl-12" : "pl-4"
          } ${className}`}
          {...rest}
        />
      </div>
      {hint && !error ? (
        <p id={hintId} className="mt-2 text-base text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="mt-2 text-base font-medium text-alert">
          {error}
        </p>
      ) : null}
    </div>
  );
});
