'use client'

import { useId, useState, type ChangeEvent, type FormEvent } from 'react'
import { Check, Loader2, Send } from 'lucide-react'
import { contactFormConfig, profile } from '@content/profile/profile'

type SubmitState = 'idle' | 'loading' | 'success' | 'error'

export function ContactForm() {
  const id = useId()
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitState, setSubmitState] = useState<SubmitState>('idle')

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [event.target.name]: event.target.value }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitState('loading')

    try {
      const data = new FormData()
      data.append('access_key', contactFormConfig.web3formsKey)
      data.append('name', formData.name)
      data.append('email', formData.email)
      data.append('message', formData.message)
      data.append('subject', `Portfolio Contact from ${formData.name}`)
      data.append('from_name', contactFormConfig.fromName)

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: data,
      })

      const result: { success?: boolean } = await response.json()

      if (response.ok && result.success) {
        setSubmitState('success')
        setFormData({ name: '', email: '', message: '' })
      } else {
        setSubmitState('error')
      }
    } catch {
      setSubmitState('error')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-base border border-line-strong bg-surface p-5 sm:p-7">
      <h2 className="font-display text-title font-semibold leading-tight">Send a message</h2>
      <p className="mt-2 text-text-2">I reply within 24 hours.</p>

      <div className="mt-6 space-y-4">
        <div>
          <label htmlFor={`${id}-name`} className="mb-1.5 block text-[0.9375rem] text-text-2">Your name</label>
          <input
            id={`${id}-name`}
            name="name"
            type="text"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="Your name"
            className="field"
          />
        </div>

        <div>
          <label htmlFor={`${id}-email`} className="mb-1.5 block text-[0.9375rem] text-text-2">Your email</label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className="field"
          />
        </div>

        <div>
          <label htmlFor={`${id}-message`} className="mb-1.5 block text-[0.9375rem] text-text-2">Message</label>
          <textarea
            id={`${id}-message`}
            name="message"
            required
            rows={4}
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell me about your project or role..."
            className="field min-h-[7.5rem] resize-y py-3"
          />
        </div>

        <button
          type="submit"
          disabled={submitState === 'loading'}
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-base bg-accent px-5 font-medium text-on-accent transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-accent-2 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
        >
          {submitState === 'loading' ? (
            <>
              <Loader2 aria-hidden size={18} className="animate-spin" />
              Sending...
            </>
          ) : (
            <>
              Send message
              <Send aria-hidden size={17} />
            </>
          )}
        </button>

        {submitState === 'success' && (
          <p role="status" className="flex items-center gap-2 rounded-base border border-line bg-bg px-4 py-3 text-sm text-text">
            <Check aria-hidden size={16} className="shrink-0 text-accent" />
            Message sent. I will get back to you within 24 hours.
          </p>
        )}

        {submitState === 'error' && (
          <p role="alert" className="rounded-base border border-line-strong bg-bg px-4 py-3 text-sm text-text-2">
            Something went wrong. Please email me directly at{' '}
            <a href={`mailto:${profile.email}`} className="text-accent underline">{profile.email}</a>.
          </p>
        )}
      </div>
    </form>
  )
}

