import { CalendarX } from 'lucide-react'
import { formatDateLabel } from '../lib/formatters'

interface EmptyDayCardProps {
  date: string
  nextAvailableDate: string | null
  nextAvailableCount: number
  onSelectDate: (date: string) => void
}

export function EmptyDayCard({
  date,
  nextAvailableDate,
  nextAvailableCount,
  onSelectDate,
}: EmptyDayCardProps) {
  const dateLabel = formatDateLabel(date)
  const nextDateLabel = nextAvailableDate ? formatDateLabel(nextAvailableDate) : null

  return (
    <div className="mt-3 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-5 text-center">
      <div
        className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#475569] ring-1 ring-[#CBD5E1]"
        aria-hidden="true"
      >
        <CalendarX className="h-5 w-5" />
      </div>

      <h3 className="text-[15px] font-semibold text-[#0F172A]">
        No open slots for {dateLabel}
      </h3>
      <p className="mt-1 text-[13px] leading-relaxed text-[#475569]">
        All technician visits are booked on this day.{' '}
        {nextDateLabel
          ? 'Switch to another day to pick an available time.'
          : 'All listed days are currently full.'}
      </p>

      {nextAvailableDate && nextDateLabel && (
        <button
          type="button"
          onClick={() => onSelectDate(nextAvailableDate)}
          className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center rounded-lg border border-[#2563EB] bg-white px-4 text-[14px] font-semibold text-[#1E3A8A] transition-colors hover:bg-[#EFF6FF] cursor-pointer"
        >
          Go to {nextDateLabel} ({nextAvailableCount}{' '}
          {nextAvailableCount === 1 ? 'slot' : 'slots'} open)
        </button>
      )}
    </div>
  )
}
