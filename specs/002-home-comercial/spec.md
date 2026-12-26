# Especificación: Home comercial (oferta, prueba y contacto)

**Rama**: `002-home-comercial`
**Creada**: 2026-12-26 · **Actualizada**: 2026-12-26
**Constitución**: v1.0.1
**Depende de**: `001-puertas-de-calidad`
**Estado**: Borrador; lista para planificar con los defaults de "Decisiones por confirmar"
**Origen**: texto de Robinson entregado a `/speckit-specify`

> Convención de IDs: los requisitos de esta spec se llaman `002-RF-xxx` y los criterios
> `002-CA-xxx`, distintos a propósito de los `FR-xxx` y `SC-xxx` de la 001. La 001 ya está en
> ejecución y no se modifica; así el test de trazabilidad de cada spec no confunde los IDs de la otra.

## Problema y usuario

Hoy el sitio no dice qué vendes, no muestra un proyecto real y no ofrece un contacto directo. Un
dueño o encargado de pyme chilena que llega por celular (recomendación, WhatsApp o búsqueda) debe
entender en segundos qué haces, por qué creerte y cómo contactarte.

Usuario principal: dueño o encargado de una pyme (bodega, inventario, reparto) que busca una app o
un sistema a medida. Usuario secundario: dev o reclutador que quiere verificar tu perfil técnico
mediante los enlaces.

Esta feature reemplaza la home placeholder de la 001 por la home real. No es el catálogo de
proyectos (003).

## Escenarios de usuario y pruebas *(obligatorio)*

Si hay que cortar, la historia 5 sale primero y luego la 4. El núcleo son las historias 1, 2 y 3.

### Historia 1 - Entender la oferta en una pantalla (Prioridad: P1)

Como pyme, quiero entender en una pantalla qué ofrece Robinson y para quién, para decidir si seguir
leyendo.

**Por qué esta prioridad**: sin entender la oferta, el visitante se va antes de ver prueba o contacto.

**Prueba independiente**: abrir la home en un celular y comprobar titular, contacto y servicios.

**Escenarios de aceptación**:

1. **Dado** un viewport de 360×640, **cuando** se abre la home, **entonces** el titular principal, para
   quién es y el CTA de contacto se ven sin hacer scroll.
2. **Dado** un visitante que sigue leyendo, **cuando** llega a los servicios, **entonces** cada uno
   describe en una frase corta y sin jerga el problema que resuelve.

### Historia 2 - Contactar por WhatsApp en un toque (Prioridad: P1)

Como pyme, quiero contactarlo por WhatsApp en un toque desde cualquier punto de la home, para pedir
una cotización sin fricción.

**Por qué esta prioridad**: el contacto es el resultado que el sitio busca (Principio II).

**Prueba independiente**: tocar cada CTA y comprobar destino y mensaje.

**Escenarios de aceptación**:

1. **Dado** la zona superior o el cierre de la página, **cuando** el visitante toca el CTA,
   **entonces** se abre WhatsApp con el número configurado y el mensaje prellenado.

### Historia 3 - Ver una prueba verificable (Prioridad: P1)

Como pyme, quiero ver una prueba real y verificable (un proyecto con su demo), para confiar en que
entrega lo que promete.

**Por qué esta prioridad**: sin evidencia la oferta no se cree (Principio III).

**Prueba independiente**: leer el proyecto destacado y abrir cada enlace de evidencia.

**Escenarios de aceptación**:

1. **Dado** el proyecto destacado, **cuando** el visitante lo lee, **entonces** ve nombre, estado
   real, problema, solución y resultado.
2. **Dado** un proyecto con Android y web, **cuando** el visitante toca cada enlace de evidencia,
   **entonces** llega a la prueba de esa plataforma.
3. **Dado** un enlace de evidencia que dejó de responder, **cuando** corre la revisión de enlaces,
   **entonces** se informa sin bloquear el merge.

### Historia 4 - Saber quién está detrás (Prioridad: P2)

Como pyme, quiero saber quién es y qué lo diferencia (experiencia comercial y técnica), para sentir que trato con una persona.

**Por qué esta prioridad**: suma confianza, pero la prueba ya la da el proyecto.

**Prueba independiente**: leer el bloque "quién soy" y abrir sus enlaces.

**Escenarios de aceptación**:

1. **Dado** el bloque "quién soy", **cuando** el visitante lo lee, **entonces** ve un texto de máximo
   120 palabras sobre una persona identificada por su nombre.
2. **Dado** un dev o reclutador, **cuando** toca GitHub o LinkedIn, **entonces** se abre en una
   pestaña nueva.

