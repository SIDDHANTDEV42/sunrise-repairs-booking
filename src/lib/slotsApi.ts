import rawSlotsData from '../data/slots.json'
import type { SlotsResponse } from '../types/booking'

export const SLOT_TAKEN_CODE = 'SLOT_TAKEN' as const

export class SlotTakenError extends Error {
  readonly code = SLOT_TAKEN_CODE
  readonly slotId: string

  constructor(slotId: string) {
    super('That slot was just booked by another customer. Please pick another time.')
    this.name = 'SlotTakenError'
    this.slotId = slotId
  }
}

export function isSlotTakenError(error: unknown): error is SlotTakenError {
  return (
    error instanceof Error &&
    'code' in error &&
    (error as { code?: unknown }).code === SLOT_TAKEN_CODE
  )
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

export interface FetchSlotsOptions {
  forceFail?: boolean
}

export interface ConfirmSlotOptions {
  forceTaken?: boolean
}

/**
 * Loads service and time-slot data from the local JSON fixture.
 * Simulates a 1000ms network round trip and a ~25% failure rate.
 */
export async function fetchSlots(options?: FetchSlotsOptions): Promise<SlotsResponse> {
  await delay(1000)

  if (options?.forceFail || Math.random() < 0.25) {
    throw new Error('Could not load available time slots. Please check your connection and try again.')
  }

  return cloneSlotsResponse(rawSlotsData as SlotsResponse)
}

/**
 * Confirms a customer booking for the given slot ID.
 * Simulates a 600ms server check and a ~25% race-condition conflict rate.
 */
export async function confirmSlotBooking(
  slotId: string,
  options?: ConfirmSlotOptions,
): Promise<string> {
  await delay(600)

  if (options?.forceTaken || Math.random() < 0.25) {
    throw new SlotTakenError(slotId)
  }

  return generateBookingId()
}
