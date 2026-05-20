import { useCallback, useState } from 'react'

const initial = { name: '', email: '', message: '' }

export function useForm(defaultValues = initial) {
  const [values, setValues] = useState({ ...initial, ...defaultValues })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = useCallback((e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    setErrors((err) => ({ ...err, [name]: '' }))
  }, [])

  const validate = useCallback(() => {
    const next = {}
    if (!values.name.trim()) next.name = 'Nombre requerido'
    if (!values.email.includes('@')) next.email = 'Email inválido'
    if (values.message.length < 10) next.message = 'Mínimo 10 caracteres'
    setErrors(next)
    return Object.keys(next).length === 0
  }, [values])

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault()
      if (validate()) setSubmitted(true)
    },
    [validate],
  )

  const reset = useCallback(() => {
    setValues({ ...initial, ...defaultValues })
    setErrors({})
    setSubmitted(false)
  }, [defaultValues])

  return { values, errors, submitted, handleChange, handleSubmit, reset }
}
