# Ficha de levantamiento · Departamento Ventas

**Suspensiones Caracas / Neutropia** · Dirección de Operaciones › Ventas (código VENT) · Versión 1.6 (en revisión) · 18/12/2026

| | |
|---|---|
| **Documento** | Ficha de levantamiento del departamento Ventas, consolidada por proceso (IDs 001 a 023 de la matriuska) |
| **Áreas** | 01 Gestión de clientes · 02 Gestión de ventas · 03 Gestión interna. Marketing es una función independiente (015 a 017) |
| **Fuente principal** | Prediagnóstico **DX-VENT-001** (una respuesta de Sarahy Vazquez) y entrevista de Saraí con Julio (fecha no indicada en la transcripción) |
| **Elabora** | Julio César González, PM y Analista de Procesos |
| **Estado** | **En revisión:** estructura aprobada por Julio; procedimientos y diagramas preliminares pendientes de contraste con las áreas involucradas. |
| **Aprobador del departamento** | *Por completar* (el departamento no tiene líder desde la salida de Rosanna; pendiente con Valeria) |
| **Plan de referencia** | `00_Metodologia/05_Plan_de_levantamiento_Ventas_13-11-2026.md` |
| **Ficha de la dirección** | `../Fichas-de-levantamiento/Ficha-de-levantamiento_Direccion-de-Operaciones_v1_24-11-2026.md` |
| **Versión anterior** | `Fichas-de-levantamiento/Versiones_anteriores/FL-VENT-001_a_023_Ventas_por-proceso.md` (v1.0, 16/11/2026). El contenido no cambió; cambió el encabezado |

> **Cómo leer esta ficha.** Cada proceso muestra lo que respondió el formulario: si se hace, quién lo hace según la respuesta, dónde queda registrado y qué se traba. Los **pasos** no estaban en el formulario; los aportados por la entrevista se desarrollan en la sección 2.1 y siguen pendientes de validación. Nada de lo que no conste en las fuentes se rellena con supuestos. Cuando una respuesta contradice al Documento Maestro de Ventas o al plan, se marca en la sección 5.

---

## 0. Estructura aprobada y decisiones · 11/12/2026

Esta sección prevalece sobre el inventario histórico. La estructura fue aprobada por Julio; su descripción operativa y los diagramas siguen pendientes de validación.

**Confirmación del 18/12/2026:** Julio aprobó conservar la estructura de tres áreas y diez procesos, con el nombre **Gestión interna**. Los procesos 008 y 009 se mantienen provisionalmente en Ventas, pendientes de validar su responsable y ubicación con Almacén y Servicios. Los estados de 005 y 021, y la independencia de Marketing con ubicación por decidir, se conservan según la propuesta. Esta decisión no supone validación operativa de las áreas. En los diagramas y fichas siguientes se contrastarán las relaciones con los macroprocesos interdepartamentales existentes, incluida la orden de servicio.

| Área | ID | Proceso | Estado |
|---|---|---|---|
| Gestión de clientes | PR-VENT-001 | Atender consultas de clientes | Diagrama parcial · por validar |
| Gestión de clientes | PR-VENT-005 | Dar seguimiento a oportunidades de venta | No operativo actualmente |
| Gestión de clientes | PR-VENT-013 | Gestionar la atención posventa | Por levantar · garantías, opiniones e incidencias |
| Gestión de ventas | PR-VENT-007 | Gestionar órdenes y cotizaciones de venta o servicio | BPMN preliminar · revisión |
| Gestión de ventas | PR-VENT-008 | Gestionar el despacho de repuestos | Por revisar responsables y ubicación |
| Gestión de ventas | PR-VENT-009 | Gestionar la entrega del vehículo | Por revisar responsables y ubicación |
| Gestión de ventas | PR-VENT-010 | Gestionar la facturación y el cobro de ventas | BPMN preliminar · por validar |
| Gestión interna | PR-VENT-018 | Gestionar la apertura y el cierre de caja | BPMN básico · por validar |
| Gestión interna | PR-VENT-019 | Elaborar y comunicar reportes de ventas | BPMN preliminar · por validar |
| Gestión interna | PR-VENT-021 | Capacitar al equipo de ventas | Por levantar · operación por confirmar |

