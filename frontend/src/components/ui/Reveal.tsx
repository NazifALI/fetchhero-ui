import type { ReactNode } from 'react';
import { useReveal } from '../../hooks/useReveal';

const reveal = (visible: boolean) =>
  visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8';

export default function Reveal({
  children,
  className = '',
  delay = 0,
  threshold = 0.15,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  threshold?: number;
}) {
  const [ref, visible] = useReveal<HTMLDivElement>(threshold);
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${reveal(visible)} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
