import type { ReactNode } from "react";

const base =
  "w-full border-0 border-b border-ink/25 bg-transparent px-0 py-3 text-base text-ink transition-colors placeholder:text-stone-light focus:border-clay focus:outline-none";

function Label({
  htmlFor,
  children,
  required,
}: {
  htmlFor: string;
  children: ReactNode;
  required?: boolean;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-1 block text-[0.7rem] tracking-[0.16em] uppercase text-stone"
    >
      {children}
      {required && <span className="text-clay"> *</span>}
    </label>
  );
}

function Error({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-2 text-xs text-clay">
      {message}
    </p>
  );
}

export function TextField({
  id,
  label,
  type = "text",
  required,
  error,
  placeholder,
  /** Email, phone and other Latin-only values keep LTR order but stay aligned
      to the reading start so the form column reads straight in Arabic. */
  latin = false,
}: {
  id: string;
  label: string;
  type?: string;
  required?: boolean;
  error?: string;
  placeholder?: string;
  latin?: boolean;
}) {
  return (
    <div>
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        placeholder={placeholder}
        dir={latin ? "ltr" : undefined}
        aria-invalid={error ? true : undefined}
        className={`${base} ${latin ? "rtl:text-end" : ""} ${
          error ? "border-clay" : ""
        }`}
      />
      <Error message={error} />
    </div>
  );
}

export function TextareaField({
  id,
  label,
  required,
  error,
  placeholder,
  rows = 4,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <div>
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      <textarea
        id={id}
        name={id}
        rows={rows}
        required={required}
        placeholder={placeholder}
        aria-invalid={error ? true : undefined}
        className={`${base} resize-none ${error ? "border-clay" : ""}`}
      />
      <Error message={error} />
    </div>
  );
}

export function SelectField({
  id,
  label,
  options,
  required,
  error,
}: {
  id: string;
  label: string;
  options: readonly string[];
  required?: boolean;
  error?: string;
}) {
  return (
    <div>
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      <div className="relative">
        <select
          id={id}
          name={id}
          required={required}
          defaultValue=""
          aria-invalid={error ? true : undefined}
          className={`${base} appearance-none pe-8 ${error ? "border-clay" : ""}`}
        >
          <option value="" disabled />
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute end-0 top-1/2 -translate-y-1/2 text-stone"
        >
          <svg viewBox="0 0 12 8" className="h-2 w-3" fill="none" stroke="currentColor" strokeWidth="1.4">
            <path d="m1 1 5 5 5-5" />
          </svg>
        </span>
      </div>
      <Error message={error} />
    </div>
  );
}
