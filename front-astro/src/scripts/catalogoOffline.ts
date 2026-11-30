interface ProductoOffline {
  id: number;
  nombre: string;
  precio: number;
  imagenUrl: string;
  actualizado: number;
}

const STORAGE_KEY = "almas-catalogo-offline-v1";

export function guardarCatalogoOffline(): void {
  const tarjetas = document.querySelectorAll<HTMLElement>("[data-producto-id]");

  if (tarjetas.length === 0) return;

  try {
    const guardados = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "{}",
    ) as Record<string, ProductoOffline>;

    const productos = new Map(Object.entries(guardados || {}));

    tarjetas.forEach((tarjeta) => {
      const id = Number(tarjeta.dataset.productoId);
      const nombre = tarjeta.dataset.productoNombre || "";
      const precio = Number(tarjeta.dataset.productoPrecio);
      const imagenUrl = tarjeta.dataset.productoImagen || "";

      if (
        !Number.isInteger(id) ||
        id <= 0 ||
        !nombre ||
        !Number.isFinite(precio) ||
        precio < 0
      ) {
        return;
      }

      const clave = String(id);

      // No actualizar la fecha de datos ya guardados
      // cuando sabemos que no hay conexión.
      if (!navigator.onLine && productos.has(clave)) {
        return;
      }

      productos.set(clave, {
        id,
        nombre,
        precio,
        imagenUrl,
        actualizado: Date.now(),
      });
    });

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(Object.fromEntries(productos)),
    );
  } catch (error) {
    console.warn("No fue posible guardar el catálogo offline:", error);
  }
}
