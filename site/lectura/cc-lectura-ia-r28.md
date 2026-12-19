# CC Arquitectura · Lectura para una IA y auditoría humana

Edición pública: CC-WEB-20261219-ATLAS-INTEGRADO-R28. Fecha editorial 2026-12-19. [Mapa y auditoría](https://gooddany-ux.github.io/lectura/coleccion-r26.html#mapa-auditoria) · [Datos JSON](https://gooddany-ux.github.io/lectura/cc-auditoria-r28.json).

## Cómo interpretar este corte

- **R26:** la base web conserva su corte del 7 de diciembre de 2026. [Índice técnico base](https://gooddany-ux.github.io/coleccion-r26.json).
- **R28:** índice maestro v3; Tomo 01 de una edición local del 16 de diciembre, Tomos 02–13 de los archivos recibidos. [Índice público y límites de acceso](https://gooddany-ux.github.io/lectura/coleccion-r26.html#tomos). Los anexos no se cuentan como tomos.
- **Código vivo:** observación puntual 2026-12-19, 12:57 Uruapan. Revisión local de solo lectura del producto activo, coincidencia de huellas en tres componentes consultados, recibos y estado de paquetes. Síntesis pública; no expone código ni registros privados. Muestra de diseño, evaluación y mobiliario; no es una auditoría exhaustiva ni telemetría.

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
