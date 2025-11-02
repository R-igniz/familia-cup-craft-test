export default function About() {
  return (
    <div style={{
      minHeight: 'calc(100vh - 80px)',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      padding: '40px 20px'
    }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h1 style={{
            fontSize: '42px',
            fontWeight: 'bold',
            margin: '0 0 20px 0'
          }}>
            Sobre Familia Cup & Craft
          </h1>
          <p style={{
            fontSize: '20px',
            opacity: 0.9,
            margin: 0,
            maxWidth: '600px',
            marginLeft: 'auto',
            marginRight: 'auto',
            lineHeight: '1.6'
          }}>
            Donde cada taza cuenta una historia y cada diseño lleva el sello de nuestra pasión familiar
          </p>
        </div>

        {/* Nuestra Historia */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '40px',
          marginBottom: '60px'
        }}>
          <div style={{
            backgroundColor: 'rgba(255,255,255,0.1)',
            padding: '40px 30px',
            borderRadius: '20px',
            backdropFilter: 'blur(15px)',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '48px', marginBottom: '20px' }}>👨‍👩‍👧‍👦</div>
            <h3 style={{ margin: '0 0 15px 0', fontSize: '24px' }}>Nuestra Historia</h3>
            <p style={{ lineHeight: '1.6', opacity: 0.9 }}>
              Familia Cup & Craft nació en el corazón de Guatemala como un sueño familiar. 
              Comenzamos en nuestro pequeño taller creando tazas personalizadas para amigos 
              y familiares, y hoy compartimos nuestra pasión con toda Guatemala.
            </p>
          </div>

          <div style={{
            backgroundColor: 'rgba(255,255,255,0.1)',
            padding: '40px 30px',
            borderRadius: '20px',
            backdropFilter: 'blur(15px)',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '48px', marginBottom: '20px' }}>🎨</div>
            <h3 style={{ margin: '0 0 15px 0', fontSize: '24px' }}>Nuestra Misión</h3>
            <p style={{ lineHeight: '1.6', opacity: 0.9 }}>
              Crear productos únicos que capturen momentos especiales. Creemos que cada taza 
              debe contar una historia y cada diseño debe reflejar la personalidad de quien la usa.
            </p>
          </div>

          <div style={{
            backgroundColor: 'rgba(255,255,255,0.1)',
            padding: '40px 30px',
            borderRadius: '20px',
            backdropFilter: 'blur(15px)',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '48px', marginBottom: '20px' }}>💎</div>
            <h3 style={{ margin: '0 0 15px 0', fontSize: '24px' }}>Nuestra Promesa</h3>
            <p style={{ lineHeight: '1.6', opacity: 0.9 }}>
              Calidad artesanal, atención personalizada y entrega puntual. Cada producto 
              es creado con materiales premium y mucho amor familiar guatemalteco.
            </p>
          </div>
        </div>

        {/* Valores */}
        <div style={{
          backgroundColor: 'rgba(255,255,255,0.1)',
          padding: '50px 40px',
          borderRadius: '20px',
          backdropFilter: 'blur(15px)',
          marginBottom: '60px'
        }}>
          <h2 style={{ 
            textAlign: 'center', 
            margin: '0 0 40px 0', 
            fontSize: '32px' 
          }}>
            Nuestros Valores
          </h2>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '30px'
          }}>
            {[
              { icon: '❤️', title: 'Pasión', desc: 'Amor por lo que hacemos en cada diseño' },
              { icon: '🤝', title: 'Confianza', desc: 'Relaciones duraderas con nuestros clientes' },
              { icon: '⚡', title: 'Innovación', desc: 'Siempre buscando nuevas técnicas y diseños' },
              { icon: '🏆', title: 'Calidad', desc: 'Solo lo mejor para nuestros clientes' }
            ].map((value, index) => (
              <div key={index} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '40px', marginBottom: '15px' }}>{value.icon}</div>
                <h4 style={{ margin: '0 0 10px 0', fontSize: '20px' }}>{value.title}</h4>
                <p style={{ margin: 0, opacity: 0.9, lineHeight: '1.5' }}>{value.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Contacto */}
        <div style={{
          backgroundColor: 'rgba(255,255,255,0.1)',
          padding: '50px 40px',
          borderRadius: '20px',
          backdropFilter: 'blur(15px)',
          textAlign: 'center'
        }}>
          <h2 style={{ margin: '0 0 20px 0', fontSize: '32px' }}>📞 Contáctanos</h2>
          <p style={{ 
            fontSize: '18px', 
            opacity: 0.9, 
            margin: '0 0 30px 0',
            maxWidth: '600px',
            marginLeft: 'auto',
            marginRight: 'auto'
          }}>
            Estamos aquí para ayudarte a crear la taza perfecta
          </p>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '30px',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            <div>
              <div style={{ fontSize: '32px', marginBottom: '15px' }}>📧</div>
              <h4 style={{ margin: '0 0 10px 0' }}>Email</h4>
              <p style={{ margin: 0, opacity: 0.9 }}>hola@familiacupcraft.com</p>
            </div>
            
            <div>
              <div style={{ fontSize: '32px', marginBottom: '15px' }}>📱</div>
              <h4 style={{ margin: '0 0 10px 0' }}>WhatsApp</h4>
              <p style={{ margin: 0, opacity: 0.9 }}>+502 1234 5678</p>
            </div>
            
            <div>
              <div style={{ fontSize: '32px', marginBottom: '15px' }}>🕒</div>
              <h4 style={{ margin: '0 0 10px 0' }}>Horario</h4>
              <p style={{ margin: 0, opacity: 0.9 }}>Lun-Vie: 8:00 - 18:00</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}