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
        'inline-flex items-center rounded-full border border-slate-700 bg-slate-900/70 p-1',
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
        'rounded-full px-4 py-1.5 text-sm font-medium text-slate-300 transition-colors',
        isActive ? 'bg-cyan-400 text-slate-950 shadow shadow-cyan-500/30' : 'hover:text-white',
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
