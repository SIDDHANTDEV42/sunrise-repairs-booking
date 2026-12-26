import rawSlotsData from '../data/slots.json'
import type { SlotsResponse } from '../types/booking'

export const SLOT_TAKEN_CODE = 'SLOT_TAKEN' as const

const LOAD_COUNT_KEY = 'sr_load_count'
const CONFIRM_COUNT_KEY = 'sr_confirm_count'
const memoryCounters = new Map<string, number>()

export class SlotTakenError extends Error {
  readonly code = SLOT_TAKEN_CODE
  readonly slotId: string

  constructor(slotId: string) {
    super(SLOT_TAKEN_CODE)
    this.name = 'SlotTakenError'
    this.slotId = slotId
  }
}

export function isSlotTakenError(error: unknown): error is SlotTakenError {
  if (!(error instanceof Error)) return false
  return (
    error.message === SLOT_TAKEN_CODE ||
    ('code' in error && (error as { code?: unknown }).code === SLOT_TAKEN_CODE)
  )
}

function nextSessionCount(key: string): number {
  try {
    const raw = window.sessionStorage.getItem(key)
    const parsed = raw ? Number.parseInt(raw, 10) : 0
    const next = (Number.isFinite(parsed) && parsed > 0 ? parsed : 0) + 1
    window.sessionStorage.setItem(key, String(next))
    return next
  } catch {
    const next = (memoryCounters.get(key) ?? 0) + 1
    memoryCounters.set(key, next)
    return next
  }
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms)
  })
}

function cloneSlotsResponse(data: SlotsResponse): SlotsResponse {
  return {
    ...data,
    services: data.services.map((service) => ({ ...service })),
    slots: data.slots.map((slot) => ({ ...slot })),
  }
}

function generateBookingId(): string {
  const number = 1000 + Math.floor(Math.random() * 9000)
  return `#SR-${number}`
}

/**
 * Loads service and time-slot data from the local JSON fixture.
 * Simulates a 1000ms round trip and fails deterministically every 4th load
 * (counts 4, 8, 12, ...).
 */
export async function fetchSlots(): Promise<SlotsResponse> {
  const count = nextSessionCount(LOAD_COUNT_KEY)
  await delay(1000)

  if (count % 4 === 0) {
    throw new Error("Couldn't load available slots")
  }

  return cloneSlotsResponse(rawSlotsData as SlotsResponse)
}

/**
 * Confirms a customer booking for the given slot ID.
 * Simulates a 600ms server check and throws SLOT_TAKEN on the 1st attempt
 * and every 4th attempt after that (counts 1, 5, 9, ...).
 */
export async function confirmSlotBooking(slotId: string): Promise<string> {
  const count = nextSessionCount(CONFIRM_COUNT_KEY)
  await delay(600)

  if (count % 4 === 1) {
    throw new SlotTakenError(slotId)
  }

  return generateBookingId()
}
