import React, { createContext, useContext, useEffect, useState } from 'react';
import { cn } from '@/utils';

const TabsContext = createContext(null);

export function Tabs({ defaultValue, value, onValueChange, className, ...props }) {
  const [internalValue, setInternalValue] = useState(value ?? defaultValue ?? '');

  useEffect(() => {
    if (value !== undefined) {
      setInternalValue(value);
    }
  }, [value]);

  const setValue = (nextValue) => {
    if (value === undefined) {
      setInternalValue(nextValue);
    }
    onValueChange?.(nextValue);
  };

  return (
    <TabsContext.Provider value={{ value: internalValue, setValue }}>
      <div className={className} {...props} />
    </TabsContext.Provider>
  );
}

export function TabsList({ className, ...props }) {
  return (
    <div
      className={cn(
        'inline-flex items-center rounded-lg border border-gray-700 bg-gray-800 p-1',
        className
      )}
      {...props}
    />
  );
}

export function TabsTrigger({ value, className, ...props }) {
  const context = useContext(TabsContext);
  const isActive = context?.value === value;

  return (
    <button
      type="button"
      onClick={() => context?.setValue(value)}
      className={cn(
        'rounded-md px-3 py-1.5 text-sm font-medium text-gray-300 transition-colors',
        isActive ? 'bg-gray-900 text-white' : 'hover:text-white',
        className
      )}
      {...props}
    />
  );
}

export function TabsContent({ value, className, ...props }) {
  const context = useContext(TabsContext);

  if (context?.value !== value) {
    return null;
  }

  return <div className={className} {...props} />;
}
