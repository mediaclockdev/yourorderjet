import { type ComponentProps, useId, useRef, useState } from "react";
import { FieldError } from "./field-error";
import { Icon } from "./icon";
import { PasswordToggle } from "./password-toggle";
import { useFieldError } from "./use-field-error";

const boxStyles =
  "flex h-11 rounded-sm border border-neutral-300 outline-offset-2 outline-brand has-[:is(input,select):focus-visible]:outline-2";

function LeadingIcon({ name }: { name: string }) {
  return (
    <span className="grid w-12 shrink-0 place-items-center rounded-l-sm border-r border-neutral-300 bg-neutral-50 text-neutral-600">
      <Icon name={name} width={18} height={18} tint />
    </span>
  );
}

/** An input, required by default, with an icon in front. The label sits inside it and moves onto the border once in use. */
export function IconField({
  label,
  icon,
  type,
  formatError,
  required = true,
  boxClassName = "",
  onChange,
  ...props
}: Omit<ComponentProps<"input">, "id"> & { 
  label: string;
  /** Leave out for the second half of a split field. */
  icon?: string;
  formatError?: string;
  boxClassName?: string;
}) {
  const id = useId();
  const { error, handlers } = useFieldError(label, formatError);
  const [shown, setShown] = useState(false);

  return (
    <div>
      <div className={`${boxStyles} ${boxClassName}`}>
        {icon && <LeadingIcon name={icon} />}
        <div className="relative min-w-0 flex-1">
          <input
            id={id}
            type={shown ? "text" : type}
            required={required}
            placeholder=" "
            aria-invalid={error ? true : undefined}
            aria-describedby={`${id}-error`}
            className="peer size-full rounded-r-sm bg-white px-3.5 text-base outline-none"
            {...handlers}
            onChange={(event) => {
              handlers.onChange();
              onChange?.(event);
            }}
            {...props}
          />
          <label
            htmlFor={id}
            className="pointer-events-none absolute -top-2 left-2.5 max-w-[calc(100%-0.875rem)] truncate bg-white px-1 text-xs/4 text-neutral-600 transition-all motion-reduce:transition-none peer-[:placeholder-shown:not(:focus)]:top-2.5 peer-[:placeholder-shown:not(:focus)]:text-base/6"
          >
            {label}
            {required && <span aria-hidden> *</span>}
          </label>
        </div>
        {type === "password" && <PasswordToggle shown={shown} onClick={() => setShown(!shown)} />}
      </div>
      <FieldError id={`${id}-error`} className="text-sm/5 not-empty:mt-1.5">
        {error}
      </FieldError>
    </div>
  );
}

/** A required native select that looks like IconField and can be cleared. */
export function IconSelect({
  label,
  icon,
  options,
  value,
  onChange,
  ...props
}: {
  label: string;
  icon: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  name: string;
  autoComplete?: string;
}) {
  const id = useId();
  const select = useRef<HTMLSelectElement>(null);
  const { error, handlers } = useFieldError(label);

  return (
    <div>
      <div className={boxStyles}>
        <LeadingIcon name={icon} />
        <div className="relative min-w-0 flex-1">
          <select
            ref={select}
            aria-label={label}
            required
            value={value}
            aria-invalid={error ? true : undefined}
            aria-describedby={`${id}-error`}
            className={`size-full cursor-pointer appearance-none truncate rounded-r-sm bg-white pr-18 pl-3.5 text-base outline-none ${value ? "" : "text-neutral-600"}`}
            {...handlers}
            onChange={(event) => {
              handlers.onChange();
              onChange(event.target.value);
            }}
            {...props}
          >
            <option value="" disabled>
              {label} *
            </option>
            {options.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
          {value && (
            <button
              type="button"
              aria-label={`Clear ${label.toLowerCase()}`}
              onClick={() => {
                onChange("");
                select.current?.focus();
              }}
              className="absolute inset-y-0 right-8 grid w-8 place-items-center -outline-offset-4"
            >
              <Icon name="close" height={16} />
            </button>
          )}
          <Icon name="chevron-down" className="pointer-events-none absolute top-2.5 right-3" />
        </div>
      </div>
      <FieldError id={`${id}-error`} className="text-sm/5 not-empty:mt-1.5">
        {error}
      </FieldError>
    </div>
  );
}
