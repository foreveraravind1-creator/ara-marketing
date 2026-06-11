import React from 'react';
import { Skeleton } from './Skeleton';

interface TableContextProps {
  loading?: boolean;
  empty?: boolean;
  emptyContent?: React.ReactNode;
  columnsCount: number;
  skeletonRowsCount: number;
}

const TableContext = React.createContext<TableContextProps>({
  columnsCount: 5,
  skeletonRowsCount: 5,
});

export interface TableProps extends React.TableHTMLAttributes<HTMLTableElement> {
  children?: React.ReactNode;
  loading?: boolean;
  empty?: boolean;
  emptyContent?: React.ReactNode;
  columnsCount?: number;
  skeletonRowsCount?: number;
  containerClassName?: string;
  ariaLabel?: string;
}

export const Table = ({
  children,
  loading = false,
  empty = false,
  emptyContent,
  columnsCount = 5,
  skeletonRowsCount = 5,
  containerClassName = '',
  ariaLabel = 'Claims Data Table',
  className = '',
  ...props
}: TableProps) => {
  return (
    <TableContext.Provider value={{ loading, empty, emptyContent, columnsCount, skeletonRowsCount }}>
      {/* Keyboard-accessible regional scroll container */}
      <div
        className={`table-container ${containerClassName}`}
        tabIndex={0}
        role="region"
        aria-label={ariaLabel}
      >
        <table className={`table-root ${className}`} {...props}>
          {children}
        </table>
        
        {/* Empty state container - rendered under table if empty and not loading */}
        {!loading && empty && emptyContent && (
          <div className="table-empty-container">
            {emptyContent}
          </div>
        )}
      </div>
    </TableContext.Provider>
  );
};

export const TableHeader = ({
  children,
  className = '',
  ...props
}: React.HTMLAttributes<HTMLTableSectionElement>) => {
  return (
    <thead className={className} {...props}>
      {children}
    </thead>
  );
};

export const TableBody = ({
  children,
  className = '',
  ...props
}: React.HTMLAttributes<HTMLTableSectionElement>) => {
  const { loading, empty, columnsCount, skeletonRowsCount } = React.useContext(TableContext);

  if (loading) {
    return (
      <tbody className={className} {...props}>
        {Array.from({ length: skeletonRowsCount }).map((_, rowIndex) => (
          <tr key={rowIndex} className="table-row">
            {Array.from({ length: columnsCount }).map((_, colIndex) => (
              <td key={colIndex} className="table-cell">
                <Skeleton height="1.25rem" width={colIndex % 2 === 0 ? '80%' : '60%'} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    );
  }

  if (empty) {
    return <tbody className={className} {...props} />;
  }

  return (
    <tbody className={className} {...props}>
      {children}
    </tbody>
  );
};

export const TableRow = ({
  children,
  className = '',
  onClick,
  ...props
}: React.HTMLAttributes<HTMLTableRowElement>) => {
  const isInteractive = !!onClick;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTableRowElement>) => {
    if (isInteractive && onClick && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      onClick(e as unknown as React.MouseEvent<HTMLTableRowElement>);
    }
  };

  return (
    <tr
      className={`table-row ${isInteractive ? 'table-row-interactive' : ''} ${className}`}
      onClick={onClick}
      onKeyDown={isInteractive ? handleKeyDown : undefined}
      tabIndex={isInteractive ? 0 : undefined}
      role={isInteractive ? 'button' : undefined}
      {...props}
    >
      {children}
    </tr>
  );
};

export const TableHead = ({
  children,
  className = '',
  ...props
}: React.ThHTMLAttributes<HTMLTableHeaderCellElement>) => {
  return (
    <th className={`table-row-head table-head-cell ${className}`} {...props}>
      {children}
    </th>
  );
};

export const TableCell = ({
  children,
  className = '',
  ...props
}: React.TdHTMLAttributes<HTMLTableDataCellElement>) => {
  return (
    <td className={`table-cell ${className}`} {...props}>
      {children}
    </td>
  );
};
