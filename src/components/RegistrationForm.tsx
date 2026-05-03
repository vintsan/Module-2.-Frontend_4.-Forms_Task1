import { useRef, useEffect } from 'react'
import { useForm } from '../hooks/useForm'
import type { RegistrationFormData } from '../types/form'
import '../styles/RegistrationForm.css'

const RegistrationForm = () => {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const allFilled = useRef(false)

  const handleFormSubmit = (data: RegistrationFormData) => {
    console.log('Form submitted:', data)
    alert('Регистрация успешна!')
  }

  const { values, errors, isFormValid, handleChange, handleSubmit } = useForm(handleFormSubmit)

  useEffect(() => {
    if (isFormValid && !allFilled.current) {
      allFilled.current = true
      buttonRef.current?.focus()
    } else if (!isFormValid) {
      allFilled.current = false
    }
  }, [isFormValid])

  return (
    <div className="registration-form">
      <h2 className="registration-form__title">Регистрация</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="registration-form__field">
          <label htmlFor="email" className="registration-form__label">
            Email
          </label>
          <input
            id="email"
            type="email"
            name="email"
            value={values.email}
            onChange={handleChange}
            className={`registration-form__input ${errors.email ? 'registration-form__input--error' : ''}`}
            placeholder="example@mail.com"
          />
          {errors.email && (
            <span className="registration-form__error">{errors.email}</span>
          )}
        </div>

        <div className="registration-form__field">
          <label htmlFor="password" className="registration-form__label">
            Пароль
          </label>
          <input
            id="password"
            type="password"
            name="password"
            value={values.password}
            onChange={handleChange}
            className={`registration-form__input ${errors.password ? 'registration-form__input--error' : ''}`}
            placeholder="Минимум 6 символов"
          />
          {errors.password && (
            <span className="registration-form__error">{errors.password}</span>
          )}
        </div>

        <div className="registration-form__field">
          <label htmlFor="confirmPassword" className="registration-form__label">
            Повтор пароля
          </label>
          <input
            id="confirmPassword"
            type="password"
            name="confirmPassword"
            value={values.confirmPassword}
            onChange={handleChange}
            className={`registration-form__input ${errors.confirmPassword ? 'registration-form__input--error' : ''}`}
            placeholder="Повторите пароль"
          />
          {errors.confirmPassword && (
            <span className="registration-form__error">{errors.confirmPassword}</span>
          )}
        </div>

        <button
          ref={buttonRef}
          type="submit"
          className="registration-form__submit"
          disabled={!isFormValid}
        >
          Зарегистрироваться
        </button>
      </form>
    </div>
  )
}

export default RegistrationForm
