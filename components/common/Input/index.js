import { useState, useCallback, useEffect } from 'react'
import styles from './Input.module.sass'


export default function Input({
  id,
  name,
  label,


  initialValue,
  getValue,
  setFormData,
  clearValue,

  onClick = () => {},
  error,

  disabled,
  required,
  
  type,
  pattern,
  autoFocus
}) {
  const [value, setValue] = useState(initialValue ||'')
  const [focused, setFocused] = useState(false)
  const [touched, setTouched] = useState(false)

  const onChange = useCallback(event => {
    const { value } = event.target

    if (type === 'number') {
      const numericValue = parseFloat(value)

      // Обработка случая, когда значение меньше 0
      if (numericValue < 0) return null
    }

    setValue(value)

    getValue && getValue(value)

    setFormData && setFormData(id, name, value)
  }, [name, id, getValue, setFormData, clearValue])

  const clear = useCallback(() => {
    setValue('')

    getValue && getValue('')
    
    setFormData && setFormData(id, name, '')
  }, [name, id, getValue, setFormData, clearValue])

  const handleFocus = () => setFocused(true)
  
  const handleBlur = () => {
    setFocused(false)

    setTouched(true)
  }

  useEffect(() => {
    (initialValue && setFormData) && setFormData(id, name, initialValue)
  }, [initialValue])

  useEffect(() => {
    clearValue && clear()
  }, [clearValue])

  return (
    <div
      className={styles.field}
      title={label}
    >
      <input
        autoFocus={autoFocus}
        id={id}
        name={id}
        className={styles.input}
        placeholder='0'
        onClick={onClick}
        onChange={onChange}
        value={value}
        disabled={disabled}
        type={type}
        pattern={pattern}
        required={required}
        style={{
          borderColor: touched && error ? '#e25d6f' : undefined,
          background: required ? '#f9fffb' : undefined
        }}
        onFocus={handleFocus} // Обработчик фокуса
        onBlur={handleBlur} // Обработчик потери фокуса
      />

      
        
      

      
      {/* Отображаем ошибку только если поле в фокусе */}
      {(focused && touched && error) && <p className={styles.error}> {error} </p>}

      <label htmlFor={id}>{label}</label>
    </div>
  )
}