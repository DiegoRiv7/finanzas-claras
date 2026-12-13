# 💸 Finanzas Claras · Gestor de gastos personales

Proyecto Final de **Desarrollo de Software Front End 1** · Diego Rivera
(Opción B: proyecto de temática libre)

Aplicación web para registrar ingresos y gastos personales, consultar el balance y buscar o filtrar los movimientos. Está hecha con **HTML5 semántico**, **CSS3 moderno** y **JavaScript Vanilla ES6+** empaquetado con **Vite**, sin frameworks.

## Funcionalidades

| Requisito | Cómo se cumple |
| --- | --- |
| CRUD completo | Crear, ver, editar y eliminar movimientos. La edición carga los datos en el formulario y la eliminación pide confirmación con un `<dialog>`. |
| Persistencia | `localStorage` con `JSON.stringify` / `JSON.parse` protegido con `try/catch`. Si los datos guardados están dañados, se reinician y se avisa al usuario. |
| Consumo asíncrono | El botón **Cargar datos de ejemplo** usa `fetch` con `async/await` sobre un archivo JSON local (Mock API), con estados de carga y de error, y un botón para reintentar. |
| Búsqueda y filtros | Búsqueda por texto, filtro por tipo y por categoría, y orden por fecha o monto, todo en tiempo real con `.filter()`. |
| Validación | Mensajes debajo de cada campo (sin `alert()`), `preventDefault()` y reglas para descripción, monto, fecha y categoría. |
| Renderizado | Tarjetas generadas con `.map()` y *template literals*; resumen con `.reduce()` y contador de registros. |
| Estados visuales | Carga (spinner), vacío, sin coincidencias, error, avisos temporales, *badges*, `hover` y `focus` visibles. |
| Responsivo | Variables en `:root`, Flexbox en la barra, el formulario y los controles, y CSS Grid `repeat(auto-fill, minmax(240px, 1fr))` en las tarjetas. Probado en escritorio, tablet y móvil sin desbordamiento horizontal. |

## Estructura

```
finanzas-claras/
├── index.html                  # HTML5 semántico: header, main, section, form, dialog
├── public/data/
│   └── movimientos-ejemplo.json  # Mock API local
├── src/
│   ├── main.js                 # Estado de la app, CRUD, filtros y eventos
│   ├── storage/storage.js      # localStorage con try/catch
│   ├── api/api.js              # fetch + async/await
│   ├── ui/
│   │   ├── render.js           # Tarjetas, resumen y estados visuales
│   │   ├── formulario.js       # Lectura, errores por campo y modo edición
│   │   └── avisos.js           # Avisos y diálogo de confirmación
│   ├── utils/
│   │   ├── validacion.js       # Reglas de validación
│   │   ├── formato.js          # Moneda, fechas y escape de HTML
│   │   └── categorias.js       # Catálogo de categorías
│   └── styles/main.css         # Estilos con variables, Flexbox y Grid
├── docs/                       # Build publicado en GitHub Pages
└── vite.config.js
```

### Flujo de datos

1. `main.js` lee los movimientos con `cargarMovimientos()` (storage).
2. Cada acción (agregar, editar, eliminar, cargar ejemplo) modifica el arreglo `movimientos`.
3. `persistir()` lo guarda en `localStorage`.
4. `actualizarVista()` aplica filtros con `.filter()`, ordena y llama a `render.js` para dibujar las tarjetas, el resumen y el estado visual correspondiente.

## Cómo ejecutarlo

Requiere [Node.js](https://nodejs.org/) 18 o superior.

```bash
npm install
npm run dev       # servidor de desarrollo en http://localhost:5173
npm run build     # versión de producción en /dist
npm run preview   # sirve la versión de producción
npm run build:pages  # genera /docs para GitHub Pages
```

La carpeta `docs/` contiene la versión compilada que publica GitHub Pages (Settings → Pages → rama `main`, carpeta `/docs`).

## Tecnologías

HTML5 · CSS3 (variables, Flexbox, Grid, media queries) · JavaScript ES6+ (módulos, async/await, `.map()`, `.filter()`, `.reduce()`) · Vite · localStorage · Fetch API
