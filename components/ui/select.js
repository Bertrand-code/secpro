import React from 'react';
import { cn } from './utils';

export const SelectTrigger = () => null;
SelectTrigger.displayName = 'SelectTrigger';

export const SelectContent = () => null;
SelectContent.displayName = 'SelectContent';

export const SelectItem = () => null;
SelectItem.displayName = 'SelectItem';

export const SelectValue = () => null;
SelectValue.displayName = 'SelectValue';

export const Select = ({ value, onValueChange, children, className, disabled, required }) => {
  let triggerClassName = '';
  let placeholder = '';
  const items = [];

  React.Children.forEach(children, (child) => {
    if (!React.isValidElement(child)) return;

    if (child.type === SelectTrigger) {
      triggerClassName = child.props.className || '';
      React.Children.forEach(child.props.children, (innerChild) => {
        if (React.isValidElement(innerChild) && innerChild.type === SelectValue) {
          placeholder = innerChild.props.placeholder || '';
        }
      });
    }

    if (child.type === SelectContent) {
      React.Children.forEach(child.props.children, (innerChild) => {
        if (React.isValidElement(innerChild) && innerChild.type === SelectItem) {
          items.push({
            value: innerChild.props.value,
            label: innerChild.props.children,
          });
        }
      });
    }
  });

  const resolvedValue = value ?? (placeholder ? '' : items[0]?.value ?? '');

  return (
    <select
      className={cn(
        'h-10 w-full rounded-md border border-gray-700 bg-gray-900 px-3 py-2 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/50',
        triggerClassName,
        className
      )}
      value={resolvedValue}
      onChange={(event) => onValueChange?.(event.target.value)}
      disabled={disabled}
      required={required}
    >
      {placeholder && (
        <option value="" disabled>
          {placeholder}
        </option>
      )}
      {items.map((item) => (
        <option key={item.value} value={item.value}>
          {item.label}
        </option>
      ))}
    </select>
  );
};
