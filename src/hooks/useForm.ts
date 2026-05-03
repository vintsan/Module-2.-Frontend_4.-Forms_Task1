import { useState, useCallback } from 'react'
import type { RegistrationFormData, FormErrors } from '../types/form'

interface UseFormReturn {
  values: RegistrationFormData;
  errors: FormErrors;
  isFormValid: boolean;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: (e: React.FormEvent) => void;
}

const validateEmail = (email: string): string | undefined => {
  if (!email) return 'Email обязателен'
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) return 'Некорректный email'
}

const validatePassword = (password: string): string | undefined => {
  if (!password) return 'Пароль обязателен'
  if (password.length < 6) return 'Минимум 6 символов'
  if (!/[A-Z]/.test(password)) return 'Хотя бы одна заглавная буква'
  if (!/[0-9]/.test(password)) return 'Хотя бы одна цифра'
}

const validateConfirmPassword = (password: string, confirmPassword: string): string | undefined => {
  if (!confirmPassword) return 'Подтверждение пароля обязательно'
  if (password !== confirmPassword) return 'Пароли не совпадают'
}

export const useForm = (onSubmit: (data: RegistrationFormData) => void): UseFormReturn => {
  const [values, setValues] = useState<RegistrationFormData>({
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})

  const validate = useCallback((vals: RegistrationFormData): FormErrors => {
    const newErrors: FormErrors = {}
    newErrors.email = validateEmail(vals.email)
    newErrors.password = validatePassword(vals.password)
    newErrors.confirmPassword = validateConfirmPassword(vals.password, vals.confirmPassword)
    return newErrors
  }, [])

  const isFormValid = Object.values(errors).every((err) => err === undefined) &&
    values.email !== '' && values.password !== '' && values.confirmPassword !== ''

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    const newValues = { ...values, [name]: value }
    setValues(newValues)
    setErrors(validate(newValues))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (isFormValid) {
      onSubmit(values)
    }
  }

  return { values, errors, isFormValid, handleChange, handleSubmit }
}
