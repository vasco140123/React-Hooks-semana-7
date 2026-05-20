import { memo, useCallback, useMemo, useRef, useState } from 'react'
import { destinations } from '../data/destinations'
import ProfilerWrapper from './ProfilerWrapper'

function filterDestinations(list, query) {
  const q = query.trim().toLowerCase()
  if (!q) return list
  return list.filter(
    (d) =>
      d.name.toLowerCase().includes(q) ||
      d.location.toLowerCase().includes(q) ||
      d.category.toLowerCase().includes(q) ||
      d.region.toLowerCase().includes(q),
  )
}

const DestinationRow = memo(function DestinationRow({ destination, onSelect }) {
  return (
    <li>
      <button type="button" className="link-btn" onClick={() => onSelect(destination.id)}>
        {destination.name}
      </button>
      <span className="muted">
        {' '}— {destination.location} | {destination.category} | {destination.rating} estrellas
      </span>
    </li>
  )
})

/**
 * Paso 4: useMemo (filtro pesado), useCallback (handler estable), useRef (focus sin re-render)
 */
export default function OptimizedUserList() {
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState(null)
  const inputRef = useRef(null)

  const filtered = useMemo(() => filterDestinations(destinations, query), [query])

  const handleSelect = useCallback((id) => {
    setSelectedId(id)
  }, [])

  const focusSearch = useCallback(() => {
    inputRef.current?.focus()
  }, [])

  const selected = selectedId ? destinations.find((d) => d.id === selectedId) : null

  return (
    <ProfilerWrapper id="OptimizedUserList">
      <section className="card" id="paso-4">
        <h2>Buscador de Destinos</h2>
        <p className="hint">
          Encuentra tu próximo destino en el Perú. Filtra por nombre, región,
          categoría o ubicación para descubrir el lugar perfecto para tu viaje.
        </p>
        <div className="search-row">
          <input
            ref={inputRef}
            type="search"
            placeholder="Busca por nombre, región, categoría o ubicación..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Buscar destinos turísticos"
          />
          <button type="button" onClick={focusSearch}>
            Enfocar búsqueda
          </button>
        </div>
        <p className="metric">
          Resultados: {filtered.length} / {destinations.length} destinos
          {selected && ` | Seleccionado: ${selected.name}`}
        </p>
        {selected && (
          <div className="destination-detail">
            <h3>{selected.name} — {selected.location}</h3>
            <p>{selected.description}</p>
            <p className="muted">
              {selected.category} | {selected.region} | {selected.visitors}
            </p>
          </div>
        )}
        <ul className="user-list">
          {filtered.map((d) => (
            <DestinationRow key={d.id} destination={d} onSelect={handleSelect} />
          ))}
        </ul>
      </section>
    </ProfilerWrapper>
  )
}
