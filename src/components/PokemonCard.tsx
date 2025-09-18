import { usePokemonDetail } from '../hooks/usePokemon'
import { colorForType } from '../ui/typeColors'

export function PokemonCard({ name, image, onSelect }: { name: string; image: string; onSelect: () => void }) {
    const { data } = usePokemonDetail(name)
    const firstType = data?.types?.[0]?.type?.name
    const palette = colorForType(firstType)
    const background = `linear-gradient(135deg, ${palette.start}, ${palette.end})`

    return (
        <button
            onClick={onSelect}
            className="group relative w-full overflow-hidden rounded-2xl p-3 text-left shadow-sm transition hover:shadow-md cursor-pointer"
            style={{ background }}
        >
            <div className="flex items-start">
                <div className="flex-1">
                    <div className="text-white/95 drop-shadow-sm font-semibold capitalize">
                        {name}
                    </div>
                    <div className="mt-2 flex flex-col gap-2">
                        {data?.types?.map((t) => (
                            <span
                                key={t.type.name}
                                className="w-fit rounded-full px-2 py-1 text-xs font-medium backdrop-blur-md border shadow-sm text-white capitalize "
                                style={{
                                    backgroundColor: 'rgba(255,255,255,0.22)',
                                    borderColor: 'rgba(255,255,255,0.45)',
                                }}
                            >
                                {t.type.name}
                            </span>
                        ))}
                    </div>
                </div>
                <div className="ml-2 h-24 w-24 shrink-0">
                    <img src={image} alt={name} className="h-full w-full object-contain drop-shadow-md transition-transform group-hover:scale-105" />
                </div>
            </div>
        </button>
    )
}