**Trazabilidad:** 002, 003 y 004 se integran en 001; 006 en 007; 011 en 010; 012 y 014 en 013. El 020 deja de ser proceso y sus controles se ubican en 007, 010 y 019 cuando correspondan; la coordinación de carga queda por definir. El 022 se retira como proceso y sus modalidades se conservan. Los IDs retirados no se reutilizan. El 023 sigue provisional mientras se valida su integración como actividad de 010.

**Diagramas:** paquete vigente NT-EMP-5-031_Diagramas/Diagramas_Ventas_18-12-2026.pdf, con diez modelos borradores. Revisiones visuales, apertura independiente y validación operativa pendientes.

---

## 1. Contexto del departamento (según el prediagnóstico)

| Tema | Respuesta |
|---|---|
| Rol de la persona que responde | Facturar, cargar órdenes, cargar pagos y confirmarlos, cierre de caja, verificar que las órdenes estén bien, pasar los resúmenes diarios a Génesis, ayudar a Administración a cargar compras y actualizar los grupos. Según el día, apoyo a Administración y, si hay disponibilidad, responder redes |
| Quién ya no trabaja en Ventas | Ashley y Rosanna (marcadas en el formulario) |
| Personas de fuera de Ventas que condicionan el día | Almacén y Administración |
| Caso real de un cliente que vino antes | Un cliente renuente: Samuel le abrió la orden y le tomó los datos; después el cliente dijo que ya había venido antes, se pasó la orden y el cliente bajó a la revisión |

**Personas que aparecen en las respuestas:** Samuel, Carlos, Pablo, Sarah, Ismael, Guillermo. Son las mismas que el plan de levantamiento, salvo por la identidad de Sara (ver sección 5, punto 1).

---

## 2. Procesos del prediagnóstico (referencia histórica)

**Referencia histórica:** la tabla conserva las respuestas originales, no es la estructura actual. Los IDs 002, 003, 004, 006, 011, 012, 014, 020 y 022 se retiraron como procesos por decisión de Julio; ver la sección 0. La columna «Quién lo hace» recoge las personas marcadas en el formulario. «Otro / nadie» significa que la respuesta fue esa opción.

### Grupo 01 · Gestión de clientes y oportunidades

| ID | Proceso | ¿Se hace hoy en Ventas? | Quién lo hace (según respuesta) | Dónde queda registrado | Lo que más se traba o se pierde |
|---|---|---|---|---|---|
| **FL-VENT-001** | Atender al cliente online | Sí | Samuel, Carlos, Pablo | WhatsApp | Por pedir números de teléfono a todos los clientes que llegan a tienda, aunque no estén interesados (ver nota en 002) |
| **FL-VENT-002** | Atender al cliente en tienda | Sí | Samuel, Carlos, Pablo, Sarah | Odoo | Ver caso real del grupo 01 (cliente que ya había venido) |
| **FL-VENT-003** | Atender al cliente en taller | Sí | Carlos, Pablo, Ismael, Guillermo | De palabra o por radio | *Por completar* |
| **FL-VENT-004** | Atender al cliente por canales generales | Sí | Samuel, Carlos, Pablo, Sarah, Ismael, Guillermo | WhatsApp | *Por completar* |
| **FL-VENT-005** | Gestionar oportunidades de venta | A veces | Carlos, Pablo | Odoo | *Por completar* |
| **FL-VENT-012** | Solicitar opinión del cliente tras el servicio | Sí | Samuel, Carlos, Pablo, Sarah | WhatsApp | *Por completar* |
| **FL-VENT-013** | Atender reclamos de garantía | Sí | Otro / nadie (ver sección 5) | WhatsApp | *Por completar* |
| **FL-VENT-014** | Resolver quejas e incidencias de clientes | A veces | Otro / nadie (ver sección 5) | WhatsApp | *Por completar* |

