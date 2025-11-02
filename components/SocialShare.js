'use client'

export default function SocialShare() {
  const shareUrl = typeof window !== 'undefined' ? window.location.href : ''
  const shareText = '¡Mira estas increíbles tazas personalizadas de Familia Cup & Craft! 🎨☕'

  const shareOnFacebook = () => {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, '_blank')
  }

  const shareOnWhatsApp = () => {
    window.open(`https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`, '_blank')
  }

  const shareOnInstagram = () => {
    // Instagram no permite sharing directo, redirigimos al perfil
    window.open('https://instagram.com', '_blank')
  }

  const shareOnTwitter = () => {
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`, '_blank')
  }

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      gap: '15px',
      flexWrap: 'wrap'
    }}>
      <button
        onClick={shareOnFacebook}
        style={{
          backgroundColor: '#1877F2',
          color: 'white',
          border: 'none',
          padding: '12px 20px',
          borderRadius: '25px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '14px',
          fontWeight: 'bold'
        }}
      >
        📘 Facebook
      </button>

      <button
        onClick={shareOnWhatsApp}
        style={{
          backgroundColor: '#25D366',
          color: 'white',
          border: 'none',
          padding: '12px 20px',
          borderRadius: '25px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '14px',
          fontWeight: 'bold'
        }}
      >
        💚 WhatsApp
      </button>

      <button
        onClick={shareOnInstagram}
        style={{
          background: 'linear-gradient(45deg, #405DE6, #5851DB, #833AB4, #C13584, #E1306C, #FD1D1D)',
          color: 'white',
          border: 'none',
          padding: '12px 20px',
          borderRadius: '25px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '14px',
          fontWeight: 'bold'
        }}
      >
        📷 Instagram
      </button>

      <button
        onClick={shareOnTwitter}
        style={{
          backgroundColor: '#1DA1F2',
          color: 'white',
          border: 'none',
          padding: '12px 20px',
          borderRadius: '25px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '14px',
          fontWeight: 'bold'
        }}
      >
        🐦 Twitter
      </button>
    </div>
  )
}