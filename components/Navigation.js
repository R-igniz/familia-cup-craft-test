'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navigation() {
  const pathname = usePathname()
  
  return (
    <nav style={{ 
      display: 'flex', 
      gap: '25px', 
      alignItems: 'center',
      flexWrap: 'wrap'
    }}>
      <Link 
        href="/" 
        style={{ 
          color: pathname === '/' ? '#ffd89b' : 'white', 
          textDecoration: 'none', 
          fontSize: '16px',
          fontWeight: pathname === '/' ? 'bold' : 'normal'
        }}
      >
        Inicio
      </Link>
      <Link 
        href="/catalog" 
        style={{ 
          color: pathname === '/catalog' ? '#ffd89b' : 'white', 
          textDecoration: 'none', 
          fontSize: '16px',
          fontWeight: pathname === '/catalog' ? 'bold' : 'normal'
        }}
      >
        Catálogo
      </Link>
      <Link 
        href="/customize" 
        style={{ 
          color: pathname === '/customize' ? '#ffd89b' : 'white', 
          textDecoration: 'none', 
          fontSize: '16px',
          fontWeight: pathname === '/customize' ? 'bold' : 'normal'
        }}
      >
        Personalizar
      </Link>
      <Link 
        href="/cart" 
        style={{ 
          color: pathname === '/cart' ? '#ffd89b' : 'white', 
          textDecoration: 'none', 
          fontSize: '16px',
          fontWeight: pathname === '/cart' ? 'bold' : 'normal'
        }}
      >
        🛒 Carrito
      </Link>
    </nav>
  )
}