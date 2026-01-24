import React from 'react';
import { cn } from '@/utils';

const variantStyles = {
  default: 'border-gray-600 text-gray-200',
  outline: 'border-gray-500 text-gray-300'
};

export function Badge({ className, variant = 'default', ...props }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium',
        variantStyles[variant] || variantStyles.default,
        className
      )}
      {...props}
    />
  );
}
