# Boceteador de Logos — Formas Publicitarias

Herramientas web para armar bocetos de logos sobre productos promocionales y
generar la ficha de producción oficial. Todo son archivos HTML autocontenidos:
se abren directo en el navegador, sin instalación.

## Archivos

| Archivo | Qué es |
|---|---|
| **`generador-bocetos.html`** | ⭐ **La app principal.** Generador de bocetos (formulario + ficha A4 de producción en vivo) con el boceteador "Cargá tu logo" integrado como modal: subís la foto del producto, marcás el área, aplicás el logo (tinte —blanco, negro, grabado o **un color a elección**, con código HEX o Pantone del mismo buscador de la ficha—, opacidad, rotación, **quitar el fondo o cualquier color** —blanco, negro, uno del selector o tomado con el cuentagotas tocando el logo— y **✨ Modificar logo con IA**) sumás **textos en curvas con la tipografía que quieras** (ver «Textos») y la ficha se completa sola (foto compuesta, logo, medidas, técnica, posición). El lienzo del boceteador ocupa toda la altura de la pantalla. La vista previa de la ficha tiene zoom (botones arriba a la derecha o Ctrl + rueda; «1:1» muestra el tamaño real de impresión para revisar la calidad de la foto). Acepta logos en PNG, JPG, SVG, PDF y .ai de Illustrator (guardados con compatibilidad PDF, que es el default). Trae de **formas.shop** el nombre, el color, las fotos y las medidas del producto, y lo mide solo sobre la foto (ver «Traer de formas.shop»). Imprime a PDF y descarga HTML. |
| `boceteador.html` | El boceteador standalone (versión previa a la integración; el modal del generador es su evolución). |
| `cotizador-formas.html` | Maqueta funcional del cotizador (fase 3 del roadmap): técnica, cantidades, desglose de precio y markup. |
| `DESIGN.md` | Documento de diseño: flujos, modelo de datos, sistema de diseño Formas, roadmap. |

## Traer de formas.shop y medir el producto solo

El boceteador tiene tres pasos y una barra fija abajo:

1. **Producto y técnica**: la técnica (arriba, porque elige la foto y el área) y
   las fotos del producto, o una propia.
2. **Medida y área**: la medida del producto (recuadro azul) y el área de
   impresión (lima), que dependen de la misma escala; acá se guardan para todos.
   Si salieron solas y no hay nada que mirar, el paso queda en una línea
   («Producto 8,79 × 27,53 cm · Área 3,49 × 12,30 cm · Grabado láser») con
   «Revisar»; si algo falta o no cierra, se abre solo.
3. **Logo y colores**: el logo, sus medidas, los cambios que se le hicieron y lo
   que va al taller (colores de impresión y el original del cliente).

**Las herramientas del logo están sobre la foto.** Con un logo elegido hay una
barra pegada a él, debajo de su medida (arriba si abajo no entra, sin pisar los
controles de zoom ni de centrar): **Fondo** (con ✓ cuando ya se le quitó),
**Recortar**, **Color ▾** (Full color, Blanco, Negro, Grabado o Un color, con su
muestra; el botón dice el color de verdad, por ejemplo «186 C» o «#3A7D44», y «Un
color» abre ahí mismo el HEX o Pantone), **Opacidad** e **IA**. Los menús abren para
el lado contrario al logo, así no lo tapan (si no entran, se achican con scroll);
se cierran tocando fuera o con Esc, que recién la segunda vez cierra el editor.
Con el teclado, ← → recorren la barra. La barra se esconde mientras se arrastra
algo, al marcar el área, con «Ocultar guías», con el paso 3 bloqueado y, con zoom,
si el logo quedó fuera de la vista. En el celular muestra solo los íconos.

Si la imagen del logo **trae fondo** (no es transparente), el menú de color y el
panel lo avisan —en Blanco, Negro o Un color se pintaría el rectángulo entero— con
«Quitar el fondo» a mano.

En el panel, **«Cambios en este logo»** junta lo que se le hizo, cada cosa con su
acción: «Fondo: 2 colores borrados · Editar · Deshacer», «Recorte manual ·
Deshacer», «Modificado con IA · Volver al original», «Color: Un color · 186 C ·
Deshacer», «Opacidad: 84 % · Deshacer». El recorte automático de los márgenes va
en gris, como dato («Usar el archivo entero»). Debajo, separado, **«Para el
taller»**: los colores de impresión y «📎 Adjuntar original del cliente».

Con **varios logos**, las manijas, ⟳ y × se ven solo en el elegido, la barra va del
lado donde tapa menos a los otros y un logo nuevo va en el lugar libre del área
(o, si está llena, justo debajo del anterior, no encima). La medida del logo se
corre al costado si tapaba la etiqueta del área. Si se enciman, **«Capa: ⬆ Traer
adelante · ⬇ Enviar atrás»** (debajo de las miniaturas) elige cuál va arriba; no
cambia el orden de las hojas de la ficha.

### Textos

En el paso 3, **«＋ Texto»** agrega un texto al boceto. Es un logo más: se mueve,
se agranda, se rota, se mide en cm, se pinta (Blanco, Negro, Grabado o Un color con
HEX o Pantone), cuenta para «¿Cómo se imprimen estos logos?» y va a la ficha y al
paquete del taller igual que los logos. Arranca como «Tu texto» en Montserrat
Negrita, negro, o blanco si el área cae sobre una parte oscura del producto.

En la barra sobre la foto, **«Texto»** (o un doble clic sobre el texto) abre lo que
dice (se escribe ahí mismo y el boceto se actualiza al instante; con Enter, otro
renglón), la **tipografía**, el **grosor** (Fina, Normal, Media, Seminegrita, Negrita,
Extranegrita, Ultranegrita: los que tenga), el **espacio entre letras** y, con varios
renglones, la **alineación** y el **espacio entre renglones** («Normal», «Más juntas
(−20)», «Más separadas (+100)»).

El menú está en dos columnas (lo que dice y la tipografía | el resto), así entra
entero sin scroll. **Nunca se abre encima del texto**: va abajo o arriba de la
barra, y si de ese lado no entra, al costado del texto (aunque tape un rato el panel
de los pasos). En el celular es una **hoja abajo**, con «Listo» para cerrarla; el
texto queda a la vista arriba, con la barra encima. Con el teclado: Tab entra a la
lista de tipografías y sale en un paso, ↑ ↓ (y Inicio, Fin, RePág, AvPág) la
recorren y Enter elige. Al editarlo, la letra queda del tamaño elegido y
crece el largo; si así no entra en el área, se achica hasta entrar, y si después se
acorta, **vuelve a su tamaño** («ACME» → «ACME Distribuidora S.R.L.» → «ACME»). El
tamaño elegido es el de cuando se creó, se agrandó a mano o se escribió su medida.
Con un texto elegido, el recuadro de arriba del paso 3 también abre su edición
(aunque estén las guías ocultas). Un texto no tiene Fondo, Recortar, IA ni «Full
color»: se arma acá, limpio y de un color. En «medida exacta del logo», el ancho y el
alto de un texto van siempre juntos (con o sin 🔗): las letras no se deforman.

- **Tipografías**: 32 de Google Fonts en 5 grupos (palo seco, con serif, display,
  manuscritas y máquina de escribir), cada una con su letra en la lista. Se bajan
  recién al usarlas (de fontsource por jsDelivr, con unpkg de respaldo); mientras
  baja, la línea «Tipografía» dice «⏳ bajando…». Si un CDN falla o lleva 3 s sin
  terminar, **se le pide también al otro y gana el que llega** (uno colgado no deja
  esperando); si la conexión está caída se avisa y «＋ Texto» vuelve a quedar
  disponible (nunca queda trabado).
- **La tipografía del cliente**: «Subir la tipografía del cliente» acepta .ttf,
  .otf o .woff (.woff2 no: hay que pedir el .ttf u .otf). Queda guardada en el
  navegador y **viaja al taller** como adjunto del texto que la usa (deja de viajar
  si se cambia por otra); el LEEME aclara que no hace falta para producir, porque el
  texto ya va en curvas. Subir la misma dos veces no la repite en la lista. Si es una
  **tipografía variable** (un solo archivo con todos los grosores), ofrece los
  grosores que tiene, como las de la lista.
- **Va en curvas, bien armado**: las letras las arma **HarfBuzz** (harfbuzzjs, el
  mismo motor con el que el navegador dibuja el texto): con el **kerning que trae
  cada tipografía** (la «AV», la «To» o la «LT» quedan juntas como en cualquier
  programa de diseño), sus ligaduras (fi, fl) y, en las manuscritas, las formas que
  se unen entre sí. El kerning «viejo» (tabla `kern`), que es el único que traen
  Righteous, Satisfy y Permanent Marker, lo lee el boceteador (el HarfBuzz que se baja
  no lo trae). Las que **no traen kerning** en el archivo que se baja (Poppins, Open
  Sans, Lobster y las de máquina de escribir) van sin él. **Con espacio entre letras
  no hay ligaduras** (una «fi» pegada no se puede separar). Después se pasan a
  curvas, así que el taller no necesita tener la tipografía.
  En el paquete, el texto sale «con sus curvas originales» (repintado a la tinta
  elegida, con su Pantone como tinta directa) y su SVG va como referencia, rotulado
  «texto en curvas armado en el boceteador». HarfBuzz (≈450 KB) se baja la primera
  vez que se agrega un texto, con `fetch` y el módulo armado desde la memoria: si la
  descarga se corta a mitad de camino, **el próximo «＋ Texto» anda sin recargar la
  página** (importado directo de la URL, el navegador lo recordaba como roto). Lo que
  baja **se mira antes de darlo por bueno** (que sea una tipografía entera, un
  WebAssembly válido): si un CDN contesta con otra cosa —el portal de un wifi, un
  filtro de la empresa, el archivo a medias—, cuenta como que falló y se le pide al
  otro.
