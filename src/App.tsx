import { useCallback, useEffect, useMemo, useState } from 'react'
import { DayTabs } from './components/DayTabs'
import { EmptyDayCard } from './components/EmptyDayCard'
import { Header } from './components/Header'
import { ServicePicker } from './components/ServicePicker'
import { SlotGrid } from './components/SlotGrid'
import { SlotsErrorCard } from './components/SlotsErrorCard'
import { SlotsSkeleton } from './components/SlotsSkeleton'
import { fetchSlots } from './lib/slotsApi'
import type { SlotsResponse } from './types/booking'

function App() {
  const [data, setData] = useState<SlotsResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null)
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null)

  const loadData = useCallback(async (isActive: () => boolean = () => true) => {
    setLoading(true)
    setError(false)

    try {
      const response = await fetchSlots()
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

  const uniqueDates = useMemo(() => {
    if (!data) return []
    return Array.from(new Set(data.slots.map((slot) => slot.date))).sort()
  }, [data])

  const slotsForSelectedDate = useMemo(() => {
    if (!data || !selectedDate) return []
    return data.slots.filter((slot) => slot.date === selectedDate)
  }, [data, selectedDate])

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
    if (selectedSlotId && !data?.slots.some((s) => s.id === selectedSlotId && s.date === date)) {
      setSelectedSlotId(null)
    }
  }

  return (
    <div className="min-h-screen w-full bg-[#F8FAFC]">
      <div className="mx-auto min-h-screen w-full max-w-[420px] bg-[#F8FAFC]">
        <Header visitFee={data?.visitFee} />
        <main className="space-y-6 px-4 py-5">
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

                {hasOpenSlotsOnSelectedDate ? (
                  <SlotGrid
                    date={selectedDate}
                    slots={slotsForSelectedDate}
                    selectedSlotId={selectedSlotId}
                    onSelectSlot={setSelectedSlotId}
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
        </main>
      </div>
    </div>
  )
}

export default App
