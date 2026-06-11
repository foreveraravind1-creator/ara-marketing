import React from 'react';

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  width?: string | number;
  height?: string | number;
  borderRadius?: string | number;
  className?: string;
}

export const Skeleton = ({
  width,
  height,
  borderRadius,
  className = '',
  style,
  ...props
}: SkeletonProps) => {
  const formatValue = (val?: string | number) => {
    if (typeof val === 'number') return `${val}px`;
    return val;
  };

  const customStyle: React.CSSProperties = {
    width: formatValue(width),
    height: formatValue(height),
    borderRadius: borderRadius !== undefined ? formatValue(borderRadius) : undefined,
    ...style,
  };

  return (
    <div
      role="presentation"
      aria-hidden="true"
      className={`skeleton animate-pulse ${className}`}
      style={customStyle}
      {...props}
    />
  );
};

export default Skeleton;
