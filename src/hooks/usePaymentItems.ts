// src/hooks/usePaymentItems.ts
import { useApi } from './useApi'

// ---- Types local to this hook (avoid collisions) ----
type ApiPaymentItem = {
  id: number
  index: string
  name: string
  unit?: string | null
  vieniba?: string | null
  vat?: number | string | null
  pvn?: number | string | null
  price?: number | string | null
  cena?: number | string | null
  description?: string | null
  apraksts?: string | null
}

export type ItemNode = {
  id: number
  index: string
  name: string
  unit: string
  vat: number
  price: number
  description: string
  children: ItemNode[]
}

type FlatRow = Omit<ItemNode, 'children'>

type PaymentResponse =
  | ApiPaymentItem[]
  | { items: ApiPaymentItem[] }
  | { data: ApiPaymentItem[] }

// ---- Helpers ----
const toNum = (v: unknown) => {
  const n = Number(v)
  return Number.isFinite(n) ? n : 0
}

const normalizeIndex = (idx: string) => {
  const trimmed = (idx ?? '').trim()
  const noDot = trimmed.endsWith('.') ? trimmed.slice(0, -1) : trimmed
  const withDot = noDot + '.'
  return { noDot, withDot }
}

function toList(raw: PaymentResponse): ApiPaymentItem[] {
  if (Array.isArray(raw)) return raw
  if ('items' in raw && Array.isArray(raw.items)) return raw.items
  if ('data' in raw && Array.isArray(raw.data)) return raw.data
  return []
}

function buildTree(items: FlatRow[]): ItemNode[] {
  const nodes: ItemNode[] = items.map(i => ({ ...i, children: [] }))

  const mapByIndex = new Map<string, ItemNode>()
  for (const n of nodes) {
    const { noDot, withDot } = normalizeIndex(n.index)
    mapByIndex.set(noDot, n)
    mapByIndex.set(withDot, n)
  }

  const roots: ItemNode[] = []
  for (const node of nodes) {
    const parts = node.index.split('.').filter(Boolean)
    if (parts.length <= 1) {
      roots.push(node)
    } else {
      const parentBase = parts.slice(0, -1).join('.')
      const parent = mapByIndex.get(parentBase) ?? mapByIndex.get(parentBase + '.') ?? null
      if (parent) parent.children.push(node)
      else roots.push(node)
    }
  }

  const sortRecursively = (arr: ItemNode[]) => {
    arr.sort((a, b) => {
      const pa = a.index.split('.').filter(Boolean).map(Number)
      const pb = b.index.split('.').filter(Boolean).map(Number)
      for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
        const na = pa[i] ?? 0
        const nb = pb[i] ?? 0
        if (na !== nb) return na - nb
      }
      return 0
    })
    arr.forEach(n => sortRecursively(n.children))
  }
  sortRecursively(roots)
  return roots
}

// ---- Hook (built on useApi) ----
export function usePaymentItems() {
  return useApi<PaymentResponse, ItemNode[]>(
    ['payment-items', { v: 1 }],
    '/payment-items',
    {
      select: (raw): ItemNode[] => {
        const list = toList(raw) // <-- proper narrowing
        const flat: FlatRow[] = list.map(i => ({
          id: i.id,
          index: String(i.index ?? '').trim(),
          name: String(i.name ?? ''),
          unit: String(i.unit ?? i.vieniba ?? ''),
          vat: toNum(i.vat ?? i.pvn ?? 0),
          price: toNum(i.price ?? i.cena ?? 0),
          description: String(i.description ?? i.apraksts ?? ''),
        }))
        return buildTree(flat)
      },
      // freshness behavior for cenrādis
      staleTime: 5 * 60 * 1000,
      refetchOnMount: 'always',
      refetchOnWindowFocus: true,
      refetchOnReconnect: true,
    }
  )
}
