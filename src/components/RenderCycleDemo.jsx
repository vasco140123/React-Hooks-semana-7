import { useState } from 'react'
import ProfilerWrapper from './ProfilerWrapper'

/** Hijo: re-render solo cuando cambian las props del padre */
function DestinationCounter({ label, count }) {
  return (
    <p className="render-box">
      <strong>{label}</strong> — destinos explorados: {count}
    </p>
  )
}

/**
 * Paso 1: ciclo de render
 * - useState en el padre dispara re-render del árbol
 * - props propagadas al hijo
 * - StrictMode en main.jsx provoca doble invocación en desarrollo
 */
export default function RenderCycleDemo() {
  const [explored, setExplored] = useState(0)
  const [favorites, setFavorites] = useState(0)

  return (
    <ProfilerWrapper id="RenderCycleDemo">
      <section className="card" id="paso-1">
        <h2>Descubre el Perú</h2>
        <p className="hint">
          Explora los destinos más increíbles del país. Cada destino que descubras se sumará a tu
          lista de lugares visitados. ¡Empieza tu aventura ahora!
        </p>
        <div className="btn-row">
          <button type="button" onClick={() => setExplored((c) => c + 1)}>
            Explorar nuevo destino
          </button>
          <button type="button" onClick={() => setFavorites((c) => c + 1)}>
            Guardar favorito ({favorites})
          </button>
        </div>
        <DestinationCounter label="Tu Progreso" count={explored} />
      </section>
    </ProfilerWrapper>
  )
}