**Caso real reportado (001):** el cliente renuente de la sección 1. Es el único caso paso a paso del formulario.

### Grupo 02 · Concretación de venta

| ID | Proceso | ¿Se hace hoy en Ventas? | Quién lo hace (según respuesta) | Dónde queda registrado | Lo que más se traba o se pierde |
|---|---|---|---|---|---|
| **FL-VENT-006** | Elaborar presupuesto y pedido de venta | Sí | Samuel, Carlos, Pablo, Sarah | WhatsApp | Los clientes no piensan en hacer una compra grande, les parece caro, o las actitudes del taller durante el proceso |
| **FL-VENT-007** | Generar la orden de servicio | Sí | Samuel, Carlos, Pablo, Sarah | WhatsApp | *Por completar* |
| **FL-VENT-008** | Despachar repuestos | Sí | Otro / nadie (ver sección 5) | WhatsApp | Se descubren repuestos equivocados tarde (marcado como problema mayor) |
| **FL-VENT-009** | Entregar el vehículo | Sí | Ismael, Guillermo | De palabra o por radio | *Por completar* |
| **FL-VENT-010** | Facturar y cobrar | Sí | Sarah | Odoo | *Por completar* |
| **FL-VENT-011** | Dar seguimiento a cuentas por cobrar | Sí | Sarah | Odoo | *Por completar* |
| **FL-VENT-023** | Confirmar pagos (*provisional*) | Sí | Sarah | Odoo | *Por completar*. El ID 023 sigue provisional según el plan |

**Nota del grupo:** a la pregunta de qué se traba en este grupo, la respuesta fue que los clientes no piensan en hacer una gran compra o les parece caro el producto. Para el caso real, la respuesta fue que «normalmente lo gestionan los muchachos» (no lo detalló).

### Grupo 03 · Gestión interna

| ID | Proceso | ¿Se hace hoy en Ventas? | Quién lo hace (según respuesta) | Dónde queda registrado | Lo que más se traba o se pierde |
|---|---|---|---|---|---|
| **FL-VENT-018** | Abrir y cerrar la caja de la tienda | Sí | Carlos, Sarah | WhatsApp | *Por completar*. Ver cierre de caja en la sección 1 |
| **FL-VENT-019** | Elaborar reportes de ventas | Sí | Carlos, Sarah | Odoo | *Por completar* |
| **FL-VENT-020** | Monitorear el control interno de ventas | A veces | Carlos | De palabra o por radio | *Por completar* |
| **FL-VENT-021** | Capacitar al equipo de ventas | **No se hace** | Carlos, Pablo | De palabra o por radio | *Por completar* |
| **FL-VENT-022** | Vender con servicio y al mayor | Sí | Samuel, Carlos, Pablo | Odoo | *Por completar* |

**Caso real reportado (03):** Samuel tuvo la duda de cómo se separaban los clientes cuando alguno de ellos ya lo había atendido antes.
**Lo que más se traba (03):** a veces el sistema «se vuelve loco» y no deja registrar clientes o pone trabas.

### Marketing (función independiente)

| ID | Proceso | Estado en el formulario |
|---|---|---|
| FL-VENT-015 | Publicar y responder en redes sociales | **No aparece en el formulario.** *Por completar* |
| FL-VENT-016 | Elaborar material publicitario | **No aparece en el formulario.** *Por completar* |
| FL-VENT-017 | Grabar contenido | **No aparece en el formulario.** *Por completar* |

---

## 2.1. Aportes de la entrevista a Saraí

**Fuente y alcance.** Entrevista Saraí–Julio, transcripción `Reuniones/Reunion levantamiento Sara- Julio/transcripcion_entrevista_sara_julio.txt`; la transcripción no indica fecha. Información desde la experiencia de Saraí; no sustituye la validación con vendedores, Taller, Almacén, Administración o la responsable de cada proceso. Las cifras y casos son ejemplos o estimaciones, no indicadores medidos ni políticas generales.

