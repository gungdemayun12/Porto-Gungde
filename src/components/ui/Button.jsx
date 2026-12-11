/**
 * Button — premium square button component
 * Supports primary (solid) and outline (hairline border) variants.
 * Sharp square corners, no pill shapes, no glow — clean premium transitions.
 */

import { useRef, useEffect } from 'react';

export default function Button({
  children,
  variant = 'primary',
  href,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  ariaLabel,
  ...props
}) {
  const baseClass = variant === 'primary' ? 'btn-primary' : 'btn-outline';
  const ref = useRef(null);

  // Subtle scale-down on active press for premium tactile feel
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onPointerDown = () => el.style.transform = 'scale(0.97)';
    const onPointerUp = () => el.style.transform = '';
    el.addEventListener('pointerdown', onPointerDown);
    el.addEventListener('pointerup', onPointerUp);
    el.addEventListener('pointerleave', onPointerUp);
    return () => {
      el.removeEventListener('pointerdown', onPointerDown);
      el.removeEventListener('pointerup', onPointerUp);
      el.removeEventListener('pointerleave', onPointerUp);
    };
  }, []);

  if (href) {
    return (
      <a
        ref={ref}
        href={href}
        onClick={onClick}
        className={`${baseClass} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
        aria-label={ariaLabel}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClass} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
      aria-label={ariaLabel}
      {...props}
    >
      {children}
    </button>
  );
}
