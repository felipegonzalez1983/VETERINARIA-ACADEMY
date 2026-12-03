import LaboratorioCodigo from './LaboratorioCodigo'
import Presentacion from './Presentacion'

import { useState } from 'react'
import {
  PawPrint, Home, Terminal, Calculator,
  Package, Zap, Database, GraduationCap,
  BookOpen, Menu, X, Play, ChevronRight
} from 'lucide-react'
import './App.css'

const modulos = [
  { id: 'laboratorio', nombre: 'Codigo linea por linea', icono: Terminal },
  { id: 'presentacion', nombre: 'Modo exposicion', icono: BookOpen },
  { id: 'inicio', nombre: 'Inicio', icono: Home },
  { id: 'procedimientos', nombre: 'Procedimientos', icono: Terminal },
  { id: 'funciones', nombre: 'Funciones', icono: Calculator },
  { id: 'packages', nombre: 'Packages', icono: Package },
  { id: 'triggers', nombre: 'Triggers', icono: Zap },
  { id: 'modelo', nombre: 'Modelo de datos', icono: Database },
  { id: 'diccionario', nombre: 'Diccionario SQL', icono: BookOpen },
  { id: 'evaluacion', nombre: 'Evaluación', icono: GraduationCap }
]

const diccionario = [
  ['CREATE OR REPLACE', 'Crea o reemplaza un objeto.'],
  ['PROCEDURE', 'Define un procedimiento.'],
  ['FUNCTION', 'Define una función.'],
  ['PACKAGE', 'Agrupa elementos relacionados.'],
  ['PACKAGE BODY', 'Implementa la lógica del paquete.'],
  ['BEGIN', 'Inicia el bloque ejecutable.'],
  ['END', 'Finaliza un bloque.'],
  ['SELECT', 'Consulta información.'],
  ['INSERT', 'Inserta registros.'],
  ['UPDATE', 'Actualiza registros.'],
  ['DELETE', 'Elimina registros.'],
  ['WHERE', 'Filtra registros.'],
  ['SET', 'Asigna un nuevo valor.'],
  ['INTO', 'Guarda un resultado en una variable.'],
  ['RETURN', 'Devuelve un resultado.'],
  ['NUMBER', 'Tipo de dato numérico.'],
  ['COUNT', 'Cuenta registros.'],
  ['SUM', 'Suma valores.'],
  ['NVL', 'Reemplaza valores nulos.'],
  ['JOIN', 'Combina información de tablas.'],
  ['FOR LOOP', 'Recorre registros.'],
  ['SQL%ROWCOUNT', 'Indica las filas afectadas.'],
  ['SYSDATE', 'Fecha y hora del servidor Oracle.'],
  ['TRUNC', 'En fechas, elimina la parte horaria.'],
  ['FOR EACH ROW', 'Ejecuta un trigger por cada fila.'],
  [':OLD', 'Valor anterior de un registro.'],
  [':NEW', 'Nuevo valor de un registro.'],
  ['DBMS_OUTPUT.PUT_LINE', 'Muestra un mensaje.'],
  ['ROLLBACK', 'Revierte cambios no confirmados.'],
  ['COMMIT', 'Confirma los cambios de una transacción.']
]

const preguntas = [
  {
    pregunta: '¿Qué hace un procedimiento?',
    opciones: ['Realiza una tarea', 'Crea siempre una tabla', 'Solo devuelve números'],
    correcta: 0,
    explicacion: 'Un procedimiento ejecuta una tarea específica.'
  },
  {
    pregunta: '¿Qué instrucción devuelve el resultado de una función?',
    opciones: ['SELECT', 'RETURN', 'UPDATE'],
    correcta: 1,
    explicacion: 'RETURN devuelve el valor calculado.'
  },
  {
    pregunta: '¿Qué ocurre si eliminamos WHERE de un UPDATE?',
    opciones: ['No cambia nada', 'Se elimina la tabla', 'Se actualizan todas las filas'],
    correcta: 2,
    explicacion: 'WHERE limita los registros afectados.'
  },
  {
    pregunta: '¿Dónde se declaran los elementos públicos de un package?',
    opciones: ['Specification', 'Trigger', 'Tabla'],
    correcta: 0,
    explicacion: 'La especificación contiene las declaraciones públicas.'
  },
  {
    pregunta: '¿Cuántas veces se ejecuta un trigger de fila?',
    opciones: ['Una vez por sesión', 'Una vez por fila afectada', 'Una vez al día'],
    correcta: 1,
    explicacion: 'FOR EACH ROW activa el trigger por cada fila afectada.'
  },
  {
    pregunta: '¿Para qué sirve NVL?',
    opciones: ['Eliminar tablas', 'Crear usuarios', 'Reemplazar valores nulos'],
    correcta: 2,
    explicacion: 'NVL reemplaza NULL por un valor alternativo.'
  },
  {
    pregunta: '¿Qué representa una clave primaria?',
    opciones: ['Un identificador único', 'Una contraseña', 'Una consulta'],
    correcta: 0,
    explicacion: 'La clave primaria identifica un registro.'
  },
  {
    pregunta: '¿Qué hace SQL%ROWCOUNT?',
    opciones: ['Cuenta las tablas', 'Indica las filas afectadas', 'Elimina registros'],
    correcta: 1,
    explicacion: 'Informa cuántas filas afectó la sentencia SQL correspondiente.'
  }
]

