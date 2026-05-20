import { useAuth } from '../contexts/AuthContext'
import { useTheme } from '../contexts/ThemeContext'

export default function ContextDemo() {
  const { isDark, toggleTheme } = useTheme()
  const { user, isAuthenticated, login, logout } = useAuth()

  return (
    <section className="card" id="paso-3">
      <h2>Preferencias del Viajero</h2>
      <p className="hint">
        Personaliza tu experiencia. Cambia entre modo día y noche, e inicia sesión
        para guardar tus destinos favoritos y acceder a contenido exclusivo.
      </p>
      <div className="btn-row">
        <button type="button" onClick={toggleTheme}>
          {isDark ? 'Cambiar a Modo Día' : 'Cambiar a Modo Noche'}
        </button>
        {isAuthenticated ? (
          <button type="button" onClick={logout}>
            Cerrar sesión: {user.name}
          </button>
        ) : (
          <button type="button" onClick={() => login('Viajero Aventurero')}>
            Iniciar como Viajero
          </button>
        )}
      </div>
      <p className="render-box">
        Tema actual: <strong>{isDark ? 'Modo Noche' : 'Modo Día'}</strong>{' | '}
        Sesión: <strong>{isAuthenticated ? user.name : 'Sin sesión'}</strong>
      </p>
    </section>
  )
}
