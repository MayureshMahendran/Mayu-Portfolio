import React from 'react';

/**
 * Reusable Davis Button Component
 * Supports solid gold button (.st-style1) and outline button (.st-style2)
 */
const Button = ({
  children,
  variant = 'primary',
  href,
  download = false,
  target,
  rel,
  onClick,
  type = 'button',
  className = '',
  icon: Icon,
  ...props
}) => {
  const variantClass =
    variant === 'outline'
      ? 'st-btn st-style2 st-color1'
      : 'st-btn st-style1 st-color1';

  const combinedClasses = `${variantClass} ${className}`.trim();

  if (href) {
    return (
      <a
        href={href}
        download={download}
        target={target}
        rel={target === '_blank' ? 'noopener noreferrer' : rel}
        className={combinedClasses}
        onClick={onClick}
        {...props}
      >
        {children}
        {Icon && <Icon className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={combinedClasses}
      onClick={onClick}
      {...props}
    >
      {children}
      {Icon && <Icon className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />}
    </button>
  );
};

export default Button;
