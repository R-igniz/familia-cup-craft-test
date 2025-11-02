'use client'
import { useState, useRef } from 'react'

export default function Customize() {
  const [design, setDesign] = useState('')
  const [color, setColor] = useState('#667eea')
  const [message, setMessage] = useState('')
  const [size, setSize] = useState('standard')
  const [customImage, setCustomImage] = useState(null)
  const [imagePreview, setImagePreview] = useState('')
  const fileInputRef = useRef(null)

  // Precios en Quetzales
  const basePrice = 85
  const sizePrices = {
    standard: 0,
    large: 15,
    premium: 30
  }

  const imagePrice = customImage ? 25 : 0
  const totalPrice = basePrice + sizePrices[size] + imagePrice

  // Manejar subida de imagen
  const handleImageUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
      setCustomImage(file)
      const reader = new FileReader()
      reader.onload = (e) => {
        setImagePreview(e.target.result)
      }
      reader.readAsDataURL(file)
    }
  }

  // Quitar imagen
  const removeImage = () => {
    setCustomImage(null)
    setImagePreview('')
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  // Función para agregar producto personalizado al carrito
  const addCustomToCart = () => {
    if (!design) {
      alert('Por favor selecciona un tipo de diseño')
      return
    }

    // Obtener carrito actual
    const currentCart = JSON.parse(localStorage.getItem('familia-cup-craft-cart') || '[]')
    
    // Crear producto personalizado
    const customProduct = {
      id: 1000 + Date.now(), // ID único
      name: `Taza ${design} Personalizada`,
      price: totalPrice,
      image: '🎨',
      category: 'personalizadas',
      description: 'Taza con diseño personalizado único'
    }

    // Crear item del carrito con personalización
    const cartItem = {
      id: Date.now(),
      product: customProduct,
      customization: {
        design: design,
        color: color,
        message: message,
        size: size,
        image: imagePreview, // Guardar la imagen como base64
        totalPrice: totalPrice
      },
      quantity: 1,
      addedAt: new Date().toISOString()
    }

    // Agregar al carrito
    const newCart = [...currentCart, cartItem]
    localStorage.setItem('familia-cup-craft-cart', JSON.stringify(newCart))
    
    // Mostrar confirmación
    alert(`¡Taza personalizada agregada al carrito por Q${totalPrice}!`)
    
    // Forzar actualización
    window.dispatchEvent(new Event('storage'))
    
    // Redirigir al carrito
    window.location.href = '/cart'
  }

  // Diseños prediseñados con imágenes de ejemplo
  const predefinedDesigns = [
    {
      name: 'Familiar',
      image: '👨‍👩‍👧‍👦',
      description: 'Perfecto para fotos familiares'
    },
    {
      name: 'Romántico', 
      image: '❤️',
      description: 'Diseños con corazones y amor'
    },
    {
      name: 'Divertido',
      image: '😊',
      description: 'Diseños alegres y coloridos'
    },
    {
      name: 'Elegante',
      image: '💎',
      description: 'Diseños sofisticados y minimalistas'
    },
    {
      name: 'Minimalista',
      image: '⚪',
      description: 'Diseños simples y modernos'
    }
  ]

  return (
    <div style={{
      minHeight: 'calc(100vh - 80px)',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      padding: '40px 20px'
    }}>
      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '40px',
        alignItems: 'start'
      }}>
        
        {/* Editor de Diseño */}
        <div style={{
          backgroundColor: 'rgba(255,255,255,0.1)',
          padding: '30px',
          borderRadius: '20px',
          backdropFilter: 'blur(15px)',
          border: '1px solid rgba(255,255,255,0.2)'
        }}>
          <h2 style={{
            margin: '0 0 25px 0',
            fontSize: '28px',
            fontWeight: 'bold',
            textAlign: 'center'
          }}>
            Personaliza Tu Taza
          </h2>

          {/* Selector de Tamaño */}
          <div style={{ marginBottom: '25px' }}>
            <label style={{
              display: 'block',
              marginBottom: '15px',
              fontWeight: 'bold',
              fontSize: '18px'
            }}>
              Tamaño de Taza:
            </label>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {[
                { value: 'standard', label: 'Standard Q85', price: 0 },
                { value: 'large', label: 'Grande +Q15', price: 15 },
                { value: 'premium', label: 'Premium +Q30', price: 30 }
              ].map(option => (
                <button
                  key={option.value}
                  onClick={() => setSize(option.value)}
                  style={{
                    backgroundColor: size === option.value ? '#ff6b6b' : 'rgba(255,255,255,0.2)',
                    color: 'white',
                    border: 'none',
                    padding: '12px 15px',
                    borderRadius: '15px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    flex: 1,
                    minWidth: '120px'
                  }}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Selector de Diseño Prediseñado */}
          <div style={{ marginBottom: '25px' }}>
            <label style={{
              display: 'block',
              marginBottom: '15px',
              fontWeight: 'bold',
              fontSize: '18px'
            }}>
              Diseños Prediseñados:
            </label>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(2, 1fr)', 
              gap: '10px',
              marginBottom: '15px'
            }}>
              {predefinedDesigns.map(designOption => (
                <button
                  key={designOption.name}
                  onClick={() => setDesign(designOption.name)}
                  style={{
                    backgroundColor: design === designOption.name ? '#4ecdc4' : 'rgba(255,255,255,0.1)',
                    color: 'white',
                    border: '1px solid rgba(255,255,255,0.3)',
                    padding: '15px 10px',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <div style={{ fontSize: '24px' }}>{designOption.image}</div>
                  <div>
                    <div style={{ fontWeight: 'bold', fontSize: '14px' }}>{designOption.name}</div>
                    <div style={{ fontSize: '11px', opacity: 0.8 }}>{designOption.description}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Subir Imagen Personalizada */}
          <div style={{ marginBottom: '25px' }}>
            <label style={{
              display: 'block',
              marginBottom: '10px',
              fontWeight: 'bold'
            }}>
              📷 Subir Imagen Personalizada (+Q25):
            </label>
            <div style={{
              border: '2px dashed rgba(255,255,255,0.3)',
              borderRadius: '10px',
              padding: '20px',
              textAlign: 'center',
              marginBottom: '10px'
            }}>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageUpload}
                accept="image/*"
                style={{ display: 'none' }}
              />
              {!imagePreview ? (
                <button
                  onClick={() => fileInputRef.current?.click()}
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    color: 'white',
                    border: 'none',
                    padding: '15px 20px',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    width: '100%'
                  }}
                >
                  📁 Haz clic para subir tu imagen
                </button>
              ) : (
                <div style={{ textAlign: 'center' }}>
                  <div style={{
                    width: '100px',
                    height: '100px',
                    margin: '0 auto 10px auto',
                    backgroundImage: `url(${imagePreview})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    borderRadius: '10px',
                    border: '2px solid white'
                  }} />
                  <button
                    onClick={removeImage}
                    style={{
                      backgroundColor: '#ff6b6b',
                      color: 'white',
                      border: 'none',
                      padding: '8px 15px',
                      borderRadius: '15px',
                      cursor: 'pointer',
                      fontSize: '12px'
                    }}
                  >
                    🗑️ Quitar Imagen
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Selector de Color */}
          <div style={{ marginBottom: '25px' }}>
            <label style={{
              display: 'block',
              marginBottom: '10px',
              fontWeight: 'bold'
            }}>
              Color de la Taza:
            </label>
            <input
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              style={{
                width: '100%',
                height: '50px',
                borderRadius: '10px',
                border: 'none',
                cursor: 'pointer'
              }}
            />
          </div>

          {/* Mensaje Personalizado */}
          <div style={{ marginBottom: '30px' }}>
            <label style={{
              display: 'block',
              marginBottom: '10px',
              fontWeight: 'bold'
            }}>
              ✏️ Mensaje Personalizado (Opcional):
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Escribe tu mensaje especial aquí..."
              style={{
                width: '100%',
                height: '80px',
                padding: '15px',
                borderRadius: '10px',
                border: '1px solid rgba(255,255,255,0.3)',
                backgroundColor: 'rgba(255,255,255,0.1)',
                color: 'white',
                fontSize: '16px',
                resize: 'vertical'
              }}
            />
          </div>

          {/* Precio Total */}
          <div style={{
            backgroundColor: 'rgba(255,255,255,0.1)',
            padding: '20px',
            borderRadius: '15px',
            marginBottom: '20px',
            textAlign: 'center'
          }}>
            <h4 style={{ margin: '0 0 10px 0', fontSize: '18px' }}>
              Precio Total
            </h4>
            <div style={{
              fontSize: '32px',
              fontWeight: 'bold',
              color: '#ffd89b'
            }}>
              Q{totalPrice}
            </div>
            <div style={{ fontSize: '14px', opacity: 0.8, marginTop: '5px' }}>
              {sizePrices[size] > 0 && `Tamaño: +Q${sizePrices[size]} • `}
              {imagePrice > 0 && `Imagen: +Q${imagePrice}`}
            </div>
          </div>

          <button 
            onClick={addCustomToCart}
            disabled={!design}
            style={{
              backgroundColor: !design ? '#666' : '#ff6b6b',
              color: 'white',
              border: 'none',
              padding: '15px 30px',
              borderRadius: '25px',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: !design ? 'not-allowed' : 'pointer',
              width: '100%',
              opacity: !design ? 0.6 : 1
            }}
          >
            {!design ? 'Selecciona un diseño' : `Agregar al Carrito - Q${totalPrice}`}
          </button>
        </div>

        {/* Vista Previa */}
        <div style={{
          backgroundColor: 'rgba(255,255,255,0.1)',
          padding: '30px',
          borderRadius: '20px',
          backdropFilter: 'blur(15px)',
          border: '1px solid rgba(255,255,255,0.2)',
          textAlign: 'center'
        }}>
          <h3 style={{
            margin: '0 0 25px 0',
            fontSize: '24px',
            fontWeight: 'bold'
          }}>
            Vista Previa de Tu Taza
          </h3>
          
          {/* Vista previa de la taza */}
          <div style={{
            width: '250px',
            height: '300px',
            margin: '0 auto 25px auto',
            backgroundColor: color,
            borderRadius: '20px',
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '8px solid rgba(255,255,255,0.3)',
            boxShadow: '0 8px 25px rgba(0,0,0,0.3)',
            overflow: 'hidden'
          }}>
            {/* Imagen personalizada o diseño prediseñado */}
            {imagePreview ? (
              <div style={{
                width: '80%',
                height: '80%',
                backgroundImage: `url(${imagePreview})`,
                backgroundSize: 'contain',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat'
              }} />
            ) : design ? (
              <div style={{
                textAlign: 'center',
                color: 'white',
                padding: '20px',
                textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
              }}>
                <div style={{ fontSize: '48px', marginBottom: '10px' }}>
                  {predefinedDesigns.find(d => d.name === design)?.image}
                </div>
                {message && (
                  <div style={{
                    fontSize: '14px',
                    fontWeight: 'bold',
                    marginTop: '10px'
                  }}>
                    {message}
                  </div>
                )}
              </div>
            ) : (
              <div style={{
                color: 'rgba(255,255,255,0.7)',
                fontSize: '14px',
                fontStyle: 'italic'
              }}>
                Selecciona un diseño para ver la vista previa
              </div>
            )}
          </div>

          {/* Resumen de Personalización */}
          <div style={{
            textAlign: 'left',
            backgroundColor: 'rgba(255,255,255,0.1)',
            padding: '20px',
            borderRadius: '10px'
          }}>
            <h4 style={{ margin: '0 0 15px 0', fontSize: '18px' }}>Resumen:</h4>
            <p style={{ margin: '5px 0', fontSize: '14px' }}>
              <strong>Tamaño:</strong> {size === 'standard' ? 'Standard' : size === 'large' ? 'Grande' : 'Premium'}
            </p>
            <p style={{ margin: '5px 0', fontSize: '14px' }}>
              <strong>Diseño:</strong> {design || 'No seleccionado'}
            </p>
            <p style={{ margin: '5px 0', fontSize: '14px' }}>
              <strong>Color:</strong> <span style={{ color: color, fontWeight: 'bold' }}>{color.toUpperCase()}</span>
            </p>
            {message && (
              <p style={{ margin: '5px 0', fontSize: '14px' }}>
                <strong>Mensaje:</strong> {message}
              </p>
            )}
            {imagePreview && (
              <p style={{ margin: '5px 0', fontSize: '14px' }}>
                <strong>Imagen:</strong> Personalizada
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}