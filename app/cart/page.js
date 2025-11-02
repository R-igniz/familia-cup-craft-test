'use client'
import { useState, useEffect } from 'react'

export default function Cart() {
  const [cart, setCart] = useState([])
  const [loading, setLoading] = useState(true)

  // Cargar carrito desde localStorage CON DEPURACIÓN
  useEffect(() => {
    console.log('🔄 Cargando carrito...')
    
    const loadCart = () => {
      try {
        const savedCart = localStorage.getItem('familia-cup-craft-cart')
        console.log('📥 Datos de localStorage:', savedCart)
        
        if (savedCart) {
          const parsedCart = JSON.parse(savedCart)
          console.log('📦 Carrito parseado:', parsedCart)
          setCart(parsedCart)
        } else {
          console.log('❌ No hay carrito en localStorage')
          setCart([])
        }
      } catch (error) {
        console.error('💥 Error al cargar carrito:', error)
        setCart([])
      } finally {
        setLoading(false)
      }
    }

    // Cargar al inicio
    loadCart()

    // Escuchar cambios en localStorage
    window.addEventListener('storage', loadCart)
    
    // También escuchar nuestro evento personalizado
    window.addEventListener('cartUpdated', loadCart)
    
    return () => {
      window.removeEventListener('storage', loadCart)
      window.removeEventListener('cartUpdated', loadCart)
    }
  }, [])

  // Función mejorada para forzar actualización
  const forceReload = () => {
    console.log('🔄 Forzando recarga del carrito...')
    const savedCart = localStorage.getItem('familia-cup-craft-cart')
    console.log('📥 Datos actuales:', savedCart)
    if (savedCart) {
      setCart(JSON.parse(savedCart))
    }
  }

  const removeFromCart = (itemId) => {
    console.log('🗑️ Eliminando item:', itemId)
    const newCart = cart.filter(item => item.id !== itemId)
    setCart(newCart)
    localStorage.setItem('familia-cup-craft-cart', JSON.stringify(newCart))
    window.dispatchEvent(new Event('cartUpdated'))
  }

  const updateQuantity = (itemId, newQuantity) => {
    console.log('📊 Actualizando cantidad:', itemId, newQuantity)
    if (newQuantity < 1) {
      removeFromCart(itemId)
      return
    }
    const newCart = cart.map(item => 
      item.id === itemId ? { ...item, quantity: newQuantity } : item
    )
    setCart(newCart)
    localStorage.setItem('familia-cup-craft-cart', JSON.stringify(newCart))
    window.dispatchEvent(new Event('cartUpdated'))
  }

  const clearCart = () => {
    console.log('🧹 Limpiando carrito')
    setCart([])
    localStorage.setItem('familia-cup-craft-cart', JSON.stringify([]))
    window.dispatchEvent(new Event('cartUpdated'))
  }

  const getCartTotal = () => {
    return cart.reduce((total, item) => {
      const itemPrice = item.customization?.totalPrice || item.product.price
      return total + (itemPrice * item.quantity)
    }, 0)
  }

  const getCartItemsCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0)
  }

  const handleCheckout = () => {
    alert('¡Gracias por tu compra! En Familia Cup & Craft nos pondremos en contacto contigo para coordinar la entrega.')
    clearCart()
  }

  // Componente SocialShare (se mantiene igual)
  function SocialShare() {
    // ... (código igual que antes)
  }

  const total = getCartTotal()
  const shippingCost = total > 200 ? 0 : 25
  const finalTotal = total + shippingCost
  const itemCount = getCartItemsCount()

