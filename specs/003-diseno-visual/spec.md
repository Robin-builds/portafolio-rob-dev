# Especificación: Diseño visual de la home (Bento + Cristal)

**Rama**: `003-diseno-visual`
**Creada**: 2026-12-26
**Constitución**: v1.0.1
**Depende de**: `001-puertas-de-calidad`, `002-home-comercial`
**Estado**: Borrador; lista para planificar
**Origen**: texto de Robinson entregado a `/speckit-specify`

> Convención de IDs: `003-RF-xxx` (requisito funcional) y `003-CA-xxx` (criterio de aceptación).
> Distintos a propósito de `FR`/`SC` (001) y `002-RF`/`002-CA` para que ningún test de
> trazabilidad confunda los IDs de otra spec.

## Problema y usuario

La home de la 002 funciona, pero se ve sin identidad: tipografía del sistema, texto negro sobre
blanco, tarjetas planas. Para un sitio que vende confianza a pymes, la presentación visual es parte
de la prueba, y hoy está lejos de lo que Robinson quiere transmitir.

Usuario principal: el visitante pyme que llega por celular. Usuario secundario: Robinson, que valida
que el resultado se parezca a lo que imagina.

Esta feature cambia solo la presentación. No cambia el texto, el orden del contenido, los enlaces ni
el comportamiento de la 002.

## Definición del estilo (para que sea verificable)

- **Bento**: contenido organizado en una cuadrícula modular de tarjetas rectangulares de distintos
  tamaños, con esquinas redondeadas y separación uniforme.
- **Cristal** (glassmorphism): tarjetas con superficie translúcida, desenfoque del fondo detrás de
  ellas y un borde sutil de luz, sobre un fondo con color o degradado.
- Bento define la **estructura**; cristal define el **material** de las tarjetas. Conviven.

## Escenarios de usuario y pruebas *(obligatorio)*

Si hay que cortar, la historia 4 sale primero. El núcleo son las historias 1, 2 y 3.

### Historia 1 - Identidad visual coherente (Prioridad: P1)

Como visitante, quiero que el sitio tenga una identidad visual coherente (color, tipografía,
espaciado), para percibirlo como serio y cuidado.

**Por qué esta prioridad**: es el problema central; la presentación es parte de la prueba.

**Prueba independiente**: abrir la home y comprobar que color, tipografía, espaciado y radios son
los mismos en todas las secciones, sin fuentes pedidas a terceros.

**Escenarios de aceptación**:

1. **Dado** la home, **cuando** se recorre completa, **entonces** todas las secciones usan la misma
   paleta, la misma escala tipográfica de cuatro niveles y los mismos radios y espaciados.
2. **Dado** una conexión lenta, **cuando** la tipografía aún no carga, **entonces** el texto ya se
   lee.

### Historia 2 - Información en tarjetas ordenadas (Prioridad: P1)

Como visitante, quiero que la información se agrupe en tarjetas ordenadas (estilo bento), para
recorrerla rápido en el celular y en el computador.

**Por qué esta prioridad**: ordena la lectura en el dispositivo por el que llega el visitante.

**Prueba independiente**: abrir la home a 360, 768 y 1280 px y comparar disposición y orden.

**Escenarios de aceptación**:

1. **Dado** un viewport de 768 px o más, **cuando** se abre la home, **entonces** se ve una
   cuadrícula en la que al menos una tarjeta ocupa más de una celda.
2. **Dado** un viewport menor de 768 px, **cuando** se abre la home, **entonces** hay una sola
   columna en el orden oferta, servicios, proyecto destacado, quién soy, contacto.

### Historia 3 - Cristal que se lee sin esfuerzo (Prioridad: P1)

Como visitante, quiero que las tarjetas de cristal se lean sin esfuerzo, para que el efecto nunca me
impida entender el contenido.

**Por qué esta prioridad**: un efecto ilegible daña más que no tener efecto (Principio VI).

**Prueba independiente**: revisar el contraste, desactivar el desenfoque y recorrer la página con
teclado.

**Escenarios de aceptación**:

1. **Dado** un navegador con desenfoque, **cuando** se lee una tarjeta, **entonces** el texto cumple
   AA incluso sobre la zona más desfavorable del fondo.
2. **Dado** un navegador sin desenfoque, o un sistema que pide menos transparencia, **cuando** se
   abre la home, **entonces** las tarjetas son sólidas y el texto se lee igual.
3. **Dado** un visitante que navega con teclado, **cuando** enfoca un enlace o CTA, **entonces** ve
   un indicador de foco claro.

### Historia 4 - Transiciones sutiles (Prioridad: P2)

Como visitante, quiero transiciones sutiles al interactuar, sin que me mareen ni me frenen si
prefiero menos movimiento.

**Por qué esta prioridad**: es un refinamiento; la home funciona sin él.

