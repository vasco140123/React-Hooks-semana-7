import { useForm } from '../hooks/useForm'

export default function ContactForm() {
  const { values, errors, submitted, handleChange, handleSubmit, reset } =
    useForm()

  return (
    <section className="card" id="paso-5">
      <h2>Planifica tu Viaje</h2>
      <p className="hint">
        Completa el formulario y recibe información personalizada sobre los
        destinos que más te interesan. Nuestro equipo te contactará con las
        mejores opciones para tu aventura.
      </p>
      {submitted ? (
        <div className="success">
          <p>Solicitud enviada con éxito. Pronto recibirás información sobre tu viaje:</p>
          <pre>{JSON.stringify(values, null, 2)}</pre>
          <button type="button" onClick={reset}>
            Enviar otra consulta
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <label>
            Tu Nombre
            <input
              name="name"
              value={values.name}
              onChange={handleChange}
              placeholder="Ej: Carlos Mendoza"
            />
            {errors.name && <span className="error">{errors.name}</span>}
          </label>
          <label>
            Tu Email
            <input
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
              placeholder="carlos@email.com"
            />
            {errors.email && <span className="error">{errors.email}</span>}
          </label>
          <label>
            ¿Qué destino te interesa?
            <textarea
              name="message"
              rows={3}
              value={values.message}
              onChange={handleChange}
              placeholder="Me gustaría visitar Machu Picchu y el Lago Titicaca en julio..."
            />
            {errors.message && <span className="error">{errors.message}</span>}
          </label>
          <button type="submit">Enviar Consulta</button>
        </form>
      )}
    </section>
  )
}
