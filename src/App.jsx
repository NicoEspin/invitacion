import './App.css'

function App() {
  const handleWhatsAppClick = () => {
    const phoneNumber = '5493541560518' // Formato internacional para Argentina
    const message = encodeURIComponent('Obvio mi amorcito que quiero porque sos el mas crack de cracks de todos los cracks ♥♥')
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank')
  }

  return (
    <div className="valentine-bg">
      {/* Corazones flotando */}
      <div className="floating-hearts">
        <span className="floating-heart heart-1">❤</span>
        <span className="floating-heart heart-2">❤</span>
        <span className="floating-heart heart-3">❤</span>
        <span className="floating-heart heart-4">❤</span>
      </div>

      <div className="valentine-card">
        <div className="big-heart">
          <svg viewBox="0 0 32 29.6" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="heartGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#ffe5f1', stopOpacity: 1 }} />
                <stop offset="25%" style={{ stopColor: '#ff6b9c', stopOpacity: 1 }} />
                <stop offset="55%" style={{ stopColor: '#ff3366', stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: '#9a174a', stopOpacity: 1 }} />
              </linearGradient>
            </defs>
            <path 
              fill="url(#heartGradient)" 
              d="M23.6,0c-3.4,0-6.3,2.7-7.6,5.6C14.7,2.7,11.8,0,8.4,0C3.8,0,0,3.8,0,8.4c0,9.4,9.5,11.9,16,21.2c6.1-9.3,16-12.1,16-21.2C32,3.8,28.2,0,23.6,0z"
            />
          </svg>
          <div className="heart-glow" />
          <div className="heart-inner">
            <p className="valentine-question">
              ¿Querés vivir conmigo este mes? <span className="emoji">👉👈</span>
            </p>

            <div className="valentine-buttons">
              <button className="btn yes" onClick={handleWhatsAppClick}>
                Siiii 💕
              </button>
              <button className="btn obvious" onClick={handleWhatsAppClick}>
                Obvio que sí 😳
              </button>
            </div>
          </div>
        </div>

        <p className="valentine-subtext">
          *Si llegaste hasta acá, la respuesta ya la sé.*
        </p>
      </div>
    </div>
  )
}

export default App