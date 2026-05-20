import { useAuth } from '../contexts/AuthContext'
import { useTheme } from '../contexts/ThemeContext'

export default function Header() {
  const { isDark, toggleTheme } = useTheme()
  const { isAuthenticated, user } = useAuth()

  return (
    <header className="app-header">
      <div>
        <h1>Perú Explorer</h1>
        <p className="subtitle">Descubre los tesoros ocultos del Perú — Destinos, aventuras y cultura milenaria</p>
      </div>
      <div className="header-meta">
        <span>{isAuthenticated ? `Viajero: ${user.name}` : 'Modo Visitante'}</span>
        <span>10 destinos disponibles</span>
        <button className="link-btn" onClick={toggleTheme} style={{cursor: 'pointer', marginTop: '0.5rem'}}>
          {isDark ? 'Cambiar a Modo Día' : 'Cambiar a Modo Noche'}
        </button>
      </div>
    </header>
  )
}
