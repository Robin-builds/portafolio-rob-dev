# Especificación: Páginas propias, proyectos y "Cómo lo construyo"

**Rama**: `004-paginas-y-proyectos`
**Creada**: 2026-12-26
**Constitución**: v1.0.1
**Depende de**: `001-puertas-de-calidad`, `002-home-comercial`, `003-diseno-visual`
**Estado**: Borrador; lista para planificar con los defaults de "Decisiones por confirmar"
**Origen**: pedido de Robinson tras revisar la 003

> Convención de IDs: `004-RF-xxx` (requisito) y `004-CA-xxx` (criterio de aceptación).

## Problema y usuario

El menú (Servicios, Proyecto, Quién soy) salta dentro de una sola página corta: en computador dos
botones dejan exactamente la misma vista. Además, todo el contenido gira en torno a un proyecto, así
que no muestra qué sabe hacer Robinson.

Usuarios, con el mismo peso:

- **Cliente pyme** que llega por celular: quiere saber qué le puede resolver y ver pruebas.
- **Reclutador o dev**: quiere ver qué problemas técnicos ha resuelto y con qué herramientas.

## Escenarios de usuario y pruebas *(obligatorio)*

Si hay que cortar, sale primero la historia 4. El núcleo son las historias 1, 2 y 3.

### Historia 1 - Cada botón lleva a algo distinto (Prioridad: P1)

Como visitante, quiero que cada opción del menú abra su propia página, para encontrar lo que busco.

**Prueba independiente**: tocar cada opción y comparar dirección y título.

**Escenarios de aceptación**:

1. **Dado** cualquier página, **cuando** se toca una opción del menú, **entonces** se abre una
   dirección distinta con un titular propio y la opción queda marcada como actual.
2. **Dado** una página interior, **cuando** se toca la marca, **entonces** se vuelve a la portada.

### Historia 2 - Ver proyectos reales (Prioridad: P1)

Como cliente o reclutador, quiero ver los proyectos con su estado real y una prueba de cada uno.

**Prueba independiente**: leer `/proyectos` y abrir cada evidencia.

**Escenarios de aceptación**:

1. **Dado** la página de proyectos, **cuando** se lee un proyecto, **entonces** muestra nombre,
   estado, problema, solución, resultado y evidencia.
2. **Dado** un prototipo, **cuando** se muestra, **entonces** dice "Prototipo" y no afirma uso por
   clientes.
3. **Dado** un proyecto sin evidencia, **cuando** se compila, **entonces** el build falla.

### Historia 3 - Ver cómo resuelve problemas (Prioridad: P1)

Como reclutador, quiero ver problemas técnicos concretos y cómo se resolvieron, para juzgar el nivel.

**Prueba independiente**: leer `/como-lo-construyo` sin conocer los repositorios.

**Escenarios de aceptación**:

1. **Dado** la página, **cuando** se lee, **entonces** hay casos de app Android, base de datos,
   panel web y sitio con pagos, cada uno con problema, solución y el proyecto de donde sale.
2. **Dado** la página, **cuando** se llega al final, **entonces** se ve la lista de herramientas y
   un botón de contacto.

### Historia 4 - Portada que reparte, no que repite (Prioridad: P2)

Como visitante, quiero una portada corta que me diga qué hace Robinson y me lleve a cada parte.

**Prueba independiente**: leer la portada a 360 px.

**Escenarios de aceptación**:

1. **Dado** la portada, **cuando** se lee, **entonces** muestra la oferta, un acceso a cada página,
   "Quién soy" y el contacto, sin repetir el texto de las páginas interiores.

### Casos límite

- Cero proyectos o cero casos en un área: el build falla, no se publica una sección vacía.
- Una captura declarada que no existe en el sitio bloquea el merge.
- Un caso que cita un proyecto que no está en la lista no compila.
- Problema de 140 caracteres pasa; 141 no. Solución de 200 pasa; 201 no.
- Dos proyectos con el mismo nombre no compilan.
- A 360 px el menú con "Cómo lo construyo" no genera scroll horizontal.

## Requisitos *(obligatorio)*

### Requisitos funcionales

**Navegación (historia 1)**

- **004-RF-001**: El sitio DEBE publicar tres páginas nuevas: `/servicios`, `/proyectos` y
  `/como-lo-construyo`, cada una con un `h1`, un título de pestaña y una descripción distintos.
- **004-RF-002**: El menú DEBE estar en todas las páginas con las opciones Servicios, Proyectos y
  Cómo lo construyo; cada una lleva a su página y la actual queda marcada (`aria-current="page"`).
- **004-RF-003**: La marca del encabezado DEBE enlazar a la portada.
- **004-RF-004**: Las tres páginas DEBEN estar en el sitemap, con CTA de contacto y todas las puertas
  de la 001 (360 px, axe, Lighthouse móvil ≥ 90).

**Proyectos (historia 2)**

- **004-RF-005**: `/proyectos` DEBE mostrar cada proyecto con nombre, estado (`produccion`, `beta` o
  `prototipo`), problema, solución, resultado y al menos una evidencia.
- **004-RF-006**: Un proyecto sin evidencia verificable (demo, repositorio o captura real) NO DEBE
  compilar. Una captura DEBE existir como archivo del sitio y tener texto alternativo.
- **004-RF-007**: La lista inicial es Almaceo (`produccion`) y Repartija (`prototipo`). Repartija se
  publica solo cuando exista su evidencia.

**Cómo lo construyo (historia 3)**

