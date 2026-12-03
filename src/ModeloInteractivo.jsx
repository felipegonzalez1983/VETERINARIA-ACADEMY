
import { useState } from 'react'
import './ModeloInteractivo.css'

const entidades = [
  {
    id: 'cliente',
    nombre: 'CLIENTE',
    x: 3, y: 3,
    campos: ['Cliente_id (PK)', 'Nombre_completo', 'Telefono', 'Correo_electronico', 'Direccion'],
    descripcion: 'Almacena los datos personales y de contacto de los propietarios.',
    relacion: 'Un cliente puede tener varias mascotas.',
    guion: 'Esta entidad registra a los propietarios de las mascotas. Cada cliente posee un identificador único que permite relacionarlo con sus mascotas.'
  },
  {
    id: 'mascota',
    nombre: 'MASCOTA',
    x: 3, y: 36,
    campos: ['Mascota_id (PK)', 'Nombre', 'Fecha_nacimiento', 'Especie', 'Raza'],
    descripcion: 'Almacena la información de los animales registrados.',
    relacion: 'Pertenece a un cliente y puede tener varias citas y atenciones.',
    guion: 'La entidad mascota permite identificar a cada animal y conocer su propietario, sus citas y su historial de atenciones.'
  },
  {
    id: 'cita',
    nombre: 'CITA',
    x: 28, y: 20,
    campos: ['Cita_id (PK)', 'Fecha_cita', 'Estado'],
    descripcion: 'Registra las citas programadas en la veterinaria.',
    relacion: 'Cada cita está asociada a una mascota y a un tratamiento.',
    guion: 'Esta entidad permite gestionar las citas, conocer su fecha, su estado y el tratamiento correspondiente.'
  },
  {
    id: 'tratamiento',
    nombre: 'TRATAMIENTO',
    x: 52, y: 3,
    campos: ['Tratamiento_id (PK)', 'Descripcion', 'Costo'],
    descripcion: 'Almacena los tratamientos disponibles y sus costos.',
    relacion: 'Un tratamiento puede estar asociado a varias citas.',
    guion: 'Aquí registramos los tratamientos y sus valores. Esta información se utiliza para calcular los gastos de los clientes.'
  },
  {
    id: 'clinica',
    nombre: 'CLÍNICA',
    x: 77, y: 3,
    campos: ['Clinica_id (PK)', 'Nombre_sucursal', 'Direccion', 'Telefono'],
    descripcion: 'Registra las sucursales de la veterinaria.',
    relacion: 'Una clínica puede tener varios veterinarios y atenciones.',
    guion: 'Esta entidad identifica las diferentes sucursales donde se realizan las atenciones veterinarias.'
  },
  {
    id: 'veterinario',
    nombre: 'VETERINARIO',
    x: 77, y: 36,
    campos: ['Veterinario_id (PK)', 'Nombre_completo', 'Telefono', 'Correo_electronico'],
    descripcion: 'Almacena los datos de los profesionales veterinarios.',
    relacion: 'Se relaciona con clínica, especialidad y servicio.',
    guion: 'Esta entidad permite identificar a los profesionales, conocer su especialidad y los servicios asociados.'
  },
  {
    id: 'especialidad',
    nombre: 'ESPECIALIDAD',
    x: 77, y: 72,
    campos: ['Especialidad_id (PK)', 'Nombre_especialidad', 'Descripcion'],
    descripcion: 'Registra las áreas de especialización veterinaria.',
    relacion: 'Una especialidad puede estar asociada a varios veterinarios.',
    guion: 'Permite clasificar a los veterinarios según su área de especialización.'
  },
  {
    id: 'atencion',
    nombre: 'ATENCIÓN',
    x: 3, y: 72,
    campos: ['Atencion_id (PK)', 'Fecha_hora', 'Observaciones'],
    descripcion: 'Registra las atenciones realizadas a las mascotas.',
    relacion: 'Se relaciona con mascota, clínica y detalle de atención.',
    guion: 'Esta entidad permite mantener un historial de las atenciones realizadas a cada mascota.'
  },
  {
    id: 'detalle',
    nombre: 'DETALLE_ATENCIÓN',
    x: 40, y: 47,
    campos: ['Cantidad', 'Precio_aplicado'],
    descripcion: 'Registra los servicios incluidos en una atención.',
    relacion: 'Conecta las entidades Atención y Servicio.',
    guion: 'Esta entidad intermedia permite asociar varios servicios a una atención y registrar su cantidad y precio aplicado.'
  },
  {
    id: 'servicio',
    nombre: 'SERVICIO',
    x: 40, y: 77,
    campos: ['Servicio_id (PK)', 'Nombre_servicio', 'Costo_base'],
    descripcion: 'Registra las prestaciones disponibles en la veterinaria.',
    relacion: 'Se relaciona con Veterinario y Detalle de Atención.',
    guion: 'Aquí registramos los servicios disponibles, como consultas, vacunas y exámenes, junto con su costo base.'
  }
]

