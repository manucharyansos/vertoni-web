import { useCartStore } from '~/stores/cart'

type CartValidationResponse = {
  items?: any[]
}

export const useCartSync = () => {
  const api = useApi()
  const cart = useCartStore()
  const locale = useLocaleState()
  const syncing = useState('cart-syncing', () => false)

  const syncCart = async () => {
    if (!import.meta.client || syncing.value) return

    cart.init()

    if (cart.isEmpty) return

    syncing.value = true

    try {
      const response = await api<CartValidationResponse>('/cart/validate', {
        method: 'POST',
        body: {
          locale: locale.value,
          items: cart.items.map((item) => ({
            product_id: item.product_id,
            variant_id: item.variant_id,
            quantity: item.quantity,
          })),
        },
      })

      cart.replaceItems(response.items || [])
    } catch (error) {
      console.warn('Cart sync failed', error)
    } finally {
      syncing.value = false
    }
  }

  return {
    syncCart,
  }
}
