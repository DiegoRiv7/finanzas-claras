// Persistencia en localStorage protegida con try/catch.
const CLAVE = 'finanzas-claras:movimientos';

/**
 * Lee los movimientos guardados.
 * Si los datos están dañados, regresa una lista vacía y avisa con `error`.
 */
export function cargarMovimientos() {
  try {
    const texto = localStorage.getItem(CLAVE);
    if (!texto) return { datos: [], error: null };

    const datos = JSON.parse(texto);
    if (!Array.isArray(datos)) throw new Error('El formato guardado no es una lista.');

    return { datos: datos.filter(esMovimientoValido), error: null };
  } catch (error) {
    localStorage.removeItem(CLAVE);
    return { datos: [], error: 'Los datos guardados estaban dañados y se reiniciaron.' };
  }
}

/** Guarda la lista completa. Regresa false si el navegador no lo permite. */
export function guardarMovimientos(movimientos) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(movimientos));
    return true;
  } catch (error) {
    console.error('No se pudo guardar en localStorage:', error);
    return false;
  }
}

function esMovimientoValido(m) {
  return (
    m &&
    typeof m.id === 'string' &&
    typeof m.descripcion === 'string' &&
    typeof m.monto === 'number' &&
    ['gasto', 'ingreso'].includes(m.tipo) &&
    typeof m.categoria === 'string' &&
    typeof m.fecha === 'string'
  );
}
