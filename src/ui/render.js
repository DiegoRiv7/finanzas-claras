// Renderizado en el DOM: tarjetas, resumen y estados visuales.
import { moneda, fechaLegible, escaparHTML } from '../utils/formato.js';

const lista = document.getElementById('listaMovimientos');
const estado = document.getElementById('estado');

const ICONOS = {
  Comida: '🍽️', Transporte: '🚌', Vivienda: '🏠', Servicios: '💡', Entretenimiento: '🎬',
  Salud: '🩺', Educación: '📚', Sueldo: '💼', Freelance: '💻', Beca: '🎓', Venta: '🏷️', Otros: '📦',
};

/** Dibuja las tarjetas con .map() y template literals. */
export function renderizarTarjetas(movimientos, idEnEdicion = null) {
  lista.innerHTML = movimientos
    .map(
      (m) => `
      <article class="tarjeta tarjeta--${m.tipo} ${m.id === idEnEdicion ? 'tarjeta--editando' : ''}" data-id="${m.id}">
        <header class="tarjeta__cabecera">
          <span class="tarjeta__icono" aria-hidden="true">${ICONOS[m.categoria] ?? '📦'}</span>
          <div class="tarjeta__info">
            <h3 class="tarjeta__descripcion">${escaparHTML(m.descripcion)}</h3>
            <time class="tarjeta__fecha" datetime="${m.fecha}">${fechaLegible(m.fecha)}</time>
          </div>
        </header>
        <p class="tarjeta__monto">${m.tipo === 'gasto' ? '−' : '+'}${moneda(m.monto)}</p>
        <footer class="tarjeta__pie">
          <div class="insignias">
            <span class="insignia insignia--${m.tipo}">${m.tipo === 'gasto' ? 'Gasto' : 'Ingreso'}</span>
            <span class="insignia insignia--categoria">${escaparHTML(m.categoria)}</span>
          </div>
          <div class="tarjeta__acciones">
            <button type="button" class="boton-icono" data-accion="editar" aria-label="Editar ${escaparHTML(m.descripcion)}" title="Editar">✏️</button>
            <button type="button" class="boton-icono boton-icono--peligro" data-accion="eliminar" aria-label="Eliminar ${escaparHTML(m.descripcion)}" title="Eliminar">🗑️</button>
          </div>
        </footer>
      </article>`
    )
    .join('');
}

export function renderizarResumen({ ingresos, gastos, total }) {
  const balance = ingresos - gastos;
  document.getElementById('totalIngresos').textContent = moneda(ingresos);
  document.getElementById('totalGastos').textContent = moneda(gastos);
  const elBalance = document.getElementById('balance');
  elBalance.textContent = moneda(balance);
  elBalance.classList.toggle('resumen__valor--gasto', balance < 0);
  elBalance.classList.toggle('resumen__valor--ingreso', balance > 0);
  document.getElementById('contador').textContent = total;
}

export function renderizarConteo(visibles, total) {
  document.getElementById('conteoFiltrado').textContent =
    total === 0 ? '' : visibles === total ? `${total} en total` : `${visibles} de ${total}`;
}

/* ---------- Estados visuales: carga, vacío, sin resultados y error ---------- */

export function mostrarCargando() {
  lista.innerHTML = '';
  estado.innerHTML = `
    <div class="estado estado--cargando" role="status">
      <span class="estado__spinner" aria-hidden="true"></span>
      <p>Cargando movimientos de ejemplo…</p>
    </div>`;
}

export function mostrarVacio() {
  estado.innerHTML = `
    <div class="estado">
      <span class="estado__icono" aria-hidden="true">🗂️</span>
      <h3>Aún no tienes movimientos</h3>
      <p>Registra tu primer gasto o ingreso con el formulario, o carga datos de ejemplo.</p>
      <button type="button" class="boton boton--primario" data-accion="cargar-ejemplo">Cargar datos de ejemplo</button>
    </div>`;
}

export function mostrarSinResultados() {
  estado.innerHTML = `
    <div class="estado">
      <span class="estado__icono" aria-hidden="true">🔍</span>
      <h3>Sin coincidencias</h3>
      <p>Ningún movimiento coincide con la búsqueda o los filtros.</p>
      <button type="button" class="boton boton--secundario" data-accion="limpiar-filtros">Limpiar filtros</button>
    </div>`;
}

export function mostrarError(mensaje) {
  lista.innerHTML = '';
  estado.innerHTML = `
    <div class="estado estado--error" role="alert">
      <span class="estado__icono" aria-hidden="true">⚠️</span>
      <h3>No se pudieron cargar los datos</h3>
      <p>${escaparHTML(mensaje)}</p>
      <button type="button" class="boton boton--primario" data-accion="cargar-ejemplo">Reintentar</button>
    </div>`;
}

export function limpiarEstado() {
  estado.innerHTML = '';
}
