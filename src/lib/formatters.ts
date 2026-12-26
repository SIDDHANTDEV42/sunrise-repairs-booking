const SHORT_WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const
const SHORT_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const

function parseIsoDate(isoDate: string): { weekday: string; day: number; month: string } {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim())
  if (!match) {
    throw new Error(`Invalid ISO date format: "${isoDate}". Expected YYYY-MM-DD.`)
  }

  const year = Number(match[1])
  const monthIndex = Number(match[2]) - 1
  const day = Number(match[3])
  const utcDate = new Date(Date.UTC(year, monthIndex, day))

  if (
    utcDate.getUTCFullYear() !== year ||
    utcDate.getUTCMonth() !== monthIndex ||
    utcDate.getUTCDate() !== day
  ) {
    throw new Error(`Invalid calendar date: "${isoDate}".`)
  }

  return {
    weekday: SHORT_WEEKDAYS[utcDate.getUTCDay()],
    day,
    month: SHORT_MONTHS[monthIndex],
  }
}

/** Formats "2027-01-04" -> "Mon, 4 Jan" */
export function formatDateLabel(isoDate: string): string {
  const { weekday, day, month } = parseIsoDate(isoDate)
  return `${weekday}, ${day} ${month}`
}

/** Formats "2027-01-04" -> "Mon 4" for compact tab labels */
export function formatDayTabLabel(isoDate: string): string {
  const { weekday, day } = parseIsoDate(isoDate)
  return `${weekday} ${day}`
}

/** Formats "2027-01-04" -> { weekday: "Mon", date: "4 Jan" } for stacked day tabs */
export function formatDayTabParts(isoDate: string): { weekday: string; date: string } {
  const { weekday, day, month } = parseIsoDate(isoDate)
  return { weekday, date: `${day} ${month}` }
}

/** Formats "13:00" -> "1:00 PM", "09:00" -> "9:00 AM" */
export function formatTime12Hour(time24: string): string {
  const match = /^(\d{1,2}):(\d{2})$/.exec(time24.trim())
  if (!match) {
    throw new Error(`Invalid 24-hour time format: "${time24}". Expected HH:MM.`)
  }

  const hours = Number(match[1])
  const minutes = Number(match[2])

  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
    throw new Error(`Time out of range: "${time24}".`)
  }

  const period = hours >= 12 ? 'PM' : 'AM'
  const hour12 = hours % 12 === 0 ? 12 : hours % 12
  const paddedMinutes = String(minutes).padStart(2, '0')

  return `${hour12}:${paddedMinutes} ${period}`
}

/** Formats numeric amount in Indian Rupees (e.g., 499 -> "₹499") */
export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}
