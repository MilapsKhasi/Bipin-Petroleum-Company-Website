import { ShieldCheck, Settings, Handshake, Headphones } from 'lucide-react';

const CAPABILITIES = [
  {
    label: 'Consistent Quality',
    icon: ShieldCheck,
  },
  {
    label: 'Industrial Grade',
    icon: Settings,
  },
  {
    label: 'Reliable Partnership',
    icon: Handshake,
  },
  {
    label: 'Dedicated Support',
    icon: Headphones,
  },
] as const;

export function TrustStrip() {
  return (
    <section
      aria-label="Key business attributes"
      className="bg-white border-t border-b border-[#EAE3D8]"
    >
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
        <ul className="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-4">
          {CAPABILITIES.map(({ label, icon: Icon }, index) => {
            const isTopRowMobile = index < 2;
            const isLeftColMobile = index % 2 === 0;
            const isLast = index === CAPABILITIES.length - 1;

            return (
              <li
                key={label}
                className={[
                  'flex items-center justify-start sm:justify-center gap-2.5 sm:gap-3 py-4 sm:py-5 lg:py-6 px-2.5 min-[420px]:px-4 sm:px-5 border-[#EEE8DE]',
                  !isLast ? 'border-b' : 'border-b-0',
                  isTopRowMobile
                    ? 'min-[360px]:border-b'
                    : 'min-[360px]:border-b-0',
                  isLeftColMobile
                    ? 'min-[360px]:border-r'
                    : 'min-[360px]:border-r-0',
                  'lg:border-b-0',
                  !isLast ? 'lg:border-r' : 'lg:border-r-0',
                ].join(' ')}
              >
                <Icon
                  className="w-[18px] h-[18px] sm:w-5 sm:h-5 text-[#845F2B] shrink-0"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span className="font-display text-[13px] min-[420px]:text-[14px] sm:text-[15px] font-medium leading-snug text-[#7B5A2A] lg:whitespace-nowrap">
                  {label}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
