export type TypeName =
    | 'normal'
    | 'fire'
    | 'water'
    | 'electric'
    | 'grass'
    | 'ice'
    | 'fighting'
    | 'poison'
    | 'ground'
    | 'flying'
    | 'psychic'
    | 'bug'
    | 'rock'
    | 'ghost'
    | 'dragon'
    | 'dark'
    | 'steel'
    | 'fairy'

export const TYPE_COLORS: Record<TypeName, { start: string; end: string; text: string; badgeBg: string; badgeText: string }> = {
    normal: { start: '#A8A77A', end: '#C6C6A7', text: '#1f2937', badgeBg: 'rgba(255,255,255,0.7)', badgeText: '#111827' },
    fire: { start: '#EE8130', end: '#F5AC78', text: '#123', badgeBg: 'rgba(255,255,255,0.75)', badgeText: '#0f172a' },
    water: { start: '#6390F0', end: '#8ab4ff', text: '#0b1220', badgeBg: 'rgba(255,255,255,0.75)', badgeText: '#0b1220' },
    electric: { start: '#F7D02C', end: '#FFE680', text: '#111827', badgeBg: 'rgba(255,255,255,0.75)', badgeText: '#111827' },
    grass: { start: '#7AC74C', end: '#A7DB8D', text: '#0b1320', badgeBg: 'rgba(255,255,255,0.75)', badgeText: '#0b1320' },
    ice: { start: '#96D9D6', end: '#bfeeed', text: '#0b1320', badgeBg: 'rgba(255,255,255,0.75)', badgeText: '#0b1320' },
    fighting: { start: '#C22E28', end: '#e36a64', text: '#f8fafc', badgeBg: 'rgba(255,255,255,0.7)', badgeText: '#111827' },
    poison: { start: '#A33EA1', end: '#c07cc0', text: '#f8fafc', badgeBg: 'rgba(255,255,255,0.7)', badgeText: '#111827' },
    ground: { start: '#E2BF65', end: '#f1db9d', text: '#111827', badgeBg: 'rgba(255,255,255,0.75)', badgeText: '#111827' },
    flying: { start: '#A98FF3', end: '#c1b3ff', text: '#0b1320', badgeBg: 'rgba(255,255,255,0.75)', badgeText: '#0b1320' },
    psychic: { start: '#F95587', end: '#ffa4bf', text: '#0b1320', badgeBg: 'rgba(255,255,255,0.75)', badgeText: '#0b1320' },
    bug: { start: '#A6B91A', end: '#c6df42', text: '#0b1320', badgeBg: 'rgba(255,255,255,0.75)', badgeText: '#0b1320' },
    rock: { start: '#B6A136', end: '#d8c86a', text: '#0b1320', badgeBg: 'rgba(255,255,255,0.75)', badgeText: '#0b1320' },
    ghost: { start: '#735797', end: '#a18ac4', text: '#f8fafc', badgeBg: 'rgba(255,255,255,0.7)', badgeText: '#111827' },
    dragon: { start: '#6F35FC', end: '#9c7bff', text: '#f8fafc', badgeBg: 'rgba(255,255,255,0.7)', badgeText: '#111827' },
    dark: { start: '#705746', end: '#9a8476', text: '#f8fafc', badgeBg: 'rgba(255,255,255,0.7)', badgeText: '#111827' },
    steel: { start: '#B7B7CE', end: '#d7d7ea', text: '#0b1320', badgeBg: 'rgba(255,255,255,0.75)', badgeText: '#0b1320' },
    fairy: { start: '#D685AD', end: '#f0bdd4', text: '#0b1320', badgeBg: 'rgba(255,255,255,0.75)', badgeText: '#0b1320' },
}

export function colorForType(type: string | undefined) {
    const key = (type || 'normal') as TypeName
    return TYPE_COLORS[key] || TYPE_COLORS.normal
}

