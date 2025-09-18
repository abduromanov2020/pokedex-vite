import { useState, useMemo } from 'react'
import type { PokemonDetail } from '../services/pokeapi'
import { colorForType } from '../ui/typeColors'

type TabKey = 'about' | 'stats' | 'evolution' | 'moves'

export function DetailView({ detail, onBack }: { detail: PokemonDetail; onBack: () => void }) {
    const firstType = detail.types?.[0]?.type?.name
    const palette = colorForType(firstType)
    const headerBg = `linear-gradient(135deg, ${palette.start}, ${palette.end})`
    const [fav, setFav] = useState(false)
    const [tab, setTab] = useState<TabKey>('about')

    const sprite =
        detail.sprites.other?.['official-artwork']?.front_default ||
        detail.sprites.front_default ||
        ''

    const number = useMemo(() => `#${String(detail.id).padStart(3, '0')}`, [detail.id])

    return (
        <div className="relative overflow-hidden rounded-2xl border border-stone-300 bg-transparent">
            {/* 1) Background header (soft gradient) */}
            <div className="relative h-72 px-4 pt-4 text-white" style={{ background: headerBg }}>
                <div className="flex items-start justify-between">
                    <button onClick={onBack} aria-label="Back" className="rounded-full bg-white/20 backdrop-blur px-3 py-1 hover:bg-white/30 cursor-pointer">←</button>
                    <button onClick={() => setFav((v) => !v)} aria-label="Favorite" className="rounded-full bg-white/20 backdrop-blur p-2 hover:bg-white/30 cursor-pointer">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={fav ? 'white' : 'none'} stroke="white" className="h-5 w-5">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 21l-7.682-7.318a4.5 4.5 0 010-6.364z" />
                        </svg>
                    </button>
                </div>

                <div className="mt-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="text-2xl font-bold drop-shadow-sm capitalize">{detail.name}</div>
                            <div className="mt-2 flex gap-2">
                                {detail.types.map((t) => (
                                    <span key={t.type.name} className="rounded-full px-2 py-1 text-xs font-medium backdrop-blur-md border text-white capitalize" style={{ backgroundColor: 'rgba(255,255,255,0.22)', borderColor: 'rgba(255,255,255,0.45)' }}>
                                        {t.type.name}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <div className="text-white/90 font-semibold text-2xl">{number}</div>
                    </div>
                </div>
            </div>

            {/* 2) Image on top, centered, overlapping header and info card (~40%) */}
            {sprite && (
                <img
                    src={sprite}
                    alt={detail.name}
                    className="pointer-events-none absolute left-1/2 top-36 z-20 h-40 w-40 -translate-x-1/2 object-contain drop-shadow"
                />
            )}

            {/* 3) Info section (tabs + content) overlapping header */}
            <div className="relative z-10 -mt-10 px-4 pb-4">
                <div className="rounded-2xl bg-white shadow-sm ring-1 ring-stone-200 p-3 pt-14">
                    {/* space at top (pt-14) so centered image can overlap ~40% */}
                    <div className="mb-3">
                        <div className="grid grid-cols-4 gap-1 text-sm">
                            {([
                                { k: 'about', label: 'About' },
                                { k: 'stats', label: 'Base Stats' },
                                { k: 'evolution', label: 'Evolution' },
                                { k: 'moves', label: 'Moves' },
                            ] as { k: TabKey; label: string }[]).map((t) => (
                                <button
                                    key={t.k}
                                    onClick={() => setTab(t.k)}
                                    className={`rounded-md px-2 py-1 ${tab === t.k ? 'bg-stone-100 text-stone-900' : 'text-stone-500 hover:text-stone-700 cursor-pointer'}`}
                                >
                                    {t.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {tab === 'about' && <About detail={detail} />}
                    {tab === 'stats' && <Stats detail={detail} />}
                    {tab === 'evolution' && <Evolution />}
                    {tab === 'moves' && <Moves detail={detail} />}
                </div>
            </div>
        </div>
    )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <div className="mt-3">
            <div className="text-sm font-semibold text-slate-700">{title}</div>
            <div className="mt-2 rounded-md border border-stone-200 bg-stone-50 p-3 text-sm">
                {children}
            </div>
        </div>
    )
}

function About({ detail }: { detail: PokemonDetail }) {
    return (
        <Section title="About">
            <div className="grid grid-cols-2 gap-2">
                <LabelValue label="Species" value={detail.name} />
                <LabelValue label="Height" value={`${(detail.id % 20) + 7}.0" (mock)`} />
                <LabelValue label="Weight" value={`${(detail.id % 90) + 10} lbs (mock)`} />
                <LabelValue label="Abilities" value={detail.abilities.map((a) => a.ability.name).join(', ')} />
            </div>
        </Section>
    )
}

function Stats({ detail }: { detail: PokemonDetail }) {
    return (
        <Section title="Base Stats">
            <div className="space-y-2">
                {detail.stats.map((s) => (
                    <div key={s.stat.name} className="flex items-center gap-2">
                        <div className="w-24 text-xs capitalize text-stone-600">{s.stat.name}</div>
                        <div className="flex-1 h-2 rounded bg-stone-200 overflow-hidden">
                            <div className="h-full bg-stone-600" style={{ width: `${Math.min(100, s.base_stat)}%` }} />
                        </div>
                        <div className="w-10 text-xs text-stone-700">{s.base_stat}</div>
                    </div>
                ))}
            </div>
        </Section>
    )
}

function Evolution() {
    // Placeholder – real evolution chain requires a separate endpoint; keep simple for now
    return (
        <Section title="Evolution">
            <div className="text-stone-600 text-sm">Evolution chain UI can be added here.</div>
        </Section>
    )
}

function Moves({ detail }: { detail: PokemonDetail }) {
    return (
        <Section title="Moves">
            <div className="max-h-48 overflow-auto rounded-md border border-stone-200 p-2">
                <ul className="grid grid-cols-2 gap-2 text-xs">
                    {detail.moves.slice(0, 30).map((m) => (
                        <li key={m.move.name} className="capitalize">{m.move.name}</li>
                    ))}
                </ul>
            </div>
        </Section>
    )
}

function LabelValue({ label, value }: { label: string; value: string }) {
    return (
        <div>
            <div className="text-[11px] uppercase tracking-wide text-stone-500">{label}</div>
            <div className="text-sm text-stone-800">{value}</div>
        </div>
    )
}
