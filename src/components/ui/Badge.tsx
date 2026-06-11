import React from 'react';

type BadgeVariant = 'success' | 'warning' | 'danger' | 'info' | 'neutral';

export interface BadgeProps extends React.HTMLAttributes<HTMLElement> {
  as?: 'span' | 'button' | 'a';
  variant?: BadgeVariant;
  showDot?: boolean;
  pulseDot?: boolean;
  children?: React.ReactNode;
}

export const Badge = ({
  as: Component = 'span',
  variant = 'neutral',
  showDot = false,
  pulseDot = false,
  className = '',
  children,
  ...props
}: BadgeProps) => {
  // Map our internal variants to the CSS status classes
  const variantClass = `status-${variant}`;
  const dotPulseClass = pulseDot ? 'badge-dot-pulse' : '';

  return (
    <Component
      className={`status-badge ${variantClass} ${className}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        textDecoration: 'none',
        // If interactive, add focus-ring and pointer cursor
        cursor: Component !== 'span' ? 'pointer' : 'default',
        outline: 'none',
        ...props.style,
      }}
      aria-label={props['aria-label'] || `Status: ${variant}`}
      {...(props as any)}
    >
      {showDot && (
        <span
          className={`badge-dot badge-dot-${variant} ${dotPulseClass}`}
          aria-hidden="true"
        />
      )}
      <span>{children}</span>
    </Component>
  );
};

export default Badge;
