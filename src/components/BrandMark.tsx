interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = 'h-10 w-10' }: BrandMarkProps) {
  return <img src="/lab-dreamer-mark.svg" alt="Lab Dreamer" className={className} />;
}
