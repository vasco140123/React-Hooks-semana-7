import { Profiler } from 'react'

function onRender(
  id,
  phase,
  actualDuration,
  baseDuration,
  startTime,
  commitTime,
) {
  if (import.meta.env.DEV) {
    // Paso 1: medir commits con Profiler (no console.log para rendimiento)
    const row = {
      id,
      phase,
      actualDuration: actualDuration.toFixed(2),
      baseDuration: baseDuration.toFixed(2),
      startTime: startTime.toFixed(2),
      commitTime: commitTime.toFixed(2),
    }
    // Visible en React DevTools > Profiler; en consola solo en dev para la guía
    console.info('[Profiler]', row)
  }
}

export default function ProfilerWrapper({ id, children }) {
  return (
    <Profiler id={id} onRender={onRender}>
      {children}
    </Profiler>
  )
}
