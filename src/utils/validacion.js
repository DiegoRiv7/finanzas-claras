import { CATEGORIAS } from './categorias.js';

/**
 * Valida los datos del formulario.
 * Regresa un objeto { campo: mensaje } con los errores encontrados (vacío si todo está bien).
 */
export function validarMovimiento({ descripcion, monto, fecha, tipo, categoria }) {
  const errores = {};

  if (!descripcion) {
    errores.descripcion = 'Escribe una descripción.';
  } else if (descripcion.length < 3) {
    errores.descripcion = 'La descripción debe tener al menos 3 caracteres.';
  }

  if (monto === '') {
    errores.monto = 'Escribe un monto.';
  } else if (!Number.isFinite(Number(monto)) || Number(monto) <= 0) {
    errores.monto = 'El monto debe ser mayor que 0.';
  } else if (!/^\d+(\.\d{1,2})?$/.test(monto)) {
    errores.monto = 'Usa máximo 2 decimales.';
  } else if (Number(monto) > 10_000_000) {
    errores.monto = 'El monto es demasiado alto.';
  }

  if (!fecha) {
    errores.fecha = 'Elige una fecha.';
  } else if (fecha > hoyISO()) {
    errores.fecha = 'La fecha no puede ser futura.';
  }

  if (!CATEGORIAS[tipo]?.includes(categoria)) {
    errores.categoria = 'Elige una categoría válida.';
  }

  return errores;
}

export function hoyISO() {
  const hoy = new Date();
  hoy.setMinutes(hoy.getMinutes() - hoy.getTimezoneOffset());
  return hoy.toISOString().slice(0, 10);
}
