import { forwardRef } from 'react'
import { AlertTriangle } from 'lucide-react'

interface SlotTakenBannerProps {
  timeLabel: string
}

export const SlotTakenBanner = forwardRef<HTMLDivElement, SlotTakenBannerProps>(
  function SlotTakenBanner({ timeLabel }, ref) {
    return (
      <div
        ref={ref}
        role="alert"
        tabIndex={-1}
        className="scroll-mt-4 flex items-start gap-2.5 rounded-xl border border-[#F59E0B] bg-[#FFFBEB] px-3.5 py-3 text-[13px] leading-snug text-[#92400E]"
      >
        <AlertTriangle
          className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]"
          aria-hidden="true"
        />
        <p className="font-medium">
          {timeLabel} was just booked by someone else. Your name and phone are
          saved—pick another slot below.
        </p>
      </div>
    )
  },
)
