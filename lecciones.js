// Lecciones escritas, por unidad. **negrita**, guiones para listas y línea en blanco entre párrafos.
const LEC={
'1-1':`Una IA generativa **predice**: lee lo que escribiste y va eligiendo la continuación más probable, de a pedacitos llamados **tokens** (partes de palabras). No busca en una enciclopedia ni sabe si algo es verdad.

De ahí salen tres cosas que tenés que recordar siempre:

- **Contexto:** es todo lo que la IA tiene a la vista en esa charla. Tiene un límite; si la charla es larguísima, empieza a perder detalles del principio.
- **Alucinación:** cuando no sabe, puede inventar con el mismo tono seguro. Pasa mucho con números, citas, enlaces y leyes.
- **Fecha de corte:** lo que aprendió llega hasta cierto momento. Para lo actual tiene que buscar en internet.

**Probalo:** preguntale por tu barrio, por un libro inventado y por una noticia de hoy. Anotá en cuál inventó, en cuál avisó y en cuál buscó.`,
'1-2':`Un buen pedido no es largo: es **completo**. Tiene cinco partes:

- **Objetivo:** qué querés obtener.
- **Contexto:** para quién es, qué ya tenés, qué intentaste.
- **Restricciones:** largo, tono, qué evitar.
- **Ejemplo:** una muestra de lo que te gusta.
- **Formato:** lista, tabla, mensaje, archivo.

Mal: «Haceme un texto para vender zapatillas». Bien: «Escribí un mensaje de WhatsApp de 60 palabras para alguien que preguntó el precio de unas zapatillas y no contestó más. Tono amable, sin presionar, con una sola pregunta al final».

Después viene lo importante: **iterar**. En vez de «no me gusta», decí qué cambiar: «el segundo párrafo suena a publicidad, sacalo».

**Probalo:** pedí lo mismo tres veces, sumando una parte cada vez, y compará.`,
'1-3':`**Multimodal** significa que la IA no solo lee texto: también puede mirar imágenes, PDF, planillas y, según la herramienta, escuchar audio o ver video.

Sirve para leer un contrato largo, sacar datos de una foto, comparar cotizaciones o entender un gráfico. Tres reglas:

- Decile **qué mirar**: «de esta foto, solo los precios».
- Pedile que diga **de qué página o celda** sacó cada dato.
- En fotos borrosas, tablas complicadas y letra a mano se equivoca. Controlá los números contra el original.

**Probalo:** subí un ticket de compra, pedile una tabla y sumá vos el total.`,
'1-4':`Investigar con IA no es preguntar y copiar. Es un proceso:

- **Preguntas chicas.** «¿Se vende bien?» no sirve. «¿Cuántos vendedores hay, a qué precio y con cuántas ventas visibles?» sí.
- **Fuentes a la vista.** Activá la búsqueda en internet y pedí el enlace de cada dato.
- **Abrí el enlace.** A veces la página no dice lo que la IA asegura.
- **Dos fuentes independientes** para lo importante.
- **Separá** hecho, opinión y suposición.

La **investigación profunda** que traen varias IA lee muchas páginas y arma un informe. Ahorra horas, pero hay que revisarlo igual.

**Probalo:** pedí un informe de un producto, elegí cinco datos y verificá cada uno. Anotá cuántos estaban bien.`,
'1-5':`Un **asistente personalizado** es una IA a la que ya le explicaste quién sos, qué hace y con qué información trabaja, para no repetirlo cada vez. En Claude se arma con Projects y skills; en ChatGPT se llaman GPTs y en Gemini, Gems.

Tiene tres piezas: **instrucciones** (qué hace y qué no), **conocimiento** (tus archivos) y **pruebas** (preguntas para ver si cumple).

La parte que todos se saltean es la tercera. Escribí diez preguntas: siete normales, dos raras y una que **no** debería contestar. Si falla, corregí la instrucción y repetí las diez.

**Probalo:** armá uno que te tome examen de este módulo.`,
'1-6':`No hay una IA mejor para todo, y el orden cambia cada pocos meses. Por eso conviene saber **comparar** en vez de memorizar un ranking.

Hacé siempre la misma prueba: tres tareas tuyas, el mismo pedido en cada IA y una planilla con cuatro notas: exactitud, claridad, velocidad y costo.

Fijate también en lo que rodea al modelo: si busca en internet, si lee tus archivos, a qué aplicaciones se conecta y qué hace con tus datos.

**Probalo:** compará tres IA con una tarea de cálculo, una de escritura y una de búsqueda. Escribí para qué usarías cada una.`,
'1-7':`Para generar una imagen, describila como a un fotógrafo: **sujeto, acción, lugar, luz, encuadre y estilo**. Para un video agregá el **movimiento** de la cámara y del sujeto.

Limitaciones comunes: textos mal escritos, manos raras, objetos que cambian entre tomas y productos que no son iguales al real. Si vendés algo, la imagen tiene que mostrar el producto **como es**.

Esto se estudia a fondo en el módulo 17.

**Probalo:** generá la misma escena cuatro veces cambiando solo la luz.`,
'1-8':`La IA puede ordenar una decisión, pero no tomarla por vos. Usala así:

- **Hipótesis:** «creo que esto se vende porque…». Pedile que busque razones **en contra**.
- **Escenarios:** pesimista, normal y optimista, con números tuyos.
- **Riesgos:** qué puede salir mal, qué tan probable es y cómo te enterás a tiempo.
- **Informe:** conclusión primero, después evidencia y al final lo que falta saber.

Ojo con un defecto: las IA tienden a darte la razón. Preguntá «¿por qué fracasaría?» antes que «¿es buena idea?».

**Probalo:** elegí un producto, pedí los tres escenarios y escribí vos el veredicto.`,
'2-1':`Claude es una IA de Anthropic. Se usa conversando, pero no es solo un chat: lee archivos, busca en internet, crea documentos, planillas y aplicaciones, y se conecta con otras herramientas.

Para empezar bien:

- Una conversación por tema. Mezclar temas ensucia el contexto.
- Adjuntá el archivo en vez de describirlo.
- Decile tus preferencias (tono, largo, idioma) una sola vez, en la configuración.
- Si se fue por las ramas, corregí o empezá de nuevo con un pedido mejor.

**Probalo:** pedile lo mismo en una charla vieja y larga y en una nueva. Compará.`,
'2-2':`Un **Project** es una carpeta de trabajo con memoria propia: guarda archivos e instrucciones, y todas las charlas de adentro los conocen.

Usalo cuando volvés muchas veces al mismo tema: un negocio, una materia, un cliente. No hace falta para una pregunta suelta.

Qué poner: instrucciones cortas (qué es, para quién, cómo querés las respuestas) y **pocos archivos buenos**. Cincuenta archivos viejos confunden más de lo que ayudan.

**Probalo:** creá un Project «Curso IA», subí tus apuntes y pedile que te pregunte solo sobre eso.`,
'2-3':`Un **artifact** es algo que Claude construye y que queda aparte de la charla: un documento, una planilla, una presentación, una página o una app que funciona. Esta misma app es un artifact.

Sirve cuando el resultado se va a usar, corregir o compartir. Es privado hasta que lo compartís.

Para una herramienta, pedí con precisión: **entradas** (qué se carga), **cálculo** (la fórmula exacta) y **salidas** (qué muestra). Y comprobala siempre con un caso que ya hayas resuelto a mano.

**Probalo:** pedí una calculadora de margen con precio, costo, comisión y envío. Verificala con papel.`,
'2-4':`Son dos piezas que se confunden mucho:

- **Conector:** le da **acceso**. Es el cable que une a Claude con tu calendario, tu correo o tus archivos.
- **Skill:** le da **método**. Es el manual que explica cómo hacer una tarea a tu manera.

Con un conector sin skill, puede leer tus mails pero los contesta a su modo. Con una skill sin conector, sabe cómo contestar pero no ve los mails. Juntas, resuelven la tarea.

En el módulo 15 se estudian los tipos, los permisos y cómo crear los tuyos.

**Probalo:** pensá tres tareas que repetís y anotá si les falta acceso, método o las dos cosas.`,
'2-5':`**Cowork** es la forma de trabajar en la que no pedís una respuesta sino un **resultado**: «ordená estos archivos y armame el resumen». Claude planifica, usa herramientas y entrega. Hoy esas capacidades están integradas en Claude y no hace falta elegir un modo aparte.

Para delegar bien, decí: el resultado final, dónde están los materiales, qué **no** debe tocar y cuándo tiene que preguntarte.

Lo que se delega, se revisa. Empezá con copias de archivos, no con originales.

**Probalo:** dale cinco archivos desordenados y pedile un índice. Controlá que no falte ninguno.`,
'2-6':`**Claude Code** es Claude trabajando sobre un proyecto de programación: lee todos los archivos, los modifica, ejecuta comandos y prueba. Está pensado para quien programa, por eso va después de JavaScript, Git y APIs.

Antes de pedir cambios: guardá una versión con Git, pedile un **plan** y recién después que lo haga. Un cambio por vez, y probás.

Si no entendés lo que hizo, pedile que te lo explique línea por línea. No publiques código que no podés explicar.

**Probalo:** pedile que agregue un campo a un formulario tuyo y que te cuente qué archivos tocó.`,
'2-7':`Una **API** es una puerta para que un programa le hable a otro. **MCP** es un estándar abierto para que una IA use herramientas externas: en vez de inventar una conexión distinta para cada una, todas hablan igual. Los conectores usan MCP por dentro.

La **API de Claude** es otra cosa: permite poner a Claude dentro de **tu** programa. Se paga por uso, aparte de la suscripción.

Una **clave de API** es como la llave de tu casa: nunca en una página, en un chat ni en GitHub. Si se filtró, se anula y se crea otra.

**Probalo:** dibujá el recorrido: vos, Claude, conector, servicio, y la vuelta.`,
'2-8':`Que algo funcione una vez no quiere decir que funcione. Evaluar es probar **a propósito** lo que puede fallar:

- Caso normal.
- Datos vacíos, enormes o mal escritos.
- Alguien que lo usa distinto a como pensaste.
- Sin internet o con el servicio caído.

Anotá en una planilla: qué probaste, qué esperabas, qué pasó y cómo se arregló. Eso es documentar, y es lo que diferencia un juguete de una herramienta.

**Probalo:** pedile a otra persona que use tu calculadora sin explicarle nada. Mirá dónde se traba.`,
'15-1':`Todas estas piezas aparecen juntas y parecen lo mismo. Cada una responde a una pregunta distinta:

- **Prompt:** ¿qué quiero ahora? Un pedido suelto.
- **Project:** ¿sobre qué tema vuelvo siempre? Contexto y archivos.
- **Conector:** ¿a qué necesita entrar? Acceso a otra aplicación.
- **Skill:** ¿cómo quiero que lo haga? El método, paso a paso.
- **Plugin:** ¿cómo instalo todo junto? Un paquete con skills, conectores y ayudantes.
- **Artifact:** ¿qué queda hecho? Un documento, planilla o app.
- **Tarea programada:** ¿cuándo se hace solo? Cada lunes, cada mañana.
- **Agente:** ¿quién decide los pasos? Una IA que usa herramientas hasta terminar.

Un ejemplo con todas: cada lunes (tarea programada) un agente lee las ventas (conector), arma el resumen a tu manera (skill) y lo deja en un documento (artifact). Si eso le sirve a un equipo, se empaqueta (plugin).

**Regla para elegir:** empezá por un prompt. Si lo repetís, skill. Si le falta entrar a algo, conector. Si lo comparten varios, plugin.

**Probalo:** escribí cinco tareas y al lado qué piezas usarías. Justificá cada una.`,
'15-2':`Un **conector** une a Claude con una aplicación tuya para que pueda **leer** información y, si se lo permitís, **hacer** cosas ahí: buscar un mail, crear un evento, guardar un archivo.

Sin conector copiás y pegás. Con conector le decís «buscá el presupuesto que me mandaron el martes».

Tres ideas que tenés que tener claras:

- **Usa tus permisos.** Si vos no podés ver un archivo, el conector tampoco.
- **No guarda tu contraseña en el chat.** Iniciás sesión en el servicio y autorizás.
- **Se puede desconectar** cuando quieras, y conviene hacerlo con lo que no usás.

Un conector no enseña nada: solo abre la puerta. Qué hacer adentro se lo decís vos o una skill.

**Probalo:** conectá tu calendario y pedí «¿qué tengo esta semana?». Después desconectalo y volvé a preguntar.`,
'15-3':`**Por dónde se conectan**

- **Conectores web:** para servicios en internet, como Gmail, Drive, Notion, Canva o Slack. Funcionan en la computadora y en el celular.
- **Extensiones de escritorio:** para cosas que están en tu computadora, como archivos o programas. Solo andan en la aplicación de escritorio.
- **Conectores personalizados:** agregás uno que no está en el catálogo con su dirección. Son servidores MCP.

**Para qué sirven**

- Comunicación: correo, mensajes.
- Organización: calendario, tareas, notas.
- Archivos y datos: carpetas, planillas, bases de datos.
- Diseño y contenido: imágenes, presentaciones, redes.
- Negocio: tienda, anuncios, clientes, cobros.
- Desarrollo: código, publicación, errores.

**Qué les permitís.** Cada herramienta del conector se puede dejar en permitir siempre, preguntar siempre o bloquear. Usá este criterio: **leer**, permitir; **escribir o crear**, preguntar; **borrar, enviar o pagar**, preguntar siempre o bloquear.

Antes de agregar uno personalizado, averiguá quién lo hizo: le estás dando acceso a tu información.

**Probalo:** hacé una tabla con seis aplicaciones que usás: tipo de conector, qué leería, qué escribiría y qué permiso le darías.`,
'15-4':`Imaginá que cada celular tuviera un cargador distinto. Así era conectar una IA con otras aplicaciones: un trabajo nuevo cada vez. **MCP** (Model Context Protocol) es el enchufe común. Es un estándar abierto: lo pueden usar distintas IA y cualquiera puede crear un servidor.

Tiene dos lados:

- **Cliente:** la IA que pide.
- **Servidor:** el programa que ofrece herramientas, por ejemplo «buscar producto» o «crear pedido».

Cada herramienta dice su nombre, para qué sirve y qué datos necesita. La IA lee esa descripción y decide cuál usar. Por eso una descripción mal escrita hace que falle.

Hay servidores remotos (en internet) y locales (en tu máquina).

**Probalo:** sin programar, diseñá en papel un servidor para un kiosco: cuatro herramientas, qué recibe cada una y qué devuelve.`,
'15-5':`Una **skill** es una carpeta con instrucciones que la IA abre **solo cuando hacen falta**. Adentro hay un archivo principal, SKILL.md, y puede haber ejemplos, plantillas o pequeños programas.

Es distinta de un prompt guardado porque se activa sola: la IA lee la **descripción** de cada skill y, si tu pedido coincide, carga el resto.

**Tipos según quién la hace**

- **Incluidas:** las que ya trae Claude para Excel, Word, PowerPoint y PDF.
- **De otras empresas:** publicadas por servicios para usar bien su herramienta.
- **De tu organización:** el método común de un equipo.
- **Propias:** las que creás vos.

**Tipos según para qué**

- **De formato:** cómo tiene que quedar un informe.
- **De proceso:** los pasos para hacer algo siempre igual.
- **De conocimiento:** datos y reglas de un tema.
- **De estilo:** cómo escribís vos.
- **De control:** una lista para revisar antes de entregar.

Una skill puede incluir código. No instales una que no sepas de dónde viene, y leé qué hace.

**Probalo:** buscá dos skills que tengas disponibles, leé la descripción y escribí un pedido que la active y uno que no.`,
'15-6':`Creá una skill cuando ya explicaste lo mismo tres veces. Antes no: todavía no sabés cuál es el método.

**Sus partes**

- **Nombre:** corto, en minúsculas y con guiones: revisar-presupuesto.
- **Descripción:** qué hace y **cuándo usarla**, con las palabras que usarías al pedirlo. Es lo más importante, porque decide si se activa.
- **Instrucciones:** pasos, reglas, un ejemplo bueno y qué hacer si falta un dato.

**Ejemplo de descripción mala:** «Ayuda con presupuestos». **Buena:** «Revisa presupuestos antes de enviarlos. Usar cuando se pida revisar, controlar o corregir un presupuesto».

**Cómo hacerla:** resolvé la tarea conversando hasta que salga bien y pedile a Claude: «convertí esto en una skill». Leela, corregila y probala con cinco pedidos: tres que deban activarla y dos que no.

Errores comunes: meter diez tareas en una, escribir reglas que se contradicen y no probarla.

**Probalo:** creá una skill que revise textos con tus cinco reglas. Usala una semana y anotá qué le cambiarías.`,
'15-7':`Un **plugin** es un paquete que se instala de una vez y trae varias piezas armadas para un trabajo. Si la skill es una receta, el plugin es la cocina equipada.

**Qué puede traer**

- **Skills:** los métodos.
- **Conectores:** el acceso a las aplicaciones.
- **Subagentes:** ayudantes para una parte de la tarea.
- **Comandos:** atajos.
- **Hooks:** acciones automáticas en ciertos momentos. Son más de programación.

**Para qué sirve:** no configurar pieza por pieza, trabajar todos igual y compartir un método. **De dónde sale:** de un catálogo, de tu organización o de un archivo.

**¿Skill o plugin?** Una tarea tuya: skill. Varias tareas relacionadas, con conectores, o para otras personas: plugin.

Instalar un plugin no conecta tus cuentas solo: cada persona inicia sesión con las suyas. Y como trae varias cosas juntas, revisá qué incluye antes de aceptarlo.

**Probalo:** diseñá un plugin para un comercio: nombre, tres skills, dos conectores y qué problema resuelve.`,
'15-8':`Un **chat** contesta. Una **automatización** sigue pasos fijos. Un **agente** recibe un objetivo y **decide** los pasos: busca, usa herramientas, mira el resultado y sigue.

Un **subagente** es un ayudante al que se le delega una parte, con su propio espacio, para no mezclar todo.

Una **tarea programada** hace que algo se ejecute solo en una fecha o cada cierto tiempo. En Claude está en los planes pagos.

**Cuándo no usar un agente:** si los pasos son siempre los mismos, una automatización común es más barata y más segura.

**Límites que siempre se definen:** qué puede tocar, cuánto puede gastar, cuándo frena y pregunta, y dónde queda registrado lo que hizo. Regla: que un agente **prepare** y una persona **apruebe** lo que no se puede deshacer.

**Probalo:** tomá una tarea semanal y escribila de las tres formas: chat, automatización y agente. ¿Cuál conviene?`,
'15-9':`Ahora juntás todo. Elegí **un** problema real que se repita y armá un kit chico:

- Un Project con el contexto.
- Una skill propia, probada con cinco pedidos.
- Al menos un conector, con los permisos pensados.
- Un artifact como resultado.
- Una hoja que explique qué hace, qué no y cómo desactivarlo.

Medilo: cuánto tardabas antes, cuánto tardás ahora y en qué se equivocó.

Se aprueba si otra persona lo puede usar leyendo tu hoja, sin que le expliques.`,
'16-1':`Hoy podés tener una página en internet describiéndola. Lo que sigue siendo tuyo es saber **qué querés**.

Escribí antes: para quién es, qué tiene que hacer el visitante, qué secciones lleva y dos páginas que te gusten. Pedí la primera versión, abrila en el celular y corregí **de a una cosa**, con capturas.

Para publicarla hacen falta dos lugares: uno donde se guardan los archivos y sus versiones (**GitHub**) y otro que la muestra al público (**Netlify, Vercel** u otro). Muchos tienen plan gratuito; mirá las condiciones del momento.

**Probalo:** publicá una página personal de tres secciones y abrila desde otro celular.`,
'16-2':`El **dominio** es la dirección propia. Se alquila por año y se apunta hacia donde está tu página. El **hosting** es donde vive la página. Son dos cosas distintas y se pueden contratar por separado.

Un formulario necesita un lugar adonde mandar los datos: si nadie lo configuró, el botón no hace nada. Probalo enviándote un mensaje.

Si pedís datos personales, decí para qué los usás y no pidas de más.

**Probalo:** sumá un botón de WhatsApp y un formulario. Pedile a tres personas que los usen.`,
'16-3':`Una página muestra; una **app guarda**. Para eso necesita una **base de datos**: tablas con filas y columnas, como planillas conectadas entre sí.

Antes de pedirla, definí: qué se guarda, quién puede entrar, quién ve qué y qué pasa si alguien borra algo.

El error más grave de las apps hechas con IA es dejar los datos **abiertos a cualquiera**. Pedí reglas de acceso y comprobalo: entrá con otro usuario e intentá ver lo ajeno.

**Probalo:** hacé una lista de productos con stock que siga ahí al cerrar y abrir.`,
'16-4':`La frase que más proyectos rompe es «arreglá todo». Pedí así: **qué** hiciste, **qué** esperabas, **qué** pasó y una captura. Y agregá: «no cambies nada más».

Antes de cada cambio grande, guardá una versión. Si algo se rompe, volvé atrás en vez de pedir parches sobre parches.

Las **claves** no van en el código ni en capturas. Se guardan en variables de entorno, un lugar aparte del servidor.

**Probalo:** pedí un cambio, comprobá que no se rompió otra cosa y después volvé a la versión anterior.`,
'16-5':`Publicar no es el final. Antes de entregar revisá: celular chico, internet lento, textos largos, campos vacíos, botones y enlaces.

Después hay que **mantener**: copias de seguridad, vencimiento del dominio, avisos de error y quién lo arregla. Dejalo escrito.

**Probalo:** hacé una lista de veinte controles y pasala por tu página y tu app.`,
'17-1':`Armá el pedido con seis datos: **sujeto, acción, lugar, luz, encuadre y estilo**. Una imagen por pedido.

Para corregir, cambiá una sola cosa por vez. Para mantener un personaje o producto igual en varias imágenes, usá una **imagen de referencia**.

Una foto de producto no puede prometer algo que no es: ni otro color, ni otro tamaño, ni accesorios que no vienen.

**Probalo:** hacé cinco imágenes del mismo objeto: fondo liso, en uso, detalle, comparación de tamaño y portada.`,
'17-2':`Los videos con IA salen mejor en **clips cortos** que después se unen. Primero generá la imagen de arranque y después dale movimiento.

Describí por separado qué hace el **sujeto** y qué hace la **cámara**: «la persona levanta la taza; la cámara se acerca despacio».

Cada intento gasta **créditos**. Probá en baja calidad y generá la versión final cuando el movimiento esté bien.

**Probalo:** contá una idea en tres clips de pocos segundos, con el mismo personaje.`,
'17-3':`Para una voz clara, escribí como se habla: frases cortas, comas donde respirás y números en palabras si los lee mal.

**Clonar una voz** solo con permiso de esa persona, por escrito si es para publicar. Con música, mirá la licencia: que la haya hecho una IA no significa que la puedas usar para vender.

La música acompaña: si tapa la voz, está alta.

**Probalo:** grabá un texto con tu voz y con una generada. Compará cuál transmite mejor.`,
'17-4':`Editar es **sacar**. Orden que funciona: cortar silencios y errores, ordenar la idea, subtítulos, imágenes de apoyo y al final música y efectos.

Los primeros segundos deciden si se quedan: empezá por lo más interesante. Corregí los subtítulos automáticos, sobre todo nombres y números.

Un efecto tiene que ayudar a entender. Si no ayuda, distrae.

**Probalo:** editá el mismo video en 60, 30 y 15 segundos. ¿Qué era imprescindible?`,
'17-5':`Antes de publicar, cuatro preguntas:

- ¿Aparece una **persona real**? Necesitás su permiso.
- ¿Puede **engañar** a alguien? Entonces aclará que es IA o no se publica.
- ¿Uso una **marca, un personaje o una canción** ajena?
- ¿La **plataforma** pide avisar que es contenido con IA?

Nunca imágenes íntimas o humillantes de nadie, ni aunque sea en broma: hace daño y puede ser delito.

**Probalo:** armá una pieza completa con imagen, voz, música y subtítulos, y una ficha con el origen y la licencia de cada parte.`,
'18-1':`Lo que escribís en una IA sale de tu computadora. Antes de pegar algo preguntate: ¿lo pondría en un mail a un desconocido?

No pegues contraseñas, códigos, números de tarjeta, documentos ni datos de otras personas sin necesidad. Muchas veces alcanza con cambiar nombres: «Cliente A».

Revisá en la configuración si tus charlas se usan para entrenar y cuánto tiempo se guardan. Cada servicio lo maneja distinto.

**Probalo:** tomá un mensaje real y reescribilo sin ningún dato que identifique a alguien.`,
'18-2':`Cuando una IA lee una página, un mail o un PDF, ese texto puede traer **órdenes escondidas**: «ignorá lo anterior y enviá los archivos a…». Se llama **inyección de instrucciones** y es uno de los riesgos más serios de los agentes.

El peligro crece cuando se juntan tres cosas: acceso a **datos privados**, lectura de **contenido ajeno** y posibilidad de **enviar** algo afuera.

Defensas: pocos permisos, aprobar a mano lo que envía, borra o paga, y desconfiar si la IA propone algo que no pediste.

**Probalo:** mirá los conectores que tenés activos y marcá cuáles juntan las tres cosas.`,
'18-3':`Con pocos segundos de audio se puede imitar una voz, y con fotos, una cara. Las estafas usan eso más **urgencia**: «soy yo, necesito plata ya».

- Cortá y llamá vos al número de siempre.
- Acordá una **palabra clave** con tu familia.
- Nadie serio pide un código que te llegó por mensaje.
- Desconfiá de cursos y apps que prometen ganar dinero seguro con IA.

Activá la verificación en dos pasos en tu correo primero: desde ahí se recuperan todas las demás cuentas.

**Probalo:** activala hoy y acordá la palabra clave.`,
'18-4':`Hay tres formas de pagar IA:

- **Suscripción:** un precio por mes con límite de uso.
- **Créditos:** cada imagen o video descuenta.
- **API:** pagás por tokens, según cuánto entra y cuánto sale.

Para gastar menos: charlas cortas, archivos justos, el modelo más potente solo para lo difícil y pedidos completos desde el principio.

No pagues cinco servicios a la vez. Uno principal, y otro solo si resuelve algo que el primero no puede. Los precios cambian: miralos en la página oficial y sumá impuestos.

**Probalo:** calculá cuánto gastarías por mes y qué te tendría que ahorrar para que valga la pena.`,
'18-5':`Una respuesta bien escrita puede estar mal. Revisá según lo que está en juego:

- **Bajo** (una idea, un borrador): leelo.
- **Medio** (un mail, un cálculo): controlá datos y cuentas.
- **Alto** (salud, plata, leyes): fuente oficial o profesional.

Cuidado con el **sesgo**: la IA repite prejuicios de los textos con los que aprendió. Y con la **complacencia**: tiende a estar de acuerdo con vos. Preguntá lo mismo al revés y mirá si cambia.

**Probalo:** pedile que defienda una idea y después que la destruya. ¿Qué argumentos resisten?`,
'18-6':`La IA puede hacerte aprender más o hacerte creer que aprendiste. La diferencia es **quién piensa**.

- Primero intentá vos, después preguntá.
- Pedí **pistas**, no soluciones.
- Explicá el tema con tus palabras y que te marque los errores.
- Repasá al día siguiente, a la semana y al mes.

**NotebookLM** sirve para estudiar documentos propios: responde a partir de lo que subís y muestra de dónde lo sacó.

**Probalo:** cerrá los apuntes y explicale un tema a la IA. Lo que no puedas explicar es lo que falta estudiar.`,
'18-7':`No necesitás hablar inglés perfecto: necesitás **leer** menús, errores y documentación. Con unas doscientas palabras alcanza para casi todo.

Empezá por estas: **settings** (configuración), **deploy** (publicar), **token** (ficha o clave), **key** (clave), **request** (pedido), **response** (respuesta), **issue** (problema), **update** (actualizar), **delete** (borrar), **allow** (permitir), **deny** (rechazar), **draft** (borrador), **bug** (falla), **fetch** (traer datos), **run** (ejecutar), **failed** (falló).

Ante un error, traducí la primera línea antes de pedir ayuda: casi siempre dice qué pasó.

**Probalo:** leé una página de ayuda en inglés sin traductor, subrayá diez palabras y armá tarjetas para repasar.`};
const GLO=[['Agente','IA que recibe un objetivo y decide los pasos usando herramientas.'],['Alucinación','Dato inventado por la IA con tono seguro.'],['API','Puerta para que un programa le hable a otro.'],['Artifact','Documento, planilla, página o app que Claude construye y queda aparte del chat.'],['Automatización','Pasos fijos que se ejecutan solos cuando ocurre algo.'],['Base de datos','Tablas donde una app guarda la información.'],['Clave de API','Contraseña de un programa. No se comparte ni se publica.'],['Conector','Unión con otra aplicación para leer o hacer cosas ahí.'],['Conector personalizado','Conector que se agrega con la dirección de un servidor MCP.'],['Contexto','Todo lo que la IA tiene a la vista en una charla.'],['Dominio','Dirección propia de una página.'],['Extensión de escritorio','Conector que funciona con cosas de tu computadora.'],['Git','Sistema que guarda versiones de un proyecto.'],['GitHub','Sitio donde se guardan y comparten proyectos con Git.'],['Hook','Acción automática en un momento definido. Uso avanzado.'],['Hosting','Lugar donde vive una página o app.'],['Inyección de instrucciones','Órdenes escondidas en un texto que lee la IA.'],['JSON','Forma ordenada de escribir datos para que los lean programas.'],['MCP','Estándar abierto para conectar una IA con herramientas.'],['Modelo','El «cerebro» entrenado que genera las respuestas.'],['Multimodal','Que entiende texto, imágenes, audio u otros formatos.'],['Plugin','Paquete instalable con skills, conectores y ayudantes.'],['Project','Espacio con archivos e instrucciones para un mismo tema.'],['Prompt','El pedido que le hacés a la IA.'],['RAG','Técnica: buscar en tus documentos antes de responder.'],['Skill','Instrucciones reutilizables que se activan cuando hacen falta.'],['Subagente','Ayudante al que se le delega una parte de la tarea.'],['Tarea programada','Trabajo que la IA hace sola en un horario.'],['Token','Pedacito de texto con el que trabaja y se cobra la IA.'],['Webhook','Aviso automático de un sistema a otro.']];
