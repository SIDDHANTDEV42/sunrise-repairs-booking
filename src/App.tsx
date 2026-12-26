import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { BookingConfirmation } from './components/BookingConfirmation'
import { BookingForm } from './components/BookingForm'
import { DayTabs } from './components/DayTabs'
import { DemoControls } from './components/DemoControls'
import { EmptyDayCard } from './components/EmptyDayCard'
import { Header } from './components/Header'
import { ServicePicker } from './components/ServicePicker'
import { SlotGrid } from './components/SlotGrid'
import { SlotTakenBanner } from './components/SlotTakenBanner'
import { SlotsErrorCard } from './components/SlotsErrorCard'
import { SlotsSkeleton } from './components/SlotsSkeleton'
import { formatTime12Hour } from './lib/formatters'
import { confirmSlotBooking, fetchSlots, isSlotTakenError } from './lib/slotsApi'
import type { BookingDetails, DemoOverrides, SlotsResponse } from './types/booking'

function App() {
  const [data, setData] = useState<SlotsResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null)
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null)

  // Golden Rule: customer details live at the top level and are never cleared on errors/retries/conflicts.
  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [takenSlotTime, setTakenSlotTime] = useState<string | null>(null)
  const [booking, setBooking] = useState<BookingDetails | null>(null)
  const [demoOverrides, setDemoOverrides] = useState<DemoOverrides>({
    forceLoadError: false,
    forceSlotTaken: false,
  })

  const slotTakenBannerRef = useRef<HTMLDivElement>(null)
  const demoOverridesRef = useRef<DemoOverrides>(demoOverrides)
  demoOverridesRef.current = demoOverrides

  const loadData = useCallback(async (isActive: () => boolean = () => true) => {
    const forceFail = demoOverridesRef.current.forceLoadError
    if (forceFail) {
      setDemoOverrides((prev) => ({ ...prev, forceLoadError: false }))
    }

    setLoading(true)
    setError(false)
    setTakenSlotTime(null)

    try {
      const response = await fetchSlots({ forceFail })
      if (!isActive()) return

      setData(response)
      setSelectedServiceId((current) => current ?? response.services[0]?.id ?? null)

      const firstDate = Array.from(new Set(response.slots.map((s) => s.date))).sort()[0] ?? null
      setSelectedDate((current) => current ?? firstDate)
    } catch {
      if (!isActive()) return
      setError(true)
    } finally {
      if (isActive()) {
        setLoading(false)
      }
    }
  }, [])

  useEffect(() => {
    let active = true
    void loadData(() => active)
    return () => {
      active = false
    }
  }, [loadData])

  useEffect(() => {
    if (!takenSlotTime || !slotTakenBannerRef.current) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    slotTakenBannerRef.current.focus({ preventScroll: true })
    slotTakenBannerRef.current.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'center',
    })
  }, [takenSlotTime])

  const uniqueDates = useMemo(() => {
    if (!data) return []
    return Array.from(new Set(data.slots.map((slot) => slot.date))).sort()
  }, [data])

  const slotsForSelectedDate = useMemo(() => {
    if (!data || !selectedDate) return []
    return data.slots.filter((slot) => slot.date === selectedDate)
  }, [data, selectedDate])

  const selectedService = useMemo(() => {
    if (!data || !selectedServiceId) return null
    return data.services.find((service) => service.id === selectedServiceId) ?? null
  }, [data, selectedServiceId])

  const selectedSlot = useMemo(() => {
    if (!data || !selectedSlotId) return null
    return data.slots.find((slot) => slot.id === selectedSlotId && slot.free) ?? null
  }, [data, selectedSlotId])

  const hasOpenSlotsOnSelectedDate = useMemo(
    () => slotsForSelectedDate.some((slot) => slot.free),
    [slotsForSelectedDate],
  )

  const nextAvailable = useMemo(() => {
    if (!data || !selectedDate || uniqueDates.length === 0) {
      return { date: null, count: 0 }
    }

    const currentIndex = uniqueDates.indexOf(selectedDate)
    const orderedCandidates = [
      ...uniqueDates.slice(currentIndex + 1),
      ...uniqueDates.slice(0, currentIndex),
    ]

    for (const candidate of orderedCandidates) {
      const count = data.slots.filter((slot) => slot.date === candidate && slot.free).length
      if (count > 0) {
        return { date: candidate, count }
      }
    }

    return { date: null, count: 0 }
  }, [data, selectedDate, uniqueDates])

  const handleSelectDate = (date: string) => {
    setSelectedDate(date)
    setTakenSlotTime(null)
    if (selectedSlotId && !data?.slots.some((s) => s.id === selectedSlotId && s.date === date)) {
      setSelectedSlotId(null)
    }
  }

  const handleSelectSlot = (slotId: string) => {
    setSelectedSlotId(slotId)
    setTakenSlotTime(null)
  }

  const handleReloadSlots = () => {
    setBooking(null)
    setSelectedSlotId(null)
    void loadData()
  }

  const handleBookAnother = () => {
    setBooking(null)
    setSelectedSlotId(null)
    setTakenSlotTime(null)
  }

  const handleSubmitBooking = async (cleaned: { name: string; phone: string }) => {
    if (!data || !selectedService || !selectedSlot) return

    const forceTaken = demoOverridesRef.current.forceSlotTaken
    if (forceTaken) {
      setDemoOverrides((prev) => ({ ...prev, forceSlotTaken: false }))
    }

    setIsSubmitting(true)
    setTakenSlotTime(null)

    try {
      const bookingId = await confirmSlotBooking(selectedSlot.id, { forceTaken })
      setData((prev) =>
        prev
          ? {
              ...prev,
              slots: prev.slots.map((slot) =>
                slot.id === selectedSlot.id ? { ...slot, free: false } : slot,
              ),
            }
          : prev,
      )
      setSelectedSlotId(null)
      setBooking({
        bookingId,
        service: selectedService,
        slot: selectedSlot,
        customerName: cleaned.name,
        customerPhone: cleaned.phone,
        visitFee: data.visitFee,
        currency: data.currency,
        estimatedTotal: selectedService.price + data.visitFee,
      })
    } catch (err) {
      if (isSlotTakenError(err)) {
        setData((prev) =>
          prev
            ? {
                ...prev,
                slots: prev.slots.map((slot) =>
                  slot.id === selectedSlot.id ? { ...slot, free: false } : slot,
                ),
              }
            : prev,
        )
        setSelectedSlotId(null)
        setTakenSlotTime(formatTime12Hour(selectedSlot.time))
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  const visitFee = data?.visitFee ?? 199

  return (
    <div className="min-h-screen w-full bg-[#F8FAFC]">
      <div className="mx-auto flex min-h-screen w-full max-w-[420px] flex-col bg-[#F8FAFC]">
        <Header visitFee={visitFee} />
        <main className="flex-1 space-y-6 px-4 py-5">
          {booking ? (
            <BookingConfirmation booking={booking} onBookAnother={handleBookAnother} />
          ) : (
            <>
              {!loading && !error && data && (
                <ServicePicker
                  services={data.services}
                  selectedServiceId={selectedServiceId}
                  onSelect={setSelectedServiceId}
                />
              )}

              <section aria-labelledby="slot-picker-heading">
                <div className="mb-3 flex items-center gap-2.5">
                  <span
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1E3A8A] text-[12px] font-bold text-white"
                    aria-hidden="true"
                  >
                    2
                  </span>
                  <h2
                    id="slot-picker-heading"
                    className="text-[16px] font-bold tracking-tight text-[#0F172A]"
                  >
                    Pick a day &amp; time
                  </h2>
                </div>

                {loading && <SlotsSkeleton />}

                {!loading && error && <SlotsErrorCard onRetry={() => void loadData()} />}

                {!loading && !error && data && selectedDate && (
                  <>
                    <DayTabs
                      slots={data.slots}
                      selectedDate={selectedDate}
                      onSelectDate={handleSelectDate}
                    />

                    {takenSlotTime && (
                      <div className="mt-3">
                        <SlotTakenBanner
                          ref={slotTakenBannerRef}
                          timeLabel={takenSlotTime}
                        />
                      </div>
                    )}

                    {hasOpenSlotsOnSelectedDate ? (
                      <SlotGrid
                        date={selectedDate}
                        slots={slotsForSelectedDate}
                        selectedSlotId={selectedSlotId}
                        onSelectSlot={handleSelectSlot}
                      />
                    ) : (
                      <EmptyDayCard
                        date={selectedDate}
                        nextAvailableDate={nextAvailable.date}
                        nextAvailableCount={nextAvailable.count}
                        onSelectDate={handleSelectDate}
                      />
                    )}
                  </>
                )}
              </section>

              <BookingForm
                name={customerName}
                phone={customerPhone}
                onNameChange={setCustomerName}
                onPhoneChange={setCustomerPhone}
                selectedService={selectedService}
                selectedSlot={selectedSlot}
                visitFee={visitFee}
                isSubmitting={isSubmitting}
                disabled={loading || error || !data}
                onSubmit={(cleaned) => void handleSubmitBooking(cleaned)}
              />
            </>
          )}
        </main>

        <DemoControls
          overrides={demoOverrides}
          onChangeOverrides={setDemoOverrides}
          onReloadSlots={handleReloadSlots}
          isLoading={loading}
        />
      </div>
    </div>
  )
}

export default App
