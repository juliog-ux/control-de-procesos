# PR-VENT-007 · Gestionar órdenes y cotizaciones de venta o servicio

Suspensiones Caracas · Dirección de Operaciones → Departamento de Ventas → Gestión de ventas

Versión 1.0 · 18/12/2026 · Versión documental vigente. Validación operativa pendiente; contenido parcial donde se indica.

Estado del levantamiento: BPMN preliminar · revisión. Aprobador y dueño formal: pendientes de confirmación.

## 1. Objetivo

Documentar el alcance respaldado de «Gestionar órdenes y cotizaciones de venta o servicio» y conservar las preguntas necesarias para completar su procedimiento.

## 2. Alcance

Gestionar la cotización y la orden comercial/de servicio: datos, propuesta, aprobación del cliente y actualización de la orden.

Los participantes relatados no representan una asignación formal. Para 008 y 009 la ubicación en Ventas es provisional.

## 3. Referencias y políticas

Ficha de Ventas v1.6, secciones 0, 2.1 y 2.2; estructura aprobada NT-EMP-5-030; entrevistas y comparación 026–027; contraste y aclaraciones 028–029. Las aclaraciones del 029 son documentales, sin consultas nuevas ni pruebas. No existen políticas adicionales aprobadas en este documento.

## 4. Definiciones

As-Is: trabajo relatado en las fuentes. Pendiente: dato o decisión sin validación suficiente. El prefijo PR conserva el identificador y no acredita aprobación.

## 5. Roles y RACI

Vendedores y Saraí; Mecánica, Almacén y Compras como interfaces

RACI formal pendiente de aceptación por las áreas; no se asignan aprobadores por inferencia.

## 6. Desarrollo As-Is

### Actividades y registros respaldados

| N.º | Actividad relatada o límite documental | Participación / registros |
|---|---|---|
| 1 | Tomar datos del cliente y vehículo y gestionar la orden de revisión | Vendedores y Saraí; Mecánica, Almacén y Compras como interfaces |
| 2 | Recibir diagnóstico, lista, fotos y videos de Mecánica | Ver roles y evidencia complementaria |
| 3 | Preparar lista de repuestos y manos de obra y comunicar opciones al cliente | Ver roles y evidencia complementaria |
| 4 | Consultar por grupo Gestión disponibilidad y costos en casos especiales | Ver roles y evidencia complementaria |
| 5 | Compartir orden y precios en grupos de órdenes y detalles | Ver roles y evidencia complementaria |
| 6 | Completar la carga con apoyo relatado de Saraí y verificar precios con vendedores | Ver roles y evidencia complementaria |

**Entradas y salidas:** Datos y diagnóstico → cotización y orden en Odoo y grupos relatados.

La numeración ordena la descripción documental; las secuencias inciertas permanecen abiertas.


### Cotización · Posible actividad de FL-VENT-007

1. Para una revisión o servicio se toman datos y se pasa una orden de revisión. Mecánica revisa el vehículo y reporta hallazgos mediante una lista, fotografías y videos.
2. Ventas envía al cliente el diagnóstico, con correcciones de redacción si hacen falta. Para vehículos y productos habituales prepara una lista de repuestos y manos de obra con sus precios; presenta opciones y prioridades sin obligar a contratar el servicio completo. Los precios y su presentación dependen de lo acordado con el cliente; confirmar tratamiento fiscal y autorización de descuentos con Administración.
3. Si es un producto no disponible, vehículo poco habitual o pieza original solicitada, Ventas pasa al grupo Gestión la lista de productos y datos del vehículo, incluido VIN cuando corresponde. Almacén consulta proveedores y devuelve cotizaciones; Ventas selecciona opciones y comunica al cliente los precios de venta.
4. Si no se consigue una pieza, se puede ofrecer que el cliente la aporte y la empresa cobre la mano de obra; el precio puede variar. Los montos citados en la entrevista son ejemplos, no tarifas.

**Plantilla:** Saraí matiza la respuesta inicial: sí existe una lista de cotización elaborada a partir del diagnóstico, pero no confirma una plantilla formal estandarizada. Revisar un ejemplo real con Carlos y Pablo. Los tiempos dependen de disponibilidad y proveedores; la respuesta puede llegar durante el día o la semana, sin promedio validado.

### FL-VENT-007 · Generar y mantener la orden

Se solicitan nombre y apellido, cédula, teléfono, correo y datos del vehículo: modelo, año, color y placa; cuando el cliente desconoce la placa, se espera la fotografía de Taller. Con el cliente creado en Odoo se gestiona una venta de detal o servicio. Confirmar campos obligatorios y tratamiento cuando no se dispone de un dato.

La orden y precios se comparten por el grupo de órdenes; después se copia la información al grupo de detalles, donde participa Taller. Según la entrevistada, Samuel no pertenece a esos dos grupos y hace seguimiento de sus servicios con apoyo de Pablo o Carlos. Cuando los vendedores están en Taller o trasladando vehículos, Almacén puede pasar a Saraí información de repuestos para que los cargue; los precios pendientes se confirman o actualizan con los vendedores.

Si un producto ya expedido quedó en una orden confirmada, Saraí dice que no puede quitarlo y la orden conserva líneas que ya no corresponden; la factura se limita a lo expedido y seleccionado. Revisar un caso en Odoo y el flujo autorizado de corrección o devolución: la entrevista no demuestra una imposibilidad técnica general. El volumen mencionado oscila entre tres o cuatro y veinte o más órdenes diarias; la extrapolación semanal de más de 120 surge como cálculo conversacional, no como medición.

### Relaciones y excepciones

Consultar ficha, sección 2.2, para las diferencias con INT_A, INT_B, cobros, comisiones, mano de obra y garantías. Las secuencias del panel no sustituyen el relato. No se define un To-Be nuevo.

## 7. Diagrama

Modelo editable vigente: PR-VENT-007.bpmn, junto a este procedimiento. La lámina VENT-007.svg y el PDF conjunto están en NT-EMP-5-031_Diagramas. La revisión visual completa, apertura independiente y validación operativa siguen pendientes.

## 8. Indicadores

Sin indicadores, metas o frecuencias aprobados para este procedimiento. Las estimaciones de entrevista no son mediciones.

## 9. Control de cambios

0.1 · 18/12/2026 · Primera documentación parcial.

1.0 · 18/12/2026 · Versión documental vigente; modelo editable ubicado junto al procedimiento. Validación operativa pendiente.

## 10. Anexos y validaciones

**Pendientes específicos:** Plantilla, campos obligatorios, autorizaciones, aprobación parcial/rechazo y corrección de líneas; INT_A e INT_B son referencias.

Conservar las preguntas y evidencias de NT-EMP-5-029 y ficha, secciones 4–5. Antes de aprobar: confirmar pasos, responsable y suplente, entradas, salidas, sistemas, decisiones y evidencia de un caso. Para 005 aclarar operación del CRM y seguimiento informal; para 021 confirmar ejecución. No se reutilizan códigos integrados o retirados.