- **Letras que se tocan, en un solo contorno**: en las manuscritas las letras se
  enciman donde se unen, y hay letras cuyo dibujo se pisa a sí mismo: una Ç en dos
  piezas y, sobre todo, las **tipografías variables** (la del cliente suele serlo),
  donde la A son dos patas y un travesaño encimados (en Montserrat variable, 56 de
  82 letras). En pantalla y en PDF eso no se nota, pero el corte de vinilo o láser
  corta cada pieza y el bordado puntea dos veces lo encimado. Se detecta **tramo
  contra tramo** (no por las cajas, que dejaban pasar el travesaño de la A; también
  dos trazos montados sin cruzarse, o apoyados por un borde) y esas letras se unen en
  una sola figura con paper.js. Se mira una vez por letra y tipografía, no en cada
  tecla. **paper.js no frena al texto**: si
  todavía no llegó, el texto se ve ya, sin unir, y se rehace solo cuando llega; al
  aplicar se lo espera unos segundos. Si no se pudo (sin conexión), el paquete avisa
  que hay que soldarlas antes de producir.
- **Lo pegado se limpia**: los tabuladores de Excel y los saltos de Word quedan
  como espacios o renglones, los acentos que vienen sueltos (al pegar desde una Mac o
  un PDF) se pegan a su letra y los caracteres invisibles se sacan.
- **Letras que la tipografía no tiene** (una «ł» o un «★», o la «ñ» en una
  tipografía del cliente): **no se dibujan** —antes salía el cuadrado de «letra que
  falta», en el boceto y en el taller—, queda su lugar vacío y se avisa en el menú,
  en «Este texto», al aplicar (pide confirmación) y en la revisión del paquete.
- **Lo que hay que mirar**: «Este texto», en el panel, dice la tipografía y el
  **alto de la letra** en mm (para saber si la técnica lo imprime): el de las
  mayúsculas si el texto tiene alguna; si es todo en minúsculas («www.marca.com.ar»),
  el de la x, que en una manuscrita es la mitad o menos; un teléfono o un «2026»
  dicen **el alto de sus números** («Los números miden…»), medido en el 0, el 1, el 7
  y el 8 (en Pacifico miden dos tercios de una mayúscula). Se mide en el dibujo de la
  tipografía (el dato que trae a veces no coincide) y va como dato en el paquete.
- **«Tu texto» sin cambiar**: al aplicar, pregunta si va así (casi siempre es un
  olvido).
- **Textos blancos**: las miniaturas y el recuadro del paso 3 los muestran sobre gris
  oscuro, y en la ficha (y en el PDF para Corel) el recuadro «Logo a imprimir» va
  gris oscuro si su arte es blanco y el fondo elegido es claro: blanco sobre blanco
  no se ve. Vale también para un logo en Blanco.
- **Colores de impresión**: un texto (o un logo) en Blanco, Negro o Un color suma
  ese color a la lista del paso 3. Si todo es de un color, la lista son esos colores
  (un texto negro ya no queda como «Blanco», el de la ficha nueva); si hay un logo a
  todo color, sus colores quedan y se suman los otros.
- **Aplicar y Descargar PNG esperan al texto**: si se toca enseguida de escribir o
  de elegir una tipografía que está bajando, esperan a que el texto esté al día (el
  botón dice «⏳ Terminando…»). Si el último cambio no se pudo armar (sin
  conexión), no aplica: muestra el texto con su aviso. **Una sola vez**: lo que se
  ve es lo último que sí se armó, y con otro clic en «Aplicar» va eso.

Al guardar una plantilla, el texto sigue siendo editable al abrirla. Con la
tipografía del cliente, en otra computadora el texto se ve igual, pero para
editarlo hay que volver a subir la tipografía (el boceteador lo avisa).

### Formas e íconos

Junto a «＋ Texto» están **«＋ Forma»** y **«＋ Ícono»** (y «＋ QR», más abajo). Igual que un texto, son un
logo más: se mueven, se rotan, se miden en cm, se pintan (Blanco, Negro, Grabado o Un
color con HEX o Pantone), van a la ficha y al paquete del taller **en curvas**, se
siguen pudiendo editar desde una plantilla y nacen negros, o blancos sobre una parte
oscura del producto. Se editan con el recuadro de arriba del paso 3, con un doble
clic sobre ellos o con su botón en la barra («Forma» o «Ícono»).

- **Formas**: rectángulo (con las esquinas rectas, redondeadas o del todo redondas),
  círculo, triángulo, rombo, hexágono, estrella (de 4 a 12 puntas), escudo, corazón y
  línea. **Con relleno o solo el contorno**, con el **grosor en mm reales** (de 0,2 a
  10 mm): el borde es una figura cerrada, no una línea, así el vinilo, el láser o el
  bordado la toman tal cual. El borde de adentro es **la paralela exacta** al de
  afuera (en una punta entrante, como entre dos puntas de una estrella, dobla con un
  arco): el grosor es el pedido en todo el recorrido, también en el corazón, la
  estrella gruesa o una forma muy estirada (medido en el PDF del taller: 2 mm ± 0,03).
  En una estrella muy alta y gruesa el hueco puede quedar en dos o tres pedazos: es lo
  que queda a más del grosor del borde. Si con ese grosor **no queda hueco**, la
  forma va llena, el menú lo dice y el nombre y el archivo dicen «llena» (no
  «contorno»); si el hueco queda de décimas de milímetro, avisa que impreso se tapa. El
  contorno **se rehace cuando cambia la medida** (se corrigió la escala del producto,
  se agrandó la forma): siempre mide lo que dice. **El ancho y el alto van sueltos**:
  se estira desde una esquina o se escribe la medida (un rectángulo de 10 × 2 cm, con
  decimales), y la forma se rehace con esa proporción (el contorno no se deforma). Al
  cambiar de forma sin haberla estirado, toma la proporción de la nueva (de
  rectángulo a círculo da un círculo) y, si estaba adentro del área, **sigue
  adentro** (el círculo se achica hasta entrar). La línea es siempre llena: su grosor es su
  alto, y **desde las puntas solo cambia de largo** (un pulso torpe no la engorda).
  La medida de textos y formas sale **de su geometría**, no de mirar los píxeles: una
  línea de 0,5 mm mide 0,5 mm, y una de 0,2 mm sobre un producto de 40 cm (un tercio
  de píxel en pantalla) también: lo escrito es lo que mide, y las medidas de menos de
  1 mm se muestran con un decimal más. Los campos de ancho y alto aceptan **coma o
  punto** con el navegador en cualquier idioma.
- **Íconos**: los de **Material Design Icons** (más de 7000, licencia Apache 2.0,
  libres para trabajos comerciales), con **categorías** (Básicos, Contacto y redes,
  Comida y bebida, Deportes, Naturaleza, Trabajo, Celebración, Salud, Transporte,
  Flechas) y un **buscador en castellano**: unas 450 palabras de vendedor se
  traducen (el servicio está en inglés), con los rubros («peluquería», «abogado»,
  «inmobiliaria», «ferretería», «escribanía», «parrilla»), los regalos empresariales
  («lapicera», «mochila», «paraguas») y los apodos («wsp», «celu», «birra»). Entiende
  **frases** («copa de vino», «camión de reparto»: saca los conectores y, si la frase
  entera no da nada, busca palabra por palabra, sin las sueltas de menos de 4 letras
  que no conoce: «año» traía un piano), **frases hechas** («año nuevo», «día de la
  madre»), **plurales** («tijeras») y **errores de tipeo** («telefno», «instagran»: si
  lo escrito no da nada, muestra los de la palabra conocida más parecida y lo dice).
  Mientras busca dice «Buscando…»; si no hay nada, sugiere una palabra más general, y
  si es una marca que no está (TikTok, Mercado Libre, Visa) dice que se suba como
  logo. Una búsqueda que tarda **no pisa** a la
  categoría que se eligió mientras tanto. Los llenos van primero: los de línea fina
  se pierden en una tampografía o un bordado chicos. «Ícono», en la barra, lo cambia
  por otro con el mismo alto. Nace de un tercio del lado corto del área, y no de menos
  de 28 px en pantalla salvo que el área sea más baja que eso (ahí, del 80 % de su
  alto). Los
  de marcas (WhatsApp, Instagram…) son de sus dueños: van sin cambiarles la forma,
  para indicar la cuenta. Se bajan del servicio de Iconify (con dos servidores de
  respaldo: si uno falla o lleva 2,5 s sin contestar, se le pide también al
  siguiente; mientras bajan dice «Cargando los íconos…»); lo que llega se usa **solo
  si es dibujo**: cada etiqueta tiene que estar en una lista corta (`path`, `g`,
  `circle`…), sin eventos, enlaces ni estilos. La ventana tiene alto fijo: el
  buscador no cambia de lugar con cada búsqueda.

**Dónde nacen**: un texto, una forma o un ícono nuevos nacen siempre **adentro del
área de impresión**: en la franja libre abajo o arriba de lo que ya está; si no hay
(un área ancha y baja, como la de una lapicera), **al costado, pegados** (el ícono
y, al lado, el número); y con el área ocupada, más chicos, en el lugar donde menos
pisan a lo que hay, nunca justo encima de otro. Lo que nace sobre una placa llena
del mismo tono va con el otro (un ícono negro sobre una placa negra no se veía). Una
**forma llena que nace sobre lo que ya está nace atrás**: casi siempre es una placa de
fondo, y arriba tapaba el texto o el logo («Traer adelante» la sube). Las manijas, la
× y el ⟳ del elemento elegido se dibujan encima de todos, así que al que quedó atrás
se lo agranda, gira o quita igual aunque otro le tape las esquinas; y un toque sin
arrastre sobre el ⟳ elige lo que tiene debajo (el segundo texto suele quedar justo ahí).
(Un logo subido
como archivo, con el área llena, sigue yendo abajo de los otros: se ve y se puede
tocar.)

**Capas y tintas**: con varios elementos encimados, «Traer adelante / Enviar atrás»
decide cuál va arriba, y **el PDF en curvas del taller los pinta en ese orden**
(igual que el PNG y el mockup). Si dos elementos se pisan (tinta sobre tinta, medido
en píxeles) y salen **con la misma tinta** —en láser, una placa y el texto encima—,
impresos son una sola mancha aunque en el boceto se distingan: se avisa **junto a
«Aplicar»** apenas pasa, arriba de los botones de «¿Cómo se imprimen?», y lo pide
tildar la revisión del paquete. En láser el aviso no dice «cambiale el color» (todo
sale del mismo tono): dice de separarlos o de anotar que va calado. El editor y el
paquete comparan **la tinta, no el nombre del color** (`claveTinta`): la misma tinta
directa o el mismo color. Un «Negro» y un «Un color #000000» son el mismo K 100; un
Pantone escrito «485 C» o «485c» es la misma tinta directa.

**Calar**: cuando lo de arriba es un texto, un ícono o una forma y lo de abajo una
forma, el aviso trae el botón **«Calarlo»** (y en el panel, junto a las capas, está
**«✂ Calar en la forma»** para cualquier elemento armado acá que pise una forma).
Le resta a la forma lo que tiene encima: queda **una sola figura, la forma con el
hueco**, y lo de arriba se saca. Es lo que el taller necesita cuando los dos van con
la misma tinta (en láser, siempre). Se resta **en vectores** (paper.js), respetando
la posición, el tamaño y el giro de cada uno, así el hueco va en curvas al PDF del
taller igual que al PNG y al mockup (medido: 0,4 % de píxeles de diferencia; con todo
rotado y dos calados seguidos, 98,8 % de coincidencia con lo que se veía antes). Se
puede calar varias veces sobre la misma forma. La forma calada no se estira ni se
edita (se mueve, se agranda parejo, se rota y se pinta); **Ctrl+Z deshace el calado**
y vuelven la forma y lo que se le había restado.

**A la vista**: el aviso de «se sale del área» (o «no entra») también va **junto a
«Aplicar»**, y al aplicar así pregunta antes. En un elemento chico (una línea, un
ícono), la × va por fuera para no tapar las manijas (arriba a la derecha; si ahí
está «Ocultar guías» o se sale de la foto, abajo). Al quitar algo, el «Deshacer»
aparece unos segundos **sobre la foto** (en el celular, abajo de la pantalla), además
del del paso 3; si lo quitado tenía un cambio a medio armar, vuelve con ese cambio, y
si se quitaron varias cosas sigue a la vista para la anterior. En «¿Cómo se
imprimen?» y en «Recorte manual», Esc cierra esa ventana, no el editor. Si algo no
entra o se sale del área y hay varios elementos, el aviso va **adentro de «¿Cómo se
imprimen?»** (antes eran dos preguntas seguidas); con un solo elemento se pregunta
como siempre. El menú del texto, cuando el texto es tan ancho como la foto, se abre
pegado al borde del editor tapando apenas la punta (antes quedaba cortado abajo). En
el celular «Ocultar guías» va arriba de la foto, no encima.

**Tocar afuera deselecciona**: un toque en la foto donde no hay ningún elemento (o en
el gris de alrededor) deja sin elegir. Se van la barra, las manijas y la medida, el
boceto se ve limpio, y con otro toque se elige el que sea. Los botones de la foto
(zoom, centrar, deshacer) no deseleccionan. Sin ninguno elegido el recuadro del paso 3
dice «Ninguno elegido», Supr y las flechas no hacen nada, «Aplicar» anda igual y un
archivo nuevo se agrega (no reemplaza a nadie). En el celular el navegador «imanta» el
toque al elemento que tenga a un dedo de distancia: para deseleccionar hay que tocar
un poco más lejos.

**Teclado**: los elementos de la foto toman el foco (al tocarlos o con Tab). Con las
**flechas** se mueven de a un píxel de pantalla (con Mayús, de a diez), **Supr** los
quita, **Ctrl+D** los duplica (también «Duplicar», en la barra del elemento y en el
panel) y **Ctrl+Z / Ctrl+Y** deshacen y rehacen (también ↶ ↷, abajo a la izquierda de
la foto). Deshacer guarda una «foto» del boceto cada vez que las cosas se quedan
quietas: dónde está cada elemento, su tamaño, giro, capa, color, opacidad y medida, lo
que dice o cómo es si se armó acá, los agregados y quitados, y el área. No guarda lo
que le pasa a la imagen de un logo subido (quitar fondo, recorte, IA): eso tiene su
propio «Deshacer» en el panel. Con el foco en un campo de texto, Ctrl+Z es del campo.
**Tab no se sale del editor** ni de la ventana que esté abierta encima (íconos, la
pregunta de impresión). En la barra del elemento, ← y → pasan de botón en botón. En el celular, con la hoja de
edición abierta, los botones de la barra no tapan lo que se edita.

En los colores (de la ficha y de «Un color»), **cambiar el HEX a mano suelta el
Pantone** que había: así al taller no le llega un Pantone que ya no corresponde.

La **barra de abajo**, siempre a la vista, muestra la técnica y tiene «Aplicar a
la ficha» y «Descargar PNG»; mientras no se pueda aplicar, dice qué falta («Falta
el logo (paso 3)»).

En la ficha, arriba de «Nombre del producto», **Traer de formas.shop** acepta el
link del producto (`https://formas.shop/app/product/detail/18953`), su código
(`18953`) o parte del nombre: mientras se escribe aparecen los primeros 5 que
coinciden, con su foto y los talles de un mismo color juntos (se eligen con el
mouse o con ↑ ↓ y Enter). Al elegirlo:

1. completa la ficha: **nombre**, **color** (con su muestra, si el nombre del
   color es conocido) y las **observaciones** (material y medidas; solo si
   estaban vacías o eran de un producto traído antes);
2. baja las fotos de la tienda y las del proveedor, lee de la descripción las
   **medidas** («Medidas cerrado: 14 × 9 cm», «Ø 8,4 × 30 cm», «Dimensiones:
   21 × 14 × 1,4 cm», en cm o mm) y las **áreas de impresión** («Frente: 60 × 15 mm»,
   o varias en un renglón como en los textiles: «Frente (10 × 10 cm), espalda
   (22 × 9,8 cm) y mangas (8 × 8 cm)»), y mide cada foto para elegir la que está
   **de frente**;
3. al tocar «Creá el boceto con tu logo», el boceteador abre ya en «Sé la medida
   del producto», con esa foto puesta, **la escala calibrada sola** y el producto
   marcado con el **recuadro azul punteado** y su medida. **Hay una sola forma de
   medir: ese recuadro** (no hay regla aparte). Para que no se confunda con el área
   de impresión, son bien distintos: la **medida del producto** es azul, punteada
   fina como una cota, con manijas cuadradas y la etiqueta «📏 Medida del producto ·
   8,79 × 27,53 cm» arriba; el **área de impresión** es lima, de línea continua con
   relleno, manijas redondas y la etiqueta «Área de impresión · Grabado láser · 3,49
   × 12,30 cm» abajo. En el panel, cada sección lleva su muestra del mismo color. Queda a la vista junto con el área de
   impresión, para ver enseguida si algo no cierra; al cargar el logo se oculta
   solo y queda solo el área («Ver la medida» lo vuelve a mostrar).
   **La medida del producto es una sola: el alto, el ancho o una línea libre** (se
   elige con «Alto | Ancho | Libre»). Ese lado da la escala y **el otro sale solo de la foto** («Ancho 9 cm ·
   sale solo de la foto»). Viene en alto, salvo que el producto sea claramente
   apaisado (una birome acostada), que viene en ancho: medir por el lado corto
   multiplica el error. Un número mal puesto se arregla escribiendo el bueno: el
   recuadro queda donde está y pasa a medir eso. Cambiar de lado no cambia la
   escala. **«Libre»** es una línea en cualquier sentido, también en diagonal: se llevan
   sus puntas a lo que se sepa cuánto mide (una tapa, una diagonal) y se anotan los cm.
   Sin anotar nada, dice cuánto mide esa parte. **Lo cargado antes** (medidas guardadas
   y plantillas) se abre con su misma escala: su línea se toma como alto, ancho o, si
   no es un lado del recuadro, como medida libre. Al entrar al campo, el número queda
   seleccionado y lo que se escribe lo reemplaza. Abajo, como referencia y en el mismo orden, **«Medida del proveedor:
   9 × 29 cm»** con «✓ coincide» o «⚠ difiere 6,9 %».
   **El recuadro se ajusta**: si el detector agarró mal los bordes (la birome de
   costado, la tapa, una sombra), se arrastran sus esquinas o lados hasta los
   bordes reales (agarrándolo de la línea punteada se mueve entero, sin cambiar
   de tamaño). Al arrastrar, **el lado que se mide
   conserva su medida** (cambia la escala) y el otro es lo que da la foto. Se guarda con
   la medida («Guardar medida y área para todos»).
   Con una **foto propia** (o si el producto no se encuentra solo) el recuadro sale
   sobre la silueta, o al medio: se lleva a los bordes del producto y se anota su
   alto o su ancho («Medir solo» vuelve a llevarlo a la silueta).
   La única foto
   sin recuadro es la de 360° del proveedor, donde la escala sale de su área.
