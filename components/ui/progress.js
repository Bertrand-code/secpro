import React from 'react';
import { cn } from './utils';

export const Progress = React.forwardRef(({ className, value = 0, ...props }, ref) => {
  const safeValue = Math.min(100, Math.max(0, Number(value) || 0));

  return (
    <div
      ref={ref}
      className={cn('relative h-2 w-full overflow-hidden rounded-full bg-gray-800', className)}
      {...props}
    >
      <div className="h-full bg-red-500 transition-all" style={{ width: `${safeValue}%` }} />
    </div>
  );
});

Progress.displayName = 'Progress';