### FL-VENT-001 · Atención de clientes por todos los canales

Los clientes llegan a tienda o por canales digitales; según Saraí, los vendedores suelen llevar las conversaciones de redes a WhatsApp. Samuel se enfoca en redes y permanece principalmente en tienda; Carlos y Pablo rotan entre tienda y Taller. Saraí responde como apoyo, especialmente comentarios de Instagram y, en ocasiones, Facebook de Suspensiones CCS, cuando su carga lo permite. Los vendedores atienden mensajes de las otras cuentas y canales mencionados, entre ellos Tu Auto, Bilstein, TikTok, Mercado Libre, WhatsApp, Facebook y Messenger. El tiempo de respuesta de comentarios varía, desde unos diez minutos hasta una mañana según la carga, sin medición formal.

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

### FL-VENT-008 y 009 · Repuestos y entrega · Por revisar responsables

Ventas informa al cliente y da seguimiento a disponibilidad e instalación. Saraí considera que la comprobación física y técnica corresponde a Mecánica, Almacén y proveedor según su intervención; las fronteras deben confirmarse con ellos. Cuando existe muestra, Almacén compara la pieza; sin muestra, menciona una comparación con imagen. No elevar esto a procedimiento aprobado.

Caso relatado: un problema de frenos requirió desmontar y probar otra bomba; la entrega prometida para el mismo día pasó a unos tres días. La transcripción contiene una corrección y después vuelve a nombrar tipos distintos de bomba, por lo que debe verificarse la pieza y la causa antes de atribuir el error a una persona o área. Guillermo traslada vehículos a terceros y Pablo puede apoyar; Saraí indica que Ismael no lo hace y expresa dos posibles razones sin resolver. Validar roles y autorización con los involucrados.

### FL-VENT-010, 011 y 023 · Facturar, cobrar y confirmar pagos

En una venta de detal se registra el cliente y producto; Almacén despacha, se cobra y, una vez obtenida la expedición y comprobado el precio de venta, Saraí puede facturar. En servicios verifica productos, precios y manos de obra; las expediciones pendientes pueden impedir facturar. Confirmar el orden exacto de cobro y entrega para cada modalidad.

Saraí registra los pagos en Contabilidad por su medio. Si la factura existe, concilia el pago con ella; si no, lo registra como anticipo de cliente y lo aplica al facturar. Revisa el saldo de la factura y el balance general de cuentas por cobrar, distinguiendo deuda real de conciliación pendiente o comprobante aún no enviado por el vendedor. Consulta los casos con vendedores; menciona compromisos de pago para clientes fijos y de confianza, que ella prepara. Las condiciones y autorizaciones requieren confirmación con Administración.

Saraí revisa los reportes de los mecánicos en sus grupos y, si faltan datos, consulta a ellos o a los vendedores; carga o corrige las manos de obra y su atribución. Procura hacer revisiones dos veces por semana y completar lo reportado antes del corte del jueves, pues indica que lo no facturado no se paga. Verificar periodicidad y reglas de nómina con Taller y Administración. Los mensajes abundantes y la información incompleta pueden producir omisiones.

### FL-VENT-018 y 019 · Caja y reportes

Saraí abre caja al comenzar y comunica por WhatsApp el efectivo disponible para que dueño y Administración conozcan el saldo; cierra al final. Estima hasta diez minutos para cada operación, con apoyo de una máquina contadora. Los sábados, cuando ella no asiste, Carlos abre, cuenta y cierra caja y Carlos y Pablo confirman pagos; los servicios no cargados pueden quedar para revisión de Saraí el lunes. Validar alcance de la cobertura y controles con Carlos y Administración.

A petición de Alberto, Génesis consolida información para seguimiento comercial y de anuncios. Saraí le remite habitualmente al día siguiente el reporte del día anterior para incluir ventas registradas después de su salida. Describe un PDF compartido por Gmail con cliente, número de cliente, fecha, vendedor, compra, monto, tipo de cliente y canal de llegada. Confirmar formato, ubicación y significado del número de cliente. También reporta a Carla cuentas por cobrar cuando se lo solicitan y diariamente informa facturas fiscales y reportes X y Z.

