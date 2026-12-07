# Bolsillo — gastos personales

PWA para registrar ingresos y gastos, controlar un presupuesto y consultar el historial. Todo el
estado vive en `localStorage`: no hay backend, cuentas ni envío de datos.

## Arrancar

```bash
npm install
npm run dev
```

Abre `http://localhost:3000`.

Para probar la PWA real (service worker, caché offline e instalación):

```bash
npm run build
npm run preview
```

`npm run preview` sirve `out/` en `http://localhost:4173`. El service worker se registra solo en
producción y requiere un contexto seguro: `localhost` o HTTPS.

## Qué incluye

- Presupuesto configurable y persistente (por defecto `$2,000.00 MXN`).
- Registro de ingresos y gastos con concepto, monto, tipo y categoría.
- Saldo disponible, totales de ingresos y egresos, y barra de presupuesto consumido.
- Historial agrupado por día, búsqueda, filtros y eliminación con confirmación.
- Toasts de 3 segundos: verde para acciones positivas, ámbar para gastos y rojo para eliminaciones.
- Notificación nativa vía `ServiceWorkerRegistration.showNotification()` al alcanzar el 80% y al
  superar el 100%. El permiso se pide con un botón y la app sigue funcionando si se deniega.
- Web App Manifest, iconos any/maskable, botón de instalación con instrucciones de respaldo para
  iOS/escritorio y aviso discreto cuando no hay conexión.

## Estructura

```
app/
  layout.tsx          Metadatos, fuente local y providers
  page.tsx            Entrada de la app
  globals.css         Identidad visual y responsive
components/
  providers/          Estado de la cartera y toasts
  *Dialog.tsx         Presupuesto, confirmación e instalación
  WalletApp.tsx       Composición y acciones principales
  BalanceCard.tsx     Saldo, presupuesto y totales
  TransactionForm.tsx Alta de movimientos
  TransactionList.tsx Historial, búsqueda y filtros
hooks/                Conexión, instalación y permisos
lib/                  Tipos, categorías, formato, storage y notificaciones
public/
  manifest.webmanifest
  icons/
scripts/build-sw.mjs  Genera sw.js con precaché de todo el export
```

## Persistencia y notificaciones

- Clave principal: `bolsillo.wallet.v1` (`{ version, budget, movements }`).
- Clave de deduplicación de alertas: `bolsillo.budget-alert.v1`.
- La alerta se reclama una vez por nivel (80% y 100%) y se reinicia si los gastos bajan del 80% o se
  eliminan movimientos.
- Las notificaciones usan el service worker y hacen fallback a `new Notification()` cuando el
  navegador aún no tiene un worker activo.
- Si el usuario bloquea el permiso, el botón lo explica y no se interrumpe ninguna función.

## Despliegue

El proyecto usa `output: "export"` y genera un sitio estático en `out/`. Sirve esa carpeta en
cualquier hosting HTTPS (Vercel, Netlify, Cloudflare Pages, un CDN o Nginx). El service worker y el
manifest deben quedar en la raíz del dominio.

### Probar offline

1. `npm run build && npm run preview`.
2. Abre `http://localhost:4173`, espera a que el service worker termine de instalar y recarga.
3. Activa el modo avión o detén el servidor.
4. Recarga: Bolsillo abre desde caché. Los movimientos nuevos se guardan en `localStorage` y siguen
   ahí al volver a conectarte.

El primer acceso necesita conexión para descargar y precachear la app. Después, el uso es completo
sin red.

## Notas

- El botón **Instalar** aparece siempre que la app no esté instalada. En navegadores que exponen
  `beforeinstallprompt` abre el prompt nativo; en otros muestra instrucciones manuales.
- En iOS, las notificaciones web requieren instalar la PWA en la pantalla de inicio (iOS 16.4+).