function Codigo({ children }) {
  return (
    <div className="codigo">
      <div className="codigo-barra">
        <span className="punto rojo"></span>
        <span className="punto amarillo"></span>
        <span className="punto verde"></span>
        <span className="lenguaje">Oracle PL/SQL</span>
      </div>
      <pre><code>{children}</code></pre>
    </div>
  )
}

function App() {
  const [pagina, setPagina] = useState('inicio')
  const [menu, setMenu] = useState(false)
  const [id, setId] = useState('3001')
  const [peso, setPeso] = useState('32')
  const [pesoActual, setPesoActual] = useState(30.83)
  const [salida, setSalida] = useState('')
  const [cantidad, setCantidad] = useState(120)
  const [resultado, setResultado] = useState(null)
  const [costo, setCosto] = useState(20000)
  const [urgencia, setUrgencia] = useState(true)
  const [fecha, setFecha] = useState('futura')
  const [trigger, setTrigger] = useState('')
  const [busqueda, setBusqueda] = useState('')
  const [indice, setIndice] = useState(0)
  const [respuesta, setRespuesta] = useState(null)
  const [puntaje, setPuntaje] = useState(0)
  const [finalizado, setFinalizado] = useState(false)

  const navegar = (destino) => {
    setPagina(destino)
    setMenu(false)
    window.scrollTo(0, 0)
  }

  const actualizarPeso = () => {
    if (id !== '3001') {
      setSalida('SQL%ROWCOUNT = 0. Mascota no encontrada.')
    } else if (!peso || Number(peso) <= 0) {
      setSalida('Ingresa un peso válido.')
    } else {
      setPesoActual(Number(peso))
      setSalida('SQL%ROWCOUNT = 1. Peso actualizado correctamente.')
    }
  }

  const responder = (opcion) => {
    if (respuesta !== null) return
    setRespuesta(opcion)
    if (opcion === preguntas[indice].correcta) {
      setPuntaje(puntaje + 1)
    }
  }

  const siguiente = () => {
    if (indice === preguntas.length - 1) {
      setFinalizado(true)
    } else {
      setIndice(indice + 1)
      setRespuesta(null)
    }
  }

  const reiniciar = () => {
    setIndice(0)
    setPuntaje(0)
    setRespuesta(null)
    setFinalizado(false)
  }

  return (
    <div className="app">
      <aside className={`sidebar ${menu ? 'abierto' : ''}`}>
        <div className="marca">
          <div className="logo"><PawPrint size={27} /></div>
          <div>
            <h2>Huellas del Sur</h2>
            <span>PL/SQL Academy</span>
          </div>
        </div>

        <p className="menu-titulo">APRENDIZAJE</p>

        <nav>
          {modulos.map(({ id, nombre, icono: Icono }) => (
            <button
              key={id}
              className={`nav-item ${pagina === id ? 'activo' : ''}`}
              onClick={() => navegar(id)}
            >
              <Icono size={20} />
              <span>{nombre}</span>
              {pagina === id && <ChevronRight size={15} />}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <strong>DUOC UC</strong>
          <p>BDY1103 · Taller de Base de Datos</p>
          <span>Evaluación Parcial 2</span>
        </div>
      </aside>

      <main className="principal">
        <header className="topbar">
          <button className="menu-movil" onClick={() => setMenu(!menu)}>
            {menu ? <X /> : <Menu />}
          </button>
          <span>Academia / {modulos.find(m => m.id === pagina)?.nombre}</span>
          <span className="estado">Laboratorio virtual</span>
        </header>

        <div className="contenido">
          {pagina === 'laboratorio' && <LaboratorioCodigo />}
          {pagina === 'presentacion' && <Presentacion />}

          {pagina === 'inicio' && (
            <>
              <section className="hero">
                <span className="etiqueta">INGENIERÍA EN INFORMÁTICA</span>
                <h1>Aprende PL/SQL<br />de manera interactiva.</h1>
                <p>
                  Comprende la base de datos de la Veterinaria
                  Huellas del Sur mediante ejemplos, simulaciones
                  y ejercicios prácticos.
                </p>
                <button onClick={() => navegar('procedimientos')}>
                  <Play size={18} /> Comenzar a estudiar
                </button>
              </section>

              <div className="estadisticas">
                {[
                  ['4', 'Objetos PL/SQL'],
                  ['8', 'Preguntas de evaluación'],
                  ['30', 'Conceptos SQL'],
                  ['100%', 'Interactivo']
                ].map(([valor, texto]) => (
                  <div className="stat" key={texto}>
                    <strong>{valor}</strong>
                    <span>{texto}</span>
                  </div>
                ))}
              </div>

              <h2>Explora los módulos</h2>

              <div className="tarjetas">
                {modulos.slice(1).map(({ id, nombre, icono: Icono }) => (
                  <button className="tarjeta" key={id}
                    onClick={() => navegar(id)}>
                    <div className="icono-modulo"><Icono /></div>
                    <h3>{nombre}</h3>
                    <p>Aprende, comprende y practica.</p>
                    <span>Explorar módulo →</span>
                  </button>
                ))}
              </div>
            </>
          )}

          {pagina === 'procedimientos' && (
            <>
              <h1>Procedimientos almacenados</h1>
              <p className="subtitulo">
                Un procedimiento ejecuta una tarea específica.
              </p>

              <section className="panel">
                <span className="etiqueta">CON PARÁMETROS · EJEMPLO CANVA</span>
                <h2>Actualizar peso de una mascota</h2>
                <p>Recibe el identificador y el nuevo peso.</p>

                <Codigo>{`CREATE OR REPLACE PROCEDURE actualizar_peso_mascota(
    p_id_mascota IN NUMBER,
    p_nuevo_peso IN NUMBER
) IS
BEGIN
    UPDATE mascota
    SET peso = p_nuevo_peso
    WHERE id_mascota = p_id_mascota;
END;
/`}</Codigo>

                <div className="explicacion">
                  <p><b>IN NUMBER:</b> recibe un número.</p>
                  <p><b>UPDATE:</b> modifica la tabla.</p>
                  <p><b>SET:</b> asigna el nuevo peso.</p>
                  <p><b>WHERE:</b> identifica la mascota.</p>
                </div>

                <h3>Simulador interactivo</h3>

                <div className="mascota">
                  <PawPrint size={40} />
                  <div>
                    <h3>Firulay</h3>
                    <p>ID: 3001</p>
                    <strong>{pesoActual} kg</strong>
                  </div>
                </div>

                <div className="campos">
                  <label>
                    ID de la mascota
                    <input value={id}
                      onChange={e => setId(e.target.value)} />
                  </label>
                  <label>
                    Nuevo peso
                    <input type="number" min="0"
                      value={peso}
                      onChange={e => setPeso(e.target.value)} />
                  </label>
                </div>

                <button className="boton" onClick={actualizarPeso}>
                  <Play size={16} /> Ejecutar procedimiento
                </button>

                {salida && <div className="consola">{salida}</div>}
              </section>

              <section className="panel">
                <span className="etiqueta">SIN PARÁMETROS · INFORME WORD</span>
                <h2>Listar todas las atenciones</h2>
                <Codigo>{`CREATE OR REPLACE PROCEDURE SP_LISTAR_ATENCIONES IS
BEGIN
    FOR r IN (
        SELECT atencion_id, mascota_id
        FROM atencion
    ) LOOP
        DBMS_OUTPUT.PUT_LINE(r.atencion_id);
    END LOOP;
END;
/`}</Codigo>
                <p>
                  Ejemplo abreviado del informe. El ciclo FOR
                  recorre las atenciones sin recibir parámetros.
                </p>
              </section>
            </>
          )}

          {pagina === 'funciones' && (
            <>
              <h1>Funciones almacenadas</h1>
              <p className="subtitulo">
                Una función calcula y devuelve un resultado.
              </p>

              <section className="panel">
                <span className="etiqueta">SIN PARÁMETROS · INFORME WORD</span>
                <h2>Contar atenciones</h2>

                <Codigo>{`CREATE OR REPLACE FUNCTION FN_TOTAL_ATENCIONES
RETURN NUMBER IS
    v_total NUMBER;
BEGIN
    SELECT COUNT(*)
    INTO v_total
    FROM atencion;
    RETURN v_total;
END;
/`}</Codigo>

                <div className="explicacion">
                  <p><b>RETURN NUMBER:</b> devuelve un número.</p>
                  <p><b>COUNT(*):</b> cuenta las filas.</p>
                  <p><b>INTO:</b> almacena el resultado.</p>
                  <p><b>RETURN v_total:</b> devuelve el total.</p>
                </div>

                <label>
                  Cantidad simulada de atenciones
                  <input type="number" min="0" value={cantidad}
                    onChange={e => {
                      setCantidad(e.target.value)
                      setResultado(null)
                    }} />
                </label>

                <button className="boton"
                  onClick={() => setResultado(Math.max(0, Math.floor(Number(cantidad))))}>
                  Ejecutar función
                </button>

                {resultado !== null && (
                  <div className="resultado">{resultado} atenciones</div>
                )}
              </section>

              <section className="panel">
                <h2>Función con parámetros</h2>
                <p>
                  FN_TOTAL_ATENCION recibe el ID de una atención
                  y calcula su costo total.
                </p>
                <Codigo>{`SELECT FN_TOTAL_ATENCION(21)
FROM DUAL;`}</Codigo>
                <div className="resultado">$94.000</div>
                <p>Resultado registrado en el informe del parcial 2.</p>
              </section>
            </>
          )}

          {pagina === 'packages' && (
            <>
              <h1>Packages</h1>
              <p className="subtitulo">
                Agrupan, organizan y encapsulan código PL/SQL.
              </p>

              <div className="panel">
                <h2>Specification y Body</h2>

                <div className="package-grid">
                  <div className="bloque">
                    <span className="etiqueta">PÚBLICO</span>
                    <h3>Package Specification</h3>
                    <p>Declara los elementos accesibles desde fuera.</p>
                    <code>REGISTRAR_CITA</code>
                    <code>OBTENER_RECAUDACION_TOTAL</code>
                  </div>
                  <div className="bloque">
                    <span className="etiqueta">IMPLEMENTACIÓN</span>
                    <h3>Package Body</h3>
                    <p>Implementa los elementos públicos y puede contener privados.</p>
                    <code>CALCULAR_RECARGO_URGENCIA</code>
                  </div>
                </div>
                <p>Ejemplo basado en la presentación Canva.</p>
              </div>

              <div className="panel">
                <h2>Simular recargo de urgencia</h2>
                <Codigo>{`IF TRUNC(p_fecha_cita) = TRUNC(SYSDATE) THEN
    RETURN p_costo_base * 1.10;
ELSE
    RETURN p_costo_base;
END IF;`}</Codigo>

                <label>
                  Costo del tratamiento
                  <input type="number" min="0" value={costo}
                    onChange={e => setCosto(Math.max(0, Number(e.target.value)))} />
                </label>

                <label className="check">
                  <input type="checkbox" checked={urgencia}
                    onChange={e => setUrgencia(e.target.checked)} />
                  Cita para el día actual
                </label>

                <p>Recargo aplicado: {urgencia ? '10%' : '0%'}</p>
                <div className="resultado">
                  ${Math.round(costo * (urgencia ? 1.1 : 1)).toLocaleString('es-CL')}
                </div>
                <p>
                  Simulación educativa de la regla de urgencia.
                </p>
              </div>
            </>
          )}

          {pagina === 'triggers' && (
            <>
              <h1>Triggers</h1>
              <p className="subtitulo">
                Se ejecutan automáticamente ante determinados eventos.
              </p>

              <div className="package-grid">
                <div className="panel">
                  <Zap />
                  <h2>A nivel de sentencia</h2>
                  <p>Se ejecuta una vez por sentencia.</p>
                  <p>Ejemplo: TRG_AUDITORIA_ATENCION.</p>
                </div>
                <div className="panel">
                  <Database />
                  <h2>A nivel de fila</h2>
                  <p>Se ejecuta por cada fila afectada.</p>
                  <code>FOR EACH ROW</code>
                </div>
              </div>

              <div className="panel">
                <span className="etiqueta">EJEMPLO CANVA</span>
                <h2>Validar fecha de una cita</h2>

                <Codigo>{`IF :NEW.fecha_cita < TRUNC(SYSDATE) THEN
    RAISE_APPLICATION_ERROR(
        -20001, 'Fecha anterior no permitida'
    );
END IF;`}</Codigo>

                <label>
                  Fecha de la cita
                  <select value={fecha} onChange={e => {
                    setFecha(e.target.value)
                    setTrigger('')
                  }}>
                    <option value="pasada">Ayer</option>
                    <option value="hoy">Hoy</option>
                    <option value="futura">Mañana</option>
                  </select>
                </label>

                <button className="boton" onClick={() =>
                  setTrigger(fecha === 'pasada'
                    ? 'ORA-20001: Fecha anterior no permitida.'
                    : 'Validación correcta. Operación permitida.')
                }>Simular registro</button>

                {trigger && (
                  <div className={`consola ${fecha === 'pasada' ? 'error' : ''}`}>
                    {trigger}
                  </div>
                )}
              </div>
            </>
          )}

          {pagina === 'modelo' && (
            <>
              <h1>Modelo de datos</h1>
              <p className="subtitulo">
                Relaciones principales del informe veterinario.
              </p>

              <div className="panel">
                <div className="modelo">
                  {['CLIENTE', 'MASCOTA', 'ATENCION', 'DETALLE_ATENCION', 'SERVICIO']
                    .map((tabla, i) => (
                      <div key={tabla}>
                        <div className="tabla-modelo">
                          <Database size={22} />
                          <strong>{tabla}</strong>
                        </div>
                        {i < 4 && <div className="flecha">↓</div>}
                      </div>
                    ))}
                </div>
                <p>Vista conceptual simplificada, no un diagrama completo.</p>
              </div>

              <div className="package-grid">
                <div className="panel">
                  <h2>PK — Primary Key</h2>
                  <p>Identifica un registro de forma única.</p>
                </div>
                <div className="panel">
                  <h2>FK — Foreign Key</h2>
                  <p>Relaciona registros de distintas tablas.</p>
                </div>
              </div>
            </>
          )}

          {pagina === 'diccionario' && (
            <>
              <h1>Diccionario SQL y PL/SQL</h1>
              <p className="subtitulo">
                Comprende las instrucciones de tus códigos.
              </p>

              <input className="buscador"
                placeholder="Buscar una instrucción..."
                value={busqueda}
                onChange={e => setBusqueda(e.target.value)} />

              <div className="panel">
                {diccionario.filter(item =>
                  item.join(' ').toLowerCase().includes(busqueda.toLowerCase())
                ).map(([termino, definicion]) => (
                  <div className="definicion" key={termino}>
                    <code>{termino}</code>
                    <p>{definicion}</p>
                  </div>
                ))}
              </div>
            </>
          )}

          {pagina === 'evaluacion' && (
            <>
              <h1>Simulador de evaluación</h1>
              <p className="subtitulo">
                Practica antes de enfrentarte al profesor.
              </p>

              <div className="panel">
                {finalizado ? (
                  <>
                    <GraduationCap size={50} />
                    <h2>Evaluación finalizada</h2>
                    <div className="resultado">
                      {puntaje} / {preguntas.length}
                    </div>
                    <p>
                      Porcentaje de logro:
                      {' '}{Math.round(puntaje / preguntas.length * 100)}%
                    </p>
                    <button className="boton" onClick={reiniciar}>
                      Volver a practicar
                    </button>
                  </>
                ) : (
                  <>
                    <p>Pregunta {indice + 1} de {preguntas.length}</p>
                    <div className="progreso">
                      <div style={{
                        width: `${(indice + 1) / preguntas.length * 100}%`
                      }} />
                    </div>
                    <h2>{preguntas[indice].pregunta}</h2>

                    {preguntas[indice].opciones.map((opcion, i) => (
                      <button key={opcion}
                        disabled={respuesta !== null}
                        className={`opcion ${
                          respuesta !== null && i === preguntas[indice].correcta
                            ? 'correcta'
                            : respuesta === i ? 'incorrecta' : ''
                        }`}
                        onClick={() => responder(i)}>
                        {String.fromCharCode(65 + i)}. {opcion}
                      </button>
                    ))}

                    {respuesta !== null && (
                      <>
                        <div className="explicacion">
                          {preguntas[indice].explicacion}
                        </div>
                        <button className="boton" onClick={siguiente}>
                          {indice === preguntas.length - 1
                            ? 'Ver resultado' : 'Siguiente pregunta'}
                        </button>
                      </>
                    )}
                  </>
                )}
              </div>
            </>
          )}

          <footer>
            Huellas del Sur Academy · Proyecto educativo · DUOC UC
            <br />
            Simulaciones locales, sin conexión a Oracle.
          </footer>
        </div>
      </main>
    </div>
  )
}

export default App
