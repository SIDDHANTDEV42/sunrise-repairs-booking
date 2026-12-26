import { Sun } from 'lucide-react'
import { formatInr } from '../lib/formatters'

interface HeaderProps {
  visitFee?: number
}

export function Header({ visitFee = 199 }: HeaderProps) {
  return (
    <header className="w-full border-b border-[#E2E8F0] bg-white">
      <div className="mx-auto flex max-w-[420px] items-center justify-between gap-2.5 px-4 py-3.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFF7ED]"
            aria-hidden="true"
          >
            <Sun className="h-5 w-5 text-[#EA580C]" />
          </div>
          <div className="min-w-0">
            <h1 className="text-[18px] leading-tight font-bold tracking-tight text-[#1E3A8A]">
              Sunrise Repairs
            </h1>
            <p className="text-[12px] leading-snug text-[#475569]">
              Home Appliance Service • Pune
            </p>
          </div>
        </div>

        <span className="shrink-0 whitespace-nowrap rounded-full bg-[#EFF6FF] px-2.5 py-1 text-[12px] font-semibold text-[#1E3A8A]">
          Visit fee {formatInr(visitFee)}
        </span>
      </div>
    </header>
  )
}
