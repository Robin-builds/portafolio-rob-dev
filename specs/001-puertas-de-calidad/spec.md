# Especificación: Puertas de calidad y base mínima desplegable

**Rama**: `001-puertas-de-calidad`
**Creada**: 2026-11-15 · **Actualizada**: 2026-12-26
**Constitución**: v1.0.1
**Estado**: Lista para planificar
**Origen**: texto de Robinson entregado a `/speckit-specify`

## Problema y usuario

La constitución declara principios no negociables con enforcement de nivel 3, pero todavía no
existe CI ni sitio: todo es prosa. Sin esas puertas, el ciclo de SDD con Claude Code construye
contra un criterio que nada verifica.

Usuario directo: Robinson (único dev) y el agente que implementa las specs siguientes.
Beneficiario final: el visitante pyme que necesita poder contactarte y confiar en lo que ve.

Esta feature entrega las puertas **antes** que las páginas reales, y una base mínima sobre la cual
las puertas tengan algo que verificar.

## Escenarios de usuario y pruebas *(obligatorio)*

Si hay que cortar, la historia 3 sale primero; las historias 1 y 2 son el núcleo.

### Historia 1 - Los principios no negociables no se pueden romper (Prioridad: P1)

Como dev, quiero que un cambio que viola un principio NO NEGOCIABLE (contacto o evidencia) no se
pueda mergear, para que el fallo capital sea imposible por construcción.

**Por qué esta prioridad**: protege contra los dos fallos capitales.

**Prueba independiente**: proponer cambios violadores conocidos y comprobar que cada uno queda
bloqueado.

**Escenarios de aceptación**:

1. **Dado** un PR con un número o URL de contacto escrito fuera de la fuente única, **cuando**
   corren los checks, **entonces** el merge queda bloqueado.
2. **Dado** un PR donde una ruta pública no muestra el CTA a 360 px, o el CTA apunta a otro
   destino, **cuando** corren los checks, **entonces** el merge queda bloqueado.
3. **Dado** un proyecto sin alguno de sus campos obligatorios, o con un estado no permitido,
   **cuando** se compila el sitio, **entonces** la compilación falla.

### Historia 2 - Base mínima con vista previa (Prioridad: P1)

Como dev, quiero una página de inicio mínima con CTA de contacto, visible en una URL de vista
previa por cada PR, para tener sobre qué correr las puertas.

**Por qué esta prioridad**: sin página publicada las puertas no tienen nada que verificar.

**Prueba independiente**: abrir un PR, entrar a su vista previa y usar el CTA.

**Escenarios de aceptación**:

1. **Dado** un PR abierto, **cuando** termina su publicación, **entonces** existe una URL de vista
   previa que muestra la página de inicio con el CTA.
2. **Dado** un PR cuya vista previa no muestra el CTA correcto, **cuando** corre la verificación
   sobre esa URL, **entonces** el merge queda bloqueado.

### Historia 3 - Resto de los principios (Prioridad: P2)

Como dev, quiero que también se bloqueen los cambios sin spec, con secretos, inaccesibles, lentos
o con scroll horizontal en móvil, para sostener el resto de los principios.

**Por qué esta prioridad**: sostiene la calidad, pero no cubre el fallo capital.

**Prueba independiente**: un cambio violador por cada puerta queda bloqueado.

**Escenarios de aceptación**:

1. **Dado** un PR de una rama `NNN-*` sin su `spec.md`, **cuando** corren los checks, **entonces**
   queda bloqueado.
2. **Dado** un PR que introduce un secreto, una violación de accesibilidad grave, un rendimiento
   bajo el umbral, scroll horizontal a 360 px o un idioma declarado distinto de `es-CL`, **cuando**
   corren los checks, **entonces** queda bloqueado.

### Casos límite

- Performance igual al umbral (90) pasa; 89 no.
- La página 404 cuenta como ruta pública y exige CTA.
- Un campo obligatorio de proyecto vacío o solo con espacios cuenta como ausente.
- Un PR que solo toca documentación corre todas las puertas.
- Una rama cuyo nombre no sigue `NNN-*` no activa la puerta de spec (FR-008).

## Aclaraciones

### Sesión 2026-12-26

- P: ¿El número de contacto es móvil o fijo? R: móvil; en el texto original faltó el 9 (FR-015).

## Requisitos *(obligatorio)*

### Requisitos funcionales

**Contacto (Principio II)**

- **FR-001**: Cada PR DEBE disponer de una URL de vista previa con la página de inicio.
- **FR-002**: La página de inicio DEBE mostrar un CTA de contacto cuyo destino proviene de una
  única fuente de configuración de marca y contacto.
- **FR-003**: Un literal de contacto (número o URL de contacto) escrito fuera de esa fuente DEBE
  bloquear el merge.
