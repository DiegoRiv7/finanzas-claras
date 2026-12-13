// Consumo asíncrono de un archivo JSON local (Mock API) con fetch y async/await.
const URL_EJEMPLO = `${import.meta.env.BASE_URL}data/movimientos-ejemplo.json`;

/** Descarga movimientos de ejemplo. Lanza un Error con mensaje claro si falla. */
export async function obtenerMovimientosEjemplo() {
  let respuesta;
  try {
    respuesta = await fetch(URL_EJEMPLO);
  } catch {
    throw new Error('No hay conexión con el servidor. Revisa tu red e inténtalo de nuevo.');
  }

  if (!respuesta.ok) {
    throw new Error(`El servidor respondió con error ${respuesta.status}.`);
  }

  const datos = await respuesta.json();
  if (!Array.isArray(datos)) {
    throw new Error('La respuesta del servidor no tiene el formato esperado.');
  }
  return datos;
}
