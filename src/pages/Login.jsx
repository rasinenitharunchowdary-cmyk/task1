import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { BiEnvelope, BiLockAlt } from 'react-icons/bi';
import { motion } from 'framer-motion';

import AuthLayout from '../components/AuthLayout';
import Input from '../components/Input';
import PasswordInput from '../components/PasswordInput';
import Button from '../components/Button';
import { useForm } from '../hooks/useForm';
import { validateEmail, validatePassword } from '../utils/validation';

const Login = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateConfig = {
    email: validateEmail,
    password: validatePassword,
  };

  const {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    isValid,
    validateAll
  } = useForm({
    email: '',
    password: '',
    rememberMe: false
  }, validateConfig);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateAll()) {
      toast.error('Validation failed. Please check the fields.', {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      if (values.email === 'test@example.com' && values.password === 'Password123!') {
        toast.success('Login Successful');
        // navigate('/dashboard'); // Normally you would navigate here
      } else {
        toast.success('Login Successful');
      }
    }, 2000);
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
  };

  return (
    <AuthLayout 
      title="Welcome back" 
      subtitle="Please enter your details to sign in."
    >
      <motion.form 
        onSubmit={handleSubmit} 
        className="space-y-5" 
        noValidate
        initial="hidden"
        animate="visible"
        variants={{
          visible: {
            transition: { staggerChildren: 0.1, delayChildren: 0.6 }
          }
        }}
      >
        <motion.div variants={itemVariants}>
          <Input
            label="Email Address"
            name="email"
            type="email"
            placeholder="you@example.com"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.email}
            touched={touched.email}
            icon={BiEnvelope}
          />
        </motion.div>

        <motion.div variants={itemVariants}>
          <PasswordInput
            label="Password"
            name="password"
            placeholder="Enter your password"
            value={values.password}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.password}
            touched={touched.password}
            icon={BiLockAlt}
          />
        </motion.div>

        <motion.div variants={itemVariants} className="flex items-center justify-between text-sm mt-2 px-1">
          <label className="flex items-center space-x-2 cursor-pointer group">
            <input
              type="checkbox"
              name="rememberMe"
              checked={values.rememberMe}
              onChange={handleChange}
              className="w-4 h-4 rounded bg-surface/50 border-glass-border text-primary-500 focus:ring-primary-500 focus:ring-offset-background transition-colors"
            />
            <span className="text-slate-400 font-medium group-hover:text-slate-300 transition-colors">
              Remember me
            </span>
          </label>
          <a href="#" className="font-semibold text-primary-400 hover:text-primary-300 transition-colors">
            Forgot password?
          </a>
        </motion.div>

        <motion.div variants={itemVariants} className="pt-4">
          <Button
            type="submit"
            fullWidth
            isLoading={isSubmitting}
            disabled={!isValid || isSubmitting}
          >
            Sign In
          </Button>
        </motion.div>

        <motion.div variants={itemVariants} className="text-center text-sm font-medium text-slate-400 mt-6">
          Don't have an account?{' '}
          <Link to="/signup" className="text-primary-400 hover:text-primary-300 font-semibold transition-colors">
            Sign up
          </Link>
        </motion.div>
      </motion.form>
    </AuthLayout>
  );
};

export default Login;