**Prueba independiente**: interactuar con la página con y sin la preferencia de reducir movimiento.

**Escenarios de aceptación**:

1. **Dado** un visitante sin preferencias especiales, **cuando** pasa el puntero, enfoca o entra una
   tarjeta, **entonces** la transición dura 300 ms o menos.
2. **Dado** un visitante que pidió reducir el movimiento, **cuando** se abre la home, **entonces**
   no hay animaciones de entrada.

### Casos límite

- Pasar de 767 a 768 px cambia de una columna a cuadrícula, sin scroll horizontal en ninguno.
- Un color con nombre (`white`) o en otra notación cuenta como literal, igual que un hex.
- El encabezado fijo pasa por encima de las tarjetas al hacer scroll: su texto debe seguir legible.
- Si el desenfoque no está disponible, ninguna superficie queda translúcida sin él.
- A 360×640 px, el titular, la audiencia y el CTA siguen visibles sin scroll (002-RF-001), aunque la
  tipografía nueva sea más grande.

## Requisitos *(obligatorio)*

### Requisitos funcionales

**Identidad (historia 1)**

- **003-RF-001**: Los colores, la escala tipográfica, los espaciados y los radios de la home DEBEN
  salir de tokens definidos en un único lugar; ningún componente usa valores literales de color.
- **003-RF-002**: La home NO DEBE solicitar fuentes a dominios de terceros; las fuentes se sirven
  desde el propio sitio y el texto no queda invisible mientras cargan.
- **003-RF-003**: DEBE existir una escala tipográfica con cuatro niveles (titular, subtítulo,
  cuerpo, etiqueta) y el cuerpo mide al menos 16 px en móvil.

**Bento (historia 2)**

- **003-RF-004**: En viewports de 768 px o más, las secciones DEBEN organizarse en una cuadrícula en
  la que al menos una tarjeta ocupa más de una celda (en ancho o en alto), y todas las tarjetas
  comparten radio y separación.
- **003-RF-005**: En viewports menores de 768 px la cuadrícula DEBE colapsar a una sola columna, en
  este orden: oferta, servicios, proyecto destacado, quién soy, contacto.

**Cristal (historia 3)**

- **003-RF-006**: Las tarjetas DEBEN tener superficie translúcida, desenfoque del fondo y borde
  sutil, sobre un fondo de color o degradado definido por tokens.
- **003-RF-007**: Si el navegador no soporta el desenfoque de fondo, o el sistema expresa
  preferencia por menos transparencia (cuando el navegador la expone), las tarjetas DEBEN usar una
  superficie sólida con el mismo texto legible.
- **003-RF-008**: Como máximo 6 superficies con desenfoque DEBEN estar visibles a la vez. Cuenta
  toda superficie desenfocada, incluido el encabezado. Umbral inicial, a calibrar con Lighthouse.
- **003-RF-009**: Todo texto sobre una tarjeta DEBE cumplir contraste WCAG AA (4,5:1 en texto
  normal, 3:1 en texto grande), calculado contra el peor caso del fondo detrás de la superficie
  translúcida.
- **003-RF-010**: Todo elemento interactivo DEBE mostrar un indicador de foco visible, con contraste
  de al menos 3:1 respecto a su entorno.

**Movimiento (historia 4)**

- **003-RF-011**: Las transiciones de hover, foco y entrada de tarjetas DEBEN durar 300 ms o menos.
- **003-RF-012**: Si el usuario pidió reducir el movimiento, NO DEBE haber animaciones de entrada.

**Integridad (transversal)**

- **003-RF-013**: El rediseño NO DEBE alterar el texto visible, el orden del contenido, los enlaces
  ni sus destinos; los tests de la 002 pasan sin modificarse.
- **003-RF-014**: Todas las puertas de la 001 DEBEN seguir verdes con los efectos activos (axe,
  Lighthouse móvil, 360 px sin scroll horizontal).

### Entidades clave

- **Token de diseño**: valor con nombre (color, nivel tipográfico, espaciado o radio), definido en
  un único lugar.
- **Par texto/superficie**: color de texto y superficie sobre la que se lee, con el peor fondo
  posible detrás; es la unidad que se verifica por contraste.
- **Tarjeta**: contenedor de una sección o elemento, con posición en la cuadrícula y material de
  cristal o sólido.

## Criterios de éxito *(obligatorio)*

### Criterios de aceptación

- **003-CA-001** (automatizado): un color literal (hex, `rgb()`, `hsl()`) fuera del archivo de
  tokens falla el lint. Caso violador incluido, como exige el SC-001 de la 001.
- **003-CA-002** (automatizado): la captura de red de la home no contiene solicitudes a dominios de
  fuentes externos.
