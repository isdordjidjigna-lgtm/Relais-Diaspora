function BrandMark({
  className = '',
  tone = 'default',
}: {
  className?: string
  tone?: 'default' | 'light'
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 130"
      className={className}
      fill="none"
    >
      <path
        d="M101 15h26c40 0 66 20 66 50s-26 51-66 51H96l18-22h13c25 0 40-11 40-29s-15-28-40-28h-24z"
        fill={tone === 'light' ? '#13d8e6' : '#439598'}
      />
      <path
        d="M23 15h49c26 0 42 14 42 36 0 17-9 29-25 34l26 31H82L59 88H47v28H23V15zm24 22v29h22c13 0 20-5 20-15s-7-14-20-14H47z"
        fill={tone === 'light' ? '#f5fbff' : '#1B5377'}
      />
    </svg>
  )
}

export default BrandMark
