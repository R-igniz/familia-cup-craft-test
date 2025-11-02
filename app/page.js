export default function Home() {
  return (
    <div style={{
      minHeight: 'calc(100vh - 80px)',
      color: 'white',
      padding: '0 20px'
    }}>
      {/* Hero Section */}
      <section style={{
        textAlign: 'center',
        padding: '80px 20px',
        maxWidth: '900px',
        margin: '0 auto'
      }}>
        <div style={{
          backgroundColor: 'rgba(255,255,255,0.1)',
          padding: '50px 40px',
          borderRadius: '20px',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.2)'
        }}>
          <h2 style={{
            fontSize: '48px',
            fontWeight: 'bold',
            margin: '0 0 20px 0',
            lineHeight: '1.2',
            color: 'white'
          }}>
            Donde Cada Taza 
            <br />
            <span style={{
              color: '#ffd89b',  // Color dorado
              textShadow: '0 2px 4px rgba(0,0,0,0.3)'
            }}>
              Cuenta Una Historia
            </span>
          </h2>
          <p style={{
            fontSize: '20px',
            margin: '0 0 40px 0',
            opacity: 0.9,
            lineHeight: '1.6'
          }}>
            En <strong>Familia Cup & Craft</strong>, transformamos tus ideas en tazas únicas. 
            <br />
            Diseños personalizados, calidad familiar y creatividad en cada sorbo.
          </p>
          <div style={{ 
            display: 'flex', 
            gap: '20px', 
            justifyContent: 'center', 
            flexWrap: 'wrap' 
          }}>
            <a 
              href="/customize"
              style={{
                backgroundColor: '#ff6b6b',
                color: 'white',
                border: 'none',
                padding: '18px 35px',
                borderRadius: '30px',
                fontSize: '18px',
                fontWeight: 'bold',
                cursor: 'pointer',
                textDecoration: 'none',
                display: 'inline-block',
                boxShadow: '0 4px 15px rgba(255,107,107,0.3)'
              }}
            >
              🎨 Crear Mi Taza
            </a>
            <a 
              href="/catalog"
              style={{
                backgroundColor: 'transparent',
                color: 'white',
                border: '2px solid white',
                padding: '18px 35px',
                borderRadius: '30px',
                fontSize: '18px',
                fontWeight: 'bold',
                cursor: 'pointer',
                textDecoration: 'none',
                display: 'inline-block'
              }}
            >
              👀 Ver Catálogo
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={{
        padding: '60px 20px',
        backgroundColor: 'rgba(255,255,255,0.05)'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h3 style={{
            textAlign: 'center',
            fontSize: '36px',
            margin: '0 0 20px 0',
            fontWeight: 'bold',
            color: 'white'
          }}>
            ¿Por Qué Elegir{' '}
            <span style={{ 
              color: '#ffd89b'
            }}>
              Familia Cup & Craft?
            </span>
          </h3>
          <p style={{
            textAlign: 'center',
            fontSize: '18px',
            margin: '0 0 60px 0',
            opacity: 0.8
          }}>
            Más que tazas, creamos recuerdos y conexiones familiares
          </p>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '30px'
          }}>
            {[
              { 
                emoji: '👨‍👩‍👧‍👦', 
                title: 'Tradición Familiar', 
                desc: 'Más de 10 años creando tazas con amor y dedicación familiar' 
              },
              { 
                emoji: '🎨', 
                title: 'Diseño Personalizado', 
                desc: 'Cada taza cuenta tu historia única con diseños exclusivos' 
              },
              { 
                emoji: '⚡', 
                title: 'Entrega Express', 
                desc: 'Recibe tu pedido en 24-48 horas con envío prioritario' 
              },
              { 
                emoji: '💎', 
                title: 'Calidad Premium', 
                desc: 'Materiales de primera calidad que duran para siempre' 
              },
              { 
                emoji: '🚚', 
                title: 'Envío Gratis', 
                desc: 'Envío gratuito en pedidos superiores a $500 MXN' 
              },
              { 
                emoji: '❤️', 
                title: 'Hecho con Amor', 
                desc: 'Cada taza es creada con pasión y atención a los detalles' 
              }
            ].map((item, index) => (
              <div key={index} style={{
                textAlign: 'center',
                padding: '35px 25px',
                backgroundColor: 'rgba(255,255,255,0.1)',
                borderRadius: '20px',
                backdropFilter: 'blur(15px)',
                border: '1px solid rgba(255,255,255,0.15)'
              }}>
                <div style={{ 
                  fontSize: '50px', 
                  marginBottom: '20px'
                }}>
                  {item.emoji}
                </div>
                <h4 style={{
                  fontSize: '22px',
                  margin: '0 0 15px 0',
                  fontWeight: 'bold',
                  color: 'white'
                }}>
                  {item.title}
                </h4>
                <p style={{ 
                  margin: 0, 
                  opacity: 0.9,
                  lineHeight: '1.5',
                  fontSize: '15px',
                  color: 'white'
                }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{
        padding: '80px 20px',
        textAlign: 'center'
      }}>
        <div style={{
          backgroundColor: 'rgba(255,255,255,0.1)',
          padding: '50px 40px',
          borderRadius: '20px',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.2)',
          maxWidth: '600px',
          margin: '0 auto'
        }}>
          <h3 style={{
            fontSize: '32px',
            fontWeight: 'bold',
            margin: '0 0 20px 0',
            color: 'white'
          }}>
            ¿Listo para Crear?
          </h3>
          <p style={{
            fontSize: '18px',
            margin: '0 0 30px 0',
            opacity: 0.9
          }}>
            Comienza tu diseño personalizado hoy mismo
          </p>
          <a 
            href="/customize"
            style={{
              backgroundColor: '#ff6b6b',
              color: 'white',
              border: 'none',
              padding: '18px 40px',
              borderRadius: '30px',
              fontSize: '18px',
              fontWeight: 'bold',
              cursor: 'pointer',
              textDecoration: 'none',
              display: 'inline-block',
              boxShadow: '0 4px 15px rgba(255,107,107,0.3)'
            }}
          >
            Comenzar Ahora
          </a>
        </div>
      </section>
    </div>
  )
}