export const metadata = {
  title: 'Familia Cup & Craft - Tazas Personalizadas',
  description: 'Crea tazas únicas con diseños personalizados. Familia Cup & Craft - Donde cada taza cuenta una historia.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body style={{ 
        margin: 0, 
        padding: 0, 
        fontFamily: 'Arial, sans-serif',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        minHeight: '100vh'
      }}>
        {/* Header simple sin funcionalidad de carrito */}
        <header style={{
          backgroundColor: 'rgba(255,255,255,0.15)',
          padding: '15px 20px',
          backdropFilter: 'blur(15px)',
          borderBottom: '1px solid rgba(255,255,255,0.2)'
        }}>
          <div style={{
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '15px'
          }}>
            {/* Logo y Título */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                backgroundColor: 'white',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 'bold',
                color: '#667eea',
                fontSize: '20px'
              }}>
                ☕
              </div>
              <h1 style={{ 
                margin: 0, 
                fontSize: '24px', 
                fontWeight: 'bold',
                color: 'white'
              }}>
                Familia Cup & Craft
              </h1>
            </div>
            
            {/* Navegación Simple */}
            <nav style={{ 
              display: 'flex', 
              gap: '25px', 
              alignItems: 'center',
              flexWrap: 'wrap'
            }}>
              <a 
                href="/" 
                style={{ 
                  color: 'white', 
                  textDecoration: 'none', 
                  fontSize: '16px',
                  fontWeight: 'bold'
                }}
              >
                Inicio
              </a>
              <a 
                href="/catalog" 
                style={{ 
                  color: 'white', 
                  textDecoration: 'none', 
                  fontSize: '16px' 
                }}
              >
                Catálogo
              </a>
              <a 
                href="/customize" 
                style={{ 
                  color: 'white', 
                  textDecoration: 'none', 
                  fontSize: '16px' 
                }}
              >
                Personalizar
              </a>
              <a 
                href="/cart" 
                style={{ 
                  color: 'white', 
                  textDecoration: 'none', 
                  fontSize: '16px'
                }}
              >
                🛒 Carrito
              </a>
             {/* // En la sección de navegación*/} 
<a 
  href="/about" 
  style={{ 
    color: 'white', 
    textDecoration: 'none', 
    fontSize: '16px' 
  }}
>
  ℹ️ Nosotros
</a>
<a 
  href="/orders" 
  style={{ 
    color: 'white', 
    textDecoration: 'none', 
    fontSize: '16px' 
  }}
>
  📦 Mis Pedidos
</a>
            </nav>
          </div>
        </header>
        
        {/* HEn la sección de navegación, después del enlace a Carrito */}
<a 
  href="/favorites" 
  style={{ 
    color: 'white', 
    textDecoration: 'none', 
    fontSize: '16px' 
  }}
>
  ⭐ Favoritos
</a>

{/* Opcional: Enlace al admin (puedes ponerlo solo si es necesario) */}
<a 
  href="/admin" 
  style={{ 
    color: 'white', 
    textDecoration: 'none', 
    fontSize: '16px' 
  }}
>
  🔧 Admin
</a>
        
        {/* Contenido principal */}
        <main>
          {children}
        </main>

        {/* Footer Simple */}
        <footer style={{
          backgroundColor: 'rgba(0,0,0,0.3)',
          padding: '40px 20px',
          borderTop: '1px solid rgba(255,255,255,0.1)',
          marginTop: '50px',
          textAlign: 'center'
        }}>
          <div style={{
            maxWidth: '1200px',
            margin: '0 auto'
          }}>
            <p style={{ color: 'rgba(255,255,255,0.7)', margin: '0' }}>
              © 2024 Familia Cup & Craft. Todos los derechos reservados.
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}