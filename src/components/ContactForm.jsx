import { useState } from 'react'
import { profile } from '../data/content.js'

const fields = [
  { name: 'name', label: 'Full name', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Email address', type: 'email', autoComplete: 'email' },
  { name: 'subject', label: 'Subject', type: 'text' },
  { name: 'message', label: 'Message', multiline: true },
]
const empty = { name: '', email: '', subject: '', message: '' }

function validate(values) {
  const errors = {}
  if (values.name.trim().length < 2) errors.name = 'Enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Enter a complete email address, including the @ and domain.'
  if (!values.subject.trim()) errors.subject = 'Add a subject.'
  if (values.message.trim().length < 10) errors.message = 'Write at least 10 characters.'
  return errors
}

export default function ContactForm() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  function change(e) {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    setErrors((er) => ({ ...er, [name]: undefined }))
  }

  async function submit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const found = validate(values)
    setErrors(found)
    const firstInvalid = Object.keys(found)[0]
    if (firstInvalid) {
      setStatus('idle')
      form.elements[firstInvalid].focus()
      return
    }
    if (!profile.formEndpoint) {
      setStatus('unconfigured')
      return
    }
    setStatus('sending')
    try {
      const response = await fetch(profile.formEndpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      })
      if (!response.ok) throw new Error(`Status ${response.status}`)
      setValues(empty)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form onSubmit={submit} noValidate className="form">
      {fields.map(({ name, label, multiline, ...rest }) => {
        const Input = multiline ? 'textarea' : 'input'
        return (
          <div className={`field field-${name}`} key={name}>
            <label htmlFor={name}>{label}</label>
            <Input id={name} name={name} value={values[name]} onChange={change} required
              aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `${name}-error` : undefined}
              {...(multiline ? { rows: 5 } : rest)} />
            {errors[name] && <span className="field-error" id={`${name}-error`}>{errors[name]}</span>}
          </div>
        )
      })}
      <button className="btn btn-green" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
      <p className="form-status" role="status">
        {status === 'sent' && 'Message sent. Thank you for getting in touch.'}
        {status === 'error' && 'Your message was not sent. Your text is still here, so try again, or reach me on LinkedIn.'}
        {status === 'unconfigured' && 'This form is not connected yet. Please reach me on LinkedIn.'}
      </p>
    </form>
  )
}
