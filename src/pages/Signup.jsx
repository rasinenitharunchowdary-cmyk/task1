import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { BiUser, BiEnvelope, BiLockAlt, BiCheckShield } from 'react-icons/bi';
import { motion } from 'framer-motion';

import AuthLayout from '../components/AuthLayout';
import Input from '../components/Input';
import PasswordInput from '../components/PasswordInput';
import Button from '../components/Button';
import { useForm } from '../hooks/useForm';
import { validateName, validateEmail, validatePassword, validateConfirmPassword } from '../utils/validation';

const Signup = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateConfig = {
    name: validateName,
    email: validateEmail,
    password: validatePassword,
    confirmPassword: (val, values) => validateConfirmPassword(values.password, val),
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
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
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
      toast.success('Account Created Successfully');
      // Optionally navigate to login after success
      // navigate('/login');
    }, 2000);
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
  };

  return (
    <AuthLayout 
      title="Create an account" 
      subtitle="Join us today! Please enter your details."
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
            label="Full Name"
            name="name"
            type="text"
            placeholder="John Doe"
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.name}
            touched={touched.name}
            icon={BiUser}
          />
        </motion.div>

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
            placeholder="Create a strong password"
            value={values.password}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.password}
            touched={touched.password}
            icon={BiLockAlt}
          />
        </motion.div>

        <motion.div variants={itemVariants}>
          <PasswordInput
            label="Confirm Password"
            name="confirmPassword"
            placeholder="Confirm your password"
            value={values.confirmPassword}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.confirmPassword}
            touched={touched.confirmPassword}
            icon={BiCheckShield}
          />
        </motion.div>

        <motion.div variants={itemVariants} className="pt-4">
          <Button
            type="submit"
            fullWidth
            isLoading={isSubmitting}
            disabled={!isValid || isSubmitting}
          >
            Create Account
          </Button>
        </motion.div>

        <motion.div variants={itemVariants} className="text-center text-sm font-medium text-slate-400 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-primary-400 hover:text-primary-300 font-semibold transition-colors">
            Log in
          </Link>
        </motion.div>
      </motion.form>
    </AuthLayout>
  );
};

export default Signup;