4. en el paso 2, las áreas de la descripción del shop que no están entre las del
   proveedor (en una remera: pecho, espalda) son botones que las marcan **a medida
   real** sobre la foto. Las del proveedor se eligen tocando su foto; solo si una
   foto tiene varias (el dorso y el frente superior de un vaso), hay botones para
   elegir cuál. Arriba quedan las
   fotos del shop para cambiarla (✓ = de frente, se mide sola; ~ = con dudas; sin
   marca = sirve para mostrar, no para medir; borde punteado = del proveedor), y
   se puede subir una propia;

Los productos de **Zecat** traen además las áreas del proveedor: cada una con
**su propia foto de ese color**, el recuadro marcado sobre la foto y su medida
en cm. En esas fotos (marca ▣ en la galería) **la escala sale del recuadro del
área**, que mide lo que dice el proveedor. Así se ubican al milímetro aunque la
descripción no traiga las medidas del producto. El recuadro del producto igual
marca **de punta a punta**, con la medida que da esa escala, y si la descripción
trae las medidas se comparan (son dos fuentes independientes): en la Hydra Go
1,2 L la escala del proveedor da 29,09 cm y la descripción dice 29 (0,3 %). Si no
coinciden, se ve en «⚠ difiere»; si el recuadro del área no guarda la proporción
de sus cm, vale el lado que cierra con la descripción. En las fotos de 360° (el
área desplegada viene dibujada encima) no hay recuadro del producto.

Apenas se trae, la **vista principal de la hoja** muestra la foto del producto
(todavía sin logo) con los dos caminos de la barra lateral centrados: «✦ Creá el
boceto con tu logo» y «Subí la foto ya lista». Es solo en pantalla: no se imprime
ni sale en el PDF, y desaparece cuando se aplica el boceto o se sube la foto.

El boceteador **mide por el producto por defecto**. La medida exacta del logo sigue
estando, pero hay que elegirla a propósito con el link «¿Ya tenés la medida exacta
del logo? Usala» del paso 2 (y se vuelve con «Volver a medir por el producto»).

Mientras se trae el producto (bajan y se miden las fotos), «Creá el boceto con tu
logo» queda bloqueado: se habilita cuando terminó, para no abrir un boceto a medias.
Para cambiar de producto se vuelve a escribir en el mismo campo: el código o link
del producto traído se reemplaza con lo que se escribe y la lista vuelve a salir.

Si ya había un boceto, traer otro producto lo cambia: el boceteador abre con la
foto, la escala y el área del producto nuevo, y **los logos siguen puestos** con
su medida real, en el área nueva (si no entran, el paso 3 lo avisa). Si la hoja
tenía aplicado el boceto de otro producto (otro nombre u otro color), esa foto se
saca y el aviso lo dice: se abre el boceto y se aplica de nuevo.

### QR

**«＋ QR»** arma un código QR con el link (o el texto) que se le pegue. Es un logo
más: se mueve, se agranda y se achica desde las esquinas (siempre cuadrado), se rota,
se mide en cm, se pinta (Negro, Blanco, Grabado o Un color con HEX o Pantone), va a la
ficha y al paquete del taller **en curvas** y se sigue editando desde una plantilla.
Se edita con su botón «QR» de la barra, con un doble clic o con el recuadro de arriba
del paso 3.

- **El link** se pega en el menú y el QR se rehace mientras se escribe (Enter es
  «Listo»). Hasta 600 caracteres. El QR es el más chico en el que entra; los acentos y
  la ñ van en UTF-8. A «marca.com.ar/promo» le ofrece agregarle «https://» (sin eso
  hay celulares que no lo abren como link).
- **Cuántos cuadraditos tiene** sale del largo del link y de la corrección de errores
  (cuánto del QR puede faltar y se lee igual). «Cuadraditos: Normal» es la media (M);
  **«Menos»** es la baja (L): un QR más simple, con cuadraditos más grandes, que
  aguanta menos manchas, rayas o golpes. Lo que más lo simplifica es acortar el link:
  el menú dice cuánto falta («con 2 caracteres menos bajaría a 25 × 25»).
- **Lugar para un logo en el centro** («Centro: Lugar para un logo»): queda libre un
  cuadrado en el medio, de hasta el 30 % del lado, y el QR pasa a la corrección alta
  (H), así que lleva más cuadraditos (por eso ahí no se ofrece «Menos»). «＋ Logo…» y
  «＋ Ícono…» traen el archivo o el ícono ya encajado en ese lugar, y cualquier
  elemento que se lleve ahí queda como parte del QR: **lo acompaña** al moverlo,
  agrandarlo, girarlo, con las flechas o al escribirle la medida. Si cambia el link y
  el lugar se achica, lo del centro se vuelve a encajar. Con fondo impreso, el lugar
  es una ventana sin tinta. El 30 % no es a ojo: con dos lectores (jsQR y ZXing) y
  links de 12 a 120 caracteres, con la corrección alta se lee con el 35 % tapado por
  lo que sea; con la media ya falla con el 30 %, y con la baja, con el 20 %.
- **Si algo le tapa cuadraditos** (un elemento encima del QR fuera del lugar del
  centro, o lo del centro agrandado de más) lo avisa junto a «Aplicar», y el menú
  ofrece «Encajar de nuevo lo del centro».
- **Sin link no se aplica**. Al nacer se ve un QR de muestra (leído dice «QR de
  muestra: falta pegarle el link»); «Aplicar» y «Descargar PNG» lo frenan, lo eligen y
  abren su menú.
- **Sin fondo o con fondo**. «Sin fondo» son solo los cuadraditos, sobre el producto,
  del color que se elija. «Con fondo» es para un producto oscuro con tinta clara: se
  imprime el fondo, con el margen de 4 cuadraditos que pide la norma, y los cuadraditos
  quedan del color del producto. Así el celular ve lo de siempre, oscuro sobre claro
  (un QR claro sobre fondo oscuro hay lectores que no lo toman). Sobre una parte
  oscura del producto nace en blanco y con fondo. Al pasar de uno a otro el código
  queda del mismo tamaño y en su lugar (la caja crece o se achica por el margen) y la
  tinta acompaña si estaba en negro o en blanco. El menú avisa las combinaciones que
  dan un QR al revés.
- **El tamaño de los cuadraditos**, que es lo que decide si se lee, se ve en el menú y
  en «Este QR» («29 × 29 cuadraditos de 1,4 mm») y acompaña al agrandarlo. Por debajo
  de 0,4 mm avisa que puede no leerse (`QR_MM_MIN`: es un valor prudente, a ajustar
  con el taller por técnica). Sin fondo, recuerda dejarle libre el margen.
- **Para el taller**: un solo trazado, con los cuadraditos que se tocan unidos en
  contornos cerrados (sin bordes repetidos: un plotter no los corta dos veces), el link
  en el título del SVG para cotejarlo, y en el PDF en curvas a medida real. El LEEME
  del paquete le dice cuántos cuadraditos tiene, cuánto miden y **qué link tiene que
  abrir** al probarlo con el celular; si miden menos de 0,4 mm, la revisión antes de
  mandar lo avisa. Se puede **calar** en una placa como cualquier otro elemento.
- El codificador es **qrcode-generator** (licencia MIT), por CDN con dos de respaldo,
  y se baja recién al tocar «＋ QR». El dibujo (`qrTrazado`, `qrEnCurvas`) se arma acá
  y lo prueba `test_texto.mjs`, cuadradito por cuadradito.

### Nombres: uno distinto en cada unidad

Para los pedidos personalizados (20 termos con el logo de Soutex y cada uno con el
nombre de su dueño): **«＋ Nombres»** agrega un texto que en vez de decir siempre lo
mismo lleva **un nombre por unidad**. En el menú del texto, «Un nombre por unidad» /
«Igual en todas» pasa de uno a otro.

- **La lista se pega** tal cual viene: de Excel (dos columnas, nombre ⇥ apellido, van
  en un renglón), de un mail o de WhatsApp. Se sacan solos los números y viñetas del
  principio («1.», «2)», «•»), el encabezado de la planilla («Nombre y apellido»), los
  renglones vacíos, los espacios de más y los caracteres invisibles; los acentos sueltos
  se pegan a su letra. Los repetidos se avisan pero quedan (puede haber dos Juan). Hasta
  1000 nombres (`NOMBRES_MAX`).
- **Todos van con la misma letra** y alineados en el mismo punto (centrados, a la
  izquierda o a la derecha: la alineación del texto). El boceto muestra **el más largo**,
  que es el que tiene que entrar en el área: el tamaño se ajusta para que entren todos.
  Con ◀ ▶ se mira cualquier otro en el boceto (la línea de base y el punto de alineación
  no se mueven) y «El más largo» vuelve a él.
- **«Cómo se escriben»**: tal cual, MAYÚSCULAS o Nombre Propio («de la Fuente» y las
  demás partículas en minúscula). Lo que va a la ficha y al taller es lo que se ve.
