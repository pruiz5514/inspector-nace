export type WorkCategory = "gas" | "tanks" | "structures" | "floors";

export interface Work {
  id: string;
  category: WorkCategory;
  /** Fecha y lugar, como se muestra en la etiqueta de la tarjeta. */
  tag: string;
  title: string;
  /** Una línea, para la tarjeta. */
  short: string;
  /** Alcance completo, para la ventana de detalle. */
  scope: string;
}

export const workFilters = [
  { id: "all", label: "Todos" },
  { id: "gas", label: "Gasoductos y oleoductos" },
  { id: "tanks", label: "Tanques" },
  { id: "structures", label: "Estructuras" },
  { id: "floors", label: "Pisos poliméricos" },
] as const;

// [PENDIENTE] — Sin verificar.
//
// El tablero de diseño trae seis trabajos (Gasoductos TGI 2018-2020,
// La Belleza Santander 2017-2018, Universidad Javeriana 2017, Promigas
// Tolú-Cartagena 2016, Ecopetrol Tibú 2012 y 2014, y CENIT Mosquera 2026).
// No se incluyen hasta que Julio los confirme: en cuanto estén aquí, este
// archivo pasa a ser la fuente de verdad y nadie los volverá a cuestionar.
// Ver CLAUDE.md, "Datos reales".
//
// La sección ya funciona con este array: muestra el estado vacío y el
// marcador para agregar trabajos. Al añadir elementos, los filtros, el
// carrusel y la ventana de detalle empiezan a operar sin tocar nada más.
export const works: Work[] = [];
