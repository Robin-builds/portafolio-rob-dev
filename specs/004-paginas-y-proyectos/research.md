# Investigación: feature 004

## R1. Marcar la página actual

- **Decisión**: `components/SiteNav.tsx` de cliente con `usePathname` y `<Link>`.
- **Razón**: el layout no conoce la ruta en el servidor; con rutas estáticas y sin rewrites el HTML
  prerenderizado ya sale con `aria-current`.
- **Alternativas**: que cada página renderice el encabezado con una prop (repite código y saca el CTA
  del layout).

## R2. Título y descripción por página

- **Decisión**: `title: { default: marca, template: '%s · marca' }` en el layout y `metadata` en cada
  página, leída de `data/pages.ts`.
- **Razón**: API nativa (`generate-metadata.md`, sección `title.template`).
- **Alternativas**: redefinir `openGraph` por página. No se hace: reemplaza el objeto completo del
  layout y la spec no lo pide.

## R3. "No compila" para lo que los tipos no ven

- **Decisión**: se mantiene el patrón `define*`: lanza al importar los datos, y `next build` falla al
  prerenderizar. Los conjuntos cerrados (estado, área, herramienta) son uniones de TypeScript.
- **Captura**: `lib/projects.ts` comprueba `existsSync('public' + url)`. Solo lo importan componentes
  de servidor, scripts y pruebas.
- **Alternativas**: una prueba aparte que revise los archivos. No cumple 004-RF-006.

## R4. Superficies de cristal

- **Decisión**: una tarjeta por sección; los accesos, proyectos y casos son listas dentro de ella.
  Portada: 4 tarjetas más encabezado. Página técnica: 4 más encabezado.
- **Razón**: 003-RF-008 limita a 6.

## R5. Casos técnicos y su fuente

Todos salen de Almaceo, así que ninguna área depende de Repartija. Los textos son borrador hasta
004-CA-008.

| Área | Problema (≤ 140) | Solución (≤ 200) | Fuente |
|---|---|---|---|
| App Android | En la bodega la señal falla y no se puede dejar de registrar. | Cada cambio se guarda primero en el teléfono y queda en una cola que se sube sola cuando vuelve la conexión. | App: `data/sync/SyncWorker.kt` |
| Base de datos | Un historial de stock que se puede corregir a mano deja de servir para saber qué pasó. | La propia base de datos rechaza editar o borrar un movimiento; los errores se corrigen registrando un ajuste nuevo. | App: migración de movimientos inmutables |
| Panel web | Cargar el inventario inicial producto por producto toma demasiado y puede quedar a medias. | El panel carga muchos productos de una vez, en una sola operación: se crean todos o no se crea ninguno. | Panel: migración de carga masiva |
| Sitio con pagos | Un aviso de pago puede llegar repetido o venir de alguien que no es el proveedor. | El sitio verifica la firma de cada aviso antes de tocar datos y procesa cada uno una sola vez. | Sitio: ruta del webhook de Fintoc |

El caso de pagos habla de la integración, nunca de ventas (S-2).

## R6. Portada

- **Titular (default de la decisión 2)**: "Apps, webs y sistemas a medida para tu negocio".
- **Para quién**: "Para pymes chilenas que quieren ordenar cómo trabajan."
- **Razón**: deja de limitarse a bodega e inventario.

## R7. Jerga

- **Decisión**: se agregan a la lista `PostgreSQL`, `Android Studio`, `Git`, `Vercel`, `Fintoc`,
  `corrutinas`, `webhook` y `backend`.
- **Razón**: son los términos nuevos que la página técnica podría filtrar hacia la capa de cliente.
