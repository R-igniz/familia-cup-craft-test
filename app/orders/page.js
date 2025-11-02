'use client'
import { useState, useEffect } from 'react'

export default function Orders() {
  const [orders, setOrders] = useState([])
  const [customerEmail, setCustomerEmail] = useState('')
  const [searching, setSearching] = useState(false)

  const searchOrders = () => {
    if (!customerEmail.trim()) {
      alert('Por favor ingresa tu email para buscar tus pedidos')
      return
    }

    setSearching(true)
    
    // Simular búsqueda (en una app real sería una API)
    setTimeout(() => {
      const allOrders = JSON.parse(localStorage.getItem('familia-cup-craft-orders') || '[]')
      const customerOrders = allOrders.filter(order => 
        order.customer.email.toLowerCase() === customerEmail.toLowerCase()
      )
      
      setOrders(customerOrders)
      setSearching(false)
    }, 1000)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'pendiente': return '#f59e0b'
      case 'procesando': return '#3b82f6'
      case 'completado': return '#10b981'
      case 'cancelado': return '#ef4444'
      default: return '#6b7280'
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('es-GT', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div style={{
      minHeight: 'calc(100vh - 80px)',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      padding: '40px 20px'
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h1 style={{
            fontSize: '42px',
            fontWeight: 'bold',
            margin: '0 0 10px 0'
          }}>
            Mis Pedidos
          </h1>
          <p style={{ fontSize: '18px', opacity: 0.9, margin: 0 }}>
            Consulta el estado de tus pedidos anteriores
          </p>
        </div>

        {/* Buscador */}
        <div style={{
          backgroundColor: 'rgba(255,255,255,0.1)',
          padding: '30px',
          borderRadius: '20px',
          backdropFilter: 'blur(15px)',
          marginBottom: '40px',
          textAlign: 'center'
        }}>
          <h3 style={{ margin: '0 0 20px 0', fontSize: '24px' }}>
            🔍 Buscar Mis Pedidos
          </h3>
          <p style={{ opacity: 0.8, margin: '0 0 25px 0' }}>
            Ingresa el email que usaste al hacer tu pedido
          </p>
          
          <div style={{
            display: 'flex',
            gap: '15px',
            justifyContent: 'center',
            alignItems: 'center',
            flexWrap: 'wrap'
          }}>
            <input
              type="email"
              placeholder="tu@email.com"
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              style={{
                padding: '15px 20px',
                borderRadius: '25px',
                border: '1px solid rgba(255,255,255,0.3)',
                backgroundColor: 'rgba(255,255,255,0.1)',
                color: 'white',
                fontSize: '16px',
                minWidth: '300px',
                backdropFilter: 'blur(10px)'
              }}
            />
            <button
              onClick={searchOrders}
              disabled={searching}
              style={{
                backgroundColor: searching ? '#666' : '#ff6b6b',
                color: 'white',
                border: 'none',
                padding: '15px 30px',
                borderRadius: '25px',
                cursor: searching ? 'not-allowed' : 'pointer',
                fontWeight: 'bold',
                fontSize: '16px',
                opacity: searching ? 0.6 : 1
              }}
            >
              {searching ? 'Buscando...' : 'Buscar Pedidos'}
            </button>
          </div>
        </div>

        {/* Resultados */}
        {searching ? (
          <div style={{
            textAlign: 'center',
            padding: '60px 20px'
          }}>
            <div style={{ fontSize: '48px', marginBottom: '20px' }}>⏳</div>
            <h3>Buscando tus pedidos...</h3>
          </div>
        ) : orders.length > 0 ? (
          <div style={{
            backgroundColor: 'rgba(255,255,255,0.1)',
            borderRadius: '20px',
            padding: '30px',
            backdropFilter: 'blur(15px)'
          }}>
            <h3 style={{ margin: '0 0 25px 0', fontSize: '24px' }}>
              📦 Tus Pedidos ({orders.length})
            </h3>
            
            <div style={{ display: 'grid', gap: '20px' }}>
              {orders.map(order => (
                <div key={order.orderNumber} style={{
                  backgroundColor: 'rgba(255,255,255,0.05)',
                  padding: '25px',
                  borderRadius: '15px',
                  border: '1px solid rgba(255,255,255,0.1)'
                }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: '15px',
                    flexWrap: 'wrap',
                    gap: '15px'
                  }}>
                    <div>
                      <h4 style={{ margin: '0 0 8px 0', fontSize: '18px' }}>
                        Pedido: {order.orderNumber}
                      </h4>
                      <p style={{ margin: '0 0 5px 0', opacity: 0.8 }}>
                        <strong>Fecha:</strong> {formatDate(order.createdAt)}
                      </p>
                      <p style={{ margin: '0 0 5px 0', opacity: 0.8 }}>
                        <strong>Total:</strong> Q{order.total}
                      </p>
                      <p style={{ margin: '0', opacity: 0.8 }}>
                        <strong>Artículos:</strong> {order.items.length}
                      </p>
                    </div>
                    
                    <div style={{ textAlign: 'right' }}>
                      <span style={{
                        backgroundColor: getStatusColor(order.status),
                        color: 'white',
                        padding: '8px 16px',
                        borderRadius: '15px',
                        fontSize: '14px',
                        fontWeight: 'bold'
                      }}>
                        {order.status.toUpperCase()}
                      </span>
                    </div>
                  </div>

                  {/* Items del Pedido */}
                  <div style={{ marginBottom: '20px' }}>
                    <h5 style={{ margin: '0 0 10px 0', fontSize: '16px' }}>Productos:</h5>
                    <div style={{ display: 'grid', gap: '10px' }}>
                      {order.items.map((item, index) => (
                        <div key={index} style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          padding: '10px',
                          backgroundColor: 'rgba(255,255,255,0.05)',
                          borderRadius: '10px'
                        }}>
                          <div style={{
                            width: '40px',
                            height: '40px',
                            backgroundColor: item.customization?.color || 'rgba(255,255,255,0.2)',
                            borderRadius: '8px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '16px'
                          }}>
                            {item.product.image}
                          </div>
                          <div style={{ flex: 1 }}>
                            <div style={{ fontWeight: 'bold', fontSize: '14px' }}>
                              {item.product.name}
                            </div>
                            <div style={{ fontSize: '12px', opacity: 0.8 }}>
                              Cantidad: {item.quantity}
                              {item.customization && ' • Personalizado'}
                            </div>
                          </div>
                          <div style={{ 
                            fontWeight: 'bold', 
                            color: '#ffd89b',
                            fontSize: '14px'
                          }}>
                            Q{(item.customization?.totalPrice || item.product.price) * item.quantity}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Información de Entrega */}
                  <div style={{
                    backgroundColor: 'rgba(255,255,255,0.05)',
                    padding: '15px',
                    borderRadius: '10px',
                    fontSize: '14px'
                  }}>
                    <strong>📮 Dirección de entrega:</strong><br/>
                    {order.customer.direccion}
                    {order.customer.ciudad && `, ${order.customer.ciudad}`}
                    {order.customer.departamento && `, ${order.customer.departamento}`}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : customerEmail && !searching ? (
          <div style={{
            textAlign: 'center',
            padding: '60px 20px',
            backgroundColor: 'rgba(255,255,255,0.1)',
            borderRadius: '20px',
            backdropFilter: 'blur(15px)'
          }}>
            <div style={{ fontSize: '64px', marginBottom: '20px' }}>📭</div>
            <h3 style={{ margin: '0 0 15px 0' }}>No se encontraron pedidos</h3>
            <p style={{ opacity: 0.8, margin: '0 0 25px 0' }}>
              No hay pedidos asociados al email: <strong>{customerEmail}</strong>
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
              Realizar Mi Primer Pedido
            </a>
          </div>
        ) : null}
      </div>
    </div>
  )
}