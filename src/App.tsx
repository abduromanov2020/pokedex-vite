import { useEffect, useMemo, useState } from 'react'
import { usePokemonDetail, usePokemonList } from './hooks/usePokemon'
import { PokemonCard } from './components/PokemonCard'
import { DetailView } from './components/DetailView'

const PAGE_SIZE = 24

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window === 'undefined' ? true : window.matchMedia('(min-width: 1024px)').matches,
  )
  useEffect(() => {
    if (typeof window === 'undefined') return
    const mq = window.matchMedia('(min-width: 1024px)')
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches)
    if (mq.addEventListener) mq.addEventListener('change', handler)
    else mq.addEventListener('change', handler)
    return () => {
      if (mq.removeEventListener) mq.removeEventListener('change', handler)
      else mq.removeEventListener('change', handler)
    }
  }, [])
  return isDesktop
}

export default function App() {
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState<string | number | undefined>(undefined)
  const isDesktop = useIsDesktop()

  const { data: listData, isLoading: listLoading } = usePokemonList({ page, pageSize: PAGE_SIZE })
  const { data: detail, isLoading: detailLoading } = usePokemonDetail(selected)

  const totalPages = useMemo(() => (listData ? Math.ceil(listData.total / PAGE_SIZE) : 1), [listData])

  return (
    <div className="min-h-screen bg-stone-50 text-slate-800">
      <header className="border-b border-stone-200 bg-white/70 backdrop-blur sticky top-0 z-10">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
          <h1 className="text-xl sm:text-2xl font-bold text-stone-800">Pokedex</h1>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-4 grid grid-cols-1 lg:grid-cols-3 gap-4">
        <section className="lg:col-span-2">
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {listLoading && Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="aspect-square rounded-lg bg-stone-100 animate-pulse" />
            ))}
            {listData?.items.map((p) => (
              <PokemonCard key={p.id} name={p.name} image={p.image} onSelect={() => setSelected(p.name)} />
            ))}
          </div>

          {/* Pagination at bottom */}
          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="rounded-md border border-stone-300 bg-white px-3 py-2 text-sm disabled:opacity-50 hover:bg-stone-50 cursor-pointer"
            >
              Prev
            </button>
            <div className="text-sm text-stone-700">
              Page {page} / {totalPages}
            </div>
            <button
              disabled={page >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="rounded-md border border-stone-300 bg-white px-3 py-2 text-sm disabled:opacity-50 hover:bg-stone-50 cursor-pointer"
            >
              Next
            </button>
          </div>
        </section>

        {/* Desktop detail sidebar */}
        {isDesktop && (
          <aside className="lg:col-span-1">
            <div className="sticky top-16">
              {!selected && (
                <div className="rounded-xl border border-stone-300 bg-white p-4 min-h-[12rem] text-stone-600">Select a Pokémon to see details.</div>
              )}
              {selected && (
                <div className="rounded-xl overflow-hidden">
                  {detailLoading && <div className="h-48 rounded-md bg-stone-100 animate-pulse" />}
                  {detail && <DetailView detail={detail!} onBack={() => setSelected(undefined)} />}
                </div>
              )}
            </div>
          </aside>
        )}
      </main>

      {/* Mobile sheet modal for detail */}
      {!isDesktop && selected && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/40" onClick={() => setSelected(undefined)} />
          <div className="absolute inset-x-0 bottom-0 max-h-[100vh] rounded-t-3xl pb-12 bg-white shadow-xl overflow-auto">
            <div className="overflow-auto">
              {detail && <DetailView detail={detail!} onBack={() => setSelected(undefined)} />}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
