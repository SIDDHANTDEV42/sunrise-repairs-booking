import { formatDateLabel, formatDayTabParts } from '../lib/formatters'
import type { TimeSlot } from '../types/booking'

interface DayTabsProps {
  slots: TimeSlot[]
  selectedDate: string
  onSelectDate: (date: string) => void
}

export function DayTabs({ slots, selectedDate, onSelectDate }: DayTabsProps) {
  const uniqueDates = Array.from(new Set(slots.map((slot) => slot.date))).sort()

  const freeCountByDate = new Map<string, number>()
  for (const slot of slots) {
    const current = freeCountByDate.get(slot.date) ?? 0
    freeCountByDate.set(slot.date, current + (slot.free ? 1 : 0))
  }

  return (
    <div
      role="group"
      aria-label="Choose a day"
      className="grid grid-cols-4 gap-2"
    >
      {uniqueDates.map((date) => {
        const isActive = date === selectedDate
        const freeCount = freeCountByDate.get(date) ?? 0
        const isFull = freeCount === 0
        const { weekday, date: shortDate } = formatDayTabParts(date)
        const fullLabel = formatDateLabel(date)
        const ariaLabel = isFull
          ? `${fullLabel} — Full, no open slots`
          : `${fullLabel} — ${freeCount} open ${freeCount === 1 ? 'slot' : 'slots'}`

        return (
          <button
            key={date}
            type="button"
            aria-pressed={isActive}
            aria-label={ariaLabel}
            onClick={() => onSelectDate(date)}
            className={[
              'flex min-h-[60px] w-full flex-col items-center justify-center rounded-xl px-1.5 py-2 text-center transition-colors cursor-pointer',
              isActive
                ? 'border border-[#1E3A8A] bg-[#1E3A8A] text-white'
                : 'border border-[#CBD5E1] bg-white text-[#0F172A] hover:border-[#2563EB] hover:bg-[#EFF6FF]/60',
            ].join(' ')}
          >
            <span
              className={[
                'text-[11px] leading-tight font-medium',
                isActive ? 'text-blue-100' : 'text-[#475569]',
              ].join(' ')}
            >
              {weekday}
            </span>
            <span
              className={[
                'mt-0.5 text-[13px] leading-tight whitespace-nowrap',
                isActive ? 'font-bold text-white' : 'font-semibold text-[#0F172A]',
              ].join(' ')}
            >
              {shortDate}
            </span>
            {isFull && (
              <span
                className={[
                  'mt-0.5 text-[10px] leading-none font-medium',
                  isActive ? 'text-blue-200' : 'text-[#64748B]',
                ].join(' ')}
              >
                Full
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
