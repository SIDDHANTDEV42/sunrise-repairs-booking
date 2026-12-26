import { Sun } from 'lucide-react'

function App() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col items-center justify-center px-4 py-12 text-center">
      <div className="w-full rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF7ED]">
          <Sun className="h-7 w-7 text-[#EA580C]" aria-hidden="true" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-[#1E3A8A]">
          Sunrise Repairs
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Appliance repair booking in Pune — setup complete.
        </p>
      </div>
    </main>
  )
}

export default App
