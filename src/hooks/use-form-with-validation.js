import { useState } from 'react';

import { validators } from '@utils/validators.js';

export function useFormWithValidation(initialValues = {}) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState(initErrors(initialValues));
  const [isValid, setIsValid] = useState(false);

  function handleChange(event) {
    const input = event.target;
    const value = input.value;
    const name = input.name;

    const newValues = {
      ...values,
      [name]: value,
    };

    setValues(newValues);

    const newErrors = validateForm(newValues);

    setErrors(newErrors);

    const allFieldsValid = Object.values(newErrors).every(Boolean);
    setIsValid(allFieldsValid);
  }

  function updateValue(newValues) {
    setValues(newValues);

    const newErrors = validateForm(newValues);

    setErrors(newErrors);

    const allFieldsValid = Object.values(newErrors).every(Boolean);
    setIsValid(allFieldsValid);
  }

  return { values, handleChange, updateValue, errors, isValid };
}

function initErrors(formValues) {
  return Object.keys(formValues).reduce((errors, fieldName) => {
    errors[fieldName] = false;
    return errors;
  }, {});
}

function validateForm(formValues) {
  const nextErrors = {};

  for (const [fieldName, fieldValue] of Object.entries(formValues)) {
    const normalizedValue =
      typeof fieldValue === 'string' ? fieldValue.trim() : fieldValue;
    const isEmptyValue = normalizedValue === '' || normalizedValue === undefined;
    nextErrors[fieldName] = isEmptyValue
      ? false
      : (validators[fieldName]?.validator(normalizedValue) ?? true);
  }

  return nextErrors;
}
