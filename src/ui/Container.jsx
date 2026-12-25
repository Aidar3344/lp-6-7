const sizes = {
  sm: 'max-w-[1110px]',
  md: 'max-w-[1140px]',
  footer: 'max-w-[1170px]',
  lg: 'max-w-[1200px]',
}

export default function Container({ size = 'sm', className = '', children }) {
  return <div className={`mx-auto w-full px-5 xl:px-0 ${sizes[size]} ${className}`}>{children}</div>
}
