import { ChevronDownIcon } from './Icons'

const control =
  'w-full border bg-white px-[17px] text-sm text-heading outline-none transition-colors placeholder:text-[#a0a0a0] focus:border-brand'

/** Label + input / select / textarea. Pass `as` to pick the control. */
export default function FormField({ label, name, as = 'input', required = false, error, options = [], placeholder, className = '', ...props }) {
  const border = error ? 'border-red-500' : 'border-[#b4b4b4]'
  return (
    <label className={`block ${className}`}>
      <span className="text-base text-heading">
        {label}
        {required && <span className="text-brand">*</span>}
      </span>
      <span className="relative mt-[5px] block">
        {as === 'textarea' && (
          <textarea name={name} required={required} placeholder={placeholder} className={`${control} ${border} h-[121px] resize-none py-4`} {...props} />
        )}
        {as === 'select' && (
          <>
            <select
              name={name}
              required={required}
              className={`${control} ${border} h-[52px] appearance-none pr-12 ${props.value ? '' : 'text-[#a0a0a0]'}`}
              {...props}
            >
              <option value="" disabled>
                {placeholder}
              </option>
              {options.map((o) => (
                <option key={o} value={o} className="text-heading">
                  {o}
                </option>
              ))}
            </select>
            <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-[23px] -translate-y-1/2 text-heading" />
          </>
        )}
        {as === 'input' && <input name={name} required={required} placeholder={placeholder} className={`${control} ${border} h-[52px]`} {...props} />}
      </span>
      {error && <span className="mt-1 block text-xs text-red-500">{error}</span>}
    </label>
  )
}
