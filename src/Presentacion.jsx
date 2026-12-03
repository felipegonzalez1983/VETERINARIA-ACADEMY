
import { useEffect, useRef, useState } from 'react'
import { lecciones } from './LaboratorioCodigo'
import ModeloInteractivo from './ModeloInteractivo'
import './Presentacion.css'

const slides = [
  {
    titulo: 'Base de datos veterinaria',
    subtitulo: 'Huellas del Sur · Evaluación Parcial 2',
    puntos: [
      'Oracle Database · SQL Developer · SQL · PL/SQL',
      'Del dato a la decisión',
      'Gestión de información para una veterinaria'
    ],
    guion: 'Buenas tardes, profesor y compañeros. Presentaremos nuestro proyecto de base de datos para la Veterinaria Huellas del Sur. Nuestro objetivo es mejorar la gestión de información mediante procedimientos, funciones, packages y triggers.',
    objetos: [],
    evidencias: [7]
  },
  {
    titulo: 'Contexto y objetivo',
    subtitulo: 'Del dato a la decisión',
    puntos: [
      'Administrar clientes y mascotas',
      'Gestionar veterinarios, clínicas y especialidades',
      'Consultar atenciones y calcular costos',
      'Automatizar tareas mediante PL/SQL'
    ],
    guion: 'La veterinaria necesita administrar una gran cantidad de información. Nuestra solución utiliza Oracle Database y PL/SQL para organizar los datos, realizar consultas y automatizar procesos.',
    objetos: [],
    evidencias: []
  },
  {
    titulo: 'Modelo lógico',
    subtitulo: 'Entidades, atributos y relaciones',
    puntos: [],
    guion: 'El modelo lógico representa las entidades del negocio, sus atributos y las relaciones que existen entre ellas. Podemos seleccionar cada entidad para explicar su función.',
    objetos: [],
    evidencias: [],
    modelo: 'logico'
  },
  {
    titulo: 'Procedimientos y funciones',
    subtitulo: 'Dos tipos de objetos almacenados',
    puntos: [
      'Procedimiento: ejecuta una tarea específica',
      'Función: calcula y devuelve un valor',
      'Ambos pueden recibir parámetros',
      'Permiten organizar y reutilizar código'
    ],
    guion: 'Un procedimiento realiza una tarea específica, mientras que una función devuelve un resultado mediante RETURN. Ambos pueden recibir parámetros y permiten reutilizar código dentro de nuestra base de datos.',
    objetos: [],
    evidencias: []
  },
  {
    titulo: 'Procedimientos',
    subtitulo: 'Con y sin parámetros',
    puntos: [
      'Procedimiento sin parámetros',
      'Procedimiento con parámetros',
      'Automatización de tareas',
      'Reutilización de código'
    ],
    guion: 'Un procedimiento sin parámetros ejecuta una tarea sin recibir información externa. Un procedimiento con parámetros recibe valores que permiten realizar una operación específica. Podemos seleccionar cada línea del código para explicar su funcionamiento.',
    objetos: [0, 1],
    evidencias: [10, 12]
  },
  {
    titulo: 'Funciones',
    subtitulo: 'Cálculos y resultados reutilizables',
    puntos: [
      'Funciones con y sin parámetros',
      'RETURN devuelve el resultado',
      'COUNT permite contar registros',
      'SUM permite sumar valores',
      'NVL permite reemplazar valores nulos'
    ],
    guion: 'Una función es un bloque PL/SQL que realiza una operación y devuelve un resultado. Podemos utilizar funciones para contar registros, calcular costos y obtener información útil para la veterinaria.',
    objetos: [2, 3],
    evidencias: [14, 16]
  },
  {
    titulo: 'Packages',
    subtitulo: 'Organizar y encapsular código',
    puntos: [
      'Package Specification: elementos públicos',
      'Package Body: implementación de la lógica',
      'Elementos públicos y privados',
      'Organización y reutilización de código'
    ],
    guion: 'Un package agrupa procedimientos, funciones y otros elementos relacionados. La especificación declara los elementos públicos, mientras que el cuerpo contiene su implementación y puede incluir elementos privados.',
    objetos: [4],
    evidencias: [18]
  },
  {
    titulo: 'Código del package',
    subtitulo: 'Especificación y cuerpo',
    puntos: [
      'Declaración de elementos públicos',
      'Implementación en Package Body',
      'Funciones privadas',
      'Comunicación entre procedimientos y funciones'
    ],
    guion: 'En esta diapositiva podemos observar cómo se organiza el código dentro de un package. Los elementos públicos se declaran en la especificación y se implementan en el cuerpo. Las funciones privadas solamente se utilizan dentro del package.',
    objetos: [4],
    evidencias: [19]
  },
  {
    titulo: 'Triggers',
    subtitulo: 'Automatización y control',
    puntos: [
      'Se ejecutan automáticamente',
      'Eventos INSERT, UPDATE y DELETE',
      'BEFORE: antes de una operación',
      'AFTER: después de una operación',
      'Nivel de sentencia y nivel de fila'
    ],
    guion: 'Un trigger es un bloque PL/SQL que se ejecuta automáticamente cuando ocurre un evento en una tabla. Puede utilizarse para validar información, registrar modificaciones y mantener un historial de auditoría.',
    objetos: [],
    evidencias: []
  },
  {
    titulo: 'Trigger de sentencia',
    subtitulo: 'Una ejecución por operación',
    puntos: [
      'Se ejecuta una vez por sentencia SQL',
      'Permite registrar operaciones',
      'Auditoría automática',
      'No utiliza FOR EACH ROW'
    ],
    guion: 'Un trigger de sentencia se ejecuta una sola vez por cada sentencia SQL que lo activa, independientemente de la cantidad de registros afectados. Es útil para registrar operaciones generales de auditoría.',
    objetos: [5],
    evidencias: [23]
  },
  {
    titulo: 'Trigger de fila',
    subtitulo: 'Una ejecución por registro',
    puntos: [
      'Utiliza FOR EACH ROW',
      'Se ejecuta por cada fila afectada',
      'OLD representa valores anteriores',
      'NEW representa valores nuevos',
      'Permite validar y controlar modificaciones'
    ],
    guion: 'Un trigger de fila se ejecuta por cada registro afectado. Podemos utilizar OLD y NEW para acceder a los valores anteriores y nuevos, permitiendo validar cambios o registrar información histórica.',
    objetos: [6],
    evidencias: [27]
  },
  {
    titulo: 'Modelo relacional',
    subtitulo: 'Tablas, claves primarias y foráneas',
    puntos: [],
    guion: 'El modelo relacional transforma las entidades en tablas. Las claves primarias identifican registros de forma única y las claves foráneas permiten relacionar las tablas y mantener la integridad referencial.',
    objetos: [],
    evidencias: [8],
    modelo: 'relacional'
  },
  {
    titulo: 'Conclusión',
    subtitulo: 'Veterinaria Huellas del Sur',
    puntos: [
      'Procedimientos: ejecutar tareas',
      'Funciones: calcular resultados',
      'Packages: organizar código',
      'Triggers: automatizar y controlar',
      'Oracle y PL/SQL'
    ],
    guion: 'En conclusión, nuestro proyecto integra procedimientos, funciones, packages y triggers para mejorar la gestión de información de la Veterinaria Huellas del Sur. Estas herramientas permiten automatizar procesos, reutilizar código y mantener un mayor control de los datos. Muchas gracias por su atención.',
    objetos: [],
    evidencias: []
  }
]

