// Manejo del formulario: lectura de datos, errores por campo y modo edición.
import { CATEGORIAS, TODAS_LAS_CATEGORIAS } from '../utils/categorias.js';
import { hoyISO } from '../utils/validacion.js';

const form = document.getElementById('formMovimiento');
const selectCategoria = document.getElementById('categoria');
const btnGuardar = document.getElementById('btnGuardar');
const btnCancelar = document.getElementById('btnCancelarEdicion');
const titulo = document.getElementById('tituloFormulario');
const CAMPOS = ['descripcion', 'monto', 'fecha', 'categoria'];

export function iniciarFormulario() {
  form.fecha.max = hoyISO();
  form.fecha.value = hoyISO();
  llenarCategorias('gasto');

  // Al cambiar el tipo se actualizan las categorías disponibles
  form.querySelectorAll('input[name="tipo"]').forEach((radio) =>
    radio.addEventListener('change', () => llenarCategorias(radio.value))
  );

  // Al escribir se quita el error de ese campo
  CAMPOS.forEach((campo) => form[campo].addEventListener('input', () => marcarError(campo, '')));

  // Opciones del filtro de categoría
  document.getElementById('filtroCategoria').innerHTML =
    '<option value="todas">Todas las categorías</option>' +
    TODAS_LAS_CATEGORIAS.map((c) => `<option value="${c}">${c}</option>`).join('');
}

function llenarCategorias(tipo, seleccionada = '') {
  selectCategoria.innerHTML = CATEGORIAS[tipo].map((c) => `<option value="${c}">${c}</option>`).join('');
  if (seleccionada) selectCategoria.value = seleccionada;
}

export function leerFormulario() {
  return {
    descripcion: form.descripcion.value.trim(),
    monto: form.monto.value.trim(),
    fecha: form.fecha.value,
    tipo: form.tipo.value,
    categoria: form.categoria.value,
  };
}

export function mostrarErrores(errores) {
  CAMPOS.forEach((campo) => marcarError(campo, errores[campo] ?? ''));
  const primero = CAMPOS.find((campo) => errores[campo]);
  if (primero) form[primero].focus();
}

function marcarError(campo, mensaje) {
  form[campo].classList.toggle('invalido', Boolean(mensaje));
  form[campo].setAttribute('aria-invalid', Boolean(mensaje));
  document.getElementById(`error-${campo}`).textContent = mensaje;
}

export function activarModoEdicion(movimiento) {
  form.descripcion.value = movimiento.descripcion;
  form.monto.value = movimiento.monto.toFixed(2);
  form.fecha.value = movimiento.fecha;
  form.querySelector(`input[name="tipo"][value="${movimiento.tipo}"]`).checked = true;
  llenarCategorias(movimiento.tipo, movimiento.categoria);
  mostrarErrores({});

  titulo.textContent = 'Editar movimiento';
  btnGuardar.textContent = 'Guardar cambios';
  btnCancelar.classList.remove('oculto');
  form.closest('.panel').classList.add('panel--editando');
  form.descripcion.focus();
}

export function reiniciarFormulario() {
  form.reset();
  form.fecha.value = hoyISO();
  llenarCategorias('gasto');
  mostrarErrores({});
  titulo.textContent = 'Nuevo movimiento';
  btnGuardar.textContent = 'Agregar movimiento';
  btnCancelar.classList.add('oculto');
  form.closest('.panel').classList.remove('panel--editando');
}
