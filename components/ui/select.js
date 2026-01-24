import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { cn } from '@/utils';

const SelectContext = createContext(null);

const extractItems = (children) => {
  const items = [];

  React.Children.forEach(children, (child) => {
    if (!React.isValidElement(child)) return;
    if (child.type === SelectContent) {
      React.Children.forEach(child.props.children, (item) => {
        if (React.isValidElement(item) && item.type === SelectItem) {
          items.push({ value: item.props.value, label: item.props.children });
        }
      });
    }
  });

  return items;
};

const extractPlaceholder = (children) => {
  let placeholder;
  React.Children.forEach(children, (child) => {
    if (!React.isValidElement(child)) return;
    if (child.type === SelectTrigger) {
      React.Children.forEach(child.props.children, (triggerChild) => {
        if (React.isValidElement(triggerChild) && triggerChild.type === SelectValue) {
          placeholder = triggerChild.props.placeholder;
        }
      });
    }
  });
  return placeholder;
};

export function Select({ value, defaultValue, onValueChange, children, ...props }) {
  const [internalValue, setInternalValue] = useState(value ?? defaultValue ?? '');

  useEffect(() => {
    if (value !== undefined) {
      setInternalValue(value);
    }
  }, [value]);

  const items = useMemo(() => extractItems(children), [children]);
  const placeholder = useMemo(() => extractPlaceholder(children), [children]);

  const setValue = (nextValue) => {
    if (value === undefined) {
      setInternalValue(nextValue);
    }
    onValueChange?.(nextValue);
  };

  return (
    <SelectContext.Provider
      value={{ value: internalValue, setValue, items, placeholder, selectProps: props }}
    >
      {children}
    </SelectContext.Provider>
  );
}

export function SelectTrigger({ className, ...props }) {
  const context = useContext(SelectContext);

  return (
    <select
      value={context?.value ?? ''}
      onChange={(event) => context?.setValue(event.target.value)}
      className={cn(
        'flex h-11 w-full rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/30',
        className
      )}
      {...context?.selectProps}
      {...props}
    >
      {context?.placeholder && (
        <option value="" disabled>
          {context.placeholder}
        </option>
      )}
      {context?.items.map((item) => (
        <option key={item.value} value={item.value}>
          {item.label}
        </option>
      ))}
    </select>
  );
}

export function SelectContent() {
  return null;
}

export function SelectItem() {
  return null;
}

export function SelectValue() {
  return null;
}

SelectTrigger.displayName = 'SelectTrigger';
SelectContent.displayName = 'SelectContent';
SelectItem.displayName = 'SelectItem';
SelectValue.displayName = 'SelectValue';
