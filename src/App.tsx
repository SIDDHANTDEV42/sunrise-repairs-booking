import { useCallback, useEffect, useState } from 'react'
import { Header } from './components/Header'
import { ServicePicker } from './components/ServicePicker'
import { fetchSlots } from './lib/slotsApi'
import type { SlotsResponse } from './types/booking'

function App() {
  const [data, setData] = useState<SlotsResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null)

  const loadData = useCallback(async (isActive: () => boolean = () => true) => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetchSlots()
      if (!isActive()) return

      setData(response)
      setSelectedServiceId((current) => current ?? response.services[0]?.id ?? null)
    } catch (err) {
      if (!isActive()) return

      setError(
        err instanceof Error
          ? err.message
          : 'Could not load services and time slots. Please try again.',
      )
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

  return (
    <div className="min-h-screen w-full bg-[#F8FAFC]">
      <div className="mx-auto min-h-screen w-full max-w-[420px] bg-[#F8FAFC]">
        <Header visitFee={data?.visitFee} />
        <main className="space-y-6 px-4 py-5">
          {loading && (
            <p className="text-sm text-[#475569]" role="status">
              Loading services and time slots…
            </p>
          )}

          {!loading && error && (
            <div
              role="alert"
              className="rounded-xl border border-[#DC2626]/25 bg-[#FEF2F2] p-4"
            >
              <p className="text-sm font-medium text-[#DC2626]">{error}</p>
              <button
                type="button"
                onClick={() => void loadData()}
                className="mt-3 min-h-[48px] w-full rounded-lg bg-[#DC2626] px-4 text-sm font-semibold text-white cursor-pointer"
              >
                Try Again
              </button>
            </div>
          )}

          {!loading && !error && data && (
            <ServicePicker
              services={data.services}
              selectedServiceId={selectedServiceId}
              onSelect={setSelectedServiceId}
            />
          )}
        </main>
      </div>
    </div>
  )
}

export default App