export default function Presentacion() {

  const [n, setN] = useState(0)
  const [notas, setNotas] = useState(true)
  const [modo, setModo] = useState('slide')
  const [obj, setObj] = useState(0)
  const [linea, setLinea] = useState(-1)
  const [evid, setEvid] = useState(0)
  const [demo, setDemo] = useState(false)
  const [filas, setFilas] = useState(3)
  const [nombre, setNombre] = useState('Firulais')
  const [error, setError] = useState('')

  const root = useRef(null)

  const s = slides[n]
  const l = lecciones[obj]

  // =====================================
  // NAVEGACION ENTRE DIAPOSITIVAS
  // =====================================

  function ir(i) {

    const j = Math.max(
      0,
      Math.min(slides.length - 1, i)
    )

    setN(j)
    setModo('slide')
    setObj(slides[j].objetos[0] ?? 0)
    setLinea(-1)
    setEvid(0)
    setDemo(false)
    setError('')

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
    }
  }

  // =====================================
  // NAVEGACION CON TECLADO
  // =====================================

  useEffect(() => {

    function key(e) {

      if (
        ['INPUT', 'SELECT', 'TEXTAREA', 'BUTTON']
          .includes(e.target.tagName)
      ) {
        return
      }

      if (
        e.key === 'ArrowRight' ||
        e.key === 'ArrowLeft'
      ) {

        e.preventDefault()

        ir(
          n + (e.key === 'ArrowRight' ? 1 : -1)
        )
      }
    }

    window.addEventListener('keydown', key)

    return () => {
      window.removeEventListener('keydown', key)
    }

  }, [n])

  useEffect(() => {

    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel()
      }
    }

  }, [])

  // =====================================
  // PANTALLA COMPLETA
  // =====================================

  async function pantalla() {

    try {

      if (document.fullscreenElement) {
        await document.exitFullscreen()
      } else {
        await root.current.requestFullscreen()
      }

    } catch {

      setError(
        'Pantalla completa no disponible.'
      )
    }
  }

  // =====================================
  // NARRACION DEL GUION
  // =====================================

  function voz() {

    if (!('speechSynthesis' in window)) {

      setError('Narración no disponible.')

      return
    }

    window.speechSynthesis.cancel()

    const contenido =
      modo === 'codigo' &&
      linea >= 0 &&
      l?.lineas?.[linea]
        ? l.lineas[linea][1]
        : s.guion

    const u = new SpeechSynthesisUtterance(
      contenido
    )

    u.lang = 'es-CL'
    u.rate = 0.9

    window.speechSynthesis.speak(u)
  }

  function detenerVoz() {

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
    }
  }

  // =====================================
  // SELECCION DE LINEA DE CODIGO
  // =====================================

  function seleccionarLinea(i) {

    setLinea(linea === i ? -1 : i)
    setNotas(true)
  }

  function cambiarObjeto(i) {

    setObj(i)
    setLinea(-1)
    setDemo(false)
  }

  const mapaVisible =
    modo === 'slide' && Boolean(s.modelo)

  // =====================================
  // INTERFAZ PRINCIPAL
  // =====================================

  return (

    <section className="expo" ref={root}>

      {/* BARRA SUPERIOR */}

      <div className="expo-toolbar">

        <select
          aria-label="Diapositiva"
          value={n}
          onChange={e => ir(Number(e.target.value))}
        >

          {slides.map((slide, i) => (

            <option key={i} value={i}>
              {i + 1}. {slide.titulo}
            </option>

          ))}

        </select>

        <button onClick={pantalla}>
          Pantalla completa
        </button>

        {!mapaVisible && (

          <button
            onClick={() => setNotas(!notas)}
          >
            {notas
              ? 'Ocultar guion'
              : 'Mostrar guion'}
          </button>

        )}

        <button onClick={voz}>
          Escuchar
        </button>

        <button onClick={detenerVoz}>
          Detener voz
        </button>

      </div>

      {/* PESTAÑAS */}

      <div className="expo-tabs">

        <button
          aria-pressed={modo === 'slide'}
          onClick={() => setModo('slide')}
        >

          {s.modelo
            ? 'Modelo interactivo'
            : 'Diapositiva'}

        </button>

        {s.objetos.length > 0 && (

          <>

            <button
              aria-pressed={modo === 'codigo'}
              onClick={() => {

                setModo('codigo')
                setNotas(true)
                setLinea(-1)

              }}
            >
              Código línea por línea
            </button>

            <button
              aria-pressed={modo === 'demo'}
              onClick={() => setModo('demo')}
            >
              Demostración
            </button>

          </>

        )}

        {s.evidencias.length > 0 && (

          <button
            aria-pressed={modo === 'evidencia'}
            onClick={() => setModo('evidencia')}
          >
            Evidencias
          </button>

        )}

      </div>

      {/* CONTENIDO PRINCIPAL */}

      <div className="expo-stage">

        <header>

          <span>
            HUELLAS DEL SUR · BDY1103
          </span>

          <span>
            {n + 1} / {slides.length}
          </span>

        </header>

        {!mapaVisible && (

          <>
            <h1>{s.titulo}</h1>
            <h2>{s.subtitulo}</h2>
          </>

        )}

        {/* MAPAS INTERACTIVOS */}

        {mapaVisible && (

          <ModeloInteractivo
            key={n}
            tipo={s.modelo}
          />

        )}

        {/* DIAPOSITIVA NORMAL */}

        {modo === 'slide' && !s.modelo && (

          <>

            <div className="expo-points">

              {s.puntos.map(punto => (

                <div key={punto}>
                  {punto}
                </div>

              ))}

            </div>

            {n === 0 && (

              <img
                className="expo-logo"
                src={`${import.meta.env.BASE_URL}evidencias/e7.png`}
                alt="Logo Huellas del Sur"
              />

            )}

          </>

        )}

        {/* CODIGO INTERACTIVO */}

        {modo === 'codigo' && l && (

          <>

            <select
              aria-label="Objeto PL/SQL"
              value={obj}
              onChange={e =>
                cambiarObjeto(Number(e.target.value))
              }
            >

              {s.objetos.map(i => (

                <option key={i} value={i}>
                  {lecciones[i]?.objeto}
                </option>

              ))}

            </select>

            <p>
              Selecciona una línea del código.
              Su explicación aparecerá en el
              guion del expositor.
            </p>

            <div className="expo-code">

              {l.lineas.map(([codigo], i) => (

                <button
                  key={i}
                  aria-pressed={linea === i}
                  onClick={() => seleccionarLinea(i)}
                >

                  <span>{i + 1}</span>

                  <code>{codigo}</code>

                </button>

              ))}

            </div>

            <p>
              Informe, páginas {l.paginas}.
            </p>

            {obj === 6 && (

              <p>
                Ejemplo basado en la prueba
                documentada en el informe.
              </p>

            )}

          </>

        )}

        {/* EVIDENCIAS */}

        {modo === 'evidencia' && (

          <>

            <img
              className="expo-evidence"
              src={`${import.meta.env.BASE_URL}evidencias/e${s.evidencias[evid]}.png`}
              alt="Captura original del informe"
            />

            <div className="expo-tabs">

              {s.evidencias.map((x, i) => (

                <button
                  key={x}
                  aria-pressed={i === evid}
                  onClick={() => setEvid(i)}
                >
                  Evidencia {i + 1}
                </button>

              ))}

            </div>

          </>

        )}

        {/* SIMULACIONES */}

        {modo === 'demo' && l && (

          <>

            <select
              aria-label="Objeto a demostrar"
              value={obj}
              onChange={e =>
                cambiarObjeto(Number(e.target.value))
              }
            >

              {s.objetos.map(i => (

                <option key={i} value={i}>
                  {lecciones[i]?.objeto}
                </option>

              ))}

            </select>

            <p>
              Simulación educativa.
              No ejecuta directamente Oracle.
            </p>

            <pre>{l.prueba}</pre>

            {obj === 5 && (

              <label>

                Filas afectadas por una
                sentencia UPDATE

                <input
                  type="number"
                  min="0"
                  max="100"
                  value={filas}
                  onChange={e => {

                    setFilas(
                      Math.max(
                        0,
                        Math.min(
                          100,
                          Math.floor(
                            Number(e.target.value) || 0
                          )
                        )
                      )
                    )

                    setDemo(false)

                  }}
                />

              </label>

            )}

            {obj === 6 && (

              <label>

                Nuevo nombre simulado

                <input
                  value={nombre}
                  onChange={e => {

                    setNombre(e.target.value)
                    setDemo(false)

                  }}
                />

              </label>

            )}

            <button
              onClick={() => setDemo(true)}
              disabled={obj === 6 && !nombre.trim()}
            >
              Simular ejecución
            </button>

            {demo && (

              <div
                className="expo-explain"
                aria-live="polite"
              >

                {obj === 5
                  ? `${filas} filas afectadas; 1 registro de auditoría por sentencia.`

                  : obj === 6
                    ? `Nombre anterior: Luna · Nombre nuevo: ${nombre} · ${nombre === 'Luna'
                        ? 'Sin cambio de nombre'
                        : 'Cambio simulado'}`

                    : l.resultado}

              </div>

            )}

            {obj === 6 && (

              <p>
                Simulación del cambio de nombre.
                La prueba original corresponde
                a Firulais.
              </p>

            )}

          </>

        )}

        <footer>
          Evaluación Parcial 2 · Oracle PL/SQL · DUOC UC
        </footer>

      </div>

      {/* MENSAJES DE ERROR */}

      {error && (

        <p role="status">
          {error}
        </p>

      )}

      {/* GUION DINAMICO DEL EXPOSITOR */}

      {notas && !mapaVisible && (

        <div
          className="expo-notas"
          aria-live="polite"
        >

          <strong>
            🎤 Guion del expositor
          </strong>

          {modo === 'codigo' &&
           linea >= 0 &&
           l?.lineas?.[linea] ? (

            <>

              <h3>
                Explicación de la línea {linea + 1}
              </h3>

              <pre
                style={{
                  padding: '15px',
                  borderRadius: '10px',
                  background: '#092b39',
                  color: '#5eead4',
                  whiteSpace: 'pre-wrap',
                  overflowWrap: 'anywhere'
                }}
              >

                <code>
                  {l.lineas[linea][0]}
                </code>

              </pre>

              <h4>¿Qué significa y qué hace?</h4>

              <p>
                {l.lineas[linea][1]}
              </p>

              <button
                onClick={() => setLinea(-1)}
              >
                Volver al guion general
              </button>

            </>

          ) : (

            <>

              <p>{s.guion}</p>

              {modo === 'codigo' && (

                <p>
                  Selecciona cualquier línea
                  para conocer su explicación.
                </p>

              )}

            </>

          )}

        </div>

      )}

      {/* NAVEGACION INFERIOR */}

      <div className="expo-nav">

        <button
          disabled={n === 0}
          onClick={() => ir(n - 1)}
        >
          ← Anterior
        </button>

        <progress
          max={slides.length}
          value={n + 1}
        />

        <button
          disabled={n === slides.length - 1}
          onClick={() => ir(n + 1)}
        >
          Siguiente →
        </button>

      </div>

    </section>

  )
}
