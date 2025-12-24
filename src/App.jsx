import React from 'react'

function App() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      fontFamily: 'system-ui, sans-serif',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      margin: 0
    }}>
      <h1 style={{
        fontSize: '3rem',
        color: 'white',
        textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
      }}>
        ¡Hola desde React! 🚀
      </h1>
      <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1.2rem' }}>
        Desplegado con Docker
      </p>
    </div>
  )
}

export default App