### Herramientas, límites y pendientes

- **VENT-005: no operativo actualmente**, según la indicación de Julio. Saraí indicó que el CRM no estaba operativo al momento de la entrevista; el prediagnóstico describía el seguimiento como ocasional. Aclarar la práctica y las herramientas al validar. Las comunicaciones se distribuyen entre Odoo y numerosos grupos de WhatsApp; menciona tres grupos comerciales con participantes diferentes. Confirmar uso y responsables de cada grupo.
- Mantener abiertos FL-VENT-013 y 014, formación, mediciones y aprobadores: esta entrevista no documenta todos los pasos ni permite cerrar los 23 procesos.
- Revisar un ejemplo de cotización, una orden con cambios, una conciliación y el reporte de Génesis; contrastar información y permisos con Saraí, Carlos, Pablo, Samuel, Taller, Almacén y Administración.

---
## 2.2. Contraste documental y relaciones interdepartamentales · 18/12/2026

Las aclaraciones de NT-EMP-5-029 son documentales: no se realizaron nuevas consultas ni pruebas. Los modelos del panel y los diagramas del 031 son referencias sujetas a validación, no aprobaciones operativas. Quedan pendientes la revisión visual de todas las láminas y la apertura de los BPMN en un modelador independiente.

| Relación | Información respaldada y diferencia | Pendiente de validación |
|---|---|---|
| 001 y 007 / INT_A | Se relatan atención, orden de revisión, diagnóstico de Mecánica y cotización al cliente; INT_A representa una secuencia de referencia. | Orden de hitos, datos y respuesta parcial o rechazo con Ventas y Servicios. |
| 007 / INT_B | El modelo representa consulta al tercero, comunicación al cliente y aviso a Administración. El traslado al tercero es distinto de la entrega final. | Responsables, autorizaciones y pago con Ventas, Servicios y Administración. |
| 007–008 / INT_A | Saraí puede cargar información comunicada por Almacén cuando los vendedores están ocupados. INT_A agrupa salida y expedición; las fuentes no establecen su equivalencia. | Observar un caso con Almacén, Taller y Saraí: salida física, aplicación, expedición y facturación (IA-01–04). Ubicación y dueño de 008 provisionales. |
| 009 / INT_A | El modelo representa entrega por Taller; el formulario menciona a Ismael y Guillermo. | Secuencia, responsable y ubicación con Servicios y Ventas. |
| 010 / INT_A e INT_I1 | Saraí relata registrar y aplicar pagos o anticipos; INT_A representa aplicación en Contabilidad. Aplicar un pago es distinto de conciliar el extracto bancario. Las fuentes relacionan comisión comercial con factura totalmente pagada. | Participantes, controles, cobertura y excepciones con Ventas y Administración (IA-14–17); integración de 023 provisional. |
| 010 / INT_C e INT_I2 | Saraí relata revisar y cargar o corregir manos de obra. Trabajo realizado, registro y facturación son hitos distintos de la condición de pago de la comisión comercial. | Registro, liquidación y condiciones con Taller y Administración (IA-18–19); no fijar el cálculo representado como regla vigente. |
| 013 / Almacén y COMP-004 | Atención al cliente y reclamo al proveedor son etapas distintas. Compras describe ubicación de garantía y decisión con Almacén, sin ingreso automático a disponible. | Dueño del caso, cierre y tratamiento en sistema (IA-09). |
| 018–019 / Administración y Finanzas | Saraí relata caja y reporte comercial a Génesis al día siguiente para incluir ventas posteriores; su corte puede diferir de caja y fiscal. | Vigencia, cortes, conciliación, custodia y cobertura (IA-21). |
| 005 y 021 | La ficha marca 005 no operativo; el formulario indica seguimiento ocasional. Para 021 dice que no se hace y menciona a Carlos/Pablo. | Aclarar seguimiento informal y CRM; confirmar ejecución y responsables de capacitación (IA-26). |