const relaciones = [
  ['cliente', 'mascota', '1:N',
    'Un cliente puede tener varias mascotas. Cada mascota pertenece a un cliente.'],
  ['mascota', 'cita', '1:N',
    'Una mascota puede tener varias citas programadas.'],
  ['tratamiento', 'cita', '1:N',
    'Un tratamiento puede utilizarse en distintas citas.'],
  ['mascota', 'atencion', '1:N',
    'Una mascota puede recibir múltiples atenciones.'],
  ['clinica', 'atencion', '1:N',
    'Una clínica puede registrar numerosas atenciones.'],
  ['clinica', 'veterinario', '1:N',
    'Una clínica puede tener varios profesionales veterinarios.'],
  ['especialidad', 'veterinario', '1:N',
    'Una especialidad puede corresponder a varios veterinarios.'],
  ['veterinario', 'servicio', '1:N',
    'Un veterinario puede estar asociado a varios servicios.'],
  ['atencion', 'detalle', '1:N',
    'Una atención puede contener varios registros de detalle.'],
  ['servicio', 'detalle', '1:N',
    'Un servicio puede aparecer en distintos detalles de atención.']
]

const clavesForaneas = {
  mascota: ['CLIENTE_Cliente_id (FK)'],
  cita: ['MASCOTA_Mascota_id (FK)', 'TRATAMIENTO_Tratamiento_id (FK)'],
  atencion: ['MASCOTA_Mascota_id (FK)', 'CLINICA_Clinica_id (FK)'],
  veterinario: ['CLINICA_Clinica_id (FK)', 'ESPECIALIDAD_Especialidad_id (FK)'],
  servicio: ['VETERINARIO_Veterinario_id (FK)'],
  detalle: ['ATENCION_Atencion_id (FK)', 'SERVICIO_Servicio_id (FK)']
}

