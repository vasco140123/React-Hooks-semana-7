import { useFetch } from '../hooks/useFetch'
import { useState } from 'react'

const API = 'https://jsonplaceholder.typicode.com/posts?_limit=5'

/**
 * Paso 2: fetch con useEffect, async/await, dependencias y AbortController.
 * Usa el hook personalizado useFetch que internamente implementa estos patrones.
 *
 * Nota didáctica: [] no significa "una sola vez" en StrictMode (dev).
 * Significa "sin dependencias que cambien"; React puede remontar y re-ejecutar.
 */
export default function UsersFetchDemo() {
  const [reloadKey, setReloadKey] = useState(0)
  const { data: posts, loading, error } = useFetch(API, [reloadKey])

  const travelTitles = [
    'Mi experiencia en Machu Picchu: un viaje inolvidable',
    'Navegando el Lago Titicaca con los Uros',
    'Avistando cóndores en el Cañón del Colca',
    'Sandboarding extremo en Huacachina',
    'Tres días en la selva amazónica de Iquitos',
  ]

  return (
    <section className="card" id="paso-2">
      <h2>Blog de Viajeros</h2>
      <p className="hint">
        Lee las mejores historias de viajeros que recorrieron el Perú. Descubre experiencias
        únicas y planifica tu próxima aventura con sus recomendaciones.
      </p>
      <button type="button" onClick={() => setReloadKey((k) => k + 1)}>
        Cargar nuevas historias
      </button>
      {loading && <p>Cargando historias de viajeros...</p>}
      {error && <p className="error">Error al cargar: {error}</p>}
      {!loading && !error && posts && (
        <div className="success">
          {posts.length} historias cargadas
          <ul className="user-list compact">
            {posts.map((post, i) => (
              <li key={post.id}>
                <strong>{travelTitles[i] || `Historia #${post.id}`}</strong>
                <span className="muted"> — {post.body.slice(0, 80)}...</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}