- **004-RF-008**: `/como-lo-construyo` DEBE mostrar al menos un caso en cada una de estas cuatro
  áreas: app Android, base de datos, panel web y sitio con pagos.
- **004-RF-009**: Cada caso DEBE declarar problema (≤ 140 caracteres), solución (≤ 200) y el proyecto
  de origen, que DEBE existir en la lista de proyectos y muestra su estado.
- **004-RF-010**: La página DEBE listar las herramientas de una lista cerrada definida en el
  contenido (Android Studio, Kotlin, Jetpack Compose, MVVM, Room, corrutinas, PostgreSQL, Supabase,
  Git, Next.js, Vercel, Fintoc).
- **004-RF-011**: Los casos NO DEBEN publicar fallas de seguridad de un producto en uso: describen la
  protección, no el agujero que hubo. Tampoco llevan claves, direcciones internas ni datos de
  clientes.
- **004-RF-012**: Ningún texto DEBE contener cifras sin fuente declarada (extiende 002-RF-008 a las
  páginas nuevas).

**Portada y lenguaje (historia 4)**

- **004-RF-013**: La portada DEBE mostrar oferta, un acceso a cada una de las tres páginas, "Quién
  soy" y contacto. No repite los párrafos de las páginas interiores.
- **004-RF-014**: La portada, `/servicios` y `/proyectos` son capa de cliente y NO DEBEN usar los
  términos de la lista de jerga; `/como-lo-construyo` es la capa técnica y queda exenta.

## Qué reemplaza de specs anteriores

| Requisito | Cambio |
|---|---|
| 002-RF-002 | Los servicios con su problema pasan de la portada a `/servicios` |
| 002-RF-003 | La capa de cliente se define en 004-RF-014 |
| 002-RF-006 | De un único proyecto en la portada a la lista en `/proyectos` |
| 003-RF-005 | El orden de tarjetas de la portada cambia |
| 003-RF-013, 003-CA-008 | El texto "congelado" valía solo para el rediseño; se retira |

Las pruebas de esos requisitos se cambian en esta feature; las demás de las specs 001 a 003 siguen
en verde sin cambios. La identidad visual de la 003 aplica a las páginas nuevas, incluido el máximo
de 6 superficies con desenfoque (003-RF-008).

## Entidades clave

- **Proyecto**: nombre, estado, problema, solución, resultado, evidencia por plataforma.
- **Caso técnico**: área, problema, solución, proyecto de origen.
- **Herramienta**: nombre.
- **Página**: ruta, titular, título y descripción.

## Criterios de éxito *(obligatorio)*

- **004-CA-001** (automatizado): las tres opciones del menú llevan a tres direcciones con `h1`
  distintos, y la actual queda marcada.
- **004-CA-002** (automatizado): todas las rutas del sitemap pasan CTA, axe, 360 px sin scroll
  horizontal y Lighthouse móvil ≥ 90.
- **004-CA-003** (automatizado, con casos violadores): no compila un proyecto sin evidencia, una
  captura inexistente, un caso sin proyecto válido, un texto sobre el largo o un área vacía.
- **004-CA-004** (automatizado): cada área tiene al menos un caso visible con problema, solución,
  proyecto y estado.
- **004-CA-005** (automatizado): 0 términos de jerga en la capa de cliente y 0 cifras sin fuente.
- **004-CA-006** (automatizado): ningún párrafo de una página interior aparece igual en la portada.
- **004-CA-007** (automatizado): ningún `004-RF-xxx` queda sin test.
- **004-CA-008** (**manual**): Robinson confirma que cada caso es cierto, puede defenderlo en una
  entrevista y no revela nada sensible.
- **004-CA-009** (**manual**): aprobación visual de las cuatro páginas a 360 y 1280 px.
- **004-CA-010** (**manual, hueco declarado**): "es llamativo para un cliente o reclutador". Prueba:
  mostrarlo a 2 personas y que cada una diga qué sabe hacer Robinson.

## Supuestos

- **S-1**: Almaceo está publicado en Google Play (la ficha pública responde), aunque el README de su
  repositorio todavía dice "prueba cerrada".
- **S-2**: El cobro con Fintoc está integrado y configurado en producción, sin venta real verificada:
  el texto habla de la integración, nunca de ventas.
- **S-3**: El texto final de casos y portada lo redacta la implementación y lo aprueba Robinson.
- **S-4**: Sin dependencias nuevas ni base de datos: el contenido vive en archivos del repositorio.

## Fuera de alcance (no-objetivos)

- Página de detalle por proyecto.
- CV descargable, foto, formulario de contacto y blog.
- Proyectos de estudio o sin evidencia (Clipo, cliente HubSpot, StudyReminder) en esta versión.
- Fragmentos de código, diagramas o enlaces a repositorios privados.
- Precios, versión en inglés, dominio y marca definitivos.

## Aclaraciones

### Resueltas (2026-12-26)

- El público es cliente pyme y reclutador.
- "Quién soy" se queda en la portada y sale del menú.
- Los casos técnicos se cuentan en términos generales.

### Decisiones por confirmar (se aplica el default)

1. **Evidencia de Repartija**: no tiene repositorio público ni capturas guardadas. **Default**: dos o
   tres capturas reales del teléfono, que entrega Robinson. Sin ellas, se publica solo Almaceo y los
   casos de Repartija no aparecen.
2. **Titular de la portada**: hoy habla de "ordenar tu pyme". **Default**: uno que cubra apps, webs y
   sistemas sin limitarse a inventario.
3. **Nombre de la página técnica**. **Default**: "Cómo lo construyo".
