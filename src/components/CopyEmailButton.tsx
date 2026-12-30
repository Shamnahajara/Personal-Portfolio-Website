import { useState, useEffect } from 'react';
import { PROFILE } from '../data/portfolio';
import { CheckIcon, CopyIcon } from './Icons';

interface CopyEmailButtonProps {
  variant?: 'secondary' | 'link';
  label?: string;
  className?: string;
}

export function CopyEmailButton({
  variant = 'secondary',
  label = 'Copy email',
  className = '',
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  if (variant === 'link') {
    return (
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? 'Email copied to clipboard' : `Copy email address ${PROFILE.email}`}
        className={`inline-flex items-center gap-2 font-body text-sm text-[#4A453D] hover:text-[#1C1B18] transition-colors cursor-pointer ${className}`}
      >
        {copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
        <span>{copied ? 'Email copied' : label}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? 'Email copied to clipboard' : `Copy email address ${PROFILE.email}`}
      className={`btn btn-secondary ${className}`}
    >
      {copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
      <span>{copied ? 'Email copied' : label}</span>
    </button>
  );
}
