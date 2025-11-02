'use client'
import { useCart } from './CartContext'

export default function CartBadge() {
  const { getCartItemsCount } = useCart()
  const itemCount = getCartItemsCount()

  if (itemCount === 0) return null

  return (
    <span style={{
      backgroundColor: '#ff6b6b',
      color: 'white',
      borderRadius: '50%',
      width: '20px',
      height: '20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '12px',
      fontWeight: 'bold'
    }}>
      {itemCount}
    </span>
  )
}