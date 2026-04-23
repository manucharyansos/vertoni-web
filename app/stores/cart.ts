import { defineStore } from 'pinia'

export type CartItem = {
    product_id: number
    variant_id: number | null
    name: string
    slug: string
    image: string | null
    price: number
    quantity: number
    stock: number
    size: string | null
    color: string | null
}

type AddCartPayload = CartItem

const STORAGE_KEY = 'vertoni-cart'

const normalizeNumber = (value: unknown, fallback = 0): number => {
    const numeric = Number(value)
    return Number.isFinite(numeric) ? numeric : fallback
}

const normalizeNullableString = (value: unknown): string | null => {
    return typeof value === 'string' && value.trim() !== '' ? value : null
}

const isValidCartItem = (item: any): item is CartItem => {
    return (
        item &&
        typeof item.product_id === 'number' &&
        (typeof item.variant_id === 'number' || item.variant_id === null) &&
        typeof item.name === 'string' &&
        typeof item.slug === 'string' &&
        (typeof item.image === 'string' || item.image === null) &&
        typeof item.price === 'number' &&
        typeof item.quantity === 'number' &&
        typeof item.stock === 'number' &&
        (typeof item.size === 'string' || item.size === null) &&
        (typeof item.color === 'string' || item.color === null)
    )
}

const normalizeCartItem = (item: any): CartItem | null => {
    if (!item) return null

    const productId = normalizeNumber(item.product_id || item.productId || item.id, NaN)
    const variantId = item.variant_id === null || item.variantId === null
        ? null
        : item.variant_id !== undefined
            ? normalizeNumber(item.variant_id, NaN)
            : item.variantId !== undefined
                ? normalizeNumber(item.variantId, NaN)
                : null

    if (!Number.isFinite(productId) || (variantId !== null && !Number.isFinite(variantId))) return null

    const name = typeof item.name === 'string' ? item.name : ''
    const slug = typeof item.slug === 'string' ? item.slug : ''
    const price = normalizeNumber(item.price, NaN)
    const stock = Math.max(0, normalizeNumber(item.stock, 0))
    const quantity = Math.max(1, normalizeNumber(item.quantity, 1))

    if (!name || !slug || !Number.isFinite(price)) return null

    return {
        product_id: productId,
        variant_id: variantId,
        name,
        slug,
        image: normalizeNullableString(item.image),
        price,
        quantity: stock > 0 ? Math.min(quantity, stock) : quantity,
        stock,
        size: normalizeNullableString(item.size),
        color: normalizeNullableString(item.color),
    }
}

export const useCartStore = defineStore('cart', {
    state: () => ({
        items: [] as CartItem[],
        initialized: false,
    }),

    getters: {
        count: (state): number =>
            state.items.reduce((sum, item) => sum + item.quantity, 0),

        subtotal: (state): number =>
            state.items.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0),

        isEmpty: (state): boolean => state.items.length === 0,
    },

    actions: {
        init() {
            if (!import.meta.client || this.initialized) return

            try {
                const raw = localStorage.getItem(STORAGE_KEY)

                if (!raw) {
                    this.items = []
                    this.initialized = true
                    return
                }

                const parsed = JSON.parse(raw)

                if (Array.isArray(parsed)) {
                    this.items = parsed
                        .filter(isValidCartItem)
                        .map((item) => normalizeCartItem(item))
                        .filter((item): item is CartItem => Boolean(item))
                        .filter((item) => item.stock > 0)
                } else {
                    this.items = []
                }
            } catch {
                this.items = []
            }

            this.initialized = true
            this.persist()
        },

        persist() {
            if (!import.meta.client) return

            if (!this.items.length) {
                localStorage.removeItem(STORAGE_KEY)
                return
            }

            localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items))
        },

        getItemIndex(productId: number, variantId: number | null) {
            return this.items.findIndex(
                (item) =>
                    item.product_id === productId &&
                    item.variant_id === variantId,
            )
        },

        addItem(payload: AddCartPayload) {
            this.init()

            const safePayload = normalizeCartItem(payload)
            if (!safePayload || safePayload.stock <= 0) return

            const index = this.getItemIndex(safePayload.product_id, safePayload.variant_id)
            const existing = index >= 0 ? this.items[index] : undefined

            if (existing) {
                const nextQty = existing.quantity + safePayload.quantity

                existing.quantity = Math.min(nextQty, safePayload.stock)
                existing.price = safePayload.price
                existing.stock = safePayload.stock
                existing.image = safePayload.image
                existing.size = safePayload.size
                existing.color = safePayload.color
                existing.name = safePayload.name
                existing.slug = safePayload.slug
            } else {
                this.items.push({
                    ...safePayload,
                    quantity: Math.min(safePayload.quantity, safePayload.stock),
                })
            }

            this.persist()
        },

        replaceItems(nextItems: any[]) {
            this.init()

            if (!Array.isArray(nextItems)) {
                this.items = []
                this.persist()
                return
            }

            this.items = nextItems
                .map((item) => normalizeCartItem(item))
                .filter((item): item is CartItem => Boolean(item))
                .filter((item) => item.stock > 0)

            this.persist()
        },

        removeItem(productId: number, variantId: number | null) {
            this.init()

            this.items = this.items.filter(
                (item) =>
                    !(
                        item.product_id === productId &&
                        item.variant_id === variantId
                    ),
            )

            this.persist()
        },

        increase(productId: number, variantId: number | null) {
            this.init()

            const index = this.getItemIndex(productId, variantId)
            const item = index >= 0 ? this.items[index] : undefined
            if (!item) return

            if (item.quantity < item.stock) {
                item.quantity += 1
                this.persist()
            }
        },

        decrease(productId: number, variantId: number | null) {
            this.init()

            const index = this.getItemIndex(productId, variantId)
            const item = index >= 0 ? this.items[index] : undefined
            if (!item) return

            if (item.quantity > 1) {
                item.quantity -= 1
            } else {
                this.items.splice(index, 1)
            }

            this.persist()
        },

        updateQuantity(productId: number, variantId: number | null, quantity: number) {
            this.init()

            const index = this.getItemIndex(productId, variantId)
            const item = index >= 0 ? this.items[index] : undefined
            if (!item) return

            const safeQty = Math.max(1, Math.min(Number(quantity) || 1, item.stock))
            item.quantity = safeQty

            this.persist()
        },

        syncStock(productId: number, variantId: number | null, stock: number) {
            this.init()

            const index = this.getItemIndex(productId, variantId)
            const item = index >= 0 ? this.items[index] : undefined
            if (!item) return

            item.stock = Math.max(0, Number(stock) || 0)

            if (item.stock <= 0) {
                this.items.splice(index, 1)
            } else if (item.quantity > item.stock) {
                item.quantity = Math.max(1, item.stock)
            }

            this.persist()
        },

        clear() {
            this.items = []
            this.persist()
        },
    },
})