- La nota del menú dice cuántos nombres hay contra la cantidad del pedido, qué se limpió,
  los repetidos, la altura de la letra y cuánto mide el más largo; si la tipografía no
  tiene alguna letra, qué nombres la llevan. En serigrafía y tampografía avisa que cada
  nombre necesita su shablón o cliché.
- Al aplicar, si la ficha no tiene cantidad queda la de la lista.
- **En la ficha A4** (la vista previa, el PDF que se imprime y el PDF editable) la hoja
  dice «20 nombres · ver lista» y la sigue **la lista numerada para que el cliente revise
  cómo está escrito cada nombre**: tipografía, altura de la letra, alineación, el ancho de
  cada uno, cuál se ve en el boceto, los repetidos y los que tienen letras que faltan. Va
  en dos columnas y en las hojas que hagan falta (`hojasDeNombres`, que estima el alto de
  cada renglón por el largo del nombre).
- **Después de la lista, los nombres en curvas listos para imprimir** (pedido de Rodrigo
  del 07/12/2026): hojas A4 **a medida real**, con los nombres **uno abajo del otro** en el
  orden de la lista, en negro, alineados como en el boceto y con 0,5 cm de aire
  (`PLANCHA_SEP_CM`). Cada nombre es su trazado, armado con la tipografía del boceto (lo
  mismo que el paquete del taller, `window.__nombresEnCurvas`): no hace falta tener la
  tipografía para imprimirla y en el PDF no queda como texto. Va en la vista previa, en
  «Imprimir / PDF» (hay que imprimir al 100 %, sin «ajustar a la página»: lo dice arriba de
  la hoja) y en el PDF editable (Corel), donde cada nombre es una curva. Arriba, chico, dice
  qué es, el PDV, el cliente y la tipografía; en rojo, los que no se pudieron pasar a curvas,
  los achicados (uno más ancho que el A4 se achica para que entre; a medida real va en la
  plancha del paquete) y si a alguno le faltan letras. Con una sola hoja de lista es la
  tercera hoja: la ficha, la lista y los nombres en curvas. Las curvas se arman una vez
  (`curvasDe`: se guardan mientras no cambien la lista, la letra, la alineación ni la
  medida); mientras tanto la hoja dice «Armando…» y la vista previa se redibuja sola.
  Imprimir, descargar el HTML y el PDF editable esperan a que estén (y reintentan si antes
  falló, por ejemplo sin conexión para bajar la tipografía). El reparto en hojas es
  `hojasDeCurvas` (con `CURVAS_HOJA`, el A4 y sus márgenes), probado en `test_nombres.mjs`.
- Al abrir el generador con una hoja de nombres guardada, la primera vez la ficha se
  dibuja sin las hojas de los nombres y se redibuja apenas termina de cargar
  (`scriptCargado`): antes saltaba «Cannot access 'claveNombre' before initialization» y el
  boceteador no cargaba.
- **En el paquete del taller**, la carpeta de esa aplicación lleva, en vez del arte único:
  - `Nombres - una pagina por unidad - medida real.pdf`: una página por unidad, en el
    orden de la lista, con el resto del arte (el logo, si van unidos) siempre igual y el
    nombre de esa unidad. Todas las páginas miden lo mismo (el arte con el lugar del
    nombre más largo), así se imprimen todas en la misma posición.
  - `Nombres - plancha de 48 cm - medida real.pdf`: los nombres solos, a medida real, en
    el orden de la lista y separados 0,5 cm, en hojas de hasta 48 × 100 cm (DTF, vinilo,
    transfer). Las medidas están en `PLANCHA_ANCHO_CM`, `PLANCHA_ALTO_CM` y
    `PLANCHA_SEP_CM`.
  - `Nombres en SVG/`: un SVG por nombre (`01 - Juan Perez.svg`), a medida real y con el
    mismo lienzo para todos, para plotter de corte o láser.
  - `Lista de nombres.csv` (se abre con Excel: separa con «;» y lleva BOM), con número,
    nombre, ancho, alto y notas.
- La plantilla guarda la lista (viaja con el deshacer y con Drive); las curvas de cada
  nombre se vuelven a armar con la tipografía al hacer el paquete, para no llenar el
  autoguardado.
- La lógica pura (limpiar la lista, mayúsculas, dónde cae cada nombre, la plancha, el
  trazado SVG → PDF, el CSV y las hojas de la lista) está entre los comentarios
  `nombres por unidad` y la prueba `test_nombres.mjs`.

### Área de impresión sugerida

Al abrir el boceteador con un producto del shop (o al tocar «📐 Medir solo»), el
área de impresión **ya viene aplicada**: al tamaño real y en una parte lisa del
producto, esquivando bandas, anillados, costuras, cierres o el bolígrafo de
costado, con 3 mm de aire. Si la descripción trae el área, va esa (la primera que
es del frente; las del dorso o los laterales quedan como botones para usar con la
foto de esa cara). Si no la trae, va un **área estimada**: la más grande que entra
limpia. El aviso del paso 2 dice cuál es y si quedó tocando algún borde. Se mueve y
se agranda como siempre.

En una prueba con 40 productos al azar del catálogo, 32 áreas quedaron bien
puestas, 4 aceptables y 4 mal (fotos de la espalda o con la caja abierta).

### El área depende de la técnica

El paso 1 arranca con la **técnica**, arriba de las fotos: se elige una sola vez,
ahí, porque define la foto y el área. La barra de abajo solo la muestra, con
«Cambiar», que lleva al paso 1; si falta, lo avisa y no deja aplicar. Una serigrafía rotativa envuelve todo el producto; una
tampografía entra en pocos cm. Al elegirla, **la foto y el área se acomodan
solas**, en este orden:

1. lo que alguien **guardó para esa técnica** en ese producto (con su foto);
2. el **área del proveedor que admite esa técnica**, en su foto: la principal o,
   para las rotativas (360°), la que envuelve el producto (Zecat también lista la
   rotativa en los laterales chicos);
3. el área de la descripción o la estimada, como antes.

Siempre **dentro del límite de la técnica**: el máximo que da el proveedor para
esa área (por ejemplo, DTF hasta 14 × 14 cm) y el de la tabla de producción, el
menor de los dos. Si el proveedor no lista la técnica elegida, el aviso lo dice y
nombra las que admite.

En los productos de Zecat la técnica arranca **propuesta** (la primera del área
principal); se cambia cuando haga falta. Los logos que ya estaban puestos siguen
al cambiar de foto, con su **medida real** y en el mismo lugar del área.

**Las que van para el producto**, marcadas con ✓ y arriba en el selector («Para
este producto»): las del **cotizador de Formas** para su tipo (la categoría madre
de STP: «Bolígrafos» → tampografía, láser y digital; «Remeras» → bordado y DTF
hasta 29 × 29 cm) y las de las áreas del proveedor. Las demás se pueden elegir
igual («Otras técnicas»), con un aviso de que no figuran para ese producto. Los
máximos del cotizador también cuentan como límite.

Las técnicas: DTP Full Color, DTF, **Serigrafía plana**, **Serigrafía rotativa
(360°)**, Tampografía, Grabado láser, **Láser rotativo (360°)**, **Impresión UV**,
**UV rotativa (360°)**, Bordado, **Hot stamping**, Vinilo y Sublimación (y «Otra…»).
Los 34 nombres de técnica de Zecat («Tampografia Boligrafos», «Transfer DTF
Gorras», «Laser CO2»…) caen en estas con `canonTecnica()`. Las plantillas viejas con
«Serigrafía» abren como «Serigrafía plana».

**El área se corrige sin perder la referencia.** Si quedó mal puesta, se
arrastra desde adentro (no cambia de tamaño). Si se agranda o se achica, cambia su
medida (la del producto no: la escala es la misma) y abajo queda la sugerida («del
proveedor», «de la descripción», «estimada» o «guardada») con «Volver a la
sugerida». Si pasa de lo que imprime la técnica, el área se marca en ámbar y lo
avisa. Donde el área y el recuadro del producto se tocan, se agarra el área. El área
**no tiene tamaño mínimo**: se achica todo lo que haga falta (un logo de 1 cm
en una valija), y con zoom, al detalle; si queda chica en pantalla, las manijas
salen por fuera de las esquinas y se sigue moviendo agarrándola del medio. Al
dibujarla, solo un clic sin arrastrar no marca nada.

**El área también se escribe**, como el producto: son dos campos, **ancho × alto**
(en cm o mm, según la unidad del paso 3), con el **🔗** en el medio. Escribir un
lado cambia el área desde su centro (el producto y la escala no se tocan); **anclada
(🔗)**, el otro lado acompaña y el área no se deforma, también al arrastrar sus
esquinas. **Suelta** (como arranca), cada lado va por su cuenta. Si no entra en la
foto, llega hasta el borde. Sin área todavía (una foto propia), con el ancho y el
alto anotados se marca una, centrada en el producto. Abajo queda el nombre del área
(«Área estimada», «Frente»…) y, si se cambió, la sugerida con «Volver a la sugerida».

**Avisos.** Si el logo es más grande que el área o que lo que imprime la técnica,
o se sale del área, el paso 3 lo avisa (con la medida de cada uno). Con una
rotativa, el área real (por ejemplo, «Área 360° (envuelve el producto): 26,1 ×
12,5 cm») queda escrita en las observaciones del logo de la ficha, para el taller.

**Límites por técnica.** «Límites por técnica» (paso 1) abre la tabla de hasta
cuánto imprime cada técnica, en cm: la carga producción, vacío es sin límite.
Se guarda con confirmación y sin clave, y vale para todos.

### Medidas y áreas guardadas

