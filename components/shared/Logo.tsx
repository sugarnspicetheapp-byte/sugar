import { Heart } from 'lucide-react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
}

export default function Logo({ size = 'md', showIcon = true }: LogoProps) {
  const sizeClasses = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-3xl',
  };

  const iconSizes = {
    sm: 'w-5 h-5',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
  };

  return (
    <div className="flex items-center gap-2">
      {showIcon && (
        <div className="relative">
          <Heart className={`${iconSizes[size]} text-pink-500 fill-pink-500`} />
        </div>
      )}
      <div className="flex items-baseline gap-0.5">
        <span className={`${sizeClasses[size]} font-bold bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent tracking-tight`}>
          Sugar
        </span>
        <span className="text-pink-400 text-xs font-light">dating</span>
      </div>
    </div>
  );
}