export default function ModeloInteractivo({ tipo = 'logico' }) {
  const [seleccion, setSeleccion] = useState(null)
  const [relacion, setRelacion] = useState(null)
  const [campo, setCampo] = useState(null)

  const esRelacional = tipo === 'relacional'

  const entidad = entidades.find(e => e.id === seleccion)

  function seleccionarEntidad(id) {
    setSeleccion(id)
    setRelacion(null)
    setCampo(null)
  }

  function seleccionarRelacion(r) {
    setRelacion(r)
    setSeleccion(null)
    setCampo(null)
  }

  function seleccionarCampo(e, nombre) {
    setSeleccion(e.id)
    setCampo(nombre)
    setRelacion(null)
  }

  function limpiar() {
    setSeleccion(null)
    setRelacion(null)
    setCampo(null)
  }

  function estaConectada(id) {
    return relaciones.some(
      r => (r[0] === seleccion && r[1] === id) ||
           (r[1] === seleccion && r[0] === id)
    )
  }

  return (
    <section className="mi-contenedor">

      <header className="mi-cabecera">
        <h2>
          {esRelacional ? 'Modelo Relacional' : 'Modelo Lógico'}
        </h2>
        <p>
          Selecciona una entidad, atributo o relación
          para conocer su significado.
        </p>
      </header>

      <div className="mi-leyenda">
        <span>🔴 Clave primaria (PK)</span>
        <span>🔵 Atributo</span>
        {esRelacional && <span>🟠 Clave foránea (FK)</span>}
        <span>1:N — Uno a muchos</span>
      </div>

      <div className={`mi-mapa ${esRelacional ? 'relacional' : ''}`}>

        <svg
          className="mi-conexiones"
          viewBox="0 0 1000 850"
          preserveAspectRatio="none"
        >
          {relaciones.map((r, i) => {
            const origen = entidades.find(e => e.id === r[0])
            const destino = entidades.find(e => e.id === r[1])

            const x1 = origen.x * 10 + 100
            const y1 = origen.y * 8.5 + 65
            const x2 = destino.x * 10 + 100
            const y2 = destino.y * 8.5 + 65

            const activa =
              relacion === r ||
              seleccion === r[0] ||
              seleccion === r[1]

            return (
              <g
                key={i}
                className="mi-relacion"
                role="button"
                tabIndex={0}
                aria-label={`${origen.nombre} a ${destino.nombre}`}
                onClick={() => seleccionarRelacion(r)}
                onKeyDown={e => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    seleccionarRelacion(r)
                  }
                }}
              >
                <line
                  x1={x1} y1={y1}
                  x2={x2} y2={y2}
                  stroke="transparent"
                  strokeWidth="24"
                />

                <line
                  x1={x1} y1={y1}
                  x2={x2} y2={y2}
                  stroke={activa ? '#059669' : '#64748b'}
                  strokeWidth={activa ? 5 : 2}
                />

                <rect
                  x={(x1 + x2) / 2 - 18}
                  y={(y1 + y2) / 2 - 11}
                  width="36"
                  height="22"
                  rx="5"
                  fill={activa ? '#059669' : '#e2e8f0'}
                />

                <text
                  x={(x1 + x2) / 2}
                  y={(y1 + y2) / 2 + 5}
                  textAnchor="middle"
                  fontSize="13"
                  fill={activa ? '#ffffff' : '#0f172a'}
                >
                  {r[2]}
                </text>

              </g>
            )
          })}
        </svg>

        {entidades.map(e => (
          <article
            key={e.id}
            className={`mi-entidad
              ${seleccion === e.id ? 'seleccionada' : ''}
              ${estaConectada(e.id) ? 'conectada' : ''}
              ${relacion?.slice(0, 2).includes(e.id) ? 'conectada' : ''}`}
            style={{
              left: `${e.x}%`,
              top: `${e.y}%`
            }}
          >
            <button
              className="mi-titulo-entidad"
              onClick={() => seleccionarEntidad(e.id)}
            >
              {e.nombre}
            </button>

            <div className="mi-atributos">
              {[
                ...e.campos,
                ...(esRelacional ? clavesForaneas[e.id] || [] : [])
              ].map(nombre => (
                <button
                  key={nombre}
                  onClick={() => seleccionarCampo(e, nombre)}
                  className={campo === nombre && seleccion === e.id
                    ? 'mi-campo-activo' : ''}
                >
                  <span>
                    {nombre.includes('(PK)') ? '🔴' :
                     nombre.includes('(FK)') ? '🟠' : '🔵'}
                  </span>
                  {nombre}
                </button>
              ))}
            </div>
          </article>
        ))}
      </div>

      <section className="mi-guion" aria-live="polite">

        <div className="mi-guion-cabecera">
          <h3>🎤 Guion del expositor</h3>
          <button onClick={limpiar}>
            Volver al guion general
          </button>
        </div>

        {!entidad && !relacion && (
          <>
            <h3>
              {esRelacional ? 'Modelo Relacional' : 'Modelo Lógico'}
            </h3>

            <p>
              {esRelacional
                ? 'El modelo relacional representa la base de datos mediante tablas, columnas, claves primarias y claves foráneas.'
                : 'El modelo lógico representa las entidades de la veterinaria, sus atributos y las relaciones que existen entre ellas.'}
            </p>

            <p>
              Selecciona cualquier elemento del mapa
              para mostrar su explicación.
            </p>
          </>
        )}

        {entidad && !campo && (
          <>
            <h2>{entidad.nombre}</h2>

            <h4>¿Qué representa?</h4>
            <p>{entidad.descripcion}</p>

            <h4>¿Cómo se relaciona?</h4>
            <p>{entidad.relacion}</p>

            <h4>¿Cómo explicarlo al profesor?</h4>
            <p>{entidad.guion}</p>
          </>
        )}

        {entidad && campo && (
          <>
            <h2>{campo}</h2>
            <p>Entidad: {entidad.nombre}</p>

            <h4>¿Qué significa?</h4>

            <p>
              {campo.includes('(PK)')
                ? 'Es una clave primaria que identifica de manera única cada registro de la tabla.'
                : campo.includes('(FK)')
                ? 'Es una clave foránea que referencia una clave de otra tabla y permite mantener la integridad referencial.'
                : `Es un atributo de ${entidad.nombre} que almacena información específica correspondiente al campo ${campo.replaceAll('_', ' ')}.`}
            </p>

            <h4>Contexto dentro del sistema</h4>
            <p>{entidad.descripcion}</p>
          </>
        )}

        {relacion && (
          <>
            <h2>
              {entidades.find(e => e.id === relacion[0]).nombre}
              {' ↔ '}
              {entidades.find(e => e.id === relacion[1]).nombre}
            </h2>

            <h4>Tipo de relación: {relacion[2]}</h4>

            <p>Uno a muchos.</p>

            <h4>¿Qué significa?</h4>
            <p>{relacion[3]}</p>

            <h4>¿Cómo se implementa en Oracle?</h4>
            <p>
              Mediante una clave primaria en la tabla
              principal y una clave foránea en la tabla
              que contiene los múltiples registros asociados.
            </p>
          </>
        )}

      </section>
    </section>
  )
}
