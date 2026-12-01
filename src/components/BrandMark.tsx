interface BrandMarkProps {
  variant?: 'light' | 'dark';
  size?: number;
}

export function BrandMark({ variant = 'light', size = 38 }: BrandMarkProps) {
  return (
    <span
      style={{ width: size, height: size }}
      className={`inline-flex items-center justify-center rounded-full shrink-0 overflow-hidden ${
        variant === 'dark' ? 'bg-white p-[1px]' : ''
      }`}
    >
      <img
        src="/assets/bipin-logo.png"
        alt="Bipin Petroleum Company logo"
        width={size}
        height={size}
        decoding="async"
        referrerPolicy="no-referrer"
        className="w-full h-full object-contain block"
      />
    </span>
  );
}
