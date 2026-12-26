import { useEffect, useRef } from 'react'
import { Check } from 'lucide-react'
import { formatDateLabel, formatInr, formatTime12Hour } from '../lib/formatters'
import type { BookingDetails } from '../types/booking'

interface BookingConfirmationProps {
  booking: BookingDetails
  onBookAnother: () => void
}

function formatIndianPhone(digits: string): string {
  const cleaned = digits.replace(/\D/g, '')
  if (cleaned.length === 10) {
    return `+91 ${cleaned.slice(0, 5)} ${cleaned.slice(5)}`
  }
  return `+91 ${cleaned}`
}

export function BookingConfirmation({
  booking,
  onBookAnother,
}: BookingConfirmationProps) {
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    cardRef.current?.focus({ preventScroll: true })
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    cardRef.current?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }, [])

  const rows = [
    {
      label: 'Service',
      value: `${booking.service.name} (${formatInr(booking.service.price)})`,
    },
    {
      label: 'Visit Fee',
      value: formatInr(booking.visitFee),
    },
    {
      label: 'Date & Time',
      value: `${formatDateLabel(booking.slot.date)} • ${formatTime12Hour(booking.slot.time)}`,
    },
    {
      label: 'Name',
      value: booking.customerName,
    },
    {
      label: 'Phone',
      value: formatIndianPhone(booking.customerPhone),
    },
    {
      label: 'Booking ID',
      value: booking.bookingId,
      accent: true,
    },
  ]

  return (
    <section
      ref={cardRef}
      tabIndex={-1}
      aria-labelledby="confirmation-heading"
      aria-live="polite"
      className="scroll-mt-4 rounded-2xl border border-[#E2E8F0] bg-white p-6"
    >
      <div className="text-center">
        <div
          className="mx-auto mb-3.5 flex h-14 w-14 items-center justify-center rounded-full bg-[#DCFCE7]"
          aria-hidden="true"
        >
          <Check className="h-7 w-7 stroke-[2.75] text-[#15803D]" />
        </div>

        <h2
          id="confirmation-heading"
          className="text-[20px] font-bold tracking-tight text-[#0F172A]"
        >
          Booking Confirmed
        </h2>
        <p className="mt-1 text-[13px] leading-relaxed text-[#475569]">
          Our technician will call 15 mins before arrival.
        </p>
      </div>

      <dl className="mt-5 divide-y divide-[#E2E8F0] rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-start justify-between gap-3 py-3 text-[13px]"
          >
            <dt className="shrink-0 font-medium text-[#64748B]">{row.label}</dt>
            <dd
              className={[
                'min-w-0 break-words text-right font-semibold',
                row.accent ? 'tabular-nums text-[#1E3A8A]' : 'text-[#0F172A]',
              ].join(' ')}
            >
              {row.value}
            </dd>
          </div>
        ))}
      </dl>

      <p className="mt-4 text-center text-[12px] text-[#475569]">
        Pay {formatInr(booking.visitFee)} visit fee after inspection.
      </p>

      <button
        type="button"
        onClick={onBookAnother}
        className="mt-5 flex min-h-[48px] w-full items-center justify-center rounded-xl border border-[#2563EB] bg-white px-4 text-[14px] font-semibold text-[#1E3A8A] transition-colors hover:bg-[#EFF6FF] cursor-pointer"
      >
        Book Another Repair
      </button>
    </section>
  )
}
