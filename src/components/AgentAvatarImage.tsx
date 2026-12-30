import { useState } from 'react';
import { Bot } from 'lucide-react';

interface AgentAvatarImageProps {
  src: string;
  alt: string;
  name: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  transparent?: boolean;
}

export function AgentAvatarImage({
  src,
  alt,
  name,
  className = '',
  imgClassName = '',
  priority = false,
  transparent = true,
}: AgentAvatarImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EFECE6] dark:bg-[#1A1D24] text-[#52525B] dark:text-[#A1A1AA] rounded-2xl ${className}`}
        role="img"
        aria-label={alt}
      >
        <Bot className="w-8 h-8 mb-1 opacity-60" strokeWidth={1.75} />
        <span className="text-[11px] font-medium tracking-tight">{name}</span>
      </div>
    );
  }

  return (
    <div
      className={`${
        transparent ? 'bg-transparent' : 'overflow-hidden bg-[#EFECE6] dark:bg-[#171A21]'
      } ${className}`}
    >
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onError={() => setFailed(true)}
        className={`w-full h-full ${
          transparent ? 'object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.08)]' : 'object-cover'
        } ${imgClassName}`}
      />
    </div>
  );
}
