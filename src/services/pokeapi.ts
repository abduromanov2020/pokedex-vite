export type PokemonListItem = {
    name: string
    url: string
    id: number
    image: string
    types?: string[] // optionally hydrated
}

export type PokemonDetail = {
    id: number
    name: string
    sprites: {
        other?: { [k: string]: { front_default?: string } }
        front_default?: string
    }
    types: { slot: number; type: { name: string; url: string } }[]
    stats: { base_stat: number; stat: { name: string } }[]
    abilities: { ability: { name: string } }[]
    moves: { move: { name: string } }[]
}

const API_BASE = 'https://pokeapi.co/api/v2'

// Extract numeric id from resource URL, e.g. https://pokeapi.co/api/v2/pokemon/25/
export function extractIdFromUrl(url: string): number {
    const parts = url.split('/').filter(Boolean)
    const last = parts[parts.length - 1]
    return Number(last)
}

export function buildArtworkUrl(id: number): string {
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`
}

export async function getPokemonList(params: {
    page: number
    pageSize: number
    search?: string
    filterType?: string
}): Promise<{ items: PokemonListItem[]; total: number }> {
    const { page, pageSize, search, filterType } = params
    const offset = (page - 1) * pageSize

    // Base list call for pagination
    const res = await fetch(`${API_BASE}/pokemon?limit=${pageSize}&offset=${offset}`)
    if (!res.ok) throw new Error('Failed to load pokemon list')
    const data: { results: { name: string; url: string }[]; count: number } = await res.json()

    let items: PokemonListItem[] = data.results.map((r) => {
        const id = extractIdFromUrl(r.url)
        return { name: r.name, url: r.url, id, image: buildArtworkUrl(id) }
    })

    // Optional: basic search (client-side for current page)
    if (search && search.trim()) {
        const q = search.trim().toLowerCase()
        items = items.filter((p) => p.name.includes(q))
    }

    // Optional: filter by type (fetch type endpoint and intersect by name)
    if (filterType && filterType.trim()) {
        const typeRes = await fetch(`${API_BASE}/type/${filterType}`)
        if (typeRes.ok) {
            const typeData: { pokemon: { pokemon: { name: string } }[] } = await typeRes.json()
            const allowed = new Set(typeData.pokemon.map((p) => p.pokemon.name))
            items = items.filter((p) => allowed.has(p.name))
        }
    }

    return { items, total: data.count }
}

export async function getPokemonDetail(nameOrId: string | number): Promise<PokemonDetail> {
    const res = await fetch(`${API_BASE}/pokemon/${nameOrId}`)
    if (!res.ok) throw new Error('Failed to load pokemon detail')
    return res.json()
}

export async function getAllTypes(): Promise<string[]> {
    const res = await fetch(`${API_BASE}/type`)
    if (!res.ok) throw new Error('Failed to load types')
    const data: { results: { name: string }[] } = await res.json()
    // Exclude special non-standard types if any; keep simple
    return data.results.map((t) => t.name).sort()
}

