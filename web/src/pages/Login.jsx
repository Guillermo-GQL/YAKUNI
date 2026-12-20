import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../auth'
import LoginQR from '../components/LoginQR'

/**
 * Grupos de rol que ofrece el tablero: solo quien decide desde una oficina.
 *
 * Faltan dos a propósito. La JASS opera en el cerro con el celular, sin señal
 * y sin computadora. Y el vecino no necesita cuenta: escanea el QR del aviso
 * fijado en el punto de agua y lee la página pública, sin registrarse.
 */
const GRUPOS = [
  { valor: 'ATM', etiqueta: 'ATM (Autoridad Local)', dni: '70100020' },
  { valor: 'IPRESS_SALUD', etiqueta: 'IPRESS / SALUD', dni: '70100040' },
  { valor: 'DESA', etiqueta: 'DESA (Autoridad Sanitaria)', dni: '70100030' },
  { valor: 'DRVCS', etiqueta: 'DRVCS (Saneamiento)', dni: '70100070' },
  { valor: 'ADMIN', etiqueta: 'Administrador del sistema', dni: '70100099' },
]

export default function Login() {
  const { login, establecerSesion } = useAuth()
  const navigate = useNavigate()
  const [porQR, setPorQR] = useState(false)
  const [visible, setVisible] = useState(false)
  const [grupo, setGrupo] = useState('')
  const [dni, setDni] = useState('')
  const [clave, setClave] = useState('')
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)

  // Al elegir el rol se sugiere su DNI de demostración: agiliza la prueba
  // sin ocultar que el acceso real exige credenciales propias.
  function elegirGrupo(valor) {
    setGrupo(valor)
    setError('')
    const g = GRUPOS.find((x) => x.valor === valor)
    if (g && !dni) setDni(g.dni)
  }

  async function onSubmit(e) {
    e.preventDefault()
    if (!grupo) return setError('Seleccione su tipo de rol para continuar.')
    if (dni.length !== 8) return setError('El DNI debe tener 8 dígitos.')
    setError('')
    setCargando(true)
    try {
      await login(dni, clave, grupo)
      navigate('/')
    } catch (err) {
      setError(err.message || 'No se pudo iniciar sesión')
    } finally {
      setCargando(false)
    }
  }

  function onSesionQR(sesion) {
    establecerSesion(sesion)
    navigate('/')
  }

  return (
    <main className="yk-access">
      <div className="yk-shell">
        <section className="yk-landscape">
          <div className="yk-brand"><img src="/logo.svg" alt="" />Yakuni · Pampas</div>
          <h1>Vigilancia de la <br/>calidad del agua</h1>
          <p>Pampas, Tayacaja · Huancavelica, Perú</p>
        </section>
        <section className="yk-panel">
          <p className="yk-overline">Portal institucional</p>
          <h2>Inicia sesión</h2>
          <div className="yk-modes" role="group" aria-label="Método de acceso">
            <button type="button" aria-pressed={!porQR} onClick={() => setPorQR(false)}>Credenciales</button>
            <button type="button" aria-pressed={porQR} onClick={() => setPorQR(true)}>Código QR</button>
          </div>
          {porQR ? <div className="yk-qr"><LoginQR onSesion={onSesionQR} /></div> : (
            <form onSubmit={onSubmit}>
              <div className="mt-6 space-y-4">
                <div>
                  <label htmlFor="rol" className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Tipo de rol <span className="text-rojo">*</span>
                  </label>
                  <select id="rol" className="input mt-1" value={grupo}
                    onChange={(e) => elegirGrupo(e.target.value)} required>
                    <option value="">Selecciona tu rol</option>
                    {GRUPOS.map((g) => (
                      <option key={g.valor} value={g.valor}>{g.etiqueta}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="dni" className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    DNI <span className="text-rojo">*</span>
                  </label>
                  <input id="dni" className="input mt-1" value={dni} inputMode="numeric" maxLength={8}
                    onChange={(e) => setDni(e.target.value.replace(/\D/g, ''))}
                    placeholder="8 dígitos" autoComplete="username" required />
                </div>

                <div>
                  <label htmlFor="clave" className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Clave <span className="text-rojo">*</span>
                  </label>
                  <div className="yk-password"><input id="clave" className="input mt-1" type={visible ? "text" : "password"} autoComplete="current-password" placeholder="Ingresa tu clave" value={clave}
                    onChange={(e) => setClave(e.target.value)} required />
                    <button type="button" aria-pressed={visible} onClick={() => setVisible(!visible)}>{visible ? 'Ocultar' : 'Mostrar'}</button>
                  </div>
                </div>
              </div>

              {error && (
                <p role="alert" className="mt-4 text-sm text-rojo bg-rojo/10 rounded-lg px-3 py-2">{error}</p>
              )}

              <button type="submit" className="btn-primary w-full justify-center mt-6" disabled={cargando}>
                {cargando ? 'Ingresando…' : 'Ingresar'}
              </button>

              <details className="mt-5 text-center text-xs text-slate-500">
                <summary className="cursor-pointer">Clave de demostración</summary><span className="font-mono">yaku2026</span>
              </details>
            </form>
          )}
        </section>
      </div>
      <footer>Universidad Nacional de Huancavelica · 2026</footer>
    </main>
  )
}