### Historia 5 - Vista previa al compartir (Prioridad: P3)

Como pyme que recibe el link por WhatsApp, quiero ver una vista previa con título, descripción e
imagen, para saber de qué trata antes de abrirlo.

**Por qué esta prioridad**: mejora la llegada, pero la home funciona sin ella.

**Prueba independiente**: compartir la URL y revisar la vista previa.

**Escenarios de aceptación**:

1. **Dado** la URL de la home, **cuando** se comparte por WhatsApp, **entonces** se muestran título,
   descripción e imagen.

### Casos límite

- Un servicio con 140 caracteres pasa; 141 no.
- Un bloque "quién soy" de 120 palabras pasa; 121 no.
- Una cifra escrita dentro de un texto libre también es una cifra y necesita `fuente`.
- Un estado distinto de `produccion`, `beta` o `prototipo` no compila.
- Una plataforma declarada sin enlace de evidencia no compila.
- Un enlace interno a un ancla que no existe bloquea el merge.
- Un servicio de evidencia caído no bloquea el trabajo (solo informa).

## Requisitos *(obligatorio)*

### Requisitos funcionales

**Oferta (historia 1)**

- **002-RF-001**: En un viewport de 360×640 px, sin hacer scroll, la home DEBE mostrar el titular
  principal (`h1`), para quién es la oferta y el CTA de contacto.
- **002-RF-002**: La home DEBE presentar los servicios ofrecidos (lista cerrada definida en el
  contenido), cada uno con una frase en lenguaje de cliente que describe el problema que resuelve,
  de máximo 140 caracteres.
