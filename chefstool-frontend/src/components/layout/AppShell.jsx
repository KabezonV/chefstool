// Vendors
import { LogOut, Menu, Plus, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'

// Utils
import { esGestor } from '@/lib/permisos'
import { cn } from '@/lib/utils'

// Enumerations
import { navItems } from '@/config/navigation'
import { CLAVE_REFRESH, CLAVE_SESION } from '@/constants/claves'
import { ETIQUETA_ROL } from '@/constants/roles'

// Handlers
import { api, guardarToken } from '@/lib/api'

// Hooks
import { useAuth } from '@/lib/auth-context'

// Components
import { Button } from '@/components/ui/button'
import Marca from '@/components/ui/marca'
import BotonTema from '@/components/ui/tema'

export default function AppShell() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [locales, setLocales] = useState([])
  const { sesion, salir } = useAuth()

  useEffect(() => {
    if (!menuOpen) return

    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'

    function cerrarConEscape(event) {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('keydown', cerrarConEscape)

    return () => {
      document.body.style.overflow = overflow
      window.removeEventListener('keydown', cerrarConEscape)
    }
  }, [menuOpen])

  useEffect(() => {
    let activo = true
    api.get('/locales')
      .then((filas) => activo && setLocales(filas))
      .catch(() => activo && setLocales([]))
    return () => { activo = false }
  }, [])

  async function cambiarLocal(id) {
    try {
      const datos = await api.post(`/locales/${id}/seleccionar`, {})
      guardarToken(datos.token)
      localStorage.setItem(CLAVE_REFRESH, datos.refreshToken)
      localStorage.setItem(CLAVE_SESION, JSON.stringify(datos))
      window.location.reload()
    } catch {
      // Se conserva el local actual si no se puede cambiar.
    }
  }

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[16rem_1fr]">
      {menuOpen && (
        <button
          type="button"
          aria-label="Cerrar menú"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-30 bg-black/20 lg:hidden"
        />
      )}

      <aside
        id="menu-lateral"
        className={cn(
          'fixed inset-y-0 left-0 z-40 flex w-64 max-w-[85vw] flex-col bg-sidebar text-sidebar-foreground transition-transform lg:static lg:translate-x-0',
          menuOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="flex items-center justify-between gap-2 px-4 py-4">
          <Link to="/dashboard" className="flex items-center gap-2">
            <Marca tono="inverso" />
          </Link>
          <Button
            variant="ghost"
            size="icon"
            className="text-sidebar-muted hover:bg-sidebar-hover hover:text-sidebar-foreground lg:hidden"
            onClick={() => setMenuOpen(false)}
            aria-label="Cerrar menú"
          >
            <X className="size-4" />
          </Button>
        </div>

        <div className="px-3 pb-3">
          <Button asChild variant="inverso" className="w-full justify-start">
            <Link to="/documentos/nuevo" onClick={() => setMenuOpen(false)}>
              <Plus className="size-4" />
              Añadir documento
            </Link>
          </Button>
        </div>

        <nav className="flex-1 overflow-y-auto px-2 pb-4">
          <ul className="space-y-0.5">
            {navItems
              .filter(({ soloGestores }) => !soloGestores || esGestor(sesion?.rol))
              .map(({ to, label, icon: Icon }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center gap-2.5 rounded-full px-3.5 py-2 text-sm transition-colors',
                        isActive
                          ? 'bg-sidebar-active font-medium text-sidebar-foreground'
                          : 'text-sidebar-muted hover:bg-sidebar-hover hover:text-sidebar-foreground',
                      )
                    }
                  >
                    <Icon className="size-4 shrink-0" />
                    {label}
                  </NavLink>
                </li>
              ))}
          </ul>
        </nav>

        <div className="border-t border-sidebar-active px-4 py-3">
          <p className="truncate text-sm font-medium">{sesion?.nombre ?? 'Invitado'}</p>
          <p className="truncate text-xs text-sidebar-muted">
            {sesion?.organizacion ?? 'Sin organización'} ·{' '}
            {ETIQUETA_ROL[sesion?.rol] ?? sesion?.rol ?? ''}
          </p>
          {locales.length > 0 && (
            <select
              className="mt-2 h-8 w-full rounded-lg border border-sidebar-active bg-sidebar-hover px-2 text-xs text-sidebar-foreground"
              value={sesion?.localId ?? ''}
              onChange={(event) => cambiarLocal(event.target.value)}
              aria-label="Local activo"
            >
              {locales.map((local) => (
                <option key={local.id} value={local.id}>{local.nombre}</option>
              ))}
            </select>
          )}
          <div className="mt-2 flex items-center justify-between gap-2">
            <BotonTema
              variante="texto"
              className="text-sidebar-muted hover:text-sidebar-foreground"
            />
            <button
              type="button"
              onClick={salir}
              className="inline-flex items-center gap-1 text-xs text-sidebar-muted hover:text-sidebar-foreground"
            >
              <LogOut className="size-3.5" />
              Cerrar sesión
            </button>
          </div>
        </div>
      </aside>

      <div className="flex min-h-dvh min-w-0 flex-col">
        <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-border bg-background/85 px-4 py-3 backdrop-blur lg:px-8">
          <div className="flex min-w-0 items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir menú"
              aria-expanded={menuOpen}
              aria-controls="menu-lateral"
            >
              <Menu className="size-4" />
            </Button>
            <Marca className="lg:hidden" tamano="size-6" />
          </div>
          <Button asChild size="sm" className="shrink-0 lg:hidden">
            <Link to="/documentos/nuevo">
              <Plus className="size-4" />
              Añadir
            </Link>
          </Button>
        </header>

        <main className="flex-1 px-4 py-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
