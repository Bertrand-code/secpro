import React from 'react';
import { cn } from '@/utils';

const variantStyles = {
  default: 'border-slate-700 bg-slate-900/60 text-slate-200',
  destructive: 'border-red-500/50 bg-red-500/10 text-red-300'
};

export function Alert({ className, variant = 'default', ...props }) {
  return (
    <div
      role="alert"
      className={cn(
        'flex items-start gap-2 rounded-xl border p-4 text-sm backdrop-blur',
        variantStyles[variant] || variantStyles.default,
        className
      )}
      {...props}
    />
  );
}

export function AlertDescription({ className, ...props }) {
  return <div className={cn('text-sm leading-relaxed', className)} {...props} />;
}