Si la medida o el área no quedaron bien, se ajustan y se toca **💾 Guardar medida y
área para todos** (paso 2). Pide confirmación («¿Estás seguro?… de acá en adelante
todos los que traigan este producto lo van a ver así») y no pide clave. Desde ahí,
cualquiera que traiga ese producto lo recibe así: la ficha dice quién lo ajustó y
cuándo, la foto queda marcada con 💾, y la medida y el área salen como las dejaron.
A medida que se usa, los productos van quedando perfectos.

Con una técnica elegida, **el área se guarda para esa técnica** (el botón lo dice:
«Guardar medida y área de Tampografía para todos») y se recuerda en qué foto va:
la próxima vez que alguien elija esa técnica, sale esa foto con esa área. Las
áreas de las otras técnicas no se tocan. **Volver a lo automático** (también con
confirmación) borra, con técnica, solo el área de esa técnica (la medida de la foto
queda); sin técnica, todo lo guardado de esa foto.

Se guarda por raíz del producto (vale para todos sus colores y talles; la medida y
el área, por foto; el área, también por técnica) en la función
`functions/api/medidas.js`, sobre un KV de Cloudflare, igual que la tabla de
límites por técnica. Como no hay clave, la función solo acepta guardados hechos
desde la misma app y lleva un historial de los últimos 30 cambios de cada producto
y de la tabla (quién, cuándo, qué foto y técnica), para ver quién cambió qué si
algo se guardó mal. Prueba: `node test_medidas.mjs`.

**Puesta en marcha (una sola vez, ya hecha):** Cloudflare → Storage & Databases →
KV → *Create namespace* (por ejemplo `formas-medidas`). Después Workers & Pages →
formas-bocetos-con-logo → Settings → Bindings → *Add* → KV namespace, con
**Variable name `MEDIDAS`** y ese namespace, en *Production* **y** en *Preview*, y
redesplegar. Sin eso todo anda igual, pero el botón de guardar avisa que falta.

### De dónde salen los datos: el catálogo de la API de STP

La búsqueda usa **`catalogo-shop.json`**, armado desde la API de catálogo de STP
(`/api/product/67/`, la que hizo Datacrush): los productos activos de formas.shop
con sus fotos (de la tienda y del proveedor), las medidas y las áreas de impresión
ya leídas. No lleva precios, stock ni costos. Se regenera con los tokens de
lectura (nunca van a la web ni al repo):

```
STP_API_TOKEN=… ZECAT_TOKEN=… node herramientas/catalogo-shop.mjs
```

Con `ZECAT_TOKEN` (el de la API de Zecat, `api.zecat.com/v1/generic_product`), los
productos de Zecat (SKU `ZEC_` + el SKU de la variante en Zecat) suman sus áreas:
nombre, medida en cm, foto de ese color, recuadro en la foto (Zecat los da sobre una
grilla de 400 × 400), técnicas con su máximo y si es la principal. Las 1.791
variantes de Zecat del shop las tienen (6.522 áreas). Las 280 cuyo recuadro no
guarda la proporción de sus cm quedan marcadas como «escala dudosa» y el boceteador
lo avisa. Sin `ZECAT_TOKEN` se conservan las áreas del catálogo anterior.

Las técnicas por tipo de producto se leen del **cotizador de Formas**
(`cotizadorformasshop.pages.dev`, su tabla de subfamilias y métodos): cada
producto se cruza por su categoría madre de STP (`base_category`), que coincide
con la subfamilia del cotizador en el 99,7 % (los nombres que difieren apenas, como
«Necesers» y «Neceser», se igualan). Si el cotizador no responde, se conservan las
del catálogo anterior.

Tarda medio minuto, y con Zecat unos minutos más (un pedido por producto). Conviene correrlo cada tanto (el shop suma productos todos
los días) y subir el `catalogo-shop.json` nuevo. Un producto más nuevo que el
catálogo igual se trae por su link o su código: en ese caso se lee su página
pública (`leerFichaShop()`). Las medidas y las áreas se leen con la misma
función, `leerDescripcion()`, en los dos caminos y en el armado del catálogo.

La API no busca por número de producto ni por nombre (solo por `sku` o `root`) y
todavía no trae las áreas de impresión como campo (`print_areas` quedó pendiente
en Datacrush): por eso se leen de la descripción. Cuando la API las traiga, el
lugar a tocar es `herramientas/catalogo-shop.mjs`.

Las fotos pasan por la función `functions/api/shop.js` (`/api/shop?img=`, y
`/api/shop?id=` para la página pública), porque el shop y los proveedores no
dejan que otra web las lea. Solo reenvía los bytes (casi nada de CPU) y solo
responde fichas por número y fotos del shop y de los dominios de los proveedores
que trae la API (Zecat, X-Trade, Promoproductos, Nuevas Formas…): no es un proxy
abierto. Si aparece un proveedor nuevo con fotos en otro dominio, se suma a
`HOSTS_FOTOS`. No necesita variables.

Pruebas: `node test_shop.mjs`, `node test_medir_producto.mjs`, `node test_medidas.mjs`,
`node test_tecnicas.mjs`, `node test_nombres.mjs` y `node test_hub.mjs`.

## PDF editable para CorelDRAW

El botón **"PDF editable (Corel)"** genera un PDF clásico donde cada texto,
recuadro e imagen es una pieza suelta y movible.

Ese PDF lleva **las tipografías de marca incrustadas adentro** (Poppins Regular,
SemiBold y Bold, y Montserrat ExtraBold, subseteadas al set latino). Es
importante que siga siendo así: si el PDF sólo *nombra* las fuentes en vez de
incluirlas, Corel las sustituye por otras, cambian los anchos de cada letra y
los textos se corren y se desbordan de los recuadros.

Dos detalles a no romper si se toca `corelSheet()`:

- Cada cara se registra con **su propio nombre PostScript** y estilo `normal`.
  Si se las registrara como estilos de una misma familia, jsPDF les pone el
  mismo `/BaseFont` a todas y Corel termina aplicando una sola cara a todo.
- Todo texto de largo variable (cliente, producto, técnica, posición…) va con
  `maxW` y pasa por `fit()`, que achica el cuerpo hasta que entra. Sin eso, un
  nombre de cliente largo se monta sobre la columna de al lado.

## Marca de producción en el pie

Cada hoja lleva, al lado de «Formas Publicitarias», una letra chica en un
círculo de color que le dice a producción con qué dato se armó el boceto (en la
impresión, en el PDF editable y en el `Boceto aprobado.pdf` del paquete):

| Marca | Opción del boceteador | Qué significa |
|---|---|---|
| **L** en círculo rojo | «Tengo la medida exacta del logo» | la medida la anotó el ejecutivo |
| **P** en círculo verde | «Sé la medida del producto» | la medida se calculó con el recuadro del producto sobre la foto: conviene verificarla |

Sin marca: la foto se subió ya lista, sin pasar por el boceteador. Si después
de aplicar el boceto se cambia la foto a mano, la marca se borra de esa hoja.

## Paquete para el taller (.zip)

El botón **"📦 Paquete para el taller (.zip)"** arma lo que se le manda al
proveedor (por mail o WhatsApp) para que imprima sin preguntar nada:

- `Boceto aprobado.pdf`: el mismo boceto que vio el cliente.
- Una carpeta por aplicación (`Hoja N - posición - técnica - medida`) con:
  - **`Arte en curvas - medida real.pdf`**: PDF vectorial del tamaño exacto del
    arte, con los logos ubicados como en el boceto (si van varios juntos, la
    combinación lista para la película o el shablón, con rotaciones incluidas y
    **en el orden de las capas** del boceto: lo de arriba se pinta último).
  - el **arte a medida real en PNG 300 dpi** (lleva los dpi adentro, así abre al
    tamaño justo en Corel/Illustrator/Photoshop);
  - el mockup y los **archivos originales del cliente** tal cual se subieron,
    más los que se adjuntan con «📎 Adjuntar original del cliente» (EPS, CDR…).
- `LEEME - Ficha tecnica.pdf`: medida, técnica, colores/Pantone, cantidad y
  qué archivo usar para producir cada aplicación.
- Con **un nombre distinto en cada unidad**, la carpeta lleva el PDF con una página por
  unidad, la plancha, un SVG por nombre y la lista en CSV (ver «Nombres: uno distinto en
  cada unidad»). La revisión avisa si la cantidad no coincide con la lista y si la
  técnica necesita un shablón por nombre.

### Cómo se arma el arte en curvas

- **Original en curvas (PDF, AI con compatibilidad PDF, SVG):** se usan las
  curvas del cliente, sin redibujar. Se recorta el pedazo que se ve en el boceto
  y se escala a la medida. Los colores del archivo (incluidos los Pantone que
  traiga como color directo) quedan como estaban.
- **Logo a un color en el boceto** (negro, grabado, blanco o un color elegido):
  las mismas curvas se repintan a esa tinta. Si el color tiene Pantone, va como
  tinta directa con ese nombre ("PANTONE 485 C"); el negro va como K 100.
- **Logo que es una imagen** (o retocado con IA, o con un color borrado en el
  boceteador): se **vectoriza automáticamente** en el navegador (imagetracerjs).
  Sirve para logos planos; por eso la ventana muestra una vista previa y pide
  confirmar que se revisó.
- En DTF, sublimación e impresión digital manda el PNG: el PDF en curvas solo
  se suma si hay curvas reales del cliente.

