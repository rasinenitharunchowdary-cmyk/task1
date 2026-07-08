import React, { useId, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Input = ({
  label,
  name,
  type = 'text',
  value,
  onChange,
  onBlur,
  error,
  touched,
  placeholder = '',
  className = '',
  icon: Icon,
  ...props
}) => {
  const id = useId();
  const hasError = touched && Boolean(error);
  const isSuccess = touched && !error && value;
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = (e) => {
    setIsFocused(true);
  };

  const handleBlur = (e) => {
    setIsFocused(false);
    if (onBlur) onBlur(e);
  };

  const isActive = isFocused || Boolean(value);

  return (
    <div className={`flex flex-col w-full relative ${className}`}>
      <div className="relative group">
        {Icon && (
          <div className={`absolute left-3.5 top-1/2 -translate-y-1/2 z-10 transition-colors duration-300 ${isFocused ? 'text-primary-400' : hasError ? 'text-red-400' : 'text-slate-400'}`}>
            <Icon className="w-5 h-5" />
          </div>
        )}
        
        {label && (
          <motion.label 
            htmlFor={id} 
            initial={false}
            animate={{
              y: isActive ? -12 : 12,
              x: isActive ? (Icon ? 14 : 0) : (Icon ? 42 : 16),
              scale: isActive ? 0.85 : 1,
              color: hasError ? '#f87171' : isFocused ? '#a78bfa' : '#94a3b8'
            }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className={`absolute left-0 top-0 pointer-events-none origin-top-left font-medium z-10 ${isActive ? 'bg-surfaceLight px-1 rounded-sm' : ''}`}
          >
            {label}
          </motion.label>
        )}
        
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={isActive ? placeholder : ''}
          aria-invalid={hasError ? 'true' : 'false'}
          aria-describedby={hasError ? `${id}-error` : undefined}
          className={`
            w-full px-4 py-3.5 rounded-xl transition-all duration-300
            focus:outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-transparent
            text-slate-100 placeholder:text-slate-500
            ${Icon ? 'pl-11' : ''}
            ${props.suffix ? 'pr-11' : ''}
            ${
              hasError
                ? 'bg-red-500/5 border border-red-500/50 focus:border-red-500 focus:ring-red-500/20'
                : isSuccess
                ? 'bg-emerald-500/5 border border-emerald-500/50 focus:border-emerald-500 focus:ring-emerald-500/20'
                : 'glass-input focus:ring-primary-500/30 hover:border-glass-border/80'
            }
          `}
          {...props}
        />

        {props.suffix && (
          <div className="absolute right-2 top-1/2 -translate-y-1/2 z-10">
            {props.suffix}
          </div>
        )}
        
        {/* Animated focus ring glow */}
        <AnimatePresence>
          {isFocused && !hasError && !isSuccess && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="absolute inset-0 rounded-xl bg-primary-500/5 pointer-events-none -z-10 blur-[2px]"
            />
          )}
        </AnimatePresence>
      </div>
      
      <div className="h-5 mt-1 ml-1 overflow-hidden">
        <AnimatePresence>
          {hasError && (
            <motion.p
              id={`${id}-error`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="text-sm text-red-400 font-medium"
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Input;
