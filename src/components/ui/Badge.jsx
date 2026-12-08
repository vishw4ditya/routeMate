import React from 'react';

export function Badge({
  children,
  variant = 'info',
  size = 'md',
  className = '',
}) {
  const classes = [
    'badge',
    size === 'sm' ? 'badge-sm' : '',
    `badge-${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return <span className={classes}>{children}</span>;
}