Para saber qué pedazo del PDF original corresponde a la imagen del logo, el
paquete repite el cálculo de `regionLogoPdf()` (lo mismo que se hizo al
cargarlo). Si se cambia cómo se rasterizan los PDF, ese cálculo cambia para los
dos. Si algo no coincide, ese logo se vectoriza y se avisa.

### Revisión antes de mandar

Se chequea **según la técnica** (serigrafía y tampografía piden Pantone y curvas,
DTF y digital piden fondo transparente y resolución, láser pide un solo color,
etc.).

- **Lo que falta** (técnica, posición, medida) se marca en rojo, pero **no
  frena**: si el vendedor tilda «Mandarlo igual», el zip sale como
  `INCOMPLETO - …`, las carpetas dicen `SIN POSICION` / `SIN MEDIDA`, y el LEEME
  abre con un recuadro rojo "no producir sin confirmar". Sin medida, el arte va a
  un tamaño de referencia para escalar.
- **Lo dudoso** (logo que es una foto metida en un PDF, textos sin convertir a
  curvas, degradés en técnicas de tinta plana, baja resolución, vectorizado
  automático, **dos elementos que se pisan con la misma tinta**…) hay que tildarlo
  como revisado y queda escrito en el LEEME.

### Detalles para no romper

- Los originales y el arte **no van al autoguardado** (localStorage tiene ~5 MB):
  van a IndexedDB (`formas-archivos`) y la hoja sólo guarda el id. Las
  plantillas de Drive sí los llevan adentro, para abrirse en otra computadora.
- El arte de producción no es el mockup: sin la opacidad del boceto, el tinte
  grabado sale como silueta negra limpia y el "negro" de pantalla sale #000.
- Los PDF se rasterizan con fondo transparente: pdf.js pinta la hoja de blanco
  por defecto y el logo quedaba con un recuadro blanco.
- JSZip, pdf-lib, imagetracerjs y svg2pdf.js se cargan recién al usarlos (con un
  CDN de respaldo; cada uno tiene 15 s: si uno no contesta, se prueba el otro). Los
  nombres dentro del zip van sin tildes porque los descompresores viejos de Windows
  los rompen.
- **Un SVG se sanea antes de entrar al documento** (`sanearSvg`): para pasarlo a
  PDF hay que importarlo a la página, y un `<script>` adentro del archivo del cliente
  (también disfrazado con otro espacio de nombres) se ejecutaba en la app, que guarda
  el acceso a Drive y la clave de IA. Solo quedan los elementos de dibujo de SVG, sin
  manejadores de eventos ni referencias hacia afuera (enlaces, `url(http…)`,
  `@import`; las de adentro, `url(#degradé)` con o sin comillas, quedan). Un enlace
  `<a>` que envuelve dibujo se cambia por un grupo **con sus atributos** (`transform`,
  `fill`, `class`). Si hubo que sacar algo que sí dibujaba (HTML incrustado con
  `foreignObject`), ese logo **se vectoriza desde lo que se ve y se avisa**, en vez de
  decir «curvas originales» con un dibujo distinto. No sacar ese paso.

## Ramas y entornos de prueba

Cloudflare Pages publica **cada rama en su propia URL** (preview deployments),
con la misma función de IA. Las variables de Cloudflare van por separado para
*Production* y *Preview*: cargadas en las dos, la IA funciona igual en todas:

| Rama | Para qué | URL |
|---|---|---|
| `main` | **Producción.** Solo recibe merges desde `dev` ya validados | https://formas-bocetos-con-logo.pages.dev |
| `dev` | Preproducción: acá se junta y se prueba lo que va a salir | https://dev.formas-bocetos-con-logo.pages.dev |
| `jp-code` | Arenero de Juan Pedro: pruebas jugadas, sin compromiso | https://jp-code.formas-bocetos-con-logo.pages.dev |

El flujo: se trabaja en `jp-code` (o en ramas propias), lo que sobrevive se
mergea a `dev`, se valida en la URL de `dev`, y recién entonces `dev` se
mergea a `main`. **Nada sube solo de una rama a la otra.** Cada push a una
rama actualiza su URL en segundos (cualquier rama nueva también tiene la suya,
`<rama>.formas-bocetos-con-logo.pages.dev`), y si se usan pull requests
Cloudflare comenta en el PR la URL para revisarlo antes de mergear.

## Adentro del Formas Hub

El Hub (hub.formas.ar) abre `generador-bocetos.html` en un iframe para hacer o repetir
el boceto de un pedido: con `#hub`, el generador entero; con `#hub-hoja`, solo la
ficha, mientras el Hub cambia el PDV, la cantidad y las observaciones. Se hablan por
`postMessage` (bloque «Dentro del Formas Hub» del archivo): `hub-cargar` abre un boceto
guardado o lo lee de su PDF y pone los datos del pedido, `hub-campos` cambia campos y
`hub-guardar` devuelve el PDF y los datos para volver a abrirlo. Solo se escucha a
hub.formas.ar (y a localhost, para probar). Ahí adentro no se ven las plantillas ni los
botones de imprimir, y no se guarda borrador en el navegador.

Un boceto nuevo se carga solo: `hub-producto` trae el producto por su SKU exacto del
catálogo (nunca uno parecido; si no está, van el nombre y la foto del pedido, y se ofrecen
los del mismo modelo) y `hub-logo` pone el logo del cliente en la ficha y en el editor. Lo
que la persona escribió no se pisa. El editor ocupa todo el cuadro (`hub-editor` avisa cuando
se abre, para que el Hub lo agrande). Todo esto es solo adentro del Hub: el generador suelto
no cambia. Lo que no esté en `catalogo-shop.json` por ser más nuevo cae en «no está».
Las fotos salen de la página del producto en el shop en ese momento (el shop borra las viejas y las
del catálogo dejan de existir); si no contesta, van las del catálogo.

Al modificar o repetir un boceto, `hub-fotos` trae las fotos de su producto a la galería del
editor, con la que tiene ya marcada: solo se ofrecen, no cambia ni la foto, ni el logo, ni
los textos. Al tocar otra, el logo sigue con su medida; al volver a la primera, todo queda
donde estaba. Si la foto no es del shop, se suma adelante. Uno leído de un PDF no trae la foto
suelta: el editor arranca con la que mejor se mide y el logo de la ficha, y si no se aplica no
se guarda. El boceto guarda de qué foto salió (`boceto.fotoShop`).

**Leer un boceto viejo.** `leerFichaPdf` rearma la ficha desde el PDF (editable o impreso
desde acá): los textos por el lugar de los títulos, la foto y el logo de las imágenes del
archivo, los colores y las barras de la hoja dibujada. No abre, y dice por qué, los que
tienen el texto en curvas (Corel, Illustrator), los de otro diseño, los que llevan una
lista de nombres y los que tienen más de una medida en la misma hoja. Prueba:
`node test_hub.mjs`.

## App publicada

**https://formas-bocetos-con-logo.pages.dev/** (Cloudflare Pages, conectado a
este repo). `index.html` redirige al generador. Cada push a `main` se publica
solo, sin build. Netlify no publica más: en la dirección vieja
(`formas-bocetos-con-logo.netlify.app`) muestra `mudanza.html`, que redirige acá y, si el
navegador tenía plantillas 💾 o un boceto en curso guardados allá, ofrece un botón para
traerlos (el navegador guarda esos datos por dirección). La otra mitad está en
`generador-bocetos.html`, «Mudanza desde Netlify». Las dos se pueden borrar cuando ya
nadie entre por la dirección vieja.

## Mejorar la foto con IA (OpenAI)

En el generador, debajo de "Foto del producto", hay dos botones que mandan la
foto a la IA de OpenAI y devuelven una versión mejorada para comparar
antes/después y decidir si se usa:

- **✨ Fondo blanco** — recorta el producto y lo presenta estilo e-commerce:
  fondo blanco puro, centrado, sombra de contacto suave.
- **✨ En situación** — muestra el producto en una escena de uso real (oficina,
  evento, cafetería…), nítido en primer plano con el fondo desenfocado.
- **✨ Más resolución** — agranda una foto chica manteniendo el producto, el
  encuadre, los colores y la luz exactamente iguales (conserva la proporción de
  la foto original). Si la foto cargada tiene menos de 1000 px de lado, la ficha
  lo avisa debajo de los botones; en el boceteador aparece un diálogo con tres
  salidas: cambiar la foto, mantenerla o mejorarla con IA (con «Volver a la
  original» después).

El "estilo Formas" (reglas de marca: no tocar el producto ni su logo, look
luminoso y profesional, sin texto agregado) vive en el servidor, en
`functions/api/ia-imagen.js`, junto con el prompt de cada modo. Para
ajustar el estilo se edita ese archivo, no el HTML.

**Cómo funciona por dentro:** el navegador nunca ve la API key. Le pega a la
función (`/api/ia-imagen`) con una clave compartida (header `x-formas-clave`,
se pide una sola vez y queda en el navegador); la función le pide la imagen a
OpenAI y contesta cuando está. El camino de respaldo encola el trabajo en la
Responses API en modo *background* y el navegador consulta el estado cada 4
segundos. La foto y la imagen generada pasan por la función sin convertirse a
texto: el plan gratis de Cloudflare corta a los 10 ms de CPU por llamada (ver
el comentario `ponytail:` en el archivo). Prueba: `node test_ia_imagen.mjs`.

**Puesta en marcha** (Cloudflare → Workers & Pages → formas-bocetos-con-logo →
Settings → Variables and Secrets, en *Production* y en *Preview*):

