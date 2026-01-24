import React from 'react';
import { cn } from '@/utils';

const variantStyles = {
  default: 'border-slate-700 bg-slate-900/70 text-slate-200',
  outline: 'border-slate-600 text-slate-300'
};

export function Badge({ className, variant = 'default', ...props }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium',
        variantStyles[variant] || variantStyles.default,
        className
      )}
      {...props}
    />
  );
}
