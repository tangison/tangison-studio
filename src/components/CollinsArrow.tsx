import React from 'react';

interface CollinsArrowProps {
  direction?: 'right' | 'up-right' | 'left';
  className?: string;
}

export const CollinsArrow: React.FC<CollinsArrowProps> = ({
  direction = 'right',
  className = 'w-4 h-4',
}) => {
  if (direction === 'up-right') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        fill="none"
        className={`shrink-0 overflow-visible ${className}`}
      >
        <path
          d="M3.5 12.5L12.5 3.5"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          className="collins-arrow-shaft"
        />
        <path
          d="M6 3.5H12.5V10"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="collins-arrow-head"
        />
      </svg>
    );
  }

  if (direction === 'left') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        fill="none"
        className={`shrink-0 overflow-visible ${className}`}
      >
        <path
          d="M13 8H3"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          className="collins-forward-shaft"
        />
        <path
          d="M7.5 3.5L3 8L7.5 12.5"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="collins-forward-head"
        />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      className={`shrink-0 overflow-visible ${className}`}
    >
      <path
        d="M3 8H13"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        className="collins-forward-shaft"
      />
      <path
        d="M8.5 3.5L13 8L8.5 12.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="collins-forward-head"
      />
    </svg>
  );
};