- **003-CA-003** (automatizado): un test calcula el contraste de cada par texto/superficie declarado
  en los tokens, componiendo la superficie translúcida sobre el color de fondo más desfavorable;
  todos cumplen 4,5:1 (3:1 en texto grande) y el indicador de foco 3:1. Se verifica en tokens porque
  axe suele marcar como *incompleto* el contraste sobre fondos translúcidos o con degradado.
- **003-CA-004** (automatizado): a 1280 px hay al menos una tarjeta con tamaño distinto al resto; a
  360 px todas comparten el mismo ancho y el mismo borde izquierdo.
- **003-CA-005** (automatizado): con el desenfoque de fondo desactivado por emulación, el fondo
  computado de cada tarjeta es opaco. La emulación de "menos transparencia" depende del soporte del
  navegador de pruebas; si no está disponible, ese caso queda en la prueba manual 003-CA-011.
- **003-CA-006** (automatizado): CLS ≤ 0,1 y Lighthouse móvil ≥ 90 con los efectos activos.
- **003-CA-007** (automatizado): con movimiento reducido emulado, no hay animaciones activas tras la
  carga.
- **003-CA-008** (automatizado): el texto visible de la home es idéntico antes y después del
  rediseño (snapshot de texto) y los tests de la 002 pasan sin cambios.
- **003-CA-009** (automatizado): test de trazabilidad: ningún `003-RF-xxx` queda sin test.
- **003-CA-010** (**manual, hueco declarado**): "se parece a lo que Robinson tiene en mente". No se
  automatiza. Criterio: aprobación explícita de Robinson sobre capturas a 360, 768 y 1280 px.
- **003-CA-011** (**manual, hueco declarado**): render real en Android Chrome e iOS Safari: ningún
  texto ilegible sobre las tarjetas y el cristal se degrada a sólido donde no hay soporte.

## Trazabilidad

Cada test lleva el ID completo en su nombre (`003-RF-004 ...`). El test de `003-CA-009` busca
`003-RF-xxx`; ningún ID de otra spec es subcadena de estos. Dirección: requisito → test.

## Supuestos

- **S-1**: "vento-design" se lee como **Bento** (cuadrícula modular de tarjetas) y "cristal-design"
  como **glassmorphism**. Si alguno es otra cosa, esta spec cambia.
- **S-2**: Las specs 001 y 002 están implementadas y sus puertas activas.
- **S-3**: Sin dependencias nuevas de UI o animación, salvo que el plan las justifique
  (Principio V).
- **S-4**: El fondo es CSS (color o degradado), no una imagen raster, para cuidar el rendimiento.
- **S-5**: Un solo tema (oscuro); el cristal luce más sobre fondo oscuro con degradado.
- **S-6**: El encabezado (marca, CTA y navegación) sigue arriba, fuera del orden de la cuadrícula.
- **S-7**: La página de "no encontrada" puede heredar la identidad, pero no es objetivo ni tiene
  criterios propios.

## Dependencias y puntos para el plan

- La imagen de vista previa al compartir (002) tiene colores literales. Debe tomarlos de la fuente
  de tokens, sin cambiar su texto, para cumplir 003-RF-001 y 003-CA-001.
- El lint actual no revisa hojas de estilo; 003-CA-001 debe cubrirlas.
- El snapshot de texto de 003-CA-008 debe capturarse **antes** de tocar el diseño.
- Con encabezado, cinco secciones y tres servicios, desenfocar cada elemento superaría el máximo de
  003-RF-008: el plan debe decidir qué superficies llevan desenfoque.
- La 002 llama "003" al catálogo de proyectos; desde esta spec el catálogo es la 004. La 002 no se
  modifica.

## Fuera de alcance (no-objetivos)

- Cambiar el texto, la estructura de contenido o el comportamiento de la home (002).
- Tema claro y selector de tema.
- Logo, marca definitiva e ilustraciones o iconografía propia.
- Animaciones complejas, 3D o efectos ligados al scroll.
- Catálogo de proyectos y casos de estudio (004).
- Librerías de componentes o animación nuevas sin justificación en el plan.

## Aclaraciones

### Resueltas por la propia spec

- Bento es la estructura y cristal el material; no compiten.
- Si la estética choca con legibilidad o rendimiento, ganan estos últimos (Principio VI): el cristal
  se degrada a superficie sólida.

### Decididas por Robinson (2026-12-26: se aplican los defaults)

1. "Vento" es Bento y "cristal" es glassmorphism (S-1 confirmado).
2. Paleta: la de sus apps (la del ícono de StoreFlow), cian y naranja sobre fondo oscuro; cian de
   acento y naranja reservado al CTA.
3. Tema: solo oscuro.
4. Referencia visual: ninguna; se valida por iteración contra 003-CA-010.
5. Tipografía: una sola familia sans moderna, autoalojada; se elige en el plan.