Modificar una línea de orden, devolver inventario y restaurar una factura son operaciones distintas: los permisos y la capacidad del sistema requieren prueba. Deben recuperarse y contrastarse las reglas firmadas de asignación de clientes relatadas. Marketing sigue independiente con dependencia por decidir. El PDF de cero bytes identificado en 026 no se usa como evidencia.

Fuentes: [estructura aprobada](NT-EMP-5-030_Propuesta-estructura-Ventas.md); [consolidado 026](../../../Reuniones/Reunion%20levantamiento%20Sara-%20Julio/NT-EMP-5-026_Recopilacion-integral-levantamiento-Ventas.md); [comparación 027](../../../Reuniones/Reunion%20levantamiento%20Sara-%20Julio/NT-EMP-5-027_Comparacion-consolidado-formulario-Ventas.md); [contraste 028](../../../Reuniones/Reunion%20levantamiento%20Sara-%20Julio/NT-EMP-5-028_Contraste-interareas-Ventas.md); [aclaraciones 029](../../../Reuniones/Reunion%20levantamiento%20Sara-%20Julio/NT-EMP-5-029_Aclaraciones-y-validaciones-pendientes-Ventas.md); [diagramas 031](NT-EMP-5-031_Diagramas/LEEME_y_validaciones.md); [modelos interdepartamentales](../../../../site-control-de-procesos/interdepartamentales-bpmn.js).

---
## 3. Canales de entrada y herramientas

### Canales de entrada (marcados en el formulario)

| Canal | Lo que marcó / dijo | Lo que dice el maestro o el plan |
|---|---|---|
| **Cashea** | Marcado como que **no** es como dice la lista. Corrección: «no lo está atendiendo nadie» | El plan lo asigna a «asesores» |
| **TikTok** | Falta en la lista (lo agregó como canal que también entra trabajo) | No consta en el plan |

Los demás canales no fueron marcados como incorrectos. Las respuestas por canal (quién atiende cada uno) quedan como las marcó la persona que respondió, a confirmar.

### Herramientas (marcadas en el formulario)

| Herramienta | Lo que marcó / dijo | Nota |
|---|---|---|
| **Grupos de WhatsApp** | Marcada como que **no** es como dice la lista. Corrección: «la gestión ahí mismo se hace»: el pedido de repuesto y la solicitud de cotización | Coincide con el plan (cotización y pedidos por grupos) |
| **Plantilla de cotización** | Marcada como que **no** es como dice la lista. Corrección: «no hay plantilla de cotización» | **Contradice** el plan (006 dice «cotización a mano sobre plantilla»). Por verificar |

**Otras herramientas tal como las marcó la persona:** no hubo otra herramienta adicional. Sí se mencionó Odoo para registro de clientes, facturas, cobros y reportes (ver sección 2).

### Problemas mayores marcados (hasta tres)

- Se descubren repuestos equivocados tarde.

**Otro problema escrito:** las ads se están guiando a Facebook, que es donde menos se concreta, porque son más personas mayores o niños.

---

## 4. Información pendiente de completar

Según las siete preguntas que se cierran en cada proceso (plan de levantamiento, sección 6), estas preguntas requieren completar o contrastar para cada proceso; la entrevista de Saraí aporta respuestas parciales en la sección 2.1:

1. ¿Quién lo hace y quién lo aprueba? (*pendiente según proceso*)
2. ¿Cuántas veces al día o a la semana, y cuánto tarda? (*pendiente según proceso*)
3. ¿Qué pasa cuando la persona no está? (*pendiente según proceso*)
4. ¿Qué información tiene solo en su teléfono o en la cabeza? (*pendiente según proceso*)
5. Pasos reales de cada proceso, con un ejemplo reciente (*pendiente según proceso*)

