# CC Arquitectura · Lectura para una IA y auditoría humana

Edición base CC-WEB-20261219-VISTA-3D-R28 del 19 de diciembre. Estado operativo y conexiones revisados el 20 de diciembre de 2026. [Mapa y auditoría](https://gooddany-ux.github.io/lectura/coleccion-r26.html#mapa-auditoria) · [Datos JSON](https://gooddany-ux.github.io/lectura/cc-auditoria-r28.json).

## [Portada del Atlas visual](https://gooddany-ux.github.io/lectura/coleccion-r26.html#atlas-inicio)

El [buscador](https://gooddany-ux.github.io/lectura/coleccion-r26.html#cc-buscar) y el índice llevan a cinco secciones. Los enlaces de cada apartado abren directamente su contenido. El orden de lectura no indica el grado de validación de las funciones.

- **Proyecto** — [Etapas del proyecto](https://gooddany-ux.github.io/lectura/coleccion-r26.html#cc-mapa-macroetapas) · [Casos interactivos](https://gooddany-ux.github.io/lectura/coleccion-r26.html#cc-lab) · [Comparar diseños](https://gooddany-ux.github.io/lectura/coleccion-r26.html#cc-ejemplos) · [Del predio al plano](https://gooddany-ux.github.io/lectura/coleccion-r26.html#del-predio-al-plano)
- **Vivienda** — [Catálogo de espacios](https://gooddany-ux.github.io/lectura/coleccion-r26.html#cc-espacios-vivienda) · [Recorridos](https://gooddany-ux.github.io/lectura/coleccion-r26.html#cc-esp-recorridos) · [Relaciones](https://gooddany-ux.github.io/lectura/coleccion-r26.html#relaciones-por-espacio) · [Mobiliario](https://gooddany-ux.github.io/lectura/coleccion-r26.html#paso-entre-muebles) · [Fachada](https://gooddany-ux.github.io/lectura/coleccion-r26.html#esbozo-y-composicion-de-fachada)
- **Sistema** — [Mapa técnico](https://gooddany-ux.github.io/lectura/coleccion-r26.html#mapa-auditoria) · [Capas en 3D](https://gooddany-ux.github.io/lectura/coleccion-r26.html#cc-sistema-3d) · [Motores](https://gooddany-ux.github.io/lectura/coleccion-r26.html#cc-motores) · [Conexiones](https://gooddany-ux.github.io/lectura/coleccion-r26.html#cc-conexiones) · [Organigrama](https://gooddany-ux.github.io/lectura/coleccion-r26.html#cc-organigrama) · [Grupos de trabajo](https://gooddany-ux.github.io/lectura/coleccion-r26.html#cc-grupos-trabajo)
- **Evidencia** — [Plan Único](https://gooddany-ux.github.io/lectura/coleccion-r26.html#plan-unico-diseno) · [Hallazgos](https://gooddany-ux.github.io/lectura/coleccion-r26.html#cc-hallazgos) · [Efectos del código](https://gooddany-ux.github.io/lectura/coleccion-r26.html#cc-impacto-codigo) · [Inventario](https://gooddany-ux.github.io/lectura/coleccion-r26.html#cc-inventario-local) · [Datos y archivos](https://gooddany-ux.github.io/lectura/coleccion-r26.html#cc-bases-datos)
- **Biblioteca** — [Los 13 tomos](https://gooddany-ux.github.io/lectura/coleccion-r26.html#tomos) · [Guía para IA](https://gooddany-ux.github.io/lectura/coleccion-r26.html#lectura-para-una-ia) · [Lectura guiada](https://gooddany-ux.github.io/lectura/coleccion-r26.html#cc-inicio-atlas) · [Archivo](https://gooddany-ux.github.io/lectura/coleccion-r26.html#cc-archivo)

## Mapa funcional del producto
[Abrir mapa de etapas y capas](https://gooddany-ux.github.io/lectura/coleccion-r26.html#cc-mapa-macroetapas)

Mapa funcional del producto. No certifica que cada capacidad esté instalada o validada.

- **Arquitectura y anteproyecto**: Anteproyecto adoptado: planta, corte, fachada y modelo de la misma revisión.
- **Ingeniería y proyecto ejecutivo**: Paquete ejecutivo con revisiones, cantidades y aprobaciones identificadas.
- **Construcción, entrega y operación**: Expediente de cambios, obra ejecutada, entrega, garantías y mantenimiento.

### Datos, BIM e intercambio
¿Qué cambió y en qué revisión?
- **01 · Diseñar**: Recibe terreno, requisitos y diseño adoptado. Relaciona espacios, vanos, planos y vistas con la revisión que los produjo.
- **02 · Coordinar**: Recibe el anteproyecto adoptado. Relaciona el modelo con láminas, responsables y cantidades. Reabrir el archivo en la aplicación destino es una prueba separada.
- **03 · Construir**: Recibe el paquete autorizado. Vincula mediciones, evidencias y cambios con la revisión que llegó a obra; lo proyectado y lo ejecutado no son el mismo estado.

### Agentes, orquestación y aprendizaje
¿Qué debe comprobarse después?
- **01 · Diseñar**: La IA ayuda a entender el encargo; el motor genera y mide. El coordinador registra la causa de un descarte sin convertir una sugerencia en obligación.
- **02 · Coordinar**: Pasa cada conflicto a quien lo puede revisar, muestra el resultado y distingue lo pendiente de lo comprobado. No sustituye el juicio profesional.
- **03 · Construir**: Ordena evidencia y señala desviaciones. Los aprendizajes solo cambian el proceso después de probarse y aprobarse; una recomendación no es una orden de obra.

### Gobierno, evidencia y comercial
¿Quién aprueba y qué podemos afirmar?
- **01 · Diseñar**: Distingue lo que pidió el cliente, lo que propuso el sistema y qué revisión adoptó el arquitecto.
- **02 · Coordinar**: Registra quién revisa y aprueba; una prueba aislada, un modelo exportado y una emisión autorizada son cosas distintas.
- **03 · Construir**: Distingue propuesta, cambio aprobado y ejecutado. La oferta comercial se limita a lo comprobado y a lo que se haya autorizado publicar.

No usar este mapa para inferir instalación. Consultar el [tablero del Plan Único](https://gooddany-ux.github.io/lectura/coleccion-r26.html#plan-unico-diseno) y la evidencia por función. El JSON lo expone en `mapa_funcional_producto`.

## [Plan Único de Diseño · tablero de los siete hitos](https://gooddany-ux.github.io/lectura/coleccion-r26.html#plan-unico-diseno)

**6 de 7** · Último corte comunicado. La validación en el flujo real se acredita por separado. **Casa 8×18 · Por comprobar.** CC generó alternativas para una casa de dos niveles. Ninguna quedó guardada como proyecto elegido.

Los hitos 1 a 6 siguen el recorrido de comprobación del Plan Único de Diseño, apartado 8.16 del 18 de diciembre. El séptimo corresponde al informe de aceptación del 8×18 del 20 de diciembre. El estado se refiere al alcance indicado en cada fila. Cada etapa exige su propia evidencia. La fecha indica el último cotejo del código y los recibos.

Consulta `plan_unico_diseno.hitos` en el [JSON público](https://gooddany-ux.github.io/lectura/cc-auditoria-r28.json). Conserva por separado la evidencia de cada etapa. Una opción preferida solo cuenta como adoptada si figura guardada en una revisión identificable.

- **Desarrollado** — Existe el código que realiza la tarea.
- **Probado en copia** — Una prueba aislada dejó un resultado, incluso si falló.
- **Instalado** — El código vigente coincide con el recibo del instalador.
- **Validado en el flujo real** — El recorrido desde Inicio dejó un resultado comprobado en el proyecto reabierto.
- **Por comprobar** — Falta evidencia suficiente para darlo por cerrado.

### 1. [Frase → guion y estrategia](https://gooddany-ux.github.io/lectura/coleccion-r26.html#plan-unico-diseno-hito-1)

**Instalado** · Lectura del encargo · Último corte 2026-12-20

- **Evidencia verificable** — La prueba de lectura conserva tres recámaras en total cuando se precisa que una va abajo. La entrada puede guardar la estrategia con el encargo. [Corrección del cliente](https://gooddany-ux.github.io/lectura/atlas-visual.html#f-encargo)
- **Siguiente comprobación** — Reabrir el mismo encargo y comprobar que el generador recibe la estrategia y mantiene la corrección.
- **Desarrollado** — Lectura de la frase y registro de la estrategia.
- **Probado en copia** — Se usó la misma ficha de tres recámaras en ambos ensayos. La lectura por sí sola deja pendiente el reparto.
- **Instalado** — Entrada y lector de correcciones cotejados con sus recibos.
- **Validado en el flujo real** — Por comprobar

### 2. [Guion → criterio de diseño](https://gooddany-ux.github.io/lectura/coleccion-r26.html#plan-unico-diseno-hito-2)

**Instalado** · Comprobación de relaciones · Último corte 2026-12-20

- **Evidencia verificable** — El comparador distingue una vista por ventana, una salida directa por puerta y una ruta que cruza otro espacio. [Vista y salida al patio](https://gooddany-ux.github.io/lectura/atlas-visual.html#f-relaciones) · [Recorridos](https://gooddany-ux.github.io/lectura/atlas-visual.html#f-rutas)
- **Siguiente comprobación** — Cambiar solo «ver el patio» por «salir al patio» y comprobar en la planta reabierta que existe una puerta y un paso libre.
- **Desarrollado** — Lectura de las relaciones y comprobación de los vanos.
- **Probado en copia** — Por comprobar
- **Instalado** — Se cotejaron las reglas de relación y su lectura al comparar propuestas. Falta acreditar que cada regla procede del guion inicial.
- **Validado en el flujo real** — Por comprobar

### 3. [Criterio → alternativa](https://gooddany-ux.github.io/lectura/coleccion-r26.html#plan-unico-diseno-hito-3)

**Probado en copia** · Generación con una recámara abajo · Último corte 2026-12-20

- **Evidencia verificable** — El filtro instalado detecta si falta la recámara de planta baja. En copia se armaron tres variantes con esa recámara. Una todavía dejó la sala sin ventana. [Recámara en planta baja](https://gooddany-ux.github.io/lectura/atlas-visual.html#f-recamara) · [Límite del generador](https://gooddany-ux.github.io/lectura/conexiones-auditadas.html#h02)
- **Siguiente comprobación** — Comprobar que la corrección nace en el generador instalado y persiste al armar la planta sin perder otra condición.
- **Desarrollado** — El generador en prueba consulta el reparto antes de armar las variantes.
- **Probado en copia** — Con la misma semilla, pedir una recámara abajo cambió el boceto de tres arriba a una abajo y dos arriba. El ensayo de las tres variantes fue independiente del ciclo completo.
- **Instalado** — Por comprobar
- **Validado en el flujo real** — Por comprobar

### 4. [Alternativa → armado, volumen y fachada](https://gooddany-ux.github.io/lectura/coleccion-r26.html#plan-unico-diseno-hito-4)

**Instalado** · Lectura del volumen · Último corte 2026-12-20

- **Evidencia verificable** — En el estudio del 16 de diciembre, la fachada leyó la forma y los desfases del mismo boceto. El estudio opcional del frente está apagado por defecto. [Frente de la casa](https://gooddany-ux.github.io/lectura/atlas-visual.html#f-frente) · [Activación del estudio](https://gooddany-ux.github.io/lectura/conexiones-auditadas.html#h04)
- **Siguiente comprobación** — Variar el frente y verificar en la opción elegida qué cambió en la planta, los vanos y el alzado de esa revisión.
- **Desarrollado** — El armado vincula el boceto con la medición del volumen.
- **Probado en copia** — Por comprobar
- **Instalado** — Se verificaron el armado y el lector de fachada. El estudio opcional es una función distinta.
- **Validado en el flujo real** — Por comprobar

### 5. [Reparto por niveles](https://gooddany-ux.github.io/lectura/coleccion-r26.html#plan-unico-diseno-hito-5)

**Instalado** · Distribución entre plantas · Último corte 2026-12-20

- **Evidencia verificable** — El estudio del 16 de diciembre ensayó dos franjas en terrenos profundos sin imponerlas en los cuadrados o anchos. Hay pruebas del reparto y del hueco de escalera. [Escalera entre niveles](https://gooddany-ux.github.io/lectura/atlas-visual.html#f-enlace) · [Salida del descanso](https://gooddany-ux.github.io/lectura/conexiones-auditadas.html#h05)
- **Siguiente comprobación** — Seguir el acceso hasta el arranque, subir y llegar al pasillo superior. Cotejar el mismo hueco en las dos plantas y el corte.
- **Desarrollado** — El reparto asigna los ambientes por uso y nivel.
- **Probado en copia** — En el ensayo de 8×18 hubo propuestas con una recámara abajo.
- **Instalado** — Se cotejó el reparto por nivel y su paso al proyecto. Falta verificar cada recorrido en la planta adoptada.
- **Validado en el flujo real** — Por comprobar

### 6. [Revisión de modelo → planos, GLB y render](https://gooddany-ux.github.io/lectura/coleccion-r26.html#plan-unico-diseno-hito-6)

**Instalado** · Control de los archivos · Último corte 2026-12-20

- **Evidencia verificable** — En un proyecto anterior se verificaron planos PDF y DXF, modelo GLB y renders. Los planos procedían de una revisión anterior a la del modelo y las imágenes. [Continuidad de la entrega](https://gooddany-ux.github.io/lectura/coleccion-r26.html#continuidad-entrega) · [Láminas](https://gooddany-ux.github.io/lectura/atlas-visual.html#f-laminas) · [Render](https://gooddany-ux.github.io/lectura/atlas-visual.html#f-render)
- **Siguiente comprobación** — Reabrir el juego completo de una misma revisión adoptada y cotejar niveles, escalera, muros y vanos entre planos, 3D y render.
- **Desarrollado** — El control compara cada archivo con el registrado y señala los faltantes.
- **Probado en copia** — Por comprobar
- **Instalado** — El lector instalado distingue archivos listos y borradores. El juego completo de la misma revisión sigue por comprobar.
- **Validado en el flujo real** — Por comprobar

### 7. [Demostrar el 8×18](https://gooddany-ux.github.io/lectura/coleccion-r26.html#plan-unico-diseno-hito-7)

**Por comprobar** · Adopción del proyecto · Último corte 2026-12-20

- **Evidencia verificable** — Los dos ensayos en copia generaron alternativas. Una opción omitía la recámara inferior. Otra la incluía, pero dejó sin resolver el comedor y el acceso a la cocina. Las plantas y los cortes son borradores. [Resultado del 8×18](https://gooddany-ux.github.io/lectura/atlas-visual.html#f-cierre) · [Estudio sin adopción](https://gooddany-ux.github.io/lectura/conexiones-auditadas.html#h01) · [Preferida y adoptada](https://gooddany-ux.github.io/lectura/atlas-visual.html#f-eleccion)
- **Siguiente comprobación** — Identificar la planta elegida, reabrir su revisión desde Inicio y acreditar las comprobaciones en planta y corte.
- **Desarrollado** — Hay generación, comparación y registro de la decisión.
- **Probado en copia** — Ambos ensayos terminaron sin adopción, expediente final ni entrega. El ensayo posterior de variantes del hito 3 no repitió el ciclo completo.
- **Instalado** — Por comprobar
- **Validado en el flujo real** — Por comprobar

**Ninguna planta adoptada.** Sin revisión adoptada.

- **Planta · Por comprobar** — Verificar las tres recámaras, una abajo y dos arriba, dos baños completos y un medio baño. Probar la entrada peatonal separada del auto y el paso al patio o jardín con seis plazas de comedor en uso.
- **Corte · Por comprobar** — Cotejar el arranque, el hueco de losa y el desembarco de la misma escalera con las cotas de ambas plantas. Medir la altura libre bajo la losa y revisar los vacíos y la luz de la recámara inferior.
- Si se descarta una alternativa, registrar el primer conflicto, la corrección intentada y el resultado de volver a medir.

## Funciones y hallazgos del 20 de diciembre de 2026

- [Estado por área](https://gooddany-ux.github.io/lectura/atlas-visual.html#estado-operativo) con 43 fichas. Cada una separa activación, alcance de la evidencia y comprobación pendiente.
- [Registro de hallazgos](https://gooddany-ux.github.io/lectura/conexiones-auditadas.html#hallazgos) con 16 observaciones. Las aclaraciones y retiradas intencionales se distinguen de los resultados incompletos.
- [Quién usa cada componente](https://gooddany-ux.github.io/lectura/conexiones-auditadas.html#conexiones) con 40 conexiones examinadas. De los 36 avisos históricos, 3 tienen ruta, 33 permanecen en el rastreo y hay 2 nuevos. Se revisan aparte 2 enlaces de constructibilidad.

Para una consulta concreta, usa `actualizacion_2026_12_20.atlas_operativo` en el [registro JSON](https://gooddany-ux.github.io/lectura/cc-auditoria-r28.json). Cruza `hallazgos[].ficha` con `funciones[].id` y `conexiones[].hallazgo` con `hallazgos[].id`. Las URL se resuelven desde https://gooddany-ux.github.io. Conserva el estado, la fecha y los límites de la evidencia. Un componente sin ruta directa puede ser una utilidad, un proceso separado o una opción elegida por nombre. La web describe una revisión fechada.

| Registro | Observación | Estado |
| --- | --- | --- |
| [H01](https://gooddany-ux.github.io/lectura/conexiones-auditadas.html#h01) | El estudio terminó sin planta adoptada | Resultado incompleto |
| [H02](https://gooddany-ux.github.io/lectura/conexiones-auditadas.html#h02) | Hay alternativas sin la recámara solicitada abajo | Resultado incompleto |
| [H03](https://gooddany-ux.github.io/lectura/conexiones-auditadas.html#h03) | ¿Influye la privacidad de la entrada en la elección de planta? | Sin llamada localizada |
| [H04](https://gooddany-ux.github.io/lectura/conexiones-auditadas.html#h04) | El estudio de fachada derivado de la planta está apagado por defecto | Apagada por defecto |
| [H05](https://gooddany-ux.github.io/lectura/conexiones-auditadas.html#h05) | El descanso de la escalera puede quedar sin salida | Solo en copia |
| [H06](https://gooddany-ux.github.io/lectura/conexiones-auditadas.html#h06) | Mover los muebles puede dejar la puerta igual de estrecha | Verificación pendiente |
| [H07](https://gooddany-ux.github.io/lectura/conexiones-auditadas.html#h07) | El control de destinatarios necesita datos de la entrega | Verificación pendiente |
| [H08](https://gooddany-ux.github.io/lectura/conexiones-auditadas.html#h08) | Una solución propuesta aún necesita comprobación física | Verificación pendiente |
| [H09](https://gooddany-ux.github.io/lectura/conexiones-auditadas.html#h09) | El seguimiento depende de lo que se guardó en cada etapa | Verificación pendiente |
| [H10](https://gooddany-ux.github.io/lectura/conexiones-auditadas.html#h10) | Un PDF terminado puede tener el DWG pendiente | Verificación pendiente |
| [H11](https://gooddany-ux.github.io/lectura/conexiones-auditadas.html#h11) | Una referencia antigua de uso del suelo se retiró a propósito | Retirada intencional |
| [H12](https://gooddany-ux.github.io/lectura/conexiones-auditadas.html#h12) | El porcentaje vacío puede ser correcto | Aclarado |
| [H13](https://gooddany-ux.github.io/lectura/conexiones-auditadas.html#h13) | El generador de PDF se elige al publicar | Aclarado |
| [H14](https://gooddany-ux.github.io/lectura/conexiones-auditadas.html#h14) | El cálculo estructural puede abrir otro proceso | Aclarado |
| [H15](https://gooddany-ux.github.io/lectura/conexiones-auditadas.html#h15) | La revisión constructiva se encuentra por su función | Aclarado |
| [H16](https://gooddany-ux.github.io/lectura/conexiones-auditadas.html#h16) | Falta volver a acreditar el uso de patrones de planta | Verificación pendiente |

## Actualización del 20 de diciembre de 2026

Este corte se suma al material del 19 de diciembre que aparece más abajo. [Bases y almacenamiento](https://gooddany-ux.github.io/lectura/coleccion-r26.html#cc-bases-datos) · [Efectos en otras áreas](https://gooddany-ux.github.io/lectura/coleccion-r26.html#cc-impacto-codigo).

- **Inventario:** 1,682 módulos presentes con huella coincidente y 1,456 entradas del inventario de capacidades. **Total de módulos realmente ejecutados y validados: desconocido.** El corte histórico R26 conserva 1,639.
- **Almacenamiento:** 118.9 MB de archivos del manifiesto; 50.4 GB en la carpeta del repositorio; 453.4 GB en la carpeta general local. Son conjuntos contenidos y no se suman; tamaño lógico, no físico.
- **Antes de recomendar un módulo nuevo:** comprueba si ya existe, si lo consume el flujo y qué se observó. La ausencia en el Atlas no prueba que el producto carezca de la función. No abras otra tarea hasta comparar con el inventario y la cola vigentes. Registra versión, función existente, consumidor, evidencia, posible tarea equivalente y si corresponde documentar, conectar, validar o desarrollar.

### Efectos cotejados

- **[Interpretar el encargo](https://gooddany-ux.github.io/lectura/coleccion-r26.html#cc-impacto-encargo)** (Instalado · prueba focalizada). El lector conserva la última corrección explícita y cuenta la recámara «de abajo» dentro del total. El cambio se cotejó en el lector y en la entrada de Inicio. **Límite:** No dar por resuelta toda negación, adyacencia o frase ambigua. Confirmar que la ficha emitida conserva cada requisito.
- **[Exigir una recámara abajo](https://gooddany-ux.github.io/lectura/coleccion-r26.html#cc-impacto-recamara)** (Instalado · observado en comparación en copia). El selector no acepta como cumplida una planta sin la recámara de PB cuando se pidió. El comparativo en copia muestra la comprobación antes de elegir. **Límite:** El filtro no demuestra que el generador sepa reubicar espacios para resolverla, ni que exista una planta final apta.
- **[Preferencias al comparar plantas](https://gooddany-ux.github.io/lectura/coleccion-r26.html#cc-impacto-prioridades)** (Instalado · prueba focalizada). Una preferencia por más luz puede cambiar cuál alternativa queda primero cuando ambas cumplen; no anula una restricción obligatoria ni puntúa una medida ausente. **Límite:** No acredita que el motor haya creado una nueva distribución ni que mejore la luz en cualquier terreno.
- **[Un solo conteo para el comedor](https://gooddany-ux.github.io/lectura/coleccion-r26.html#cc-impacto-comedor)** (Instalado · prueba focalizada). El conteo compartido evita que el generador y el evaluador den plazas distintas por una mesa arrimada. La prueba rechaza la mesa si el pedido exacto no cabe. **Límite:** Todavía hay que cotejar circulación al jardín con sillas en uso y que la planta dibujada refleje las plazas medidas.
- **[Vanos y hueco del patio de luz](https://gooddany-ux.github.io/lectura/coleccion-r26.html#cc-impacto-patio)** (Instalado · prueba focalizada). Las pruebas del armado distinguen un patio abierto de un recinto cubierto y conservan el hueco cuando corresponde. Otra comprobación lee del modelo si se pidió y existe un cancel corredizo. **Límite:** Esto no elimina todos los conflictos entre losa y vacío en las candidatas ni demuestra luz o ventilación verificadas.
- **[Comparación integrada de vivienda 8 × 18 m](https://gooddany-ux.github.io/lectura/coleccion-r26.html#cc-impacto-cierre)** (En copia · resultado observado, sin adopción). Se observaron alternativas y comprobaciones en ambos brazos. Ninguno adoptó una planta ni emitió el paquete final. **Límite:** Las condiciones de ejecución no fueron idénticas y una variante quedó sin armar por memoria. No atribuir diferencias de cantidad a los cambios ni usar el ensayo como aprobación.

### Bases centrales

- **[Gobierno y versión del producto](https://gooddany-ux.github.io/lectura/coleccion-r26.html#cc-base-gobierno)**. Guía maestra y manifiesto del producto. Arranque, instalador y verificación del producto.
- **[Ficha y expediente de cada proyecto](https://gooddany-ux.github.io/lectura/coleccion-r26.html#cc-base-proyecto)**. Encargo, datos confirmados del sitio y revisiones del expediente. Diseño, medición, coordinación, trazado y entrega.
- **[Biblioteca maestra y catálogos](https://gooddany-ux.github.io/lectura/coleccion-r26.html#cc-base-biblioteca)**. Índice de consulta SQLite y fuentes federadas; el manifiesto local declara 2,000 filas y 29 tipos de bloque. Distribución, mobiliario, fachadas y documentación.
- **[Memoria vigente del despacho](https://gooddany-ux.github.io/lectura/coleccion-r26.html#cc-base-memoria)**. Raíz local configurada como memoria activa, separada de las copias históricas. Interpretación de preferencias y recuperación de precedentes.
- **[Precios, insumos y análisis de costos](https://gooddany-ux.github.io/lectura/coleccion-r26.html#cc-base-precios)**. Base de trabajo local separada en SQLite, derivada de fuentes del despacho. Cuantificación, presupuestos y revisión del alcance de obra.
- **[Normativa y datos del predio](https://gooddany-ux.github.io/lectura/coleccion-r26.html#cc-base-normas)**. Referencias técnicas y datos del predio con su fuente. Diseño, coordinación, licencia y revisión profesional.

## Cómo interpretar este corte

- **R26:** la base web conserva su corte del 7 de diciembre de 2026. [Índice técnico base](https://gooddany-ux.github.io/coleccion-r26.json).
- **R28:** índice maestro v3; Tomo 01 de una edición local del 16 de diciembre, Tomos 02–13 de los archivos recibidos. [Índice público y límites de acceso](https://gooddany-ux.github.io/lectura/coleccion-r26.html#tomos). Los anexos no se cuentan como tomos.
- **Código vivo:** observación puntual 2026-12-19, 12:57 Uruapan. Revisión local de solo lectura del producto activo, coincidencia de huellas en tres componentes consultados, recibos y estado de paquetes. Síntesis pública; no expone código ni registros privados. Muestra de diseño, evaluación y mobiliario; no es una auditoría exhaustiva ni telemetría.

## Mapa visual y motores documentados

[Portada conceptual](https://gooddany-ux.github.io/lectura/cc-portada-isometrica-r28.svg) · [Mapa de motores](https://gooddany-ux.github.io/lectura/coleccion-r26.html#cc-motores).

Los isométricos explican entradas y relaciones; no son archivos generados por CC, grafo de llamadas real ni evidencia de una ejecución.

- **Recepción e interpretación:** Transforma la solicitud en una ficha revisable. La IA puede sugerir cómo interpretarla, pero no convierte una sugerencia en un requisito. **Entrada y salida:** Encargo y predio → ficha y faltantes (tomos 1, 2, 4).
- **Generación nativa de alternativas:** Combina programa, sitio y relaciones para proponer partidos, núcleos verticales y acomodo. Proponer no es elegir. **Entrada y salida:** Ficha válida → variantes (tomos 3, 5, 7).
- **Medición y decisión:** Mide rutas, giros, puertas, mobiliario y uso. Compara alternativas de igual alcance, documenta el descarte y, si corresponde, vuelve a proponer. **Entrada y salida:** Variantes → resultado comparado y elección (tomos 3, 6, 8).
- **Modelo, dibujo e ingeniería:** Comparte la geometría de referencia entre vistas. Coordinación técnica y revisión profesional tienen su propio alcance. **Entrada y salida:** Opción elegida → representación y verificaciones (tomos 2, 4, 5, 11, 12).
- **Visualización, costos y entrega:** Consume una revisión identificable y produce salidas según encargo. Conserva datos pendientes; la publicación no los vuelve aprobados. **Entrada y salida:** Modelo y fuentes → entregables y manifiesto (tomos 4, 5, 6, 10).
- **Memoria, visión e historia:** La biblioteca puede sugerir precedentes; la visión ayuda en revisión. Documentar un aprendizaje no prueba que influya en una decisión actual. **Entrada y salida:** Referencias y resultados ↔ revisión o experimentación (tomos 3, 6, 7, 8).

## Conexiones por función

[Mapa interactivo de funciones](https://gooddany-ux.github.io/lectura/coleccion-r26.html#cc-conexiones). Muestra relaciones funcionales; no certifica que todos los componentes se activen juntos ni describe un grafo de llamadas exhaustivo.

- **Interpretar un encargo (Documentado):** Encargo y sitio: Usuario · terreno · programa → Datos, agentes y gobierno: Interpretación y expediente → Diseño y evaluación: Ficha validada para diseñar. Verificación: La interpretación propone datos; distingue los requisitos confirmados, las decisiones delegadas y lo que hay que aclarar. Tomos 1, 2, 4.
- **Comparar y elegir planta (Ruta documentada · prueba integral pendiente):** Encargo y sitio: Ficha · sitio · programa → Diseño y evaluación: Generador + evaluador de alternativas → Ingeniería y dibujo: Opción elegida para modelo y dibujo. Verificación: Antes de elegir, mide relaciones y recorridos en condiciones comparables; conservar el programa es requisito, no un puntaje. Tomos 3, 5, 6, 7, 8.
- **Detectar y replantear escalera (Diagnóstico en copia · reparación no demostrada):** Diseño y evaluación: Niveles · hueco · descanso → Diseño y evaluación: Medición de cruces y replanteo → Ingeniería y dibujo: Contraste en ambas plantas y corte. Verificación: Detectar un desembarco bloqueado no acredita generar, adoptar o dibujar una reparación. El corte también debe preservar los niveles y vacíos. Tomos 3, 4, 5, 6.
- **Comprobar comedor y jardín (Conteo instalado · paso por confirmar):** Diseño y evaluación: Mobiliario · puertas · jardín → Diseño y evaluación: Conteo de plazas + medición del paso → Ingeniería y dibujo: Planta amueblada y medida revisable. Verificación: Separa cabida y uso: prueba el recorrido con las sillas en posición de uso. No sumar dos veces franjas compartidas. Tomos 3, 4, 7, 8.
- **Derivar fachada desde la planta (Ruta opcional · activación no verificada):** Diseño y evaluación: Orientación · accesos · planta → Diseño y evaluación: Composición de frente y privacidad → Visualización y operación: Alzado y visualización de la revisión. Verificación: Un alzado coherente dibuja vanos y volúmenes de esa revisión. Un render atractivo no prueba que la planta resultante sea mejor. Tomos 3, 4, 5, 6.
- **Coordinar planos y entrega (Documentado · cierre por expediente):** Ingeniería y dibujo: Modelo y revisión de origen → Ingeniería y dibujo: Representación y coordinación → Visualización y operación: Paquete con manifiesto y pendientes. Verificación: Un archivo puede existir sin estar listo para firma. La reapertura, la coordinación de salidas y la revisión profesional se acreditan por separado. Tomos 2, 4, 5, 6, 12.
- **Usar referencias y aprender (Aporte a diseño por medir):** Datos, agentes y gobierno: Biblioteca · fuente · memoria → Diseño y evaluación: Comparación con y sin la referencia → Datos, agentes y gobierno: Medición y decisión trazables. Verificación: Registra si la referencia solo apareció, si alteró la elección y si hubo mejora reproducible. No atribuyas al aprendizaje una diferencia de semilla, ficha o presupuesto. Tomos 3, 6, 7, 8.
- **Preparar una demo fiel (Protocolo de demostración):** Visualización y operación: Entregable comprobado y sus límites → Datos, agentes y gobierno: Comparación del alcance y piloto → Visualización y operación: Muestra y seguimiento comercial. Verificación: Usa el mismo alcance de principio a fin. Un caso visible no equivale a un servicio validado para toda obra. Tomos 6, 9, 10, 12, 13.

## Casos dibujados para entender las decisiones

[Cuaderno de pruebas dibujadas](https://gooddany-ux.github.io/lectura/coleccion-r26.html#cc-ejemplos). Son ejemplos didácticos; no afirmar que CC adoptó, dibujó o instaló una corrección a partir de una lámina.

### Una escalera que sí desembarca
- Entrada: La escalera llega a planta alta, pero la salida útil hacia el distribuidor puede quedar bloqueada.
- Conflicto: El tramo existe; el giro del descanso choca con el muro.
- Alternativa: Se abre un paso alineado con el descanso y se conserva el núcleo en este ejemplo.
- Verificación: Traza una ruta desde el último peldaño hasta el pasillo; coteja hueco, descanso y niveles en planta y corte. No basta dibujar la flecha.
- Estado: Ejemplo dibujado; la reparación automática no está demostrada.
- [Ilustración](https://gooddany-ux.github.io/lectura/coleccion-r26.html#cc-ejemplo-escalera) · Tomos 3, 4, 5, 6.

### Una mesa que cabe sin cerrar el paso
- Entrada: La mesa y sus seis sillas pueden entrar en el recinto y bloquear el camino al jardín cuando se usan.
- Conflicto: El pasillo teórico atraviesa el espacio que ocupa una silla en uso.
- Alternativa: La mesa se desplaza sin eliminar plazas: el recorrido pasa por fuera de sus franjas de uso.
- Verificación: Compara el mismo mobiliario y la misma puerta; mide el punto más estrecho con las sillas en posición de uso.
- Estado: Ejemplo dibujado; contar plazas sí está instalado, el recorrido integrado sigue por comprobar.
- [Ilustración](https://gooddany-ux.github.io/lectura/coleccion-r26.html#cc-ejemplo-comedor) · Tomos 3, 4, 7, 8.

### Un patio abierto también se comprueba en corte
- Entrada: El encargo exige patio a cielo abierto. Una etiqueta en planta baja no demuestra que el cielo quede libre.
- Conflicto: La losa de planta alta atraviesa la proyección del patio.
- Alternativa: El hueco continúa hasta arriba. El área superior útil se limita a la losa que queda.
- Verificación: Proyecta el contorno del patio en cada nivel y abre un corte por su centro. Una cubierta o un recinto dentro de esa proyección cambia el resultado.
- Estado: Ejemplo editorial inspirado en un fallo observado en copia; no es una corrección instalada.
- [Ilustración](https://gooddany-ux.github.io/lectura/coleccion-r26.html#cc-ejemplo-patio) · Tomos 3, 4, 5, 6, 8.

### Una fachada que se lee desde la planta
- Entrada: El cliente necesita privacidad en la recámara y una conexión abierta entre el área social y el jardín.
- Conflicto: La misma transparencia se repite sin atender el uso de cada recinto.
- Alternativa: El área social abre hacia el jardín; la recámara conserva luz con un vano más controlado.
- Verificación: Cruza los vanos desde planta a alzado y, si hay modelo, a la misma revisión del 3D. Compara luces y visuales sin cambiar la geometría para el render.
- Estado: Ejemplo dibujado; la ruta de fachada existe como opción, su activación no se confirmó en el cotejo.
- [Ilustración](https://gooddany-ux.github.io/lectura/coleccion-r26.html#cc-ejemplo-fachada) · Tomos 3, 4, 5, 6.

## Capas del sistema y áreas

[Vista 3D interactiva](https://gooddany-ux.github.io/lectura/coleccion-r26.html#cc-sistema-3d). Las cinco capas son una organización explicativa, no la secuencia exacta de ejecución. La base de datos y control interviene a lo largo de una corrida. Se muestran las 13 áreas con capacidades representativas, no el inventario íntegro de funciones del código.

### 00 · Base de datos y control
- Recibe: Fuentes, permisos y registros del proyecto.
- Entrega: Expediente identificable y evidencia para todas las capas.
- Conexión: Acompaña al encargo, diseño, ingeniería y entrega; no es una etapa que se agote al inicio.
- [Agentes y aprendizaje](https://gooddany-ux.github.io/areas/agentes-aprendizaje.html): Orquesta tareas y mantiene continuidad; Recupera referencias dentro del alcance; Separa memoria de mejora medida.
- [Datos y BIM](https://gooddany-ux.github.io/areas/datos-bim.html): Mantiene identidad y revisión del expediente; Relaciona fuentes, geometría y entregables; Documenta exportación e intercambio sin presumir ida y vuelta.
- [Gobierno y comercial](https://gooddany-ux.github.io/areas/gobierno-comercial.html): Delimita roles y responsabilidad; Separa capacidad demostrada de promesa; Documenta alcance del piloto y revisión profesional.

### 01 · Encargo y sitio
- Recibe: Solicitud, predio, usos y restricciones.
- Entrega: Ficha de trabajo con requisitos confirmados y datos pendientes.
- Conexión: Envía a diseño una ficha rastreable; datos y gobierno conservan la fuente.
- [Encargo y sitio](https://gooddany-ux.github.io/areas/encargo-sitio.html): Identifica predio y orientación; Ordena el encargo y condicionantes; Marca datos del sitio sin confirmar.

### 02 · Diseño y evaluación
- Recibe: Ficha, referencias, programa y criterios.
- Entrega: Alternativas medidas y razones para elegir o replantear.
- Conexión: Envía una opción a ingeniería y dibujo. Si hay conflicto, recibe la revisión para replantear sin borrar requisitos.
- [Diseño y percepción](https://gooddany-ux.github.io/areas/diseno-percepcion.html): Propone variantes de distribución; Compara relaciones y recorridos; Registra medidas y motivos de selección.
- [Interiores y muebles](https://gooddany-ux.github.io/areas/interiores-muebles.html): Arma conjuntos de mobiliario por uso; Distingue huella y espacio de uso; Comprueba pasos con piezas en uso.
- [Materialidad y física](https://gooddany-ux.github.io/areas/materialidad-fisica.html): Organiza referencias de materiales; Coordina apariencia y soporte técnico; Distingue intención visual de comprobación física.

### 03 · Ingeniería y dibujo
- Recibe: Opción adoptada y geometría identificada.
- Entrega: Modelo, plantas, cortes y fachadas coordinables.
- Conexión: Envía versiones de modelo y vistas a visualización y entrega. Informa conflictos a diseño; revisión profesional separada.
- [Estructuras](https://gooddany-ux.github.io/areas/estructuras.html): Reconoce elementos y apoyos; Coordina geometría y niveles; Separa predimensionamiento y revisión profesional.
- [Instalaciones](https://gooddany-ux.github.io/areas/instalaciones.html): Coordina espacios, equipos y especialidades; Registra comprobaciones de servicio; Distingue alcance técnico y pendientes.
- [Planos](https://gooddany-ux.github.io/areas/planos.html): Representa niveles, vanos y elementos; Deriva plantas, cortes y fachadas; Vincula cada salida a una revisión.

### 04 · Visualización y operación
- Recibe: Modelo, vistas, cantidades y fuentes de costo.
- Entrega: Salidas acordadas y manifiesto con revisiones y pendientes.
- Conexión: Consume ingeniería y dibujo; devuelve hallazgos y decisiones al expediente.
- [Visualización](https://gooddany-ux.github.io/areas/visualizacion.html): Prepara vistas y materiales desde el modelo; Organiza render y representación de la idea; Conserva correspondencia con la geometría.
- [Costos y programa](https://gooddany-ux.github.io/areas/costos-programa.html): Relaciona cantidades con precios y procedencia; Produce decisiones y estimaciones según alcance; Separa referencia preliminar y presupuesto.
- [Obra y operación](https://gooddany-ux.github.io/areas/obra-operacion.html): Organiza ejecución y entrega por alcance; Registra pendientes e hitos; Conserva archivo y trazabilidad.

## Qué contiene y cómo funciona

CC recibe un encargo y lo transforma, según el alcance y los datos disponibles, en propuestas, un modelo, documentos coordinados o entregas para revisión. El expediente conserva el vínculo entre el encargo, revisión, salidas y comprobaciones. Si una propuesta no cumple, la evaluación puede orientar un replanteo; no basta con que registre una alerta.

### 01 · Encargo y sitio
El usuario fija el objetivo; CC ordena el alcance y marca lo que falta por confirmar.
- Entrada y salida: Ficha, predio y condicionantes → programa con datos confirmados y pendientes.
- Pregunta de auditoría: ¿El predio, la revisión y las condiciones provienen de la fuente correcta?
- Tomos: 4, 5, 11. Áreas: [Encargo y sitio](https://gooddany-ux.github.io/areas/encargo-sitio.html).

### 02 · Diseño y evaluación
El área creativa propone alternativas; la evaluación compara recorridos, relaciones y uso antes de elegir.
- Entrada y salida: Programa → alternativas, mediciones y razones para elegir o replantear.
- Pregunta de auditoría: ¿La variante resuelve un recorrido real y mantiene el programa y el jardín?
- Tomos: 3, 4, 7, 8. Áreas: [Diseño y percepción](https://gooddany-ux.github.io/areas/diseno-percepcion.html); [Interiores y muebles](https://gooddany-ux.github.io/areas/interiores-muebles.html); [Materialidad y física](https://gooddany-ux.github.io/areas/materialidad-fisica.html).

### 03 · Ingeniería y dibujo
Las especialidades coordinan el modelo; dibujo representa la revisión de diseño elegida.
- Entrada y salida: Opción elegida → modelo coordinado, plantas, cortes y fachadas según alcance.
- Pregunta de auditoría: ¿Planta, corte y modelo muestran el mismo hueco, escalera y nivel?
- Tomos: 2, 4, 5, 11, 12. Áreas: [Estructuras](https://gooddany-ux.github.io/areas/estructuras.html); [Instalaciones](https://gooddany-ux.github.io/areas/instalaciones.html); [Planos](https://gooddany-ux.github.io/areas/planos.html).

### 04 · Visualización y operación
Presentación, costos y obra consumen la revisión que corresponde al encargo.
- Entrada y salida: Modelo y fuentes → vistas, cantidades, presupuesto o entrega según alcance.
- Pregunta de auditoría: ¿El manifiesto señala qué revisión originó cada archivo y qué sigue pendiente?
- Tomos: 4, 5, 6, 10, 13. Áreas: [Visualización](https://gooddany-ux.github.io/areas/visualizacion.html); [Costos y programa](https://gooddany-ux.github.io/areas/costos-programa.html); [Obra y operación](https://gooddany-ux.github.io/areas/obra-operacion.html).

### ↕ · Datos, agentes y gobierno
El expediente vincula datos, versiones y resultados. Bibliotecas, agentes y gobierno dan soporte; no todos deciden ni se activan en cada corrida.
- Entrada y salida: Referencias y registro de evidencias ↔ etapas aplicables del proyecto.
- Pregunta de auditoría: ¿La función solo está descrita, está activa en esta versión o produjo el resultado solicitado?
- Tomos: 1, 2, 5, 6, 7, 8, 9, 10, 11, 12, 13. Áreas: [Agentes y aprendizaje](https://gooddany-ux.github.io/areas/agentes-aprendizaje.html); [Datos y BIM](https://gooddany-ux.github.io/areas/datos-bim.html); [Gobierno y comercial](https://gooddany-ux.github.io/areas/gobierno-comercial.html).

El [organigrama histórico](https://gooddany-ux.github.io/lectura/jefes-y-disciplinas.html) documenta 15 instancias y 7 disciplinas en el corte del 24 de noviembre. No es inventario activo ni equivale a los 13 tomos.

## Evidencia de código vivo

- **Plazas del comedor · instalado:** Hay una cuenta compartida para auditoría y evaluación de la vivienda. Distingue una mesa arrimada de una con ambos lados disponibles. Límite: Contar plazas no acredita el recorrido al jardín con sillas en uso. Tomos 3, 5, 8.
- **Frente derivado de la planta · instalado_activacion_no_verificada:** Existe una ruta opcional que lleva el frente derivado del sitio y la planta al estudio de fachada; queda desactivada por defecto. Límite: No se comprobó que esa ruta se activara ni que mejorara la fachada en una corrida integral. Tomos 3, 4, 5.
- **Diagnóstico de desembarco · en_copia_no_instalado:** En una probeta, se identificó un descanso sin salida a los pasillos. La corrección en copia cambia la clasificación para orientar el replanteo. Límite: Identificar la causa no demuestra que el motor haya adoptado y dibujado una reparación. Tomos 3, 5, 6.
- **Validación integrada de vivienda · pendiente:** Se definió una comparación 8 × 18 m desde el encargo hasta las salidas de una misma revisión. Límite: No hay evidencia en este cotejo de mejora integral ni de aprobación profesional. Tomos 4, 5, 6, 8.

<a id="arquitectura-de-software-y-cortes"></a>
## Arquitectura de software y cortes

**Cotejo editorial adicional 2026-12-19, edición nocturna.** No sustituye el corte histórico de código vivo indicado arriba. [Mapa en el Atlas](https://gooddany-ux.github.io/lectura/coleccion-r26.html#arquitectura-software).

- **Capacidades:** 13 áreas explican qué hace el producto. **Componentes:** 12 familias de software explican responsabilidades y contratos. **Ejecución:** entradas locales y trabajadores especializados no equivalen a servicios independientes.
- **Diseño:** ficha → propuesta → medición → selección → adopción autorizada → expediente de una sola revisión → salidas cotejadas. Contar componentes no acredita que todos estén conectados ni activos.
- **Evidencia:** se contrastaron entradas, transacciones del expediente y trabajos de visualización. Se confirmó instalada una corrección del lector de encargos (334 pruebas de admisión, cero fallas); falta confirmación operativa desde la interfaz. No se acreditó el resultado integral de la vivienda 8 × 18 ni la autonomía de todo el ciclo.
- **Mantenimiento:** publicar sólo el cambio verificable, su alcance y su límite, sin código ni datos privados. Registrar por separado el corte del Atlas, la instalación del producto y la revisión del caso. El enfoque sigue siendo un producto modular local, con procesos aislados cuando está justificado.

## Estados que no deben confundirse

- **Documentado:** La fuente describe una función o una relación; no demuestra ejecución.
- **Instalado:** Existe un registro de instalación para una versión concreta; no implica activación.
- **Activo:** La ruta y la configuración usadas en la corrida permiten usarlo; no garantiza un resultado.
- **Observado:** Un caso con entradas y salida, versión y evidencia demuestra lo que ocurrió en ese alcance.
- **Revisado:** La revisión humana, y la firma cuando aplica, tienen su propio registro.
- «Sin dato» no es cero; afinidad no es calidad de diseño; exportar no demuestra ida y vuelta.
- Cita la fuente, la revisión, el caso, la medida y el límite. No extrapoles un resultado localizado a todo CC.

## Rutas de auditoría

- **Seguir un encargo (4 → 2 → 5 → 6):** ¿Qué salió de cada etapa y qué faltó?
- **Comparar dos plantas (7 → 3 → 8 → 4 → 6):** ¿La opción elegida mejora el uso sin perder condiciones?
- **Rastrear un entregable (2 → 4 → 5 → 6):** ¿Qué versión, revisión y prueba sostienen este plano o modelo?
- **Revisar alcance normativo (4 → 11 → 5 → 6 → 12):** ¿Qué fuente aplica al predio y qué falta revisar profesionalmente?
- **Revisar alcance comercial (9 → 6 → 10 → 13):** ¿Qué se ha demostrado y qué sigue siendo una hipótesis de mercado?

**Control de vivienda 8 × 18 m:** es un protocolo, no evidencia de éxito.
1. Fijar mismo encargo, lote, ficha, versión/condición, semilla y presupuesto de búsqueda.
2. Sostener dos niveles, tres recámaras (una en PB), jardín separado de maniobras y sin puerta directa cochera–recámara.
3. Verificar a pie banqueta–acceso con cochera ocupada y comedor–jardín con sillas en uso.
4. Cotejar escalera, descanso, hueco y niveles en ambas plantas y en corte; comprobar fachadas y 3D si se generaron.
5. Separar detectó, propuso, adoptó y dibujó. Conservar las razones de rechazo y no contar «sin dato» como cero.

## Siete rutas conectadas

### Del encargo a la ficha
¿Qué necesita saber CC antes de decidir?

Ejemplo: Una remodelación llega con fotos, pero sin levantamiento: CC separa las decisiones que puede explorar de las medidas que todavía faltan.

1. T01: Define quién solicita y qué autoridad tiene el dato.
2. T04: Aterriza programa, sitio y alcance; marca los faltantes.
3. T02: Vincula la orden con la revisión correcta del expediente.
4. T11: Distingue referencia normativa de condición confirmada del predio.

Qué evidencia pedir: Ficha reabierta con las mismas condiciones y pendientes. Una suposición no debe aparecer como requisito del cliente.

### Por qué gana una planta
¿Qué mide CC antes de elegir una distribución?

Ejemplo: Una mesa puede caber y aun así bloquear la salida al jardín. El jardín no puede recuperarse a costa de borrar una recámara.

1. T07: Recupera referencias de actividad y dimensiones con procedencia.
2. T03: Propón variantes comparables y revisa qué cambia en el espacio.
3. T08: Mide ocupación, uso realmente accesible y recorrido; declara qué falta.
4. T05: Sigue la función que consume la medición, no solo la que la registra.
5. T06: Compara evidencias sin confundir detección, propuesta y adopción.

Qué evidencia pedir: Misma ficha, semilla y presupuesto; evidencia de planta y corte para la escalera y recorrido con el mobiliario en uso. Caso 8 × 18 m aún pendiente.

Ver: [Cómo mide CC los recorridos](https://gooddany-ux.github.io/lectura/laberinto-recorridos.html), [Paso entre muebles](https://gooddany-ux.github.io/lectura/coleccion-r26.html#paso-entre-muebles), [Variables en el diseño](https://gooddany-ux.github.io/lectura/coleccion-r26.html#variables-en-el-diseno).

### Del modelo al paquete
¿Cómo sé que lo que veo es la misma revisión?

Ejemplo: Si cambió el hueco de la escalera, revisa planta, corte y modelo. Un render más reciente no vuelve vigente un plano incompatible.

1. T02: Ubica expediente, revisión y adaptadores técnicos.
2. T04: Reabre el proyecto con los resultados que realmente se produjeron.
3. T05: Separa consumidores previstos de llamadas y formatos comprobados.
4. T06: Ubica prueba, recibo y límites de la salida.
5. T12: Define qué puede demostrar y revisar el profesional.

Qué evidencia pedir: Manifiesto por archivo, versión y revisión de origen. Demuestra reabrir y editar antes de afirmar ida y vuelta.

Ver: [Continuidad de la entrega](https://gooddany-ux.github.io/lectura/coleccion-r26.html#continuidad-entrega), [Datos e interoperabilidad](https://gooddany-ux.github.io/areas/datos-bim.html).

### ¿El cambio ya funciona?
¿Qué hay entre un paquete entregado y un resultado real?

Ejemplo: Un cambio de comedor puede quedar instalado sin que se haya demostrado que un usuario camine al jardín con las sillas en uso.

1. T01: Responsabilidad y alcance acordados.
2. T02: Contrato de entrada y consumidor que lo invoca.
3. T05: Admisión, prueba de impacto y registro de versión.
4. T06: Comprobar activación y resultado reproducible, no solo presencia.
5. T04: Reabrir la salida y asociarla a la revisión usada.

Qué evidencia pedir: Registro y prueba deben ser de la misma versión y del camino del usuario. Instalado ≠ activo ≠ observado.

### ¿Aprendió o solo recordó?
¿La memoria cambió realmente una decisión para bien?

Ejemplo: Una referencia de distribución puede aparecer primero sin hacer que la variante elegida sea mejor.

1. T07: Identificar referencia, procedencia e intervención.
2. T03: Correr alternativas comparables con y sin apoyo.
3. T08: Medir cambios de uso, distancias y cobertura con el mismo criterio.
4. T06: Guardar decisiones, tiempos y errores; no extrapolar de un caso.

Qué evidencia pedir: Separa recuperación de información, sugerencia, cambio de selección y mejora medida.

### Del predio a la revisión profesional
¿Qué dato aplica a este proyecto y quién lo valida?

Ejemplo: Un dato municipal sugerido sirve para explorar; no acredita jurisdicción, uso del suelo ni una licencia.

1. T04: Identifica predio, zona, fuente y fecha.
2. T07: Ubica biblioteca de referencia y distingue contexto de dato confirmado.
3. T11: Separa normativa de referencia, aplicabilidad y trámite del caso.
4. T06: Conserva comprobaciones y datos pendientes.
5. T12: Deja visible lo que debe revisar o suscribir el profesional.

Qué evidencia pedir: Documento del predio y revisión profesional identificables. Ni el índice ni un PDF generado sustituyen la revisión.

Ver: [Del predio al plano](https://gooddany-ux.github.io/lectura/coleccion-r26.html#del-predio-al-plano).

### De lo comprobado a la oferta
¿Qué puede ofrecerse sin prometer más de lo demostrado?

Ejemplo: Una demo puede mostrar una distribución y sus comprobaciones. No debe venderla como proyecto ejecutivo integral si eso no está verificado.

1. T09: Compara soluciones por tarea y tipo de cliente.
2. T06: Exige una muestra reproducible y su límite.
3. T10: Acota el piloto y las condiciones para ampliarlo.
4. T13: Convierte solo la capacidad demostrada en mensaje comercial.

Qué evidencia pedir: Una tarea, un entregable revisable y condiciones claras del piloto; sin afirmaciones de autonomía absoluta.

## Síntesis y conexiones de los 13 tomos

### T01 · Arquitectura general y gobierno
- **Pregunta:** ¿Quién decide y quién comprueba?
- **Qué aporta:** Distingue a quien formula el encargo, a quien coordina la ejecución y a quien revisa la salida. Que un área proponga un cambio no acredita que esté instalado.
- **Comprueba:** Separar propietario de la decisión, responsable del módulo y verificador.
- **Conecta con:** T02, T05, T06 (lectura complementaria, no llamada de código).
- **Localizador:** pp. 2–3, 32–33. [Lectura pública](https://gooddany-ux.github.io/lectura/mapa.html)

### T02 · Ingeniería de software e integraciones
- **Pregunta:** ¿Qué sucede después de una orden?
- **Qué aporta:** Interfaz, voz o conector reciben una orden; el servicio la relaciona con la revisión del expediente y con el adaptador correspondiente. El código en disco y la versión de una sesión abierta no siempre coinciden.
- **Comprueba:** Reabrir el expediente y confirmar versión antes de comparar resultados.
- **Conecta con:** T04, T05 (lectura complementaria, no llamada de código).
- **Localizador:** pp. 2–5, 192–194. [Lectura pública](https://gooddany-ux.github.io/lectura/nucleo-lenguajes.html)

### T03 · Diseño, evaluación y aprendizaje
- **Pregunta:** ¿Por qué gana una planta?
- **Qué aporta:** El diseño genera alternativas; el juicio las compara con el mismo programa y predio. Recorridos, ocupación y usos deben medirse antes de sostener que una variante es mejor.
- **Comprueba:** Distinguir propuesta, descarte, adopción y representación. La afinidad de una referencia no mide calidad.
- **Conecta con:** T07, T08, T06 (lectura complementaria, no llamada de código).
- **Localizador:** pp. 160–166, 178. [Lectura pública](https://gooddany-ux.github.io/lectura/aprendizaje.html)

### T04 · Uso, interfaz y lectura de planos
- **Pregunta:** ¿Cómo retomo un trabajo, y qué se entregó?
- **Qué aporta:** La continuidad se vincula a la corrida y al expediente. El manifiesto explica de qué revisión salió cada archivo; cerrar una corrida no implica que todas las salidas estén aprobadas.
- **Comprueba:** Reabrir un plano, modelo o vista y cotejar su revisión con la esperada.
- **Conecta con:** T02, T05, T06 (lectura complementaria, no llamada de código).
- **Localizador:** pp. 209–215, 227–229. [Lectura pública](https://gooddany-ux.github.io/lectura/recorrido.html)

### T05 · Referencia técnica, módulos y pruebas
- **Pregunta:** ¿Dónde está una función y qué cubrió la prueba?
- **Qué aporta:** El censo organiza entradas por área primaria y temas secundarios; una etiqueta temática no prueba que una función se llame. La revisión por impacto tiene un alcance delimitado.
- **Comprueba:** Localizar propietario, consumidor y evidencia del camino que sí se ejecutó.
- **Conecta con:** T02, T06 (lectura complementaria, no llamada de código).
- **Localizador:** pp. 675–676, 691–693. [Lectura pública](https://gooddany-ux.github.io/lectura/guia-tematica.html)

### T06 · Evidencia, tesis y validación profesional
- **Pregunta:** ¿Qué está demostrado?
- **Qué aporta:** Una prueba puede acreditar guardar y recuperar un plan sin ejecutarlo. Reabrir salidas de un borrador acredita accesibilidad de esos archivos, no que ya se resolvieran la escalera, el sitio y la fachada.
- **Comprueba:** Registrar versión, entrada, resultado, evidencia y lo que quedó por evaluar.
- **Conecta con:** T03, T04, T05, T12 (lectura complementaria, no llamada de código).
- **Localizador:** pp. 176–177. [Lectura pública](https://gooddany-ux.github.io/lectura/estado-instalacion.html)

### T07 · Bibliotecas, datos y conocimiento
- **Pregunta:** ¿De dónde viene una referencia?
- **Qué aporta:** Disponible, convertido, elegido y usado son estados diferentes. Guarda procedencia y permisos por separado; un valor de afinidad no convierte la referencia en criterio probado.
- **Comprueba:** Verificar que el motor leyó la referencia pertinente y qué cambió tras usarla.
- **Conecta con:** T03, T06, T08 (lectura complementaria, no llamada de código).
- **Localizador:** pp. 61–64. [Lectura pública](https://gooddany-ux.github.io/lectura/precios-bibliotecas-leyes.html)

### T08 · Catálogo de variables y medidores
- **Pregunta:** ¿Cómo se obtiene una calificación?
- **Qué aporta:** Una variable necesita dato de entrada, unidad, fórmula o umbral y resultado. Si falta un dato, se registra como pendiente; pertenecer al catálogo no significa que se haya medido en ese proyecto.
- **Comprueba:** Comparar solo criterios medidos con igual definición y explicar cobertura.
- **Conecta con:** T03, T05, T06, T07 (lectura complementaria, no llamada de código).
- **Localizador:** pp. 2–5, 130–132. [Lectura pública](https://gooddany-ux.github.io/lectura/coleccion-r26.html#variables)

### T09 · Mercado y competencia
- **Pregunta:** ¿Con qué alternativa comercial se compara CC?
- **Qué aporta:** Una comparación útil usa el mismo encargo, alcance, entregable y fecha. Diseño, revisión normativa y documentación son tareas diferentes.
- **Comprueba:** Comparar calidad y tiempo por tarea; no inferir demanda de una demostración.
- **Conecta con:** T06, T10, T13 (lectura complementaria, no llamada de código).
- **Localizador:** pp. 85–86. Síntesis del índice maestro, PDF no publicado.

### T10 · Modelo comercial, SaaS e inversión
- **Pregunta:** ¿Se puede cobrar y sostener?
- **Qué aporta:** Separar costo del expediente, participación humana, cómputo y soporte del costo de sostener el producto. Un piloto y una contratación repetida aportan más evidencia que un escenario financiero.
- **Comprueba:** No publicar costos privados; validar condiciones y repetición con un piloto acotado.
- **Conecta con:** T05, T09, T13 (lectura complementaria, no llamada de código).
- **Localizador:** pp. 120–121. Síntesis del índice maestro, PDF no publicado.

### T11 · Marco normativo y expediente jurídico
- **Pregunta:** ¿Qué regla aplica a este predio?
- **Qué aporta:** Las referencias municipales son orientativas. El dictamen específico aporta autoridad a los campos que sí cubre; una tabla de zona no acredita un permiso.
- **Comprueba:** Cotejar jurisdicción, uso, pieza documental y pendientes, sin publicar el expediente legal.
- **Conecta con:** T04, T06, T12 (lectura complementaria, no llamada de código).
- **Localizador:** pp. 203. Síntesis del índice maestro, PDF no publicado.

### T12 · DRO, colegios y demostración profesional
- **Pregunta:** ¿Qué le toca al profesional?
- **Qué aporta:** Una demostración técnica y la revisión para firma son actos distintos. Un caso debe indicar alcance, revisión, datos faltantes y quién revisa antes de usar la entrega profesionalmente.
- **Comprueba:** Mostrar el comprobante de revisión; no tratar la demo como licencia o firma.
- **Conecta con:** T06, T11, T13 (lectura complementaria, no llamada de código).
- **Localizador:** pp. 23–24. Síntesis del índice maestro, PDF no publicado.

### T13 · Publicidad y ventas
- **Pregunta:** ¿Qué se puede prometer?
- **Qué aporta:** Relacionar el problema del cliente con una demo del mismo alcance y con el piloto. Demo realizada, piloto pagado y repetición son estados distintos.
- **Comprueba:** Mostrar artefactos comprobados y declarar funciones fuera del alcance.
- **Conecta con:** T09, T10, T12 (lectura complementaria, no llamada de código).
- **Localizador:** pp. 35–36. [Lectura pública](https://gooddany-ux.github.io/lectura/brief-publicidad.html)

Este material no da acceso al programa ni publica código, expedientes, credenciales o PDFs completos.

## Lámina didáctica P-01: patio a cielo abierto

[Portada y lámina](/lectura/coleccion-r26.html#atlas-lamina-patio) con [planta](/lectura/coleccion-r26.html#atlas-patio-planta), [corte](/lectura/coleccion-r26.html#atlas-patio-corte) y [axonometría](/lectura/coleccion-r26.html#atlas-patio-axo). El mismo identificador P-01 vincula el objeto didáctico. La [ficha de patio](/lectura/coleccion-r26.html#cc-esp-patio) describe el espacio; el [cotejo de huecos y vanos](/lectura/coleccion-r26.html#cc-impacto-patio) registra evidencia y límites por separado. La lámina no es un resultado del motor ni una comprobación de proyecto.

### Lámina de macroetapas y capas

La [lámina 3 × 3](/lectura/coleccion-r26.html#mac-seccion) organiza en columnas Diseñar, Coordinar y Construir. En filas, Datos/BIM, Agentes/aprendizaje y Gobierno/evidencia. Los nueve cruces enlazan a sus explicaciones; no constituyen nueve etapas ni nueve constataciones de instalación. La secuencia editorial es: mapa → etapa (entrada, salida y áreas) → responsabilidad transversal → comprobación y fuentes. Los estados del Plan Único quedan en su tablero separado.

### Primera lectura para ingeniería de software

[Recorrido inicial](/lectura/coleccion-r26.html#primera-lectura-ingenieria). Empieza por un [caso didáctico](/lectura/coleccion-r26.html#eg-caso), sigue los [traspasos entre macroetapas](/lectura/coleccion-r26.html#eg-proceso), consulta las [responsabilidades funcionales](/lectura/coleccion-r26.html#eg-responsables) y coteja la [evidencia y sus límites](/lectura/coleccion-r26.html#eg-prueba). Es una introducción pública, no describe las llamadas, reglas privadas o instrucciones de arranque del producto.
