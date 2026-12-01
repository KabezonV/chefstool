# Mermia — frontend

React 19 + Vite + Tailwind CSS 4 + React Router.

```bash
npm install
npm run dev     # http://localhost:5173
npm run build
npm run lint
```

## Estructura

```
src/
  components/layout/   AppShell (barra lateral + cabecera)
  components/ui/       Botones, tarjetas, badges y el símbolo de marca
  config/navigation.jsx  Menú lateral (una entrada por módulo)
  lib/                 Cliente HTTP y utilidades (cn)
  pages/               Pantallas por módulo
```

`VITE_API_URL` (por defecto `/api`) define la base de la API; en desarrollo el
proxy de Vite la redirige a `http://localhost:8080`.

Si el backend lo tienes en Docker (que no publica el 8080), arranca apuntando al
proxy de nginx del contenedor:

```bash
VITE_API_PROXY=http://localhost:8081 npm run dev
```

## Identidad y tema

Los colores viven en un único sitio: el bloque `@theme` de `src/index.css`. Los
componentes usan tokens (`bg-card`, `text-muted`, `border-border`…) y nunca hex
sueltos, así que cambiar de tema no obliga a tocar pantallas.

| Token | Claro | Oscuro | Uso |
| --- | --- | --- | --- |
| `primary` | `#1F4D3A` Verde Albahaca | `#6FBF95` | Marca y botones |
| `accent` | `#E2602F` Naranja Azafrán | `#F0784A` | Merma y barras de datos |
| `danger` | `#A83518` | `#FF8A63` | Errores y merma crítica |
| `warning` | `#8A5514` | `#E9B267` | Avisos de precio |
| `success` | `#2C6B4F` | `#7FD3A6` | Ahorro y confirmaciones |
| `background` | `#F6F3EC` Crema Harina | `#1C1F1D` Carbón | Fondos |
| `card` | `#FFFFFF` | `#242826` | Superficies |

Verde = control y ahorro · Naranja = merma y alertas. Todas las combinaciones de
texto sobre superficie cumplen contraste AA (≥ 4,5:1).

### Tipografía

- **Sora** (`font-display`): logotipo, titulares (`h1`–`h3`) y cifras grandes.
- **Inter** (`font-sans`): interfaz, tablas y textos.

Ambas se sirven desde el propio paquete (`@fontsource-variable/*`), no desde una
CDN, para que la PWA siga funcionando sin conexión.

### Símbolo e iconos

`src/components/ui/marca.jsx` dibuja el plato como gráfico circular y la porción
separada (la merma). El mismo trazado se repite en los iconos de `public/`:

| Fichero | Uso |
| --- | --- |
| `favicon.svg` | Pestaña del navegador (vectorial) |
| `icono-192.png`, `icono-512.png` | PWA, `purpose: any` |
| `icono-1024.png` | Alta resolución y tiendas de aplicaciones |
| `icono-maskable-512.png` | Android, `purpose: maskable` (a sangre, símbolo en la zona segura) |
| `apple-touch-icon.png` | iOS (a sangre: el sistema aplica su propio redondeo) |

Los tres primeros llevan esquinas redondeadas; los dos últimos van a sangre
porque el sistema operativo recorta la forma. Si cambia el símbolo, hay que
regenerarlos todos junto con `marca.jsx`.

El tema claro/oscuro se elige con la clase `.dark` en `<html>` (`src/lib/tema.jsx`).
El script de `index.html` la aplica antes del primer pintado para evitar destellos.
