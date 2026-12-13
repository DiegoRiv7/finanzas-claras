// Catálogo de categorías por tipo de movimiento.
export const CATEGORIAS = {
  gasto: ['Comida', 'Transporte', 'Vivienda', 'Servicios', 'Entretenimiento', 'Salud', 'Educación', 'Otros'],
  ingreso: ['Sueldo', 'Freelance', 'Beca', 'Venta', 'Otros'],
};

export const TODAS_LAS_CATEGORIAS = [...new Set([...CATEGORIAS.gasto, ...CATEGORIAS.ingreso])];
