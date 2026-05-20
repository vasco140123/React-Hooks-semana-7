import ContactForm from './components/ContactForm'
import ContextDemo from './components/ContextDemo'
import Header from './components/Header'
import OptimizedUserList from './components/OptimizedUserList'
import RenderCycleDemo from './components/RenderCycleDemo'
import UsersFetchDemo from './components/UsersFetchDemo'

export default function App() {
  return (
    <div className="app">
      <Header />
      <nav className="toc" aria-label="Secciones del explorador">
        <a href="#paso-1">Descubrir</a>
        <a href="#paso-2">Blog de Viajes</a>
        <a href="#paso-3">Preferencias</a>
        <a href="#paso-4">Buscador</a>
        <a href="#paso-5">Contacto</a>
      </nav>
      <main>
        <RenderCycleDemo />
        <UsersFetchDemo />
        <ContextDemo />
        <OptimizedUserList />
        <ContactForm />
      </main>
      <footer>
        <p>
          Perú Explorer © 2026 — Descubre la magia del Perú. Todos los derechos reservados.
        </p>
      </footer>
    </div>
  )
}
