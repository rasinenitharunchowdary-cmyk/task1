import { useState, useCallback } from 'react';

export const useForm = (initialValues, validateConfig) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const handleChange = useCallback((e) => {
    const { name, value, type, checked } = e.target;
    const val = type === 'checkbox' ? checked : value;
    
    setValues((prev) => ({
      ...prev,
      [name]: val,
    }));

    // Revalidate on change if touched or field is being edited
    if (validateConfig && validateConfig[name]) {
      const error = validateConfig[name](val, values);
      setErrors((prev) => ({
        ...prev,
        [name]: error,
      }));
    }
  }, [validateConfig, values]);

  const handleBlur = useCallback((e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));

    if (validateConfig && validateConfig[name]) {
      const error = validateConfig[name](value, values);
      setErrors((prev) => ({
        ...prev,
        [name]: error,
      }));
    }
  }, [validateConfig, values]);

  const validateAll = useCallback(() => {
    if (!validateConfig) return true;
    
    const newErrors = {};
    let isValid = true;
    
    Object.keys(validateConfig).forEach((key) => {
      const error = validateConfig[key](values[key], values);
      if (error) {
        newErrors[key] = error;
        isValid = false;
      }
    });

    setErrors(newErrors);
    
    // Mark all as touched
    const allTouched = Object.keys(validateConfig).reduce((acc, key) => {
      acc[key] = true;
      return acc;
    }, {});
    setTouched(allTouched);
    
    return isValid;
  }, [validateConfig, values]);

  // Check if form is valid (can be used to disable submit button)
  const isValid = !Object.values(errors).some((err) => !!err) && 
                  Object.keys(validateConfig || {}).every(key => 
                    (values[key] !== undefined && values[key] !== '') || typeof values[key] === 'boolean'
                  );

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    validateAll,
    isValid,
    setValues,
    setErrors
  };
};
