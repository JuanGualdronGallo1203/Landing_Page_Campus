import type { FC } from 'react';

interface CampuslandsLogoProps {
  size?: 'nav' | 'hero';
  className?: string;
}

const SIZE_CLASSES: Record<'nav' | 'hero', string> = {
  nav: 'text-[22px] sm:text-[25px]',
  hero: 'text-[36px] sm:text-[42px] md:text-[48px]',
};

export const CampuslandsLogo: FC<CampuslandsLogoProps> = ({
  size = 'hero',
  className = '',
}) => {
  return (
    <span
      aria-label="Campuslands"
      style={{ fontFamily: '"Oswald", "Plus Jakarta Sans", sans-serif' }}
      className={`inline-block font-medium lowercase leading-none tracking-[0.01em] text-white select-none ${SIZE_CLASSES[size]} ${className}`}
    >
      campuslands
    </span>
  );
};
