import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'gold' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  icon?: React.ReactNode;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  icon,
  fullWidth = false,
  className = '',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-mono text-xs sm:text-sm font-bold uppercase tracking-wider rounded-sm transition-all duration-200 focus:outline-none select-none cursor-pointer border';
  
  const sizeStyles = {
    sm: 'px-3.5 py-1.5 gap-1.5 text-xs',
    md: 'px-5 py-2.5 gap-2',
    lg: 'px-7 py-3.5 gap-2.5 text-sm sm:text-base font-extrabold',
  };

  const variantStyles = {
    primary: 'bg-ink text-bone border-ink shadow-physical hover:bg-signal-orange hover:text-ink hover:border-ink hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0 active:translate-y-0 active:shadow-none',
    secondary: 'bg-stone text-ink border-stone-border shadow-physical-sm hover:bg-bone hover:border-ink hover:text-ink hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0 active:translate-y-0 active:shadow-none',
    outline: 'bg-transparent text-ink border-ink hover:bg-ink hover:text-bone active:bg-ink',
    gold: 'bg-signal-orange text-ink border-ink shadow-physical font-black hover:bg-white hover:text-ink hover:-translate-x-0.5 hover:-translate-y-0.5',
    ghost: 'bg-transparent text-graphite border-transparent hover:text-ink hover:bg-stone/50',
  };

  const widthStyle = fullWidth ? 'w-full' : '';

  return (
    <button
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${widthStyle} ${className}`}
      {...props}
    >
      <span>{children}</span>
      {icon && <span className="transition-transform duration-200 group-hover:translate-x-1">{icon}</span>}
    </button>
  );
};
