# CC Arquitectura · Lectura para una IA y auditoría humana

Edición pública: CC-WEB-20261219-MAPA-R28. Fecha editorial 2026-12-19. [Mapa y auditoría](https://gooddany-ux.github.io/lectura/coleccion-r26.html#mapa-auditoria) · [Datos JSON](https://gooddany-ux.github.io/lectura/cc-auditoria-r28.json).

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

## Referencia de los 13 tomos

1. **Arquitectura general y gobierno**. Organigrama, responsabilidades y arquitectura integral. Páginas de entrada: 2–3, 25–33, 71. [Lectura pública](https://gooddany-ux.github.io/lectura/mapa.html)
2. **Ingeniería de software e integraciones**. Núcleo, lenguajes, coordenadas, visor e intercambio. Páginas de entrada: 2–5, 192–194. [Lectura pública](https://gooddany-ux.github.io/lectura/nucleo-lenguajes.html)
3. **Diseño, evaluación y aprendizaje**. Director, variantes, juicio y trabajo nocturno. Páginas de entrada: 2–5, 160–166, 178, 185–187. [Lectura pública](https://gooddany-ux.github.io/lectura/aprendizaje.html)
4. **Uso, interfaz y lectura de planos**. Recorrido del encargo, sitio, diagnóstico y entrega. Páginas de entrada: 2–5, 209–215, 227–229. [Lectura pública](https://gooddany-ux.github.io/lectura/recorrido.html)
5. **Referencia técnica, módulos y pruebas**. Áreas, componentes, órdenes, formatos y control por impacto. Páginas de entrada: 2–5, 666–676, 691–693. [Lectura pública](https://gooddany-ux.github.io/lectura/guia-tematica.html)
6. **Evidencia, tesis y validación profesional**. Método, alcance de pruebas y evaluación con usuarios externos. Páginas de entrada: 2–5, 175–177. [Lectura pública](https://gooddany-ux.github.io/lectura/estado-instalacion.html)
7. **Bibliotecas, datos y conocimiento**. Fuentes, lectores, glosarios y referencias de diseño. Páginas de entrada: 2–5, 58–64. [Lectura pública](https://gooddany-ux.github.io/lectura/precios-bibliotecas-leyes.html)
8. **Catálogo de variables y medidores**. Fichas con medidas, fórmulas, fuentes y localizadores. Páginas de entrada: 2–5, 130–132. [Lectura pública](https://gooddany-ux.github.io/lectura/coleccion-r26.html#variables)
9. **Mercado y competencia**. Comparación por tarea y demanda residencial. Páginas de entrada: 1–3, 85–86. Ficha editorial; PDF no publicado.
10. **Modelo comercial, SaaS e inversión**. Piloto, escenarios económicos y condiciones para escalar. Páginas de entrada: 1–3, 120–121. Ficha editorial; PDF no publicado.
11. **Marco normativo y expediente jurídico**. Capas normativas y material reservado para consulta profesional. Páginas de entrada: 1–3, 203. Ficha editorial; PDF no publicado.
12. **DRO, colegios y demostración profesional**. Validación con profesionales y alcance territorial. Páginas de entrada: 1–3, 23–24. Ficha editorial; PDF no publicado.
13. **Publicidad y ventas**. Propuesta, demostración y primer piloto. Páginas de entrada: 1–3, 35–36. [Lectura pública](https://gooddany-ux.github.io/lectura/brief-publicidad.html)

Este material no da acceso al programa ni publica código, expedientes, credenciales o PDFs completos.
