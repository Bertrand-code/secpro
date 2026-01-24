import React from 'react';
import { cn } from '@/utils';

const variantStyles = {
  default: 'border-gray-700 text-gray-200',
  destructive: 'border-red-500/50 text-red-300'
};

export function Alert({ className, variant = 'default', ...props }) {
  return (
    <div
      role="alert"
      className={cn(
        'flex items-start gap-2 rounded-lg border p-4 text-sm',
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
