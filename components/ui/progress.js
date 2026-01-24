import React from 'react';
import { cn } from '@/utils';

export function Progress({ value = 0, className, ...props }) {
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div
      className={cn('h-2 w-full overflow-hidden rounded-full bg-gray-700', className)}
      {...props}
    >
      <div
        className="h-full bg-gradient-to-r from-cyan-400 to-indigo-400 transition-all duration-300"
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
