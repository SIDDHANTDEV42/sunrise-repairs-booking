import { Check } from 'lucide-react'
import { formatDateLabel, formatTime12Hour } from '../lib/formatters'
import type { TimeSlot } from '../types/booking'

interface SlotGridProps {
  date: string
  slots: TimeSlot[]
  selectedSlotId: string | null
  onSelectSlot: (slotId: string) => void
}

export function SlotGrid({
  date,
  slots,
  selectedSlotId,
  onSelectSlot,
}: SlotGridProps) {
  const openCount = slots.filter((slot) => slot.free).length
  const dateLabel = formatDateLabel(date)
  const helperText =
    openCount === 0
      ? `No open slots for ${dateLabel}`
      : `${openCount} open ${openCount === 1 ? 'slot' : 'slots'} for ${dateLabel}`

  return (
    <div className="mt-3">
      <p className="mb-2.5 text-[13px] font-medium text-[#475569]">
        {helperText}
      </p>

      <div
        role="group"
        aria-label={`Time slots for ${dateLabel}`}
        className="grid grid-cols-2 gap-[10px]"
      >
        {slots.map((slot) => {
          const isBooked = !slot.free
          const isSelected = slot.free && slot.id === selectedSlotId
          const timeLabel = formatTime12Hour(slot.time)

          if (isBooked) {
            return (
              <button
                key={slot.id}
                type="button"
                disabled
                data-slot-id={slot.id}
                aria-label={`${timeLabel} — Booked`}
                className="flex min-h-[48px] w-full flex-col items-center justify-center rounded-[8px] border border-[#E2E8F0] bg-[#F1F5F9] px-3 py-1.5 text-center cursor-not-allowed"
              >
                <span className="text-[14px] leading-tight font-medium text-[#94A3B8] line-through">
                  {timeLabel}
                </span>
                <span className="mt-0.5 text-[11px] leading-none font-medium text-[#64748B]">
                  Booked
                </span>
              </button>
            )
          }

          return (
            <button
              key={slot.id}
              type="button"
              data-slot-id={slot.id}
              aria-pressed={isSelected}
              onClick={() => onSelectSlot(slot.id)}
              className={[
                'flex min-h-[48px] w-full items-center justify-center gap-1.5 rounded-[8px] px-3 py-2 text-[14px] whitespace-nowrap transition-colors cursor-pointer',
                isSelected
                  ? 'border border-[#2563EB] bg-[#2563EB] font-bold text-white'
                  : 'border border-[#CBD5E1] bg-white font-semibold text-[#0F172A] hover:border-[#2563EB] hover:bg-[#EFF6FF]/60',
              ].join(' ')}
            >
              {isSelected && (
                <Check className="h-4 w-4 shrink-0 stroke-[2.75]" aria-hidden="true" />
              )}
              <span>{timeLabel}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
