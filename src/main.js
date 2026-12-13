// Punto de entrada: estado de la app y conexión entre módulos.
import './styles/main.css';
import { cargarMovimientos, guardarMovimientos } from './storage/storage.js';
import { obtenerMovimientosEjemplo } from './api/api.js';
import { validarMovimiento } from './utils/validacion.js';
import {
  renderizarTarjetas, renderizarResumen, renderizarConteo,
  mostrarCargando, mostrarVacio, mostrarSinResultados, mostrarError, limpiarEstado,
} from './ui/render.js';
import {
  iniciarFormulario, leerFormulario, mostrarErrores, activarModoEdicion, reiniciarFormulario,
} from './ui/formulario.js';
import { mostrarAviso, confirmar } from './ui/avisos.js';

/* ---------- Estado ---------- */
let movimientos = [];
let idEnEdicion = null;
const filtros = { texto: '', tipo: 'todos', categoria: 'todas', orden: 'fecha-desc' };

/* ---------- Lógica de datos ---------- */

function filtrarYOrdenar(lista) {
  const texto = filtros.texto.toLowerCase();
  const filtrados = lista.filter(
    (m) =>
      m.descripcion.toLowerCase().includes(texto) &&
      (filtros.tipo === 'todos' || m.tipo === filtros.tipo) &&
      (filtros.categoria === 'todas' || m.categoria === filtros.categoria)
  );

  const [campo, direccion] = filtros.orden.split('-');
  const signo = direccion === 'asc' ? 1 : -1;
  return filtrados.sort((a, b) =>
    campo === 'monto' ? (a.monto - b.monto) * signo : a.fecha.localeCompare(b.fecha) * signo
  );
}

function calcularResumen(lista) {
  return lista.reduce(
    (acc, m) => {
      acc[m.tipo === 'ingreso' ? 'ingresos' : 'gastos'] += m.monto;
      return acc;
    },
    { ingresos: 0, gastos: 0, total: lista.length }
  );
}

function persistir() {
  if (!guardarMovimientos(movimientos)) {
    mostrarAviso('No se pudo guardar en este navegador. Los cambios se perderán al recargar.', 'error');
  }
}

/* ---------- Render principal ---------- */

function actualizarVista() {
  const visibles = filtrarYOrdenar(movimientos);
  renderizarResumen(calcularResumen(movimientos));
  renderizarConteo(visibles.length, movimientos.length);
  renderizarTarjetas(visibles, idEnEdicion);

  if (movimientos.length === 0) mostrarVacio();
  else if (visibles.length === 0) mostrarSinResultados();
  else limpiarEstado();
}

/* ---------- CRUD ---------- */

function guardarDesdeFormulario(evento) {
  evento.preventDefault();
  const datos = leerFormulario();
  const errores = validarMovimiento(datos);

  if (Object.keys(errores).length > 0) {
    mostrarErrores(errores);
    mostrarAviso('Revisa los campos marcados en rojo.', 'error');
    return;
  }

  const movimiento = { ...datos, monto: Number(datos.monto) };

  if (idEnEdicion) {
    movimientos = movimientos.map((m) => (m.id === idEnEdicion ? { ...m, ...movimiento } : m));
    mostrarAviso(`“${movimiento.descripcion}” se actualizó.`);
    idEnEdicion = null;
  } else {
    movimientos = [{ id: crypto.randomUUID(), ...movimiento }, ...movimientos];
    mostrarAviso(`“${movimiento.descripcion}” se agregó.`);
  }

  persistir();
  reiniciarFormulario();
  actualizarVista();
}

function editar(id) {
  const movimiento = movimientos.find((m) => m.id === id);
  if (!movimiento) return;
  idEnEdicion = id;
  activarModoEdicion(movimiento);
  actualizarVista();
  document.getElementById('formMovimiento').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function cancelarEdicion() {
  idEnEdicion = null;
  reiniciarFormulario();
  actualizarVista();
}

async function eliminar(id) {
  const movimiento = movimientos.find((m) => m.id === id);
  if (!movimiento) return;

  const ok = await confirmar(`Se eliminará “${movimiento.descripcion}”. Esta acción no se puede deshacer.`);
  if (!ok) return;

  movimientos = movimientos.filter((m) => m.id !== id);
  if (idEnEdicion === id) cancelarEdicion();
  persistir();
  actualizarVista();
  mostrarAviso(`“${movimiento.descripcion}” se eliminó.`, 'info');
}

async function borrarTodo() {
  if (movimientos.length === 0) {
    mostrarAviso('No hay movimientos que borrar.', 'info');
    return;
  }
  const ok = await confirmar(`Se eliminarán los ${movimientos.length} movimientos guardados.`);
  if (!ok) return;
  movimientos = [];
  cancelarEdicion();
  persistir();
  mostrarAviso('Se borraron todos los movimientos.', 'info');
}

/* ---------- Carga asíncrona ---------- */

async function cargarEjemplo() {
  const boton = document.getElementById('btnCargarEjemplo');
  boton.disabled = true;
  mostrarCargando();

  try {
    const ejemplo = await obtenerMovimientosEjemplo();
    const idsExistentes = new Set(movimientos.map((m) => m.id));
    const nuevos = ejemplo.filter((m) => !idsExistentes.has(m.id));
    movimientos = [...nuevos, ...movimientos];
    persistir();
    actualizarVista();
    mostrarAviso(
      nuevos.length > 0 ? `Se cargaron ${nuevos.length} movimientos de ejemplo.` : 'Los datos de ejemplo ya estaban cargados.',
      nuevos.length > 0 ? 'exito' : 'info'
    );
  } catch (error) {
    mostrarError(error.message);
    mostrarAviso(error.message, 'error');
  } finally {
    boton.disabled = false;
  }
}

/* ---------- Eventos ---------- */

function limpiarFiltros() {
  document.getElementById('formFiltros').reset();
  Object.assign(filtros, { texto: '', tipo: 'todos', categoria: 'todas', orden: 'fecha-desc' });
  actualizarVista();
}

function registrarEventos() {
  document.getElementById('formMovimiento').addEventListener('submit', guardarDesdeFormulario);
  document.getElementById('btnCancelarEdicion').addEventListener('click', cancelarEdicion);
  document.getElementById('btnCargarEjemplo').addEventListener('click', cargarEjemplo);
  document.getElementById('btnBorrarTodo').addEventListener('click', borrarTodo);

  // Filtros en tiempo real
  const controles = { filtroTexto: 'texto', filtroTipo: 'tipo', filtroCategoria: 'categoria', orden: 'orden' };
  Object.entries(controles).forEach(([id, clave]) => {
    document.getElementById(id).addEventListener('input', (e) => {
      filtros[clave] = e.target.value.trim();
      actualizarVista();
    });
  });
  document.getElementById('formFiltros').addEventListener('submit', (e) => e.preventDefault());

  // Delegación de eventos en tarjetas y estados
  document.querySelector('.panel--listado').addEventListener('click', (e) => {
    const boton = e.target.closest('[data-accion]');
    if (!boton) return;
    const id = boton.closest('.tarjeta')?.dataset.id;
    const acciones = {
      editar: () => editar(id),
      eliminar: () => eliminar(id),
      'cargar-ejemplo': cargarEjemplo,
      'limpiar-filtros': limpiarFiltros,
    };
    acciones[boton.dataset.accion]?.();
  });
}

/* ---------- Inicio ---------- */

function iniciar() {
  const { datos, error } = cargarMovimientos();
  movimientos = datos;
  iniciarFormulario();
  registrarEventos();
  actualizarVista();
  if (error) mostrarAviso(error, 'error');
}

iniciar();
