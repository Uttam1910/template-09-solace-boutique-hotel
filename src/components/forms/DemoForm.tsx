'use client'

import { Check } from 'lucide-react'
import { useEffect, useId, useRef, useState, type FormEvent } from 'react'

import { demoNotice } from '@/content/site'

/**
 * A demo-only form.
 *
 * It validates in the browser, reports errors accessibly and shows a success
 * state. Nothing is transmitted anywhere: there is no endpoint, no storage and
 * no reservation system behind this template.
 */

export interface FieldDef {
  name: string
  label: string
  type?: 'text' | 'email' | 'tel' | 'textarea' | 'select'
  required?: boolean
  options?: readonly string[]
  autoComplete?: string
  placeholder?: string
  hint?: string
  /** Half-width on wider screens. */
  half?: boolean
}

interface DemoFormProps {
  id: string
  fields: FieldDef[]
  submitLabel: string
  successTitle: string
  successBody: string
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const controlClasses =
  'w-full min-h-12 border border-line-strong bg-bg px-4 py-3 text-[0.95rem] text-ink transition-colors placeholder:text-muted/70 hover:border-ink focus:border-ink aria-[invalid=true]:border-accent'

function validate(fields: FieldDef[], values: Record<string, string>) {
  const errors: Record<string, string> = {}
  for (const field of fields) {
    const value = (values[field.name] ?? '').trim()
    if (field.required && value === '') {
      errors[field.name] = `${field.label} is required.`
      continue
    }
    if (field.type === 'email' && value !== '' && !emailPattern.test(value)) {
      errors[field.name] = 'Enter an email address in the form name@example.com.'
    }
  }
  return errors
}

export function DemoForm({ id, fields, submitLabel, successTitle, successBody }: DemoFormProps) {
  const formId = useId()
  const formRef = useRef<HTMLFormElement>(null)
  const successRef = useRef<HTMLDivElement>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)

  // Move focus to the confirmation so the outcome is announced and keyboard
  // users are not left on a button that has disappeared.
  useEffect(() => {
    if (submitted) successRef.current?.focus()
  }, [submitted])

  // Native validation is switched off only once JavaScript is running, so the
  // form still validates in the browser when scripts are unavailable.
  useEffect(() => {
    formRef.current?.setAttribute('novalidate', '')
  }, [])

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const values: Record<string, string> = {}
    for (const field of fields) {
      values[field.name] = String(data.get(field.name) ?? '')
    }

    const nextErrors = validate(fields, values)
    setErrors(nextErrors)

    const firstInvalid = fields.find((field) => nextErrors[field.name])
    if (firstInvalid) {
      const element = formRef.current?.elements.namedItem(firstInvalid.name)
      if (element instanceof HTMLElement) element.focus()
      return
    }

    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div
        ref={successRef}
        role="status"
        tabIndex={-1}
        className="border border-line-strong bg-surface p-8 outline-offset-4 sm:p-10"
      >
        <span className="inline-flex size-11 items-center justify-center border border-accent text-accent">
          <Check className="size-5" aria-hidden="true" />
        </span>
        <h3 className="mt-6 text-2xl sm:text-3xl">{successTitle}</h3>
        <p className="copy mt-4 text-[0.95rem]">{successBody}</p>
        <p className="mt-6 border-t border-line pt-6 text-sm font-medium text-accent">
          {demoNotice}
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false)
            setErrors({})
          }}
          className="mt-8 inline-flex min-h-11 items-center border border-line-strong px-6 text-[0.8125rem] uppercase tracking-[0.18em] text-ink transition-colors hover:border-ink hover:bg-ink hover:text-bg"
        >
          Start again
        </button>
      </div>
    )
  }

  const errorCount = Object.keys(errors).length

  return (
    <form ref={formRef} id={id} onSubmit={onSubmit} className="flex flex-col gap-6">
      <p aria-live="polite" className="sr-only">
        {errorCount > 0
          ? `${errorCount} ${errorCount === 1 ? 'field needs' : 'fields need'} attention.`
          : ''}
      </p>

      <div className="grid gap-6 sm:grid-cols-2">
        {fields.map((field) => {
          const fieldId = `${formId}-${field.name}`
          const errorId = `${fieldId}-error`
          const hintId = `${fieldId}-hint`
          const error = errors[field.name]
          const describedBy =
            [error ? errorId : null, field.hint ? hintId : null].filter(Boolean).join(' ') ||
            undefined

          return (
            <div
              key={field.name}
              className={`flex flex-col gap-2 ${field.half ? '' : 'sm:col-span-2'}`}
            >
              <label htmlFor={fieldId} className="label">
                {field.label}
                {field.required ? (
                  <span className="ml-2 text-accent" aria-hidden="true">
                    *
                  </span>
                ) : (
                  <span className="ml-2 normal-case tracking-normal text-muted">(optional)</span>
                )}
              </label>

              {field.type === 'textarea' ? (
                <textarea
                  id={fieldId}
                  name={field.name}
                  rows={5}
                  required={field.required}
                  placeholder={field.placeholder}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={describedBy}
                  className={`${controlClasses} resize-y`}
                />
              ) : field.type === 'select' ? (
                <select
                  id={fieldId}
                  name={field.name}
                  required={field.required}
                  defaultValue={field.options?.[0]}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={describedBy}
                  className={controlClasses}
                >
                  {field.options?.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id={fieldId}
                  name={field.name}
                  type={field.type ?? 'text'}
                  required={field.required}
                  autoComplete={field.autoComplete}
                  placeholder={field.placeholder}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={describedBy}
                  className={controlClasses}
                />
              )}

              {field.hint ? (
                <p id={hintId} className="text-sm text-muted">
                  {field.hint}
                </p>
              ) : null}
              {error ? (
                <p id={errorId} className="text-sm text-accent">
                  {error}
                </p>
              ) : null}
            </div>
          )
        })}
      </div>

      <div className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">{demoNotice}</p>
        <button
          type="submit"
          className="inline-flex min-h-12 items-center justify-center bg-ink px-8 text-[0.8125rem] uppercase tracking-[0.18em] text-bg transition-colors hover:bg-accent hover:text-on-accent"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  )
}
