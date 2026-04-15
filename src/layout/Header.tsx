import { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import type { BrandConfig } from '../brand';

interface HeaderProps {
  brand: BrandConfig;
}

export default function Header({ brand }: HeaderProps) {
  const [logoError, setLogoError] = useState(false);

  return (
    <header className="border-b border-[#262626] bg-[#0a0a0a] sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {!logoError && (
            <img
              src={brand.logoPath}
              alt={brand.siteName}
              className="w-10 h-10"
              onError={() => setLogoError(true)}
            />
          )}
          <div>
            <h1 className="text-xl font-bold" style={{ color: 'var(--primary-color)' }}>
              {brand.siteName}
            </h1>
            <p className="text-xs text-[#9ca3af]">{brand.tagline}</p>
          </div>
        </div>
        <ConnectButton />
      </div>
    </header>
  );
}
