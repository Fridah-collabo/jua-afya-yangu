import { forwardRef, useId, type SelectHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";

export interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "id"> {
  label: string;
  options: SelectOption[];
  placeholder?: string;
  hideLabel?: boolean;
  wrapperClassName?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { label, options, placeholder, hideLabel = false, wrapperClassName = "", className = "", ...rest },
  ref,
) {
  const id = useId();

  return (
    <div className={wrapperClassName}>
      <label htmlFor={id} className={hideLabel ? "sr-only" : "mb-2 block text-base font-semibold text-ink"}>
        {label}
      </label>
      <div className="relative">
        <select
          ref={ref}
          id={id}
          className={`min-h-[48px] w-full appearance-none rounded-xl border border-ink/20 bg-white py-2.5 pl-4 pr-11 text-base text-ink focus-visible:ring-2 focus-visible:ring-[#0F5C3F] focus-visible:ring-offset-2 ${className}`}
          {...rest}
        >
          {placeholder !== undefined ? <option value="">{placeholder}</option> : null}
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted"
        />
      </div>
    </div>
  );
});
