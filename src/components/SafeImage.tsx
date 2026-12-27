import { useState } from 'react';
import { BookOpen, Heart, Landmark, Users } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  fallbackLabel: string;
  className?: string;
  icon?: 'users' | 'book' | 'heart' | 'landmark';
}

export function SafeImage({
  src,
  alt,
  fallbackLabel,
  className = 'w-full h-full object-cover',
  icon = 'landmark',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-light-surface-container to-light-secondary-container/40 flex flex-col items-center justify-center p-6 text-center gap-3">
        <div className="w-12 h-12 rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-center text-light-primary">
          {icon === 'book' && <BookOpen className="w-6 h-6" aria-hidden="true" />}
          {icon === 'heart' && <Heart className="w-6 h-6" aria-hidden="true" />}
          {icon === 'users' && <Users className="w-6 h-6" aria-hidden="true" />}
          {icon === 'landmark' && <Landmark className="w-6 h-6" aria-hidden="true" />}
        </div>
        <span className="font-headline text-headline-sm text-light-primary">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
