'use client'
import { useState, useEffect } from 'react'

export default function Admin() {
  const [orders, setOrders] = useState([])
  const [products, setProducts] = useState([])
  const [activeTab, setActiveTab] = useState('orders')
  const [stats, setStats] = useState({
    totalOrders: 0,
    pendingOrders: 0,
    completedOrders: 0,
    totalRevenue: 0
  })

  // Cargar datos
  useEffect(() => {
    loadOrders()
    loadProducts()
  }, [])

  const loadOrders = () => {
    const savedOrders = JSON.parse(localStorage.getItem('familia-cup-craft-orders') || '[]')
    setOrders(savedOrders)
    calculateStats(savedOrders)
  }

  const loadProducts = () => {
    // Podemos cargar productos de localStorage o usar datos estáticos
    const sampleProducts = [
      {
        id: 1,
        name: 'Taza Familiar Personalizada',
        price: 85,
        category: 'familiares',
        stock: 50,
        sales: 12
      },
      {
        id: 2,
        name: 'Taza Romántica Corazones',
        price: 95,
        category: 'romanticas',
        stock: 30,
        sales: 8
      },
      {
        id: 3,
        name: 'Pack Stickers Familia',
        price: 25,
        category: 'stickers',
        stock: 100,
        sales: 25
      }
    ]
    setProducts(sampleProducts)
  }

  const calculateStats = (ordersList) => {
    const totalOrders = ordersList.length
    const pendingOrders = ordersList.filter(order => order.status === 'pendiente').length
    const completedOrders = ordersList.filter(order => order.status === 'completado').length
    const totalRevenue = ordersList.reduce((sum, order) => sum + order.total, 0)

    setStats({
      totalOrders,
      pendingOrders,
      completedOrders,
      totalRevenue
    })
  }

  const updateOrderStatus = (orderNumber, newStatus) => {
    const updatedOrders = orders.map(order => 
      order.orderNumber === orderNumber 
        ? { ...order, status: newStatus, updatedAt: new Date().toISOString() }
        : order
    )
    
    setOrders(updatedOrders)
    localStorage.setItem('familia-cup-craft-orders', JSON.stringify(updatedOrders))
    calculateStats(updatedOrders)
  }

  const deleteOrder = (orderNumber) => {
    if (confirm('¿Estás seguro de que quieres eliminar este pedido?')) {
      const updatedOrders = orders.filter(order => order.orderNumber !== orderNumber)
      setOrders(updatedOrders)
      localStorage.setItem('familia-cup-craft-orders', JSON.stringify(updatedOrders))
      calculateStats(updatedOrders)
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('es-GT', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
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

  return (
    <div style={{
      minHeight: 'calc(100vh - 80px)',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      padding: '40px 20px'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Header del Admin */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h1 style={{
            fontSize: '42px',
            fontWeight: 'bold',
            margin: '0 0 10px 0'
          }}>
            Panel de Administración
          </h1>
          <p style={{ fontSize: '18px', opacity: 0.9, margin: 0 }}>
            Gestiona pedidos y productos de Familia Cup & Craft
          </p>
        </div>

        {/* Estadísticas */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '20px',
          marginBottom: '40px'
        }}>
          <div style={{
            backgroundColor: 'rgba(255,255,255,0.1)',
            padding: '25px',
            borderRadius: '15px',
            backdropFilter: 'blur(10px)',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '32px', marginBottom: '10px' }}>📦</div>
            <h3 style={{ margin: '0 0 5px 0', fontSize: '24px' }}>{stats.totalOrders}</h3>
            <p style={{ margin: 0, opacity: 0.8 }}>Total Pedidos</p>
          </div>

          <div style={{
            backgroundColor: 'rgba(255,255,255,0.1)',
            padding: '25px',
            borderRadius: '15px',
            backdropFilter: 'blur(10px)',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '32px', marginBottom: '10px' }}>⏳</div>
            <h3 style={{ margin: '0 0 5px 0', fontSize: '24px' }}>{stats.pendingOrders}</h3>
            <p style={{ margin: 0, opacity: 0.8 }}>Pendientes</p>
          </div>

          <div style={{
            backgroundColor: 'rgba(255,255,255,0.1)',
            padding: '25px',
            borderRadius: '15px',
            backdropFilter: 'blur(10px)',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '32px', marginBottom: '10px' }}>✅</div>
            <h3 style={{ margin: '0 0 5px 0', fontSize: '24px' }}>{stats.completedOrders}</h3>
            <p style={{ margin: 0, opacity: 0.8 }}>Completados</p>
          </div>

          <div style={{
            backgroundColor: 'rgba(255,255,255,0.1)',
            padding: '25px',
            borderRadius: '15px',
            backdropFilter: 'blur(10px)',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '32px', marginBottom: '10px' }}>💰</div>
            <h3 style={{ margin: '0 0 5px 0', fontSize: '24px' }}>Q{stats.totalRevenue}</h3>
            <p style={{ margin: 0, opacity: 0.8 }}>Ingresos Totales</p>
          </div>
        </div>

        {/* Navegación de Pestañas */}
        <div style={{
          display: 'flex',
          gap: '10px',
          marginBottom: '30px',
          flexWrap: 'wrap'
        }}>
          <button
            onClick={() => setActiveTab('orders')}
            style={{
              backgroundColor: activeTab === 'orders' ? '#ff6b6b' : 'rgba(255,255,255,0.1)',
              color: 'white',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '20px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            📦 Pedidos ({orders.length})
          </button>
          <button
            onClick={() => setActiveTab('products')}
            style={{
              backgroundColor: activeTab === 'products' ? '#ff6b6b' : 'rgba(255,255,255,0.1)',
              color: 'white',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '20px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            🛍️ Productos
          </button>
        </div>

        {/* Contenido de Pestañas */}
        {activeTab === 'orders' && (
          <div style={{
            backgroundColor: 'rgba(255,255,255,0.1)',
            borderRadius: '20px',
            padding: '30px',
            backdropFilter: 'blur(15px)'
          }}>
            <h2 style={{ margin: '0 0 25px 0', fontSize: '28px' }}>Gestión de Pedidos</h2>
            
            {orders.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px' }}>
                <div style={{ fontSize: '48px', marginBottom: '20px' }}>📭</div>
                <h3 style={{ margin: '0 0 15px 0' }}>No hay pedidos aún</h3>
                <p style={{ opacity: 0.8 }}>Los pedidos aparecerán aquí cuando los clientes realicen compras</p>
              </div>
            ) : (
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
                          <strong>Cliente:</strong> {order.customer.nombre}
                        </p>
                        <p style={{ margin: '0 0 5px 0', opacity: 0.8 }}>
                          <strong>Email:</strong> {order.customer.email}
                        </p>
                        <p style={{ margin: '0 0 5px 0', opacity: 0.8 }}>
                          <strong>Teléfono:</strong> {order.customer.telefono}
                        </p>
                        <p style={{ margin: '0', opacity: 0.8 }}>
                          <strong>Fecha:</strong> {formatDate(order.createdAt)}
                        </p>
                      </div>
                      
                      <div style={{ textAlign: 'right' }}>
                        <span style={{
                          backgroundColor: getStatusColor(order.status),
                          color: 'white',
                          padding: '6px 12px',
                          borderRadius: '15px',
                          fontSize: '12px',
                          fontWeight: 'bold'
                        }}>
                          {order.status.toUpperCase()}
                        </span>
                        <div style={{ marginTop: '10px', fontSize: '20px', fontWeight: 'bold', color: '#ffd89b' }}>
                          Q{order.total}
                        </div>
                      </div>
                    </div>

                    {/* Items del Pedido */}
                    <div style={{ marginBottom: '20px' }}>
                      <h5 style={{ margin: '0 0 10px 0', fontSize: '16px' }}>Productos:</h5>
                      {order.items.map((item, index) => (
                        <div key={index} style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          padding: '8px 0',
                          borderBottom: '1px solid rgba(255,255,255,0.1)'
                        }}>
                          <div style={{
                            width: '30px',
                            height: '30px',
                            backgroundColor: 'rgba(255,255,255,0.2)',
                            borderRadius: '5px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '12px'
                          }}>
                            {item.product.image}
                          </div>
                          <div style={{ flex: 1, fontSize: '14px' }}>
                            {item.product.name} x{item.quantity}
                          </div>
                          <div style={{ fontSize: '14px', color: '#ffd89b' }}>
                            Q{(item.customization?.totalPrice || item.product.price) * item.quantity}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Acciones */}
                    <div style={{
                      display: 'flex',
                      gap: '10px',
                      flexWrap: 'wrap'
                    }}>
                      <select
                        value={order.status}
                        onChange={(e) => updateOrderStatus(order.orderNumber, e.target.value)}
                        style={{
                          backgroundColor: 'rgba(255,255,255,0.1)',
                          color: 'white',
                          border: '1px solid rgba(255,255,255,0.3)',
                          padding: '8px 12px',
                          borderRadius: '10px',
                          cursor: 'pointer'
                        }}
                      >
                        <option value="pendiente">Pendiente</option>
                        <option value="procesando">Procesando</option>
                        <option value="completado">Completado</option>
                        <option value="cancelado">Cancelado</option>
                      </select>

                      <button
                        onClick={() => deleteOrder(order.orderNumber)}
                        style={{
                          backgroundColor: 'rgba(239,68,68,0.2)',
                          color: '#ef4444',
                          border: '1px solid #ef4444',
                          padding: '8px 12px',
                          borderRadius: '10px',
                          cursor: 'pointer',
                          fontSize: '12px'
                        }}
                      >
                        🗑️ Eliminar
                      </button>

                      <button
                        onClick={() => {
                          const message = `Hola ${order.customer.nombre}, soy de Familia Cup & Craft. Tu pedido ${order.orderNumber} está ${order.status}. ¿Necesitas ayuda?`
                          window.open(`https://wa.me/502${order.customer.telefono}?text=${encodeURIComponent(message)}`, '_blank')
                        }}
                        style={{
                          backgroundColor: 'rgba(37,211,102,0.2)',
                          color: '#25D366',
                          border: '1px solid #25D366',
                          padding: '8px 12px',
                          borderRadius: '10px',
                          cursor: 'pointer',
                          fontSize: '12px'
                        }}
                      >
                        💚 WhatsApp
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'products' && (
          <div style={{
            backgroundColor: 'rgba(255,255,255,0.1)',
            borderRadius: '20px',
            padding: '30px',
            backdropFilter: 'blur(15px)'
          }}>
            <h2 style={{ margin: '0 0 25px 0', fontSize: '28px' }}>Gestión de Productos</h2>
            
            <div style={{ display: 'grid', gap: '15px' }}>
              {products.map(product => (
                <div key={product.id} style={{
                  backgroundColor: 'rgba(255,255,255,0.05)',
                  padding: '20px',
                  borderRadius: '15px',
                  border: '1px solid rgba(255,255,255,0.1)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '15px'
                }}>
                  <div>
                    <h4 style={{ margin: '0 0 5px 0', fontSize: '18px' }}>{product.name}</h4>
                    <p style={{ margin: '0 0 5px 0', opacity: 0.8 }}>
                      Categoría: {product.category} • Precio: Q{product.price}
                    </p>
                    <p style={{ margin: 0, opacity: 0.8 }}>
                      Stock: {product.stock} • Ventas: {product.sales}
                    </p>
                  </div>
                  
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    <button style={{
                      backgroundColor: 'rgba(59,130,246,0.2)',
                      color: '#3b82f6',
                      border: '1px solid #3b82f6',
                      padding: '8px 12px',
                      borderRadius: '10px',
                      cursor: 'pointer',
                      fontSize: '12px'
                    }}>
                      ✏️ Editar
                    </button>
                    <button style={{
                      backgroundColor: 'rgba(16,185,129,0.2)',
                      color: '#10b981',
                      border: '1px solid #10b981',
                      padding: '8px 12px',
                      borderRadius: '10px',
                      cursor: 'pointer',
                      fontSize: '12px'
                    }}>
                      📊 Estadísticas
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Agregar Nuevo Producto */}
            <div style={{
              backgroundColor: 'rgba(255,255,255,0.05)',
              padding: '25px',
              borderRadius: '15px',
              border: '2px dashed rgba(255,255,255,0.3)',
              textAlign: 'center',
              marginTop: '25px'
            }}>
              <div style={{ fontSize: '32px', marginBottom: '15px' }}>➕</div>
              <h4 style={{ margin: '0 0 10px 0' }}>Agregar Nuevo Producto</h4>
              <p style={{ margin: '0 0 20px 0', opacity: 0.8 }}>
                Próximamente podrás agregar nuevos productos desde aquí
              </p>
              <button style={{
                backgroundColor: '#ff6b6b',
                color: 'white',
                border: 'none',
                padding: '12px 24px',
                borderRadius: '20px',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}>
                Agregar Producto
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}