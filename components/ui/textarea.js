import React from 'react';
import { cn } from '@/utils';

export const Textarea = React.forwardRef(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      'flex w-full rounded-md border border-gray-700 bg-gray-900 px-3 py-2 text-sm text-white placeholder:text-gray-500 focus:border-red-500 focus:outline-none',
      className
    )}
    {...props}
  />
));

Textarea.displayName = 'Textarea';