- **002-RF-003**: El texto de la capa de cliente (titular, servicios, proyecto destacado, "quién
  soy") NO DEBE contener ningún término de la lista de jerga técnica configurada.

**Contacto (historia 2)**

- **002-RF-004**: La home DEBE mostrar el CTA de contacto en al menos dos puntos: la zona superior y
  el cierre de la página.
- **002-RF-005**: Cada CTA DEBE abrir WhatsApp con un mensaje prellenado; el mensaje y el número
  viven en la única fuente de configuración de contacto (`lib/site.ts`).

**Prueba (historia 3)**

- **002-RF-006**: La home DEBE mostrar un único proyecto destacado con nombre, estado real
  (`produccion`, `beta` o `prototipo`), problema, solución, resultado y un enlace de evidencia por
  cada plataforma declarada (Android, web). Cada enlace de evidencia abre en pestaña nueva con
  `rel="noopener noreferrer"`; los datos no llevan valores de relleno y sus textos no llevan cifras
  (002-RF-008).
- **002-RF-007**: CI DEBE informar, sin bloquear el merge, los enlaces de evidencia de la home que
  no responden con éxito. La revisión corre también de forma semanal (Principio III).
- **002-RF-008**: Una cifra mostrada en la home (años de experiencia, número de clientes, usuarios,
  descargas) solo DEBE compilar si el contenido declara su `fuente`.

**Quién soy (historia 4)**

- **002-RF-009**: La home DEBE incluir un bloque "quién soy" de máximo 120 palabras. Esta
  versión no lleva foto.
- **002-RF-010**: GitHub y LinkedIn DEBEN aparecer como enlaces secundarios, con destino definido en
  la configuración, que abren en pestaña nueva con `rel="noopener noreferrer"`.

**Navegación y calidad (transversal)**

- **002-RF-011**: Todo enlace interno de la home DEBE apuntar a una ruta o ancla existente, y todo
  elemento de navegación DEBE tener un nombre accesible no vacío.
- **002-RF-012**: La home real DEBE pasar todas las puertas de la 001 sin excepciones ni *skips*.

**Compartir (historia 5)**

- **002-RF-013**: La home DEBE definir `title`, `meta description` y las etiquetas Open Graph
  (`og:title`, `og:description`, `og:image`), todas no vacías.

### Entidades clave

- **Configuración de marca y contacto**: marca, número, mensaje prellenado y destinos de GitHub y
  LinkedIn.
- **Servicio**: nombre y frase del problema que resuelve.
- **Proyecto destacado**: nombre, estado, problema, solución, resultado y evidencia por plataforma.
- **Cifra**: valor mostrado y su `fuente`.
- **Perfil ("quién soy")**: texto.
- **Lista de jerga técnica**: términos vetados en la capa de cliente.

## Criterios de éxito *(obligatorio)*

### Criterios de aceptación

- **002-CA-001** (automatizado): a 360×640 px, `h1` y CTA quedan dentro del viewport sin scroll.
- **002-CA-002** (automatizado): hay al menos 2 CTAs de contacto y todos tienen `href` igual al
  valor derivado de `lib/site.ts`.
- **002-CA-003** (automatizado): 0 términos de la lista de jerga técnica en la capa de cliente.
  Lista inicial: Kotlin, Compose, Hilt, MVVM, Room, Next.js, Supabase, Postgres, API. Ajustable por
  spec.
- **002-CA-004** (automatizado): con la home real, axe tiene 0 violaciones `serious`/`critical`,
  Lighthouse móvil ≥ 90 y no hay scroll horizontal en 360 px.
- **002-CA-005** (automatizado): el bloque "quién soy" tiene ≤ 120 palabras y no está vacío. Umbral inicial.
- **002-CA-006** (automatizado): para cada puerta nueva (002-RF-003, 008, 011) existe un caso
  violador que CI marca en rojo, igual que exige el SC-001 de la 001.
- **002-CA-007** (automatizado): test de trazabilidad: ningún `002-RF-xxx` queda sin test.
- **002-CA-008** (**manual, hueco declarado**): "en 5 segundos entiendo qué ofrece". La comprensión
  no se puede automatizar. Prueba manual: mostrar la home 5 s a 3 personas ajenas a tecnología y
  preguntar qué ofrece; criterio inicial, al menos 2 de 3 responden bien. Hoy en nivel 2.

## Trazabilidad

Cada test lleva el ID completo en su nombre (`002-RF-004 ...`). El test de la 001 busca `FR-xxx` y
el de esta spec (002-CA-007) busca `002-RF-xxx`; ninguno es subcadena del otro. Dirección:
requisito → test.

## Supuestos

- **S-1**: La 001 está implementada y sus puertas están activas.
- **S-2**: El canal primario es WhatsApp y el número, en formato `+569…`, ya está en la
  configuración de contacto.
- **S-3**: El sitio va en español de Chile, sin versión en inglés.
- **S-4**: El proyecto destacado es Almaceo, con evidencia pública existente (Play Store y sitio
  web). Las URLs exactas se cargan en la configuración, no en esta spec.
- **S-5**: Hasta definir la marca comercial, la home se identifica con el nombre personal; la marca
  vive en `lib/site.ts`.
- **S-6**: El texto final (titular, servicios, "quién soy") se redacta en la implementación junto
  con Robinson; esta spec fija estructura y restricciones, no el copy.
- **S-7**: No hay clientes externos con permiso para ser publicados: sin testimonios ni logos.

## Dependencias y puntos para el plan

- La puerta de contacto de la 001 exige hoy **exactamente un** elemento marcado como CTA por página;
  002-RF-004 pide al menos dos. El plan debe conciliar ambas sin debilitar la puerta (002-RF-012).
- El CTA actual de la 001 queda fijo al pie de la pantalla en todas las rutas.
- El modelo de proyecto de la 001 no tiene nombre y admite una sola evidencia; 002-RF-006 lo amplía
  y mantiene las validaciones de FR-006 y FR-007.

## Fuera de alcance (no-objetivos)

- Catálogo de proyectos y casos de estudio completos con capa técnica (003).
- Página "acerca de" separada.
- Precios, planes o paquetes.
- Formulario de contacto y email como canal.
- Testimonios, logos de clientes y blog.
- Analítica, sitemap (más allá del que ya usa la 001), datos estructurados y SEO avanzado.
- Versión en inglés.
- Marca y dominio definitivos.
- Las *cards* arrastrables y las historias de usuario del sitio anterior.

## Aclaraciones

### Resueltas por la propia spec

- El "quién soy" va como bloque dentro de la home, no como página aparte.
- La navegación es de una sola página con anclas (002-RF-011).
- WhatsApp abre con un mensaje prellenado definido en la configuración (002-RF-005).
- La revisión de enlaces de evidencia es informativa y no bloquea (002-RF-007).

### Decisiones por confirmar (se aplica el default)

1. Almaceo es el único destacado. almaceo.cl enlaza al paquete `cl.storeflow.app`, así que es
   StoreFlow renombrado. Estado: `produccion` (decisión de Robinson, 2026-12-26).
2. Servicios ofrecidos. **Default, tres**: app Android a medida; panel o sistema web de
   administración; sitio web para pymes. Falta decidir si se agrega otro (capacitación, por ejemplo).
3. ¿Se publican precios? **Default**: no; se cotiza por WhatsApp.
4. ¿Foto real? **Resuelto** (2026-12-26): sin foto; se ajustaron 002-RF-009 y 002-CA-005.
5. Identidad mientras no haya marca. **Default**: el nombre personal.
