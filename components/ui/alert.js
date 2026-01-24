import React from 'react';
import { cn } from './utils';

const variantStyles = {
  default: 'border-gray-700 text-gray-100',
  destructive: 'border-red-500/40 text-red-300',
};

export const Alert = React.forwardRef(({ className, variant = 'default', ...props }, ref) => (
  <div
    ref={ref}
    role="alert"
    className={cn(
      'flex w-full items-start gap-2 rounded-lg border p-4',
      variantStyles[variant] || variantStyles.default,
      className
    )}
    {...props}
  />
));

Alert.displayName = 'Alert';

export const AlertDescription = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('text-sm text-gray-300', className)} {...props} />
));

AlertDescription.displayName = 'AlertDescription';
