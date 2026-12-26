import { AlertCircle, RefreshCw } from 'lucide-react'

interface SlotsErrorCardProps {
  onRetry: () => void
}

export function SlotsErrorCard({ onRetry }: SlotsErrorCardProps) {
  return (
    <div
      role="alert"
      className="rounded-xl border border-[#FCA5A5] bg-[#FEF2F2] p-5 text-center"
    >
      <div
        className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#DC2626] ring-1 ring-[#FCA5A5]"
        aria-hidden="true"
      >
        <AlertCircle className="h-5 w-5" />
      </div>

      <h3 className="text-[15px] font-bold text-[#991B1B]">
        Couldn&apos;t load available slots
      </h3>
      <p className="mt-1 text-[13px] leading-relaxed text-[#B91C1C]">
        Please check your connection and try again.
      </p>

      <button
        type="button"
        onClick={onRetry}
        className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#DC2626] px-4 text-[14px] font-semibold text-white transition-colors hover:bg-[#B91C1C] cursor-pointer"
      >
        <RefreshCw className="h-4 w-4" aria-hidden="true" />
        <span>Try Again</span>
      </button>
    </div>
  )
}
