import React from 'react';
import { cn } from '@/utils';

const variantStyles = {
  default: 'bg-gray-800 text-white hover:bg-gray-700',
  outline: 'border border-gray-600 text-gray-200 hover:bg-gray-800',
  ghost: 'bg-transparent text-gray-300 hover:bg-gray-800/60'
};

const sizeStyles = {
  default: 'px-4 py-2 text-sm',
  sm: 'px-3 py-1.5 text-xs',
  lg: 'px-5 py-3 text-base',
  icon: 'h-9 w-9 p-0'
};

export const Button = React.forwardRef(
  ({ className, variant = 'default', size = 'default', ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        'inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 disabled:opacity-60 disabled:pointer-events-none',
        variantStyles[variant] || variantStyles.default,
        sizeStyles[size] || sizeStyles.default,
        className
      )}
      {...props}
    />
  )
);

Button.displayName = 'Button';
