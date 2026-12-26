import { AirVent, Check, Flame, Refrigerator, WashingMachine, Wrench } from 'lucide-react'
import { formatInr } from '../lib/formatters'
import type { Service } from '../types/booking'

interface ServicePickerProps {
  services: Service[]
  selectedServiceId: string | null
  onSelect: (serviceId: string) => void
}

function ServiceIcon({ serviceId, className }: { serviceId: string; className?: string }) {
  switch (serviceId) {
    case 'ac':
      return <AirVent className={className} aria-hidden="true" />
    case 'fridge':
      return <Refrigerator className={className} aria-hidden="true" />
    case 'wm':
      return <WashingMachine className={className} aria-hidden="true" />
    case 'geyser':
      return <Flame className={className} aria-hidden="true" />
    default:
      return <Wrench className={className} aria-hidden="true" />
  }
}

export function ServicePicker({
  services,
  selectedServiceId,
  onSelect,
}: ServicePickerProps) {
  return (
    <section aria-labelledby="service-picker-heading">
      <div className="mb-3 flex items-center gap-2.5">
        <span
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1E3A8A] text-[12px] font-bold text-white"
          aria-hidden="true"
        >
          1
        </span>
        <h2
          id="service-picker-heading"
          className="text-[16px] font-bold tracking-tight text-[#0F172A]"
        >
          What needs fixing?
        </h2>
      </div>

      <div
        role="group"
        aria-labelledby="service-picker-heading"
        className="grid grid-cols-2 gap-3"
      >
        {services.map((service) => {
          const isSelected = service.id === selectedServiceId

          return (
            <button
              key={service.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelect(service.id)}
              className={[
                'relative flex min-h-[96px] w-full flex-col items-start justify-between rounded-[12px] text-left transition-colors cursor-pointer',
                isSelected
                  ? 'border-2 border-[#2563EB] bg-[#EFF6FF] p-[11px]'
                  : 'border border-[#E2E8F0] bg-white p-3 hover:border-slate-300 hover:bg-slate-50/70',
              ].join(' ')}
            >
              {isSelected && (
                <span
                  className="absolute top-2.5 right-2.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#2563EB] text-white"
                  aria-hidden="true"
                >
                  <Check className="h-3 w-3 stroke-[3]" />
                </span>
              )}

              <div
                className={[
                  'flex h-8 w-8 items-center justify-center rounded-lg',
                  isSelected ? 'bg-white text-[#2563EB]' : 'bg-[#F1F5F9] text-[#475569]',
                ].join(' ')}
              >
                <ServiceIcon serviceId={service.id} className="h-4.5 w-4.5" />
              </div>

              <div className="mt-2.5 w-full">
                <span
                  className={[
                    'block text-[13px] leading-snug font-semibold',
                    isSelected ? 'text-[#1E3A8A]' : 'text-[#0F172A]',
                  ].join(' ')}
                >
                  {service.name}
                </span>
                <span className="mt-0.5 block text-[13px] font-medium text-[#475569]">
                  {formatInr(service.price)}
                </span>
              </div>
            </button>
          )
        })}
      </div>
    </section>
  )
}