Los pasos, tiempos y aprobadores de los procesos en revisión no están completos. Continuar su levantamiento según el guion `GU-VENT-002` y la matriz de preguntas del plan (sección 5 del plan).

---

## 5. Contradicciones y puntos por confirmar

| # | Punto | Detalle | Cómo se resuelve |
|---|---|---|---|
| 1 | **Identidad de la persona que respondió** | Resuelto: Julio confirmó que «Sarahy Vazquez» del formulario es la Saraí del plan (Finanzas, opera en ventas). El formulario también tiene una opción «Sarah» en las preguntas de quién lo hace; no se modifica la respuesta de cada proceso | Cerrado el 16/11/2026 |
| 2 | **Procesos marcados «Sí se hace» con «Otro / nadie»** | 008 (despacho de repuestos), 013 (garantías) | Confirmar quién lo hace en la entrevista. No se asigna a nadie sin dato |
| 3 | **Proceso marcado «A veces» con «Otro / nadie»** | 014 (incidencias de servicio) | Igual que el punto 2 |
| 4 | **Plantilla de cotización** | El plan dice que existe; la respuesta dice que no | Revisar con Carlos y Pablo (proceso 006) |
| 5 | **Cashea** | El plan dice «asesores»; la respuesta dice que nadie lo atiende hoy | Confirmar con Samuel (004) |
| 6 | **Marketing (015 a 017)** | No aparecen en el formulario. Saraí aclaró el reparto parcial de respuestas a redes y el reporte a Génesis | Completar con Samuel, Génesis y Saraí |
| 7 | **Una sola perspectiva** | El formulario y la entrevista aportan la perspectiva de Saraí | Contrastar cada proceso con otras personas según la matriz del plan |
| 8 | **Canales y herramientas** | Saraí indica que el CRM no está operativo; no precisa ManyChat ni la distribución Odoo 16/19 | Confirmar alcance y vigencia con Ventas y Tecnología |
| 9 | **Fecha de la respuesta** | NT-EMP-5-027 DOC-01 registra la respuesta el 16/11/2026 a las 10:24:22. No establece la fecha de la entrevista R1. | Fecha del formulario aclarada documentalmente; fecha de R1 pendiente. |

---

## 6. Próximos pasos

1. Validar esta ficha con Saraí y completar entrevistas con Samuel, Carlos y Pablo, Ismael y Guillermo, Génesis y Luis Terán, según el plan.
2. Por cada proceso con respuesta completa, pasar a `FL-VENT-0NN` individual cuando se entreviste; esta ficha consolidada sirve como base hasta entonces.
3. Con cada ficha validada, redactar el procedimiento `PR-VENT-0NN` en la Plantilla Maestra ISO 9001.

---

## 7. Control de cambios

| Versión | Fecha | Cambio |
|---|---|---|
| 1.0 (borrador) | 16/11/2026 | Primera versión consolidada a partir de la respuesta del prediagnóstico DX-VENT-001. Sin entrevistas todavía. |
| 1.1 (borrador) | 24/11/2026 | La ficha pasa a ser la del departamento, dentro de la Dirección de Operaciones. Sin cambios de contenido |
| 1.2 (borrador) | 11/12/2026 | Incorpora entrevista de Saraí: atención, cotizaciones, órdenes, facturación, cobros, reportes, caja y fronteras con Taller y Almacén; pendiente de validar. |



| 1.3 (en revisión) | 11/12/2026 | Decisiones de Julio: unificación de atención, 005 no operativo, 008 y 009 por revisar responsables y modalidades de 022; postventa y cotización quedan como propuestas por decidir. |

| 1.5 (en revisión) | 18/12/2026 | Julio confirma la estructura y el nombre Gestión interna; mantiene 008 y 009 provisionalmente, con ubicación y responsables pendientes. Se documenta la revisión de macroprocesos para diagramas y fichas posteriores. |


| 1.6 (en revisión) | 18/12/2026 | Aclaraciones documentales 027–029, discrepancias con macroprocesos y diagramas 031 y fecha del formulario; validaciones pendientes. |
