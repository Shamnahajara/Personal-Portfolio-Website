import { useState, useEffect } from 'react';
import { PROFILE } from '../data/portfolio';
import { CheckIcon, CopyIcon } from './Icons';

interface CopyEmailButtonProps {
  variant?: 'ghost' | 'pill';
  label?: string;
  className?: string;
}

export function CopyEmailButton({
  variant = 'ghost',
  label = PROFILE.email,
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

  if (variant === 'pill') {
    return (
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? 'Email copied to clipboard' : `Copy email address ${PROFILE.email}`}
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[rgba(180,174,164,0.45)] bg-[#FAF7F2] text-xs font-mono-ui text-[#3A3835] hover:border-[#EDB82A] hover:bg-[#FDF6D6] transition-colors cursor-pointer ${className}`}
      >
        {copied ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
        <span>{copied ? 'Copied email!' : label}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? 'Email copied to clipboard' : `Copy email address ${PROFILE.email}`}
      className={`btn btn-ghost ${className}`}
    >
      {copied ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
      <span>{copied ? 'Email copied!' : label}</span>
    </button>
  );
}
