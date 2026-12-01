// Utils
import { cn } from '@/lib/utils'

/**
 * Símbolo de Mermia: el plato visto como gráfico circular y la porción que se
 * separa, que es la merma. No lleva texto dentro, así que se lee igual a 32 px
 * que a 1024 px.
 *
 * `tono="inverso"` es para superficies ya verdes (la barra lateral): sin la
 * loseta, con el plato en crema sobre el verde.
 */
export function Simbolo({ className, tono = 'marca' }) {
  const inverso = tono === 'inverso'
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
      className={cn('shrink-0', className)}
    >
      {!inverso && <rect width="100" height="100" rx="22" fill="var(--color-marca)" />}
      <circle
        cx="50"
        cy="53"
        r="29"
        fill={inverso ? 'var(--color-sidebar-foreground)' : 'var(--color-marca-plato)'}
      />
      {/* La porción separada sobresale del plato: el hueco es la merma. */}
      <path
        d="M50 53 L54.45 21.31 A32 32 0 0 1 77.14 36.04 Z"
        fill="var(--color-marca-merma)"
        stroke={inverso ? 'var(--color-sidebar)' : 'var(--color-marca-plato)'}
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** Logotipo: símbolo más el nombre en minúsculas, tal como figura en el manual. */
export default function Marca({ compacta = false, tamano = 'size-9', tono = 'marca', className }) {
  return (
    <span className={cn('flex min-w-0 items-center gap-2.5', className)}>
      <Simbolo className={tamano} tono={tono} />
      {!compacta && (
        <span className="truncate font-display text-lg font-semibold tracking-tight lowercase">
          mermia
        </span>
      )}
    </span>
  )
}
