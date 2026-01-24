import React from 'react';
import { cn } from '@/utils';

const variantStyles = {
  default: 'bg-red-600 text-white hover:bg-red-500 shadow-lg shadow-red-500/20',
  outline: 'border border-slate-600 text-slate-200 hover:border-red-500 hover:text-white',
  ghost: 'bg-transparent text-slate-300 hover:bg-slate-800/60'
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
        'inline-flex items-center justify-center rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 disabled:pointer-events-none disabled:opacity-60',
        variantStyles[variant] || variantStyles.default,
        sizeStyles[size] || sizeStyles.default,
        className
      )}
      {...props}
    />
  )
);

Button.displayName = 'Button';
