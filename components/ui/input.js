import React from 'react';
import { cn } from '@/utils';

export const Input = React.forwardRef(({ className, type = 'text', ...props }, ref) => (
  <input
    ref={ref}
    type={type}
    className={cn(
      'flex h-10 w-full rounded-md border border-gray-700 bg-gray-900 px-3 py-2 text-sm text-white placeholder:text-gray-500 focus:border-red-500 focus:outline-none',
      className
    )}
    {...props}
  />
));

Input.displayName = 'Input';
