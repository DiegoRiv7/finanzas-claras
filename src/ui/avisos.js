// Avisos visuales (sustituyen a alert) y confirmación con <dialog> (sustituye a confirm).
const contenedor = document.getElementById('avisos');
const dialogo = document.getElementById('dialogoEliminar');

/** Muestra un aviso temporal. tipo: 'exito' | 'error' | 'info' */
export function mostrarAviso(mensaje, tipo = 'exito') {
  const aviso = document.createElement('div');
  aviso.className = `aviso aviso--${tipo}`;
  aviso.setAttribute('role', tipo === 'error' ? 'alert' : 'status');
  aviso.textContent = mensaje;
  contenedor.append(aviso);

  setTimeout(() => {
    aviso.classList.add('aviso--saliendo');
    aviso.addEventListener('animationend', () => aviso.remove());
  }, 3200);
}

/** Abre el diálogo y resuelve true si el usuario confirma. */
export function confirmar(texto) {
  document.getElementById('dialogoTexto').textContent = texto;
  dialogo.showModal();
  return new Promise((resolver) => {
    dialogo.addEventListener('close', () => resolver(dialogo.returnValue === 'confirmar'), { once: true });
  });
}
