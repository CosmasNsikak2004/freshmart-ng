import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface CartItem {
  id: number
  emoji: string
  name: string
  category: string
  price: number
  oldPrice?: number
  rating: number
  reviews: number
  badge?: string
  badgeLabel?: string
  qty: number
}

interface CartStore {
  items: CartItem[]
  isOpen: boolean
  addItem: (product: Omit<CartItem, 'qty'>) => void
  removeItem: (id: number) => void
  updateQty: (id: number, qty: number) => void
  openCart: () => void
  closeCart: () => void
  getTotal: () => number
  getCount: () => number
}

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      addItem: (product) => {
        const existing = get().items.find((i) => i.id === product.id)
        if (existing) {
          set((s) => ({ items: s.items.map((i) => i.id === product.id ? { ...i, qty: i.qty + 1 } : i) }))
        } else {
          set((s) => ({ items: [...s.items, { ...product, qty: 1 }] }))
        }
      },
      removeItem: (id) => set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
      updateQty: (id, qty) => {
        if (qty <= 0) get().removeItem(id)
        else set((s) => ({ items: s.items.map((i) => (i.id === id ? { ...i, qty } : i)) }))
      },
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      getTotal: () => get().items.reduce((sum, i) => sum + i.price * i.qty, 0),
      getCount: () => get().items.reduce((sum, i) => sum + i.qty, 0),
    }),
    { name: 'freshmart-cart' }
  )
)
