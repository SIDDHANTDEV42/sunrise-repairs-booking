import { useState, type FormEvent } from 'react'
import { Loader2, ShieldCheck } from 'lucide-react'
import { formatInr, formatTime12Hour } from '../lib/formatters'
import type { Service, TimeSlot } from '../types/booking'

interface BookingFormProps {
  name: string
  phone: string
  onNameChange: (value: string) => void
  onPhoneChange: (value: string) => void
  selectedService: Service | null
  selectedSlot: TimeSlot | null
  visitFee: number
  isSubmitting: boolean
  disabled?: boolean
  onSubmit: (cleaned: { name: string; phone: string }) => void
}

interface ValidationErrors {
  name?: string
  phone?: string
}

const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/

function normalizePhoneDigits(raw: string): string {
  return raw.replace(/\D/g, '').slice(0, 10)
}

function validateFields(name: string, phone: string): ValidationErrors {
  const errors: ValidationErrors = {}
  const trimmedName = name.trim()
  const phoneDigits = normalizePhoneDigits(phone)

  if (!trimmedName || trimmedName.length < 2) {
    errors.name = 'Please enter your full name.'
  }

  if (!phoneDigits) {
    errors.phone = 'Please enter your 10-digit mobile number.'
  } else if (!INDIAN_MOBILE_REGEX.test(phoneDigits)) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number (starting with 6–9).'
  }

  return errors
}

export function BookingForm({
  name,
  phone,
  onNameChange,
  onPhoneChange,
  selectedService,
  selectedSlot,
  visitFee,
  isSubmitting,
  disabled = false,
  onSubmit,
}: BookingFormProps) {
  const [errors, setErrors] = useState<ValidationErrors>({})
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false)

  const handleNameChange = (value: string) => {
    onNameChange(value)
    if (hasAttemptedSubmit && errors.name) {
      const next = validateFields(value, phone)
      setErrors((prev) => ({ ...prev, name: next.name }))
    }
  }

  const handlePhoneChange = (value: string) => {
    const digitsOnly = normalizePhoneDigits(value)
    onPhoneChange(digitsOnly)
    if (hasAttemptedSubmit && errors.phone) {
      const next = validateFields(name, digitsOnly)
      setErrors((prev) => ({ ...prev, phone: next.phone }))
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setHasAttemptedSubmit(true)

    const validationErrors = validateFields(name, phone)
    setErrors(validationErrors)

    if (validationErrors.name || validationErrors.phone) {
      const firstInvalidId = validationErrors.name ? 'customer-name' : 'customer-phone'
      document.getElementById(firstInvalidId)?.focus()
      return
    }

    if (!selectedSlot || !selectedService || disabled || isSubmitting) {
      return
    }

    onSubmit({
      name: name.trim(),
      phone: normalizePhoneDigits(phone),
    })
  }

  const canConfirm = Boolean(selectedSlot && selectedService && !disabled)
  const buttonDisabled = !canConfirm || isSubmitting

  const buttonLabel = isSubmitting
    ? 'Checking slot...'
    : selectedSlot
      ? `Confirm Booking • ${formatTime12Hour(selectedSlot.time)}`
      : 'Pick a time slot to confirm'

  return (
    <section aria-labelledby="booking-form-heading">
      <div className="mb-3 flex items-center gap-2.5">
        <span
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1E3A8A] text-[12px] font-bold text-white"
          aria-hidden="true"
        >
          3
        </span>
        <h2
          id="booking-form-heading"
          className="text-[16px] font-bold tracking-tight text-[#0F172A]"
        >
          Your details
        </h2>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="space-y-4 rounded-[12px] border border-[#E2E8F0] bg-white p-4">
          <div>
            <label
              htmlFor="customer-name"
              className="mb-1.5 block text-[13px] font-semibold text-[#0F172A]"
            >
              Full Name
            </label>
            <input
              id="customer-name"
              name="name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(event) => handleNameChange(event.target.value)}
              placeholder="e.g., Rahul Deshmukh"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'customer-name-error' : undefined}
              className={[
                'h-12 min-h-[48px] w-full rounded-lg border bg-white px-3.5 text-[16px] text-[#0F172A] placeholder:text-[#94A3B8] transition-colors',
                errors.name
                  ? 'border-[#DC2626] bg-[#FEF2F2]/40'
                  : 'border-[#CBD5E1] hover:border-slate-400',
              ].join(' ')}
            />
            {errors.name && (
              <p
                id="customer-name-error"
                role="alert"
                className="mt-1.5 text-[12px] font-medium text-[#DC2626]"
              >
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="customer-phone"
              className="mb-1.5 block text-[13px] font-semibold text-[#0F172A]"
            >
              Phone Number
            </label>
            <div
              className={[
                'flex h-12 min-h-[48px] w-full items-center overflow-hidden rounded-lg border bg-white transition-colors',
                'has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-[#2563EB] has-[input:focus-visible]:outline-offset-2',
                errors.phone
                  ? 'border-[#DC2626] bg-[#FEF2F2]/40'
                  : 'border-[#CBD5E1] hover:border-slate-400',
              ].join(' ')}
            >
              <span
                className="flex h-full shrink-0 items-center border-r border-[#E2E8F0] bg-[#F8FAFC] px-3 text-[15px] font-semibold text-[#334155]"
                aria-hidden="true"
              >
                +91
              </span>
              <input
                id="customer-phone"
                name="phone"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                autoComplete="tel-national"
                value={phone}
                onChange={(event) => handlePhoneChange(event.target.value)}
                placeholder="9876543210"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'customer-phone-error' : undefined}
                className="h-full w-full min-w-0 bg-transparent px-3.5 text-[16px] text-[#0F172A] placeholder:text-[#94A3B8] focus-visible:outline-none"
              />
            </div>
            {errors.phone && (
              <p
                id="customer-phone-error"
                role="alert"
                className="mt-1.5 text-[12px] font-medium text-[#DC2626]"
              >
                {errors.phone}
              </p>
            )}
          </div>

          <p className="flex items-start gap-2 rounded-lg bg-[#F8FAFC] px-3 py-2.5 text-[12px] leading-relaxed text-[#475569]">
            <ShieldCheck
              className="mt-0.5 h-4 w-4 shrink-0 text-[#1E3A8A]"
              aria-hidden="true"
            />
            <span>
              We call 15 mins before arrival. Pay {formatInr(visitFee)} visit fee after inspection.
            </span>
          </p>
        </div>

        <button
          type="submit"
          disabled={buttonDisabled}
          className={[
            'mt-4 flex min-h-[54px] w-full items-center justify-center gap-2 rounded-[12px] px-4 text-[16px] font-bold transition-colors',
            buttonDisabled
              ? 'cursor-not-allowed bg-[#CBD5E1] text-[#475569]'
              : 'cursor-pointer bg-[#EA580C] text-white hover:bg-[#C2410C]',
          ].join(' ')}
        >
          {isSubmitting && (
            <Loader2 className="h-4.5 w-4.5 motion-safe:animate-spin" aria-hidden="true" />
          )}
          <span>{buttonLabel}</span>
        </button>

        {selectedService && (
          <p className="mt-2.5 text-center text-[12px] font-medium text-[#64748B]">
            {selectedService.name} ({formatInr(selectedService.price)}) + {formatInr(visitFee)} visit fee
          </p>
        )}
      </form>
    </section>
  )
}