if (loading) {
  return (
    <div style={{
      minHeight: 'calc(100vh - 80px)',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      padding: '40px 20px',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'column'
    }}>
      <div style={{
        backgroundColor: 'rgba(255,255,255,0.1)',
        padding: '50px 40px',
        borderRadius: '20px',
        backdropFilter: 'blur(15px)',
        textAlign: 'center'
      }}>
        <div style={{ 
          fontSize: '48px', 
          marginBottom: '20px',
          animation: 'pulse 2s infinite'
        }}>
          ⏳
        </div>
        <h2 style={{ margin: '0 0 15px 0' }}>Cargando tu carrito...</h2>
        <p style={{ opacity: 0.8, margin: 0 }}>
          Preparando tus productos seleccionados
        </p>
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
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        
        {/* Botón de depuración */}
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <button 
            onClick={forceReload}
            style={{
              backgroundColor: '#4ecdc4',
              color: 'white',
              border: 'none',
              padding: '8px 16px',
              borderRadius: '15px',
              cursor: 'pointer',
              fontSize: '12px',
              marginBottom: '10px'
            }}
          >
            🔄 Recargar Carrito
          </button>
          
          {itemCount > 0 && (
            <span style={{
              backgroundColor: '#ff6b6b',
              color: 'white',
              padding: '8px 16px',
              borderRadius: '20px',
              fontSize: '14px',
              fontWeight: 'bold'
            }}>
              {itemCount} producto{itemCount !== 1 ? 's' : ''} en el carrito
            </span>
          )}
        </div>

        <h1 style={{
          textAlign: 'center',
          fontSize: '42px',
          margin: '0 0 10px 0',
          fontWeight: 'bold'
        }}>
          Tu Carrito de Compra
        </h1>
        <p style={{
          textAlign: 'center',
          fontSize: '18px',
          margin: '0 0 40px 0',
          opacity: 0.9
        }}>
          Revisa tus productos antes de finalizar tu pedido
        </p>

        {cart.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '60px 20px',
            backgroundColor: 'rgba(255,255,255,0.1)',
            borderRadius: '20px',
            backdropFilter: 'blur(15px)'
          }}>
            <div style={{ fontSize: '64px', marginBottom: '20px' }}>🛒</div>
            <h3 style={{ fontSize: '24px', margin: '0 0 15px 0' }}>
              Tu carrito está vacío
            </h3>
            <p style={{ opacity: 0.8, margin: '0 0 25px 0' }}>
              Agrega algunos productos increíbles de Familia Cup & Craft
            </p>
            <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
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
              <button 
                onClick={forceReload}
                style={{
                  backgroundColor: '#4ecdc4',
                  color: 'white',
                  border: 'none',
                  padding: '15px 30px',
                  borderRadius: '25px',
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
              >
                Reintentar Carga
              </button>
            </div>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gap: '30px'
          }}>
            {/* Lista de Productos */}
            <div style={{
              backgroundColor: 'rgba(255,255,255,0.1)',
              borderRadius: '20px',
              padding: '30px',
              backdropFilter: 'blur(15px)'
            }}>
              {cart.map(item => (
                <div key={item.id} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '20px',
                  padding: '20px 0',
                  borderBottom: '1px solid rgba(255,255,255,0.2)'
                }}>
                  <div style={{
                    width: '80px',
                    height: '80px',
                    backgroundColor: item.customization?.color || 'rgba(255,255,255,0.2)',
                    borderRadius: '15px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '24px',
                    backgroundImage: item.customization?.image ? `url(${item.customization.image})` : 'none',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    border: item.customization?.color ? `3px solid ${item.customization.color}` : 'none'
                  }}>
                    {!item.customization?.image && item.product.image}
                  </div>
                  <div style={{ flex: 1 }}>
                    <h4 style={{ margin: '0 0 5px 0', fontSize: '18px' }}>
                      {item.product.name}
                    </h4>
                    <p style={{ margin: 0, opacity: 0.8, fontSize: '14px' }}>
                      {item.customization ? 'Personalizada' : 'Estándar'}
                    </p>
                    {item.customization && (
                      <div style={{ fontSize: '12px', opacity: 0.7, marginTop: '5px' }}>
                        {item.customization.design && `Diseño: ${item.customization.design} • `}
                        {item.customization.size && `Tamaño: ${item.customization.size} • `}
                        {item.customization.message && `Mensaje: ${item.customization.message.substring(0, 20)}...`}
                        {item.customization.image && ` • Con imagen personalizada`}
                      </div>
                    )}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px'
                    }}>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        style={{
                          backgroundColor: 'rgba(255,255,255,0.2)',
                          color: 'white',
                          border: 'none',
                          width: '30px',
                          height: '30px',
                          borderRadius: '50%',
                          cursor: 'pointer'
                        }}
                      >
                        -
                      </button>
                      <span style={{ minWidth: '30px', textAlign: 'center' }}>
                        {item.quantity}
                      </span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        style={{
                          backgroundColor: 'rgba(255,255,255,0.2)',
                          color: 'white',
                          border: 'none',
                          width: '30px',
                          height: '30px',
                          borderRadius: '50%',
                          cursor: 'pointer'
                        }}
                      >
                        +
                      </button>
                    </div>
                    <span style={{
                      fontWeight: 'bold',
                      color: '#ffd89b',
                      minWidth: '80px',
                      textAlign: 'right'
                    }}>
                      Q{(item.customization?.totalPrice || item.product.price) * item.quantity}
                    </span>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      style={{
                        backgroundColor: 'rgba(255,255,255,0.2)',
                        color: 'white',
                        border: 'none',
                        padding: '8px 12px',
                        borderRadius: '10px',
                        cursor: 'pointer',
                        fontSize: '12px'
                      }}
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Resumen del Pedido */}
            <div style={{
              backgroundColor: 'rgba(255,255,255,0.1)',
              borderRadius: '20px',
              padding: '30px',
              backdropFilter: 'blur(15px)'
            }}>
              <h3 style={{ margin: '0 0 20px 0', fontSize: '24px' }}>
                Resumen del Pedido
              </h3>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '10px'
              }}>
                <span>Subtotal:</span>
                <span>Q{total}</span>
              </div>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '10px'
              }}>
                <span>Envío:</span>
                <span>{shippingCost === 0 ? 'GRATIS' : `Q${shippingCost}`}</span>
              </div>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '20px',
                paddingTop: '10px',
                borderTop: '1px solid rgba(255,255,255,0.2)',
                fontWeight: 'bold',
                fontSize: '18px'
              }}>
                <span>Total:</span>
                <span style={{ color: '#ffd89b' }}>
                  Q{finalTotal}
                </span>
              </div>
              
              <button 
                onClick={() => window.location.href = '/checkout'}
                style={{
                  backgroundColor: '#ff6b6b',
                  color: 'white',
                  border: 'none',
                  padding: '18px 30px',
                  borderRadius: '25px',
                  fontSize: '18px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  width: '100%',
                  marginBottom: '15px'
                }}
              >
                Finalizar Compra
              </button>

              <button 
                onClick={clearCart}
                style={{
                  backgroundColor: 'transparent',
                  color: 'white',
                  border: '1px solid rgba(255,255,255,0.3)',
                  padding: '12px 30px',
                  borderRadius: '25px',
                  fontSize: '14px',
                  cursor: 'pointer',
                  width: '100%'
                }}
              >
                Vaciar Carrito
              </button>
            </div>

            {/* Compartir en Redes */}
            <div style={{
              backgroundColor: 'rgba(255,255,255,0.1)',
              borderRadius: '20px',
              padding: '30px',
              backdropFilter: 'blur(15px)',
              textAlign: 'center'
            }}>
              <h3 style={{ margin: '0 0 20px 0', fontSize: '20px' }}>
                ¿Te gustan nuestros productos? ¡Compártelos!
              </h3>
              <SocialShare />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}