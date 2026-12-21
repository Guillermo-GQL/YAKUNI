import { nombrePiloto } from '../territorio'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth'

// Cada sección declara qué roles pueden usarla: el menú no ofrece opciones
// que el servidor luego rechazaría.
export const NAV = [
  // El inicio cambia de nombre según lo que el rol encuentra allí.
  { to: '/', label: 'Inicio', icon: '📊', end: true, roles: null },
  // La bandeja sirve para atender un caso y cerrarlo. Salud y la DRVCS no
  // cierran alertas —y ya ven las suyas en su propio inicio, con lo que su
  // función necesita—, así que para ellas era la misma lista sin la acción.
  { to: '/alertas', label: 'Alertas', icon: '🔔', roles: ['ATM', 'DESA', 'ADMIN'] },
  // La ATM acompaña a las JASS de su distrito; el ADMIN, a las de toda la región.
  { to: '/jass', label: 'JASS', icon: '🏘️', roles: ['ATM', 'ADMIN'] },
  { to: '/laboratorio', label: 'Laboratorio', icon: '🧪', roles: ['DESA', 'ATM', 'ADMIN'] },
  { to: '/reportes', label: 'Reportes', icon: '📄', roles: ['ATM', 'DESA', 'DRVCS', 'ADMIN'] },
  // El padrón de cuentas: la ATM el de su distrito, el ADMIN el de la región.
  { to: '/usuarios', label: 'Usuarios', icon: '👥', roles: ['ATM', 'ADMIN'] },
  // Los umbrales del D.S. los mueve solo el ADMIN. Los consultan quienes
  // firman o discuten una clasificación; la DRVCS decide inversión y no
  // los necesita para eso.
  { to: '/parametros', label: 'Umbrales', icon: '⚖️', roles: ['ADMIN', 'ATM', 'DESA'] },
  // El rastro de quién hizo qué: supervisión, la función propia del ADMIN.
  { to: '/auditoria', label: 'Auditoría', icon: '🧾', roles: ['ADMIN', 'ATM'] },
]

export const puedeVer = (item, rol) => item.roles === null || item.roles.includes(rol)

// Nombre del inicio según el rol: describe lo que el usuario encontrará.
const INICIO = {
  POBLACION: 'Mi agua',
  SALUD: 'Vigilancia',
  DRVCS: 'Priorización',
  DESA: 'Casos abiertos',
}
const etiquetaInicio = (item, rol) => (item.to === '/' ? INICIO[rol] ?? 'Tablero' : item.label)

export default function Layout({ children }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  return (
    <div className="yk-app min-h-screen flex flex-col">
      <header>
        <div className="yk-bar">
          <div className="yk-brand"><img src="/logo.svg" alt="" />Yakuni · Pampas</div>
          <div className="yk-region">Vigilancia del agua · Huancavelica</div>
          <div className="yk-account">
            <strong>{user?.nombres}</strong>
            <small>{[user?.rol, nombrePiloto(user?.entidad)].filter(Boolean).join(' · ')}</small>
          </div>
          <button className="yk-exit" onClick={() => { logout(); navigate('/login') }}>Salir</button>
        </div>
        <nav aria-label="Secciones de Yakuni Pampas">
          <div className="yk-links">
            {NAV.filter(n => puedeVer(n, user?.rol)).map(n => (
              <NavLink key={n.to} to={n.to} end={n.end}>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none"
                     stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d={paths[n.to]} />
                </svg>
                {etiquetaInicio(n, user?.rol)}
              </NavLink>
            ))}
          </div>
        </nav>
      </header>
      <main className="flex-1 mx-auto max-w-7xl w-full px-4 py-6">{children}</main>
      <footer className="text-center text-xs text-slate-500 p-5">Yakuni Pampas · Universidad Nacional de Huancavelica · 2026</footer>
    </div>
  )
}

const paths = {
  '/': 'M3 3h7v8H3zM14 3h7v5h-7zM3 15h7v6H3zM14 12h7v9h-7z',
  '/alertas': 'M6 9a6 6 0 0 1 12 0v4l2 4H4l2-4ZM10 20q2 3 4 0',
  '/jass': 'M2 11 12 3l10 8M5 9v12h14V9M10 21v-7h4v7',
  '/laboratorio': 'M9 3h6m-5 0v7l-6 9q-1 2 2 2h12q3 0 2-2l-6-9V3M8 14h8',
  '/reportes': 'M5 3h10l4 4v14H5ZM9 16v-3m3 3V8m3 8v-5',
  '/usuarios': 'M12 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M2 20a6 6 0 0 1 12 0M16 4a4 4 0 0 1 0 8m1 2q5 1 5 6',
  '/parametros': 'M3 7h4m5 0h9M3 17h9m5 0h4M12 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M17 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
  '/auditoria': 'M3 11a9 9 0 1 1 2 7M3 5v6h6m3-4v6l4 2',
}
