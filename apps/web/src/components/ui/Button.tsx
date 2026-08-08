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
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue disabled:opacity-50 disabled:cursor-not-allowed select-none';
  
  const sizeStyles = {
    sm: 'px-3.5 py-1.5 text-xs gap-1.5',
    md: 'px-5 py-2.5 text-sm gap-2',
    lg: 'px-7 py-3.5 text-base gap-2.5 font-semibold',
  };

  const variantStyles = {
    primary: 'bg-brand-gradient hover:bg-brand-gradient-hover text-white shadow-lg shadow-brand-blue/25 hover:shadow-brand-blue/40 border border-white/10 hover:scale-[1.02] active:scale-[0.98]',
    secondary: 'bg-surface-card hover:bg-surface-hover text-gray-200 border border-white/10 hover:border-brand-cyan/40 hover:text-white shadow-md hover:scale-[1.02] active:scale-[0.98]',
    outline: 'bg-transparent text-brand-cyan border border-brand-cyan/40 hover:bg-brand-cyan/10 hover:border-brand-cyan hover:scale-[1.02] active:scale-[0.98]',
    gold: 'bg-gold-gradient text-black font-bold shadow-lg shadow-brand-gold/30 hover:shadow-brand-gold/50 border border-amber-300/30 hover:scale-[1.02] active:scale-[0.98]',
    ghost: 'bg-transparent text-gray-400 hover:text-white hover:bg-white/5',
  };

  const widthStyle = fullWidth ? 'w-full' : '';

  return (
    <button
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${widthStyle} ${className}`}
      {...props}
    >
      <span>{children}</span>
      {icon && <span className="transition-transform duration-300 group-hover:translate-x-1">{icon}</span>}
    </button>
  );
};
