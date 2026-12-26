export interface Service {
  id: string
  name: string
  price: number
}

export interface TimeSlot {
  id: string
  date: string
  time: string
  free: boolean
}

export interface SlotsResponse {
  shop: string
  visitFee: number
  currency: string
  services: Service[]
  slots: TimeSlot[]
}

export interface BookingDetails {
  bookingId: string
  service: Service
  slot: TimeSlot
  customerName: string
  customerPhone: string
  visitFee: number
  currency: string
  estimatedTotal: number
}

export interface DemoOverrides {
  forceLoadError: boolean
  forceSlotTaken: boolean
}