- **FR-004**: Si una ruta pública no muestra el CTA visible en viewport de 360 px, o su destino
  difiere del configurado, el merge DEBE bloquearse.
- **FR-005**: El CTA DEBE verificarse contra la URL de vista previa del PR; si falla, el merge se
  bloquea.
- **FR-015**: El número de contacto configurado DEBE tener formato de móvil chileno en E.164
  (`+569` seguido de 8 dígitos); cualquier otro formato bloquea el merge.

**Evidencia (Principio III) y lenguaje de cliente (Principio IV)**

- **FR-006**: Un proyecto sin `evidence`, `status`, `problema`, `solucion` o `resultado`, o con
  alguno vacío, DEBE impedir compilar el sitio.
- **FR-007**: El `status` de un proyecto solo admite `produccion`, `beta` o `prototipo`.

**Proceso y calidad (Principios I, VI, VII, VIII)**

- **FR-008**: Un PR de una rama `NNN-*` sin `specs/NNN-*/spec.md` DEBE bloquearse.
- **FR-009**: Una violación de accesibilidad de severidad `serious` o `critical` en cualquier ruta
  pública DEBE bloquear el merge.
- **FR-010**: Un puntaje de Performance en móvil bajo el umbral configurado (inicial: 90) DEBE
  bloquear el merge; un puntaje igual al umbral pasa.
- **FR-011**: Scroll horizontal en viewport de 360 px en cualquier ruta pública DEBE bloquear el
  merge.
- **FR-012**: Un secreto detectado en el diff de un PR DEBE bloquear el merge.
- **FR-013**: El documento HTML DEBE declarar `lang="es-CL"`; cualquier otro valor bloquea el
  merge.

**Aplicación de las puertas**

- **FR-014** *(verificación manual, ver SC-005)*: Todos los checks DEBEN correr en cada PR y su
  resultado quedar visible en el PR; `main` solo acepta merge con todos los checks en verde.

### Entidades clave

- **Configuración de marca y contacto**: fuente única con la marca y el destino de contacto.
- **Proyecto**: `status`, `evidence`, `problema`, `solucion`, `resultado` obligatorios y
  `detalleTecnico` opcional. En esta feature no se publica ningún proyecto.

## Criterios de éxito *(obligatorio)*

### Resultados medibles

- **SC-001** (automatizado): para cada puerta (FR-003, 004, 005, 006, 007, 008, 009, 010, 011,
  012, 013, 015) existe un caso violador conocido que CI marca en rojo. Un script falla si alguna
  puerta no tiene caso negativo.
- **SC-002** (automatizado): el CTA apunta al destino configurado en el 100 % de las rutas
  públicas, incluida la página 404.
- **SC-003** (automatizado): un test de trazabilidad falla si algún FR de esta spec no tiene un
  test cuyo nombre contenga su ID. Única excepción: FR-014, de verificación manual.
- **SC-004** (automatizado): la página de inicio tiene 0 violaciones de accesibilidad
  `serious`/`critical`, Performance móvil de al menos 90 y ningún scroll horizontal a 360 px.
- **SC-005** (**manual, una sola vez**): se abre un PR de prueba con un check en rojo y se
  confirma que GitHub impide el merge (FR-014). La protección de rama no se puede testear desde el
  propio CI; queda como hueco de nivel 2.

## Trazabilidad

Cada test lleva el ID del requisito en su nombre (`FR-004 ...`). El test de SC-003 recorre los FR
de este archivo y falla si alguno no aparece en ningún test. Dirección: requisito → test.

## Supuestos

- **S-1**: CI en GitHub Actions y hosting en Vercel con vista previa por PR.
- **S-2**: El canal de contacto primario es WhatsApp.
- **S-3**: El repo es público (confirmado por Robinson el 2026-11-15), por lo que la protección de
  rama está disponible. El número queda visible en el repo; se asume que es de uso comercial.
- **S-4**: Sitio en español de Chile; sin versión en inglés en esta feature.
- **S-5**: Las herramientas concretas de cada puerta se deciden en el plan, no aquí.
- **S-6**: Se usa un número real desde el día 1; su valor vive solo en la configuración de
  contacto, no en esta spec.
- **S-7**: La verificación automática puede acceder a la vista previa aunque esté protegida, con
  una credencial guardada como secreto de CI.
- **Dependencia**: el repo en GitHub y el proyecto en Vercel deben existir; los crea Robinson.

## Fuera de alcance (no-objetivos)

- Contenido real, diseño visual y marca (`<MARCA>` sigue como placeholder).
- Páginas de proyectos, "acerca de" y casos de estudio (spec 002 en adelante).
- Dominio propio y su configuración.
- Formularios, base de datos, Supabase y autenticación.
- Link-check semanal de evidencias: se implementa cuando exista el primer proyecto publicado.
- Monitoreo en producción posterior al deploy, analítica y SEO.
- Hooks locales previos al commit.
