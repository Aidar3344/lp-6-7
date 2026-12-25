import { useState } from 'react'
import FormField from './FormField'

const empty = { name: '', email: '', topic: '', message: '' }

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Please enter your name'
  if (!/^\S+@\S+\.\S+$/.test(values.email)) errors.email = 'Please enter a valid email'
  if (!values.topic) errors.topic = 'Please choose a topic'
  if (!values.message.trim()) errors.message = 'Please write a message'
  return errors
}

/** "Let's Talk" card. Calls `onSubmit(values)` once every field is valid. */
export default function ContactForm({ title, text, topics = [], submitLabel = 'Submit', onSubmit, className = '' }) {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const change = (e) => {
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }))
    setErrors((er) => ({ ...er, [e.target.name]: undefined }))
  }

  const submit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) return
    onSubmit?.(values)
    setSent(true)
    setValues(empty)
  }

  return (
    <div className={`border border-[#d9d9d9] bg-white px-[30px] pt-[34px] pb-[23px] ${className}`}>
      <h2 className="text-[28px] leading-9 font-semibold tracking-[-0.01em]">{title}</h2>
      <p className="mt-[18px] text-lg leading-[30px] text-gray-text">{text}</p>
      <form noValidate onSubmit={submit} className="mt-[39px] grid gap-x-[19px] gap-y-[26px] sm:grid-cols-2">
        <FormField label="Your name" name="name" required placeholder="Enter your name" value={values.name} onChange={change} error={errors.name} />
        <FormField label="Your email" name="email" type="email" required placeholder="Enter your email" value={values.email} onChange={change} error={errors.email} />
        <FormField as="select" label="Choose topic" name="topic" required placeholder="Select one topic" options={topics} value={values.topic} onChange={change} error={errors.topic} className="sm:col-span-2" />
        <FormField as="textarea" label="Message" name="message" required placeholder="Write your message" value={values.message} onChange={change} error={errors.message} className="sm:col-span-2" />
        <button type="submit" className="h-14 bg-brand text-base font-semibold text-white transition-colors hover:bg-brand-dark sm:col-span-2 -mt-[2px]">
          {submitLabel}
        </button>
        {sent && (
          <p role="status" className="text-sm text-brand sm:col-span-2">
            Thanks! We'll get back to you soon.
          </p>
        )}
      </form>
    </div>
  )
}
