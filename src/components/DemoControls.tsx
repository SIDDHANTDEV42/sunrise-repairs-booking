import { useState } from 'react'
import { ChevronDown, RefreshCw, SlidersHorizontal } from 'lucide-react'
import type { DemoOverrides } from '../types/booking'

interface DemoControlsProps {
  overrides: DemoOverrides
  onChangeOverrides: (next: DemoOverrides) => void
  onReloadSlots: () => void
  isLoading: boolean
}

export function DemoControls({
  overrides,
  onChangeOverrides,
  onReloadSlots,
  isLoading,
}: DemoControlsProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <footer className="mt-6 border-t border-[#E2E8F0] px-4 pt-3 pb-8">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="demo-controls-panel"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex min-h-[44px] w-full items-center justify-between rounded-lg px-2 text-[12px] font-medium text-[#64748B] transition-colors hover:bg-slate-100 hover:text-[#334155] cursor-pointer"
      >
        <span className="inline-flex items-center gap-1.5">
          <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Test edge states (Demo)</span>
        </span>
        <ChevronDown
          className={[
            'h-4 w-4 transition-transform',
            isOpen ? 'rotate-180' : '',
          ].join(' ')}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div
          id="demo-controls-panel"
          className="mt-2 space-y-2 rounded-xl border border-[#E2E8F0] bg-white p-3"
        >
          <label className="flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-lg px-2 text-[13px] text-[#334155] hover:bg-[#F8FAFC]">
            <input
              type="checkbox"
              checked={overrides.forceLoadError}
              onChange={(event) =>
                onChangeOverrides({
                  ...overrides,
                  forceLoadError: event.target.checked,
                })
              }
              className="h-4 w-4 shrink-0 rounded border-[#CBD5E1] accent-[#1E3A8A]"
            />
            <span>Force next slot load to fail</span>
          </label>

          <button
            type="button"
            disabled={isLoading}
            onClick={onReloadSlots}
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3 text-[13px] font-semibold text-[#334155] transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
          >
            <RefreshCw
              className={[
                'h-3.5 w-3.5',
                isLoading ? 'motion-safe:animate-spin' : '',
              ].join(' ')}
              aria-hidden="true"
            />
            <span>{isLoading ? 'Reloading slots...' : 'Reload slots'}</span>
          </button>

          <label className="flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-lg px-2 text-[13px] text-[#334155] hover:bg-[#F8FAFC]">
            <input
              type="checkbox"
              checked={overrides.forceSlotTaken}
              onChange={(event) =>
                onChangeOverrides({
                  ...overrides,
                  forceSlotTaken: event.target.checked,
                })
              }
              className="h-4 w-4 shrink-0 rounded border-[#CBD5E1] accent-[#1E3A8A]"
            />
            <span>Force next confirm to fail (slot taken)</span>
          </label>

          <p className="px-2 pt-0.5 text-[11px] leading-snug text-[#64748B]">
            Toggles fire once and reset automatically. Normal API calls also fail ~25% of the time.
          </p>
        </div>
      )}
    </footer>
  )
}
