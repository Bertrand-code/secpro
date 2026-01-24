import React from 'react';
import { cn } from './utils';

const TabsContext = React.createContext(null);

export const Tabs = ({ defaultValue, value, onValueChange, className, children }) => {
  const [internalValue, setInternalValue] = React.useState(defaultValue);
  const currentValue = value ?? internalValue;

  const setValue = (nextValue) => {
    if (value === undefined) {
      setInternalValue(nextValue);
    }
    onValueChange?.(nextValue);
  };

  return (
    <TabsContext.Provider value={{ value: currentValue, setValue }}>
      <div className={cn('w-full', className)}>{children}</div>
    </TabsContext.Provider>
  );
};

export const TabsList = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('inline-flex h-10 items-center justify-center rounded-md bg-gray-800 p-1 text-gray-400', className)}
    {...props}
  />
));

TabsList.displayName = 'TabsList';

export const TabsTrigger = React.forwardRef(({ className, value, ...props }, ref) => {
  const context = React.useContext(TabsContext);
  const isActive = context?.value === value;

  return (
    <button
      ref={ref}
      type="button"
      onClick={() => context?.setValue(value)}
      className={cn(
        'inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium transition-colors',
        isActive ? 'bg-gray-900 text-white' : 'text-gray-400 hover:text-white',
        className
      )}
      {...props}
    />
  );
});

TabsTrigger.displayName = 'TabsTrigger';

export const TabsContent = React.forwardRef(({ className, value, ...props }, ref) => {
  const context = React.useContext(TabsContext);
  if (!context || context.value !== value) {
    return null;
  }

  return <div ref={ref} className={cn('mt-4', className)} {...props} />;
});

TabsContent.displayName = 'TabsContent';
