const sizes = {
  xl: 'text-[40px] leading-[1.15] md:text-[52px] md:leading-[62px]',
  lg: 'text-[36px] leading-[1.2] md:text-[52px] md:leading-[62px]',
  md: 'text-[32px] leading-[1.2] md:text-[40px] md:leading-[50px]',
  sm: 'text-[28px] leading-[1.25] md:text-[36px] md:leading-[52px]',
}

export default function SectionHeading({ as: Tag = 'h2', size = 'lg', dark = false, className = '', children }) {
  return (
    <Tag className={`font-bold tracking-[-0.02em] ${dark ? 'text-white' : 'text-heading'} ${sizes[size]} ${className}`}>
      {children}
    </Tag>
  )
}
