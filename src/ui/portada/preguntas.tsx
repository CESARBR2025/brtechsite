import estilos from "./portada.module.css"
import { PREGUNTAS } from "./datos"

export function Preguntas() {
  return (
    <section className={`${estilos.bloque} ${estilos.preguntas}`} id="preguntas">
      <div className={`${estilos.cabeza} ${estilos.revela}`}>
        <h2 className={estilos.titular}><span className={estilos.acento}>Preguntas.</span> <span className={estilos.gris}>Todo claro antes de empezar.</span></h2>
      </div>
      <div className={estilos.cabeza}>
        <div className={`${estilos.lista} ${estilos.revela}`}>{PREGUNTAS.map((pregunta,indice) => (
          <details key={pregunta.pregunta} open={indice===0}>
            <summary>{pregunta.pregunta}<i aria-hidden="true" /></summary>
            <p>{pregunta.respuesta}</p>
          </details>
        ))}</div>
      </div>
    </section>
  )
}
