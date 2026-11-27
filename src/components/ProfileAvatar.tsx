import { useState } from 'react';
import avatarImg from '../assets/avatar.jpg';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface ProfileAvatarProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<ProfileAvatarProps['size']>, string> = {
  sm: 'h-7 w-7 text-[11px]',
  md: 'h-11 w-11 text-xs',
  lg: 'h-16 w-16 text-base',
};

export function ProfileAvatar({ size = 'sm', className = '' }: ProfileAvatarProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/25 bg-[#1D1D1F] shadow-sm ${SIZE_CLASSES[size]} ${className}`}
      style={{
        boxShadow: '0 0 0 1px rgba(255,255,255,0.08), 0 6px 20px -6px var(--accent-glow)',
      }}
    >
      {imgFailed ? (
        <span className="font-semibold tracking-tight text-[#F5F5F7]" aria-hidden="true">
          {PORTFOLIO_DATA.profile.monogram}
        </span>
      ) : (
        <img
          src={avatarImg}
          alt={PORTFOLIO_DATA.profile.name}
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover object-top"
          loading="eager"
          decoding="async"
        />
      )}
    </span>
  );
}
