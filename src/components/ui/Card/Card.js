/**
 * @fileoverview Reusable Card component
 */

import styles from './Card.module.css';

/**
 * Card component with theme support
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Card content
 * @param {string} props.variant - Card variant (default, elevated, outlined)
 * @param {string} props.className - Additional CSS classes
 * @param {Object} props.style - Inline styles
 * @returns {JSX.Element} Card component
 */
export default function Card({
  children,
  variant = 'default',
  className = '',
  style = {},
  ...props
}) {
  const cardClasses = [
    styles.card,
    styles[variant],
    className
  ].filter(Boolean).join(' ');

  return (
    <div
      className={cardClasses}
      style={style}
      {...props}
    >
      {children}
    </div>
  );
}
