const formatoMoneda = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' });
const formatoFecha = new Intl.DateTimeFormat('es-MX', { day: 'numeric', month: 'short', year: 'numeric' });

export const moneda = (valor) => formatoMoneda.format(valor);

export function fechaLegible(fechaISO) {
  const [anio, mes, dia] = fechaISO.split('-').map(Number);
  return formatoFecha.format(new Date(anio, mes - 1, dia));
}

/** Escapa texto del usuario antes de insertarlo en un template literal. */
export function escaparHTML(texto) {
  return String(texto)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}
