import React from 'react';
import { cn } from './utils';

const variantStyles = {
  default: 'border-transparent bg-gray-800 text-gray-100',
  outline: 'border border-gray-700 text-gray-200',
};

export const Badge = React.forwardRef(({ className, variant = 'default', ...props }, ref) => (
  <span
    ref={ref}
    className={cn(
      'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors',
      variantStyles[variant] || variantStyles.default,
      className
    )}
    {...props}
  />
));

Badge.displayName = 'Badge';
