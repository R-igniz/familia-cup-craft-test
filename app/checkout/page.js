'use client'
import { useState, useEffect } from 'react'

export default function Checkout() {
  const [cart, setCart] = useState([])
  const [customerInfo, setCustomerInfo] = useState({
    nombre: '',
    email: '',
    telefono: '',
    direccion: '',
    ciudad: '',
    departamento: '',
    notas: ''
  })
  const [orderComplete, setOrderComplete] = useState(false)
  const [orderNumber, setOrderNumber] = useState('')

  // Cargar carrito
  useEffect(() => {
    const savedCart = localStorage.getItem('familia-cup-craft-cart')
    if (savedCart) {
      setCart(JSON.parse(savedCart))
    }
  }, [])

  const getCartTotal = () => {
    return cart.reduce((total, item) => {
      const itemPrice = item.customization?.totalPrice || item.product.price
      return total + (itemPrice * item.quantity)
    }, 0)
  }

  const shippingCost = getCartTotal() > 200 ? 0 : 25
  const finalTotal = getCartTotal() + shippingCost

  const handleInputChange = (field, value) => {
    setCustomerInfo(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const generateOrderNumber = () => {
    return 'FCC-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5).toUpperCase()
  }

  const handleSubmitOrder = (e) => {
    e.preventDefault()
    
    // Validaciones básicas
    if (!customerInfo.nombre || !customerInfo.email || !customerInfo.telefono || !customerInfo.direccion) {
      alert('Por favor completa todos los campos obligatorios')
      return
    }

    // Generar número de pedido
    const newOrderNumber = generateOrderNumber()
    setOrderNumber(newOrderNumber)

    // Crear objeto de pedido
    const order = {
      orderNumber: newOrderNumber,
      customer: customerInfo,
      items: cart,
      total: finalTotal,
      status: 'pendiente',
      createdAt: new Date().toISOString(),
      estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString() // 3 días
    }

    // Guardar pedido en localStorage
    const existingOrders = JSON.parse(localStorage.getItem('familia-cup-craft-orders') || '[]')
    const updatedOrders = [...existingOrders, order]
    localStorage.setItem('familia-cup-craft-orders', JSON.stringify(updatedOrders))

    // Limpiar carrito
    localStorage.removeItem('familia-cup-craft-cart')
    
    // Mostrar confirmación
    setOrderComplete(true)
  }

  if (cart.length === 0 && !orderComplete) {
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
          maxWidth: '600px',
          margin: '0 auto'
        }}>
          <div style={{ fontSize: '64px', marginBottom: '20px' }}>🛒</div>
          <h2 style={{ margin: '0 0 15px 0', fontSize: '28px' }}>Carrito Vacío</h2>
          <p style={{ opacity: 0.8, margin: '0 0 30px 0' }}>
            Agrega algunos productos antes de proceder al checkout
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
            Ir al Catálogo
          </a>
        </div>
      </div>
    )
  }

  if (orderComplete) {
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
          maxWidth: '600px',
          margin: '0 auto'
        }}>
          <div style={{ fontSize: '64px', marginBottom: '20px' }}>🎉</div>
          <h2 style={{ margin: '0 0 15px 0', fontSize: '28px' }}>¡Pedido Confirmado!</h2>
          <p style={{ fontSize: '18px', margin: '0 0 10px 0' }}>
            <strong>Número de Pedido:</strong> {orderNumber}
          </p>
          <p style={{ opacity: 0.8, margin: '0 0 20px 0' }}>
            Te contactaremos dentro de las próximas 24 horas para coordinar la entrega
          </p>
          <div style={{
            backgroundColor: 'rgba(255,255,255,0.1)',
            padding: '20px',
            borderRadius: '15px',
            margin: '20px 0',
            textAlign: 'left'
          }}>
            <h4 style={{ margin: '0 0 10px 0' }}>Resumen del Pedido:</h4>
            <p><strong>Total:</strong> Q{finalTotal}</p>
            <p><strong>Artículos:</strong> {cart.length}</p>
            <p><strong>Entrega estimada:</strong> 2-3 días hábiles</p>
          </div>
          <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="/" style={{
              backgroundColor: '#ff6b6b',
              color: 'white',
              padding: '12px 25px',
              borderRadius: '20px',
              textDecoration: 'none',
              fontWeight: 'bold'
            }}>
              Ir al Inicio
            </a>
            <a href="/catalog" style={{
              backgroundColor: 'transparent',
              color: 'white',
              border: '2px solid white',
              padding: '12px 25px',
              borderRadius: '20px',
              textDecoration: 'none',
              fontWeight: 'bold'
            }}>
              Seguir Comprando
            </a>
          </div>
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
        <h1 style={{
          textAlign: 'center',
          fontSize: '42px',
          margin: '0 0 10px 0',
          fontWeight: 'bold'
        }}>
          Finalizar Compra
        </h1>
        <p style={{
          textAlign: 'center',
          fontSize: '18px',
          margin: '0 0 40px 0',
          opacity: 0.9
        }}>
          Completa tu información para procesar el pedido
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '40px',
          alignItems: 'start'
        }}>
          
          {/* Formulario de Información */}
          <div style={{
            backgroundColor: 'rgba(255,255,255,0.1)',
            padding: '30px',
            borderRadius: '20px',
            backdropFilter: 'blur(15px)'
          }}>
            <h3 style={{ margin: '0 0 25px 0', fontSize: '24px' }}>Información de Contacto</h3>
            
            <form onSubmit={handleSubmitOrder}>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                  Nombre Completo *
                </label>
                <input
                  type="text"
                  value={customerInfo.nombre}
                  onChange={(e) => handleInputChange('nombre', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 15px',
                    borderRadius: '10px',
                    border: '1px solid rgba(255,255,255,0.3)',
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    color: 'white',
                    fontSize: '16px'
                  }}
                  required
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                  Email *
                </label>
                <input
                  type="email"
                  value={customerInfo.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 15px',
                    borderRadius: '10px',
                    border: '1px solid rgba(255,255,255,0.3)',
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    color: 'white',
                    fontSize: '16px'
                  }}
                  required
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                  Teléfono *
                </label>
                <input
                  type="tel"
                  value={customerInfo.telefono}
                  onChange={(e) => handleInputChange('telefono', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 15px',
                    borderRadius: '10px',
                    border: '1px solid rgba(255,255,255,0.3)',
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    color: 'white',
                    fontSize: '16px'
                  }}
                  required
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                  Dirección Completa *
                </label>
                <textarea
                  value={customerInfo.direccion}
                  onChange={(e) => handleInputChange('direccion', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 15px',
                    borderRadius: '10px',
                    border: '1px solid rgba(255,255,255,0.3)',
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    color: 'white',
                    fontSize: '16px',
                    resize: 'vertical',
                    height: '80px'
                  }}
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '20px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                    Ciudad
                  </label>
                  <input
                    type="text"
                    value={customerInfo.ciudad}
                    onChange={(e) => handleInputChange('ciudad', e.target.value)}
                    style={{
                      width: '100%',
                      padding: '12px 15px',
                      borderRadius: '10px',
                      border: '1px solid rgba(255,255,255,0.3)',
                      backgroundColor: 'rgba(255,255,255,0.1)',
                      color: 'white',
                      fontSize: '16px'
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                    Departamento
                  </label>
                  <input
                    type="text"
                    value={customerInfo.departamento}
                    onChange={(e) => handleInputChange('departamento', e.target.value)}
                    style={{
                      width: '100%',
                      padding: '12px 15px',
                      borderRadius: '10px',
                      border: '1px solid rgba(255,255,255,0.3)',
                      backgroundColor: 'rgba(255,255,255,0.1)',
                      color: 'white',
                      fontSize: '16px'
                    }}
                  />
                </div>
              </div>

              <div style={{ marginBottom: '30px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                  Notas Adicionales (Opcional)
                </label>
                <textarea
                  value={customerInfo.notas}
                  onChange={(e) => handleInputChange('notas', e.target.value)}
                  placeholder="Instrucciones especiales para la entrega..."
                  style={{
                    width: '100%',
                    padding: '12px 15px',
                    borderRadius: '10px',
                    border: '1px solid rgba(255,255,255,0.3)',
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    color: 'white',
                    fontSize: '16px',
                    resize: 'vertical',
                    height: '80px'
                  }}
                />
              </div>

              <button 
                type="submit"
                style={{
                  backgroundColor: '#ff6b6b',
                  color: 'white',
                  border: 'none',
                  padding: '15px 30px',
                  borderRadius: '25px',
                  fontSize: '18px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  width: '100%'
                }}
              >
                Confirmar Pedido - Q{finalTotal}
              </button>
            </form>
          </div>

          {/* Resumen del Pedido */}
          <div style={{
            backgroundColor: 'rgba(255,255,255,0.1)',
            padding: '30px',
            borderRadius: '20px',
            backdropFilter: 'blur(15px)'
          }}>
            <h3 style={{ margin: '0 0 25px 0', fontSize: '24px' }}>Resumen del Pedido</h3>
            
            {/* Items del Carrito */}
            <div style={{ marginBottom: '25px' }}>
              {cart.map(item => (
                <div key={item.id} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '15px',
                  padding: '15px 0',
                  borderBottom: '1px solid rgba(255,255,255,0.2)'
                }}>
                  <div style={{
                    width: '50px',
                    height: '50px',
                    backgroundColor: item.customization?.color || 'rgba(255,255,255,0.2)',
                    borderRadius: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '18px'
                  }}>
                    {item.product.image}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 'bold', fontSize: '14px' }}>{item.product.name}</div>
                    <div style={{ fontSize: '12px', opacity: 0.8 }}>Cantidad: {item.quantity}</div>
                  </div>
                  <div style={{ fontWeight: 'bold', color: '#ffd89b' }}>
                    Q{(item.customization?.totalPrice || item.product.price) * item.quantity}
                  </div>
                </div>
              ))}
            </div>

            {/* Totales */}
            <div style={{
              borderTop: '2px solid rgba(255,255,255,0.3)',
              paddingTop: '20px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span>Subtotal:</span>
                <span>Q{getCartTotal()}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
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
                <span style={{ color: '#ffd89b' }}>Q{finalTotal}</span>
              </div>
            </div>

            {/* Información de Entrega */}
            <div style={{
              backgroundColor: 'rgba(255,255,255,0.1)',
              padding: '15px',
              borderRadius: '10px',
              marginTop: '20px'
            }}>
              <h4 style={{ margin: '0 0 10px 0', fontSize: '16px' }}>🚚 Información de Entrega</h4>
              <p style={{ margin: '0', fontSize: '14px', opacity: 0.8 }}>
                • Entrega en 2-3 días hábiles<br/>
                • Envío gratis sobre Q200<br/>
                • Pago contra entrega
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}