import { useQuery, keepPreviousData } from '@tanstack/react-query'
import { getAllTypes, getPokemonDetail, getPokemonList } from '../services/pokeapi'
import type { PokemonDetail } from '../services/pokeapi'

export function usePokemonList(params: { page: number; pageSize: number; search?: string; filterType?: string }) {
    const { page, pageSize, search, filterType } = params
    return useQuery({
        queryKey: ['pokemon', 'list', { page, pageSize, search, filterType }],
        queryFn: () => getPokemonList({ page, pageSize, search, filterType }),
        placeholderData: keepPreviousData,
    })
}

export function usePokemonDetail(nameOrId: string | number | undefined) {
    return useQuery<PokemonDetail>({
        queryKey: ['pokemon', 'detail', nameOrId],
        queryFn: () => getPokemonDetail(nameOrId!),
        enabled: !!nameOrId,
    })
}

export function usePokemonTypes() {
    return useQuery<string[]>({
        queryKey: ['pokemon', 'types'],
        queryFn: getAllTypes,
        staleTime: 1000 * 60 * 60, // 1h
    })
}

