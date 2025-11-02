'use client'
import { useState, useEffect } from 'react'

export default function Favorites() {
  const [favorites, setFavorites] = useState([])
  const [products, setProducts] = useState([])

  useEffect(() => {
    loadFavorites()
  }, [])

  const loadFavorites = () => {
    const favoriteIds = JSON.parse(localStorage.getItem('familia-cup-craft-favorites') || '[]')
    setFavorites(favoriteIds)
    
    // Cargar productos de ejemplo (en una app real vendrían de una API)
    const sampleProducts = [
      {
        id: 1,
        name: 'Taza Familiar Personalizada',
        price: 85,
        image: '☕',
        category: 'familiares',
        description: 'Perfecta para fotos familiares, diseños únicos'
      },
      {
        id: 2,
        name: 'Taza Romántica Corazones', 
        price: 95,
        image: '❤️',
        category: 'romanticas',
        description: 'Ideal para parejas, diseños con corazones'
      }
      // ... agregar más productos según sea necesario
    ]
    
    const favoriteProducts = sampleProducts.filter(product => 
      favoriteIds.includes(product.id)
    )
    setProducts(favoriteProducts)
  }

  const removeFromFavorites = (productId) => {
    const newFavorites = favorites.filter(id => id !== productId)
    setFavorites(newFavorites)
    localStorage.setItem('familia-cup-craft-favorites', JSON.stringify(newFavorites))
    
    // Actualizar lista de productos
    setProducts(prev => prev.filter(product => product.id !== productId))
  }

  if (favorites.length === 0) {
    return (
      <div style={{
        minHeight: 'calc(100vh - 80px)',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '40px 20px',
        textAlign: 'center'
      }}>
        <div style={{
          backgroundColor: 'rgba(255,255,255,0.1)',
          padding: '50px 30px',
          borderRadius: '20px',
          backdropFilter: 'blur(15px)',
          maxWidth: '500px',
          margin: '0 auto'
        }}>
          <div style={{ fontSize: '64px', marginBottom: '20px' }}>🤍</div>
          <h2 style={{ margin: '0 0 15px 0', fontSize: '28px' }}>No tienes favoritos</h2>
          <p style={{ opacity: 0.8, margin: '0 0 30px 0' }}>
            Agrega algunos productos a tus favoritos para verlos aquí
          </p>
          <a href="/catalog" style={{
            backgroundColor: '#ff6b6b',
            color: 'white',
            padding: '15px 30px',
            borderRadius: '25px',
            textDecoration: 'none',
            fontWeight: 'bold',
            display: 'inline-block'
          }}>
            Explorar Catálogo
          </a>
        </div>
      </div>
    )
  }

  return (
    <div style={{
      minHeight: 'calc(100vh - 80px)',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      padding: '40px 20px'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{
          textAlign: 'center',
          fontSize: '42px',
          margin: '0 0 10px 0',
          fontWeight: 'bold'
        }}>
          Tus Favoritos
        </h1>
        <p style={{
          textAlign: 'center',
          fontSize: '18px',
          margin: '0 0 40px 0',
          opacity: 0.9
        }}>
          {favorites.length} producto{favorites.length !== 1 ? 's' : ''} guardado{favorites.length !== 1 ? 's' : ''}
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '30px'
        }}>
          {products.map(product => (
            <div key={product.id} style={{
              backgroundColor: 'rgba(255,255,255,0.1)',
              borderRadius: '20px',
              padding: '25px',
              backdropFilter: 'blur(15px)',
              border: '1px solid rgba(255,255,255,0.2)',
              textAlign: 'center',
              position: 'relative'
            }}>
              {/* Botón Quitar Favorito */}
              <button 
                onClick={() => removeFromFavorites(product.id)}
                style={{
                  position: 'absolute',
                  top: '15px',
                  right: '15px',
                  backgroundColor: '#ff6b6b',
                  color: 'white',
                  border: 'none',
                  padding: '8px',
                  borderRadius: '50%',
                  cursor: 'pointer',
                  fontSize: '16px'
                }}
              >
                ❤️
              </button>

              <div style={{
                width: '100%',
                height: '150px',
                backgroundColor: 'rgba(255,255,255,0.2)',
                borderRadius: '15px',
                marginBottom: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '60px'
              }}>
                {product.image}
              </div>

              <h3 style={{
                margin: '0 0 10px 0',
                fontSize: '20px',
                fontWeight: 'bold'
              }}>
                {product.name}
              </h3>

              <p style={{
                margin: '0 0 15px 0',
                opacity: 0.8,
                fontSize: '14px'
              }}>
                {product.description}
              </p>

              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '15px'
              }}>
                <span style={{
                  fontSize: '24px',
                  fontWeight: 'bold',
                  color: '#ffd89b'
                }}>
                  Q{product.price}
                </span>

                <div style={{ display: 'flex', gap: '10px' }}>
                  <a 
                    href={`/customize?product=${product.id}`}
                    style={{
                      backgroundColor: '#4ecdc4',
                      color: 'white',
                      border: 'none',
                      padding: '10px 15px',
                      borderRadius: '20px',
                      cursor: 'pointer',
                      fontWeight: 'bold',
                      fontSize: '14px',
                      textDecoration: 'none'
                    }}
                  >
                    Personalizar
                  </a>
                  <button 
                    onClick={() => {
                      // Función para agregar al carrito
                      const currentCart = JSON.parse(localStorage.getItem('familia-cup-craft-cart') || '[]')
                      const cartItem = {
                        id: Date.now(),
                        product: product,
                        quantity: 1,
                        addedAt: new Date().toISOString()
                      }
                      const newCart = [...currentCart, cartItem]
                      localStorage.setItem('familia-cup-craft-cart', JSON.stringify(newCart))
                      alert(`¡${product.name} agregado al carrito!`)
                    }}
                    style={{
                      backgroundColor: '#ff6b6b',
                      color: 'white',
                      border: 'none',
                      padding: '10px 15px',
                      borderRadius: '20px',
                      cursor: 'pointer',
                      fontWeight: 'bold',
                      fontSize: '14px'
                    }}
                  >
                    Agregar al Carrito
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}