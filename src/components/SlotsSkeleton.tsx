export function SlotsSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-label="Loading available days and time slots">
      <span className="sr-only">Loading available days and time slots…</span>

      <div className="grid grid-cols-4 gap-2" aria-hidden="true">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="min-h-[60px] rounded-xl bg-[#E2E8F0] motion-safe:animate-pulse"
          />
        ))}
      </div>

      <div className="mt-3" aria-hidden="true">
        <div className="mb-2.5 h-4 w-44 rounded bg-[#E2E8F0] motion-safe:animate-pulse" />

        <div className="grid grid-cols-2 gap-[10px]">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="min-h-[48px] rounded-[8px] bg-[#E2E8F0] motion-safe:animate-pulse"
            />
          ))}
        </div>
      </div>
    </div>
  )
}
