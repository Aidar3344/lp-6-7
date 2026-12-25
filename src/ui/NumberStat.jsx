/** Large number with a small suffix ("18k", "92%") and a caption. */
export default function NumberStat({ value, suffix, text, dark = false }) {
  return (
    <div className={dark ? 'text-white' : 'text-heading'}>
      <p className="font-bold tracking-[-0.02em]">
        <span className="text-[56px] leading-[64px]">{value}</span>
        {suffix && <span className="ml-1 text-[36px]">{suffix}</span>}
      </p>
      <p className="mt-3 max-w-[200px] text-base leading-[26px]">{text}</p>
    </div>
  )
}
