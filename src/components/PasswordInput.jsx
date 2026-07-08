import React, { useState } from 'react';
import { BiHide, BiShow } from 'react-icons/bi';
import { motion } from 'framer-motion';
import Input from './Input';

const PasswordInput = ({
  label = 'Password',
  name = 'password',
  value,
  onChange,
  onBlur,
  error,
  touched,
  placeholder = 'Enter your password',
  className = '',
  icon,
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const togglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  const toggleButton = (
    <motion.button
      type="button"
      whileTap={{ scale: 0.9 }}
      onClick={togglePassword}
      className="p-1.5 rounded-lg text-slate-400 hover:text-primary-400 hover:bg-white/5 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500/50"
      aria-label={showPassword ? "Hide password" : "Show password"}
    >
      {showPassword ? (
        <BiHide className="w-5 h-5 transition-transform duration-300" />
      ) : (
        <BiShow className="w-5 h-5 transition-transform duration-300" />
      )}
    </motion.button>
  );

  return (
    <Input
      label={label}
      name={name}
      type={showPassword ? 'text' : 'password'}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      error={error}
      touched={touched}
      placeholder={placeholder}
      className={className}
      icon={icon}
      suffix={toggleButton}
      {...props}
    />
  );
};

export default PasswordInput;