| Variable | Qué es |
|---|---|
| `OPENAI_API_KEY` | Obligatoria. Key de https://platform.openai.com |
| `FORMAS_IA_CLAVE` | Obligatoria. Clave compartida que la app le pide al usuario |
| `OPENAI_IMAGE_QUALITY` | Opcional. `low` / `medium` / `high` / `xhigh` / `max` (default `medium`) |

**Qué modelos se usan** está en un solo lugar, `functions/_modelos.js`: siempre el
último y más potente de OpenAI (hoy `gpt-image-2.6-sunburst`). La función le pide a
OpenAI la lista de modelos vigentes, así que una versión nueva de la misma familia
entra sola; si no acepta el pedido, sigue con la anterior. Si un modelo se da de
baja, se prueba el siguiente de la lista sin que nadie lo note. Por falta de saldo,
límite, clave o contenido no se prueba otro: gastaría de más.

`GET /api/ia-modelos` dice qué modelos se están usando y si siguen vigentes. Lo mira
una vez por día Salud del Hub, que avisa antes de una baja y cuando cambia el modelo.

Después de setearlas hay que redesplegar el sitio (Deployments → el último →
Retry deployment). Costo orientativo: unos centavos de dólar por imagen en
calidad media. Para probar en local: `npx wrangler pages dev .` (levanta la app
con la función incluida; las variables van en un archivo `.dev.vars`).

La imagen generada es **orientativa**: la IA puede alterar detalles del
producto o del logo, por eso el comparador obliga a revisar antes de aceptar.
La ficha técnica y el PDF de Corel siguen usando la foto que elijas vos.

Alrededor de la mejora hay tres comodidades más:

- **⬇ Descargar** en el comparador baja la imagen generada sola (PNG con el
  nombre del boceto), lista para mandarle al cliente por WhatsApp o mail.
- **⬇ Descargar esta foto**, debajo del recuadro de la foto, baja en cualquier
  momento la imagen que esté en uso (también sirve para el boceto compuesto).
- Al aceptar una mejora aparece el selector **Foto IA / Foto anterior** para
  intercambiar entre las dos versiones y ver cómo queda cada una en la ficha.
  El par se recuerda por hoja mientras trabajás (no viaja en las plantillas,
  para no duplicar su peso), y se descarta al subir una foto nueva o rehacer
  el boceto.

### Modificar logo con IA

En la barra del logo del boceteador (**IA**, para el logo seleccionado) y debajo
de "Logo del cliente" en la ficha (para el logo de la hoja) está **✨ Modificar
logo con IA**:
se abre un modal con el logo, se escribe qué cambiarle («sacale el slogan»,
«pasalo a un solo color», «redibujalo prolijo»…) y la IA devuelve una versión
para comparar con la actual. «↻ Seguir editando este» encadena otro pedido sobre
el resultado; «Usar este logo» lo reemplaza manteniendo posición, ancho y color
de impresión, y en el boceteador queda «Volver al original» (en «Cambios en este
logo»). El logo viaja en
PNG (con su transparencia) y vuelve sin fondo; las reglas de cómo se edita un
logo (cambiar solo lo pedido, gráfico plano para imprimir) están en
`ESTILO_LOGO`, en la misma función.

«Quitale el fondo» y «Pasalo a un solo color» (negro o blanco), escritos así y sin
nada más, se resuelven en el navegador: sale exacto, al instante y sin gastar. Con
«Probar de nuevo», el mismo pedido va a la IA.

### Si la IA no anda

Debajo del botón sale un mensaje claro. El motivo técnico queda en la consola del
navegador, en los registros de la función en Cloudflare y (tipo de falla y modelo,
sin datos del pedido) en Salud del Hub. Los más comunes:

| Mensaje | Qué hacer |
|---|---|
| «La IA no está configurada: faltan OPENAI_API_KEY y/o FORMAS_IA_CLAVE…» | Cargar las variables en Cloudflare (en *Production* **y** en *Preview*) y redesplegar |
| «Clave incorrecta» | La clave que se tipeó no coincide con `FORMAS_IA_CLAVE`: tocar el botón de nuevo y escribirla bien |
| «La IA se quedó sin saldo…» | Revisar Billing en platform.openai.com |
| «La IA no está disponible en este momento…» | La `OPENAI_API_KEY` se revocó, falta verificar la organización en platform.openai.com o ningún modelo de la lista responde: ver el motivo en Salud del Hub |
| «La IA está recibiendo muchos pedidos juntos…» | Esperar un minuto |
| «La IA no aceptó este pedido por sus reglas de contenido…» | Cambiar el texto o la imagen |
| «Esta dirección no tiene la función de IA» | Se está usando otra dirección (la vieja de Netlify o el archivo local): entrar por formas-bocetos-con-logo.pages.dev |
| «El servidor de la IA falló (error 5xx)» | Error de Cloudflare: si se repite, revisar los logs de la función en Cloudflare |

## Plantillas en Google Drive

**Ya está configurado.** Cada usuario entra a la app publicada, toca
**☁ Conectar Google Drive**, autoriza con su cuenta de `formas.ar` y sus
plantillas quedan en una carpeta "Plantillas Boceteador Formas" de su propio
Drive: sin límite de cantidad y a prueba de limpiezas de caché. En la lista,
☁ son las de Drive y 💾 las de este navegador.

La app pide únicamente el permiso `drive.file`, que da acceso solo a los
archivos que ella misma crea — no puede ver el resto del Drive del usuario.

Si alguna vez hay que rehacer la credencial (cambio de dominio, otro proyecto
de Google Cloud), el procedimiento original quedó documentado abajo.

<details>
<summary>Configuración de la credencial (ya hecha — referencia)</summary>

Requiere dos cosas, que se configuran una única vez para toda la empresa:

### 1. Publicar la app en una URL web

Google no permite la conexión con Drive desde un archivo abierto con doble clic
(`file://`); la app tiene que servirse desde una URL. Opciones:

- **GitHub Pages** (recomendado): en este repo → Settings → Pages →
  "Deploy from a branch" → rama `main`, carpeta `/ (root)` → Save.
  La app queda en `https://<usuario>.github.io/boceteador-de-logos/generador-bocetos.html`.
  *Nota: si el repo es privado, GitHub Pages requiere plan pago — la
  alternativa es hacerlo público o usar la opción siguiente.*
- **Netlify Drop** (gratis, arrastrar y soltar): entrá a
  [app.netlify.com/drop](https://app.netlify.com/drop) y arrastrá la carpeta
  con el HTML. Te da una URL `https://<nombre>.netlify.app`.

### 2. Crear el Client ID de Google (10 minutos)

1. Entrá a [console.cloud.google.com](https://console.cloud.google.com) con la
   cuenta de Google de la empresa y creá un **proyecto nuevo** (ej. "Boceteador Formas").
2. **APIs y servicios → Biblioteca** → buscá **Google Drive API** → **Habilitar**.
3. **APIs y servicios → Pantalla de consentimiento OAuth** → tipo **Interno**
   (si usan Google Workspace; si no, "Externo" y agregá los mails del equipo
   como usuarios de prueba) → nombre de la app: "Boceteador Formas" → Guardar.
4. **APIs y servicios → Credenciales → Crear credenciales → ID de cliente de OAuth**
   → tipo **Aplicación web** → en **Orígenes de JavaScript autorizados** agregá
   exactamente: `https://formas-bocetos-con-logo.pages.dev` → Crear.
5. Copiá el **ID de cliente** (termina en `.apps.googleusercontent.com`).
6. Pegalo en `generador-bocetos.html`, en la constante `GD_DEFAULT_CLIENT_ID`
   (buscala en el archivo), y subí el cambio. Así todo el equipo lo tiene ya
   configurado. (Alternativa rápida sin editar el archivo: cada usuario lo pega
   una vez cuando la app se lo pide al tocar "Conectar Google Drive".)

Después de eso, cada usuario toca **☁ Conectar Google Drive** en el panel de
plantillas, autoriza con su cuenta, y listo.

El Client ID vigente está en la constante `GD_DEFAULT_CLIENT_ID` de
`generador-bocetos.html`. Es público por diseño (va en el código del navegador,
como en cualquier web): lo que autoriza el acceso es la lista de orígenes de la
credencial en Google Cloud. Cada usuario también puede pegar otro con el botón
**⚙ Cambiar ID de Drive**.

</details>

## Estado

- [x] Diseño (DESIGN.md) con el design system oficial de Formas
- [x] Boceteador: área de impresión + logo con medidas reales (regla o medida exacta)
- [x] Generador integrado (boceteador como modal, ficha A4 autocompletada)
- [x] Ejecutivos en desplegable, multi-color de impresión (HEX/Pantone), barras de medida arrastrables, Nuevo boceto / Limpiar
- [x] Textos en curvas con tipografía a elección (y la del cliente), y capas
- [x] Formas (rectángulo, círculo, estrella, escudo…) con relleno o contorno en mm, e íconos
- [x] Calar una forma con lo que tiene encima, deshacer / rehacer, duplicar y teclado
- [x] QR en curvas con el link que se le pegue (sin fondo o con el fondo impreso) y tocar afuera para deseleccionar
- [x] QR con lugar para un logo en el centro (que lo acompaña) y con menos cuadraditos
- [x] Nombres: uno distinto en cada unidad, con la lista en la ficha y un PDF por unidad, plancha, SVG y CSV para el taller
- [ ] Texto en arco
- [ ] Fase 2 — Links compartibles y aprobación del cliente
- [ ] Fase 3 — Cotización conectada (ver `cotizador-formas.html`)
- [ ] Fase 4 — Archivos de producción, cuentas, catálogo por API
