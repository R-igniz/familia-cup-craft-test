'use client'
import { useState, useEffect } from 'react'

export default function Catalog() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [favorites, setFavorites] = useState([])

  // Cargar favoritos al iniciar
  useEffect(() => {
    const savedFavorites = JSON.parse(localStorage.getItem('familia-cup-craft-favorites') || '[]')
    setFavorites(savedFavorites)
  }, [])

  // Función para agregar al carrito
  const addToCart = (product) => {
    console.log('🛒 Intentando agregar producto:', product.name)
    
    // Obtener carrito actual de localStorage
    const currentCart = JSON.parse(localStorage.getItem('familia-cup-craft-cart') || '[]')
    console.log('📦 Carrito actual:', currentCart)
    
    // Crear nuevo item
    const cartItem = {
      id: Date.now(),
      product: product,
      quantity: 1,
      addedAt: new Date().toISOString()
    }

    // Agregar al carrito
    const newCart = [...currentCart, cartItem]
    console.log('🆕 Nuevo carrito:', newCart)
    
    // Guardar en localStorage
    localStorage.setItem('familia-cup-craft-cart', JSON.stringify(newCart))
    console.log('💾 Guardado en localStorage')
    
    // Verificar que se guardó
    const verifiedCart = JSON.parse(localStorage.getItem('familia-cup-craft-cart') || '[]')
    console.log('✅ Carrito verificado:', verifiedCart)
    
    // Mostrar confirmación
    alert(`¡${product.name} agregado al carrito!`)
    
    // Forzar actualización en otras pestañas
    window.dispatchEvent(new Event('storage'))
  }

  // Función para favoritos
  const toggleFavorite = (productId) => {
    const currentFavorites = JSON.parse(localStorage.getItem('familia-cup-craft-favorites') || '[]')
    
    if (currentFavorites.includes(productId)) {
      // Remover de favoritos
      const newFavorites = currentFavorites.filter(id => id !== productId)
      localStorage.setItem('familia-cup-craft-favorites', JSON.stringify(newFavorites))
      setFavorites(newFavorites)
    } else {
      // Agregar a favoritos
      const newFavorites = [...currentFavorites, productId]
      localStorage.setItem('familia-cup-craft-favorites', JSON.stringify(newFavorites))
      setFavorites(newFavorites)
    }
    
    // Forzar actualización
    window.dispatchEvent(new Event('storage'))
  }

  // Base de datos de productos en QUETZALES
  const products = [
    {
      id: 1,
      name: 'Taza Familiar Personalizada',
      price: 85,
      image: '☕',
      category: 'familiares',
      description: 'Perfecta para fotos familiares, diseños únicos',
      popular: true,
      customizable: true
    },
    {
      id: 2,
      name: 'Taza Romántica Corazones',
      price: 95,
      image: '❤️',
      category: 'romanticas',
      description: 'Ideal para parejas, diseños con corazones',
      popular: true,
      customizable: true
    },
    {
      id: 3,
      name: 'Taza Geométrica Moderna',
      price: 75,
      image: '⚡',
      category: 'modernas',
      description: 'Diseños geométricos y abstractos',
      popular: false,
      customizable: true
    },
    {
      id: 4,
      name: 'Pack Stickers Familia',
      price: 25,
      image: '🛍️',
      category: 'stickers',
      description: 'Set de 10 stickers familiares',
      popular: true,
      customizable: false
    },
    {
      id: 5,
      name: 'Taza Café Premium',
      price: 120,
      image: '💎',
      category: 'premium',
      description: 'Calidad premium, acabado de lujo',
      popular: false,
      customizable: true
    },
    {
      id: 6,
      name: 'Set Familiar 4 Tazas',
      price: 280,
      image: '👨‍👩‍👧‍👦',
      category: 'familiares',
      description: 'Pack completo para toda la familia',
      popular: true,
      customizable: true
    },
    {
      id: 7,
      name: 'Taza Cumpleaños Divertida',
      price: 65,
      image: '🎂',
      category: 'divertidas',
      description: 'Perfecta para celebraciones',
      popular: false,
      customizable: true
    },
    {
      id: 8,
      name: 'Stickers Personalizados',
      price: 45,
      image: '🎨',
      category: 'stickers',
      description: 'Crea tus propios diseños',
      popular: true,
      customizable: true
    },
    {
      id: 9,
      name: 'Taza Empresarial',
      price: 110,
      image: '💼',
      category: 'empresariales',
      description: 'Ideal para regalos corporativos',
      popular: false,
      customizable: true
    },
    {
      id: 10,
      name: 'Taza Vintage Retro',
      price: 80,
      image: '📻',
      category: 'vintage',
      description: 'Diseños retro años 80s-90s',
      popular: true,
      customizable: true
    }
  ]

  const categories = [
    { id: 'all', name: 'Todos los Productos', emoji: '🏷️', count: products.length },
    { id: 'familiares', name: 'Familiares', emoji: '👨‍👩‍👧‍👦', count: products.filter(p => p.category === 'familiares').length },
    { id: 'romanticas', name: 'Románticas', emoji: '❤️', count: products.filter(p => p.category === 'romanticas').length },
    { id: 'modernas', name: 'Modernas', emoji: '⚡', count: products.filter(p => p.category === 'modernas').length },
    { id: 'stickers', name: 'Stickers', emoji: '🛍️', count: products.filter(p => p.category === 'stickers').length },
    { id: 'premium', name: 'Premium', emoji: '💎', count: products.filter(p => p.category === 'premium').length },
    { id: 'divertidas', name: 'Divertidas', emoji: '🎂', count: products.filter(p => p.category === 'divertidas').length },
    { id: 'empresariales', name: 'Empresariales', emoji: '💼', count: products.filter(p => p.category === 'empresariales').length },
    { id: 'vintage', name: 'Vintage', emoji: '📻', count: products.filter(p => p.category === 'vintage').length }
  ]

  // Filtrar productos
  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div style={{
      minHeight: 'calc(100vh - 80px)',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      padding: '40px 20px'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Header del Catálogo */}
        <div style={{
          textAlign: 'center',
          marginBottom: '50px'
        }}>
          <h1 style={{
            fontSize: '42px',
            fontWeight: 'bold',
            margin: '0 0 10px 0',
            color: 'white'
          }}>
            Nuestro Catálogo
          </h1>
          <p style={{
            fontSize: '18px',
            margin: '0 0 30px 0',
            opacity: 0.9
          }}>
            Descubre nuestra colección exclusiva de tazas y stickers personalizados
          </p>

          {/* Barra de Búsqueda */}
          <div style={{
            maxWidth: '500px',
            margin: '0 auto 30px auto'
          }}>
            <input
              type="text"
              placeholder="🔍 Buscar productos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                padding: '15px 20px',
                borderRadius: '25px',
                border: '1px solid rgba(255,255,255,0.3)',
                backgroundColor: 'rgba(255,255,255,0.1)',
                color: 'white',
                fontSize: '16px',
                backdropFilter: 'blur(10px)'
              }}
            />
          </div>
        </div>

        {/* Filtros de Categorías */}
        <div style={{
          display: 'flex',
          gap: '15px',
          justifyContent: 'center',
          flexWrap: 'wrap',
          marginBottom: '50px'
        }}>
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              style={{
                backgroundColor: selectedCategory === category.id ? '#ff6b6b' : 'rgba(255,255,255,0.1)',
                color: 'white',
                border: '1px solid rgba(255,255,255,0.3)',
                padding: '12px 20px',
                borderRadius: '25px',
                cursor: 'pointer',
                backdropFilter: 'blur(10px)',
                fontSize: '15px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.3s ease'
              }}
            >
              <span>{category.emoji}</span>
              <span>{category.name}</span>
              <span style={{
                backgroundColor: 'rgba(255,255,255,0.2)',
                padding: '2px 8px',
                borderRadius: '10px',
                fontSize: '12px'
              }}>
                {category.count}
              </span>
            </button>
          ))}
        </div>

        {/* Contador de Resultados */}
        <div style={{
          textAlign: 'center',
          marginBottom: '30px',
          opacity: 0.8
        }}>
          Mostrando {filteredProducts.length} de {products.length} productos
        </div>

        {/* Grid de Productos */}
        {filteredProducts.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '60px 20px',
            backgroundColor: 'rgba(255,255,255,0.1)',
            borderRadius: '20px',
            backdropFilter: 'blur(15px)'
          }}>
            <div style={{ fontSize: '64px', marginBottom: '20px' }}>🔍</div>
            <h3 style={{ fontSize: '24px', margin: '0 0 15px 0' }}>
              No se encontraron productos
            </h3>
            <p style={{ opacity: 0.8, margin: '0 0 25px 0' }}>
              Intenta con otros términos de búsqueda o categorías
            </p>
            <button 
              onClick={() => {
                setSearchTerm('')
                setSelectedCategory('all')
              }}
              style={{
                backgroundColor: '#ff6b6b',
                color: 'white',
                border: 'none',
                padding: '12px 25px',
                borderRadius: '20px',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              Mostrar Todos los Productos
            </button>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '30px'
          }}>
            {filteredProducts.map(product => (
              <div key={product.id} style={{
                backgroundColor: 'rgba(255,255,255,0.1)',
                borderRadius: '20px',
                padding: '25px',
                backdropFilter: 'blur(15px)',
                border: '1px solid rgba(255,255,255,0.2)',
                textAlign: 'center',
                transition: 'transform 0.3s ease',
                position: 'relative'
              }}>
                {/* Botón de Favoritos */}
                <button 
                  onClick={() => toggleFavorite(product.id)}
                  style={{
                    position: 'absolute',
                    top: '15px',
                    left: '15px',
                    backgroundColor: 'rgba(255,255,255,0.2)',
                    color: 'white',
                    border: 'none',
                    padding: '8px',
                    borderRadius: '50%',
                    cursor: 'pointer',
                    fontSize: '16px'
                  }}
                >
                  {favorites.includes(product.id) ? '❤️' : '🤍'}
                </button>

                {/* Etiqueta Popular */}
                {product.popular && (
                  <div style={{
                    position: 'absolute',
                    top: '15px',
                    right: '15px',
                    backgroundColor: '#ff6b6b',
                    color: 'white',
                    padding: '5px 10px',
                    borderRadius: '15px',
                    fontSize: '12px',
                    fontWeight: 'bold'
                  }}>
                    POPULAR
                  </div>
                )}

                {/* Imagen del Producto */}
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

                {/* Información del Producto */}
                <h3 style={{
                  margin: '0 0 10px 0',
                  fontSize: '20px',
                  fontWeight: 'bold',
                  color: 'white'
                }}>
                  {product.name}
                </h3>

                <p style={{
                  margin: '0 0 15px 0',
                  opacity: 0.8,
                  fontSize: '14px',
                  lineHeight: '1.4',
                  minHeight: '40px'
                }}>
                  {product.description}
                </p>

                {/* Badges */}
                <div style={{
                  display: 'flex',
                  gap: '8px',
                  justifyContent: 'center',
                  marginBottom: '20px',
                  flexWrap: 'wrap'
                }}>
                  <span style={{
                    backgroundColor: 'rgba(255,255,255,0.2)',
                    padding: '4px 10px',
                    borderRadius: '12px',
                    fontSize: '12px'
                  }}>
                    {product.category}
                  </span>
                  {product.customizable && (
                    <span style={{
                      backgroundColor: 'rgba(255,215,0,0.2)',
                      color: '#ffd700',
                      padding: '4px 10px',
                      borderRadius: '12px',
                      fontSize: '12px'
                    }}>
                      Personalizable
                    </span>
                  )}
                </div>

                {/* Precio y Acciones */}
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
                    {product.customizable ? (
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
                    ) : (
                      <button 
                        onClick={() => addToCart(product)}
                        style={{
                          backgroundColor: '#ff6b6b',
                          color: 'white',
                          border: 'none',
                          padding: '10px 20px',
                          borderRadius: '20px',
                          cursor: 'pointer',
                          fontWeight: 'bold',
                          fontSize: '14px'
                        }}
                      >
                        Agregar al Carrito
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Información de Envío */}
        <div style={{
          marginTop: '60px',
          padding: '30px',
          backgroundColor: 'rgba(255,255,255,0.1)',
          borderRadius: '20px',
          backdropFilter: 'blur(15px)',
          textAlign: 'center'
        }}>
          <h3 style={{ margin: '0 0 15px 0', fontSize: '20px' }}>
            🚚 Envío a Todo Guatemala
          </h3>
          <p style={{ margin: '0', opacity: 0.8 }}>
            Envío gratuito en compras mayores a Q200 • Entrega en 2-3 días hábiles
          </p>
        </div>
      </div>
    </div>
  )
}