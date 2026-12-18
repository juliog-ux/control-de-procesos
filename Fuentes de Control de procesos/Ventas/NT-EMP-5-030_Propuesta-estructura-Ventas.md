# NT-EMP-5-030 · Propuesta de estructura del departamento de Ventas

**Fecha:** 18/12/2026 · **Estado:** estructura aprobada por Julio en la conversación del 18/12/2026. Se confirma el nombre «Gestión interna» y la ubicación provisional de 008 y 009 en Ventas; el contenido operativo, responsables y fronteras requieren validación de las áreas.

## 1. Criterio utilizado

Se parte de la ficha de Ventas v1.4, sección 0, que registra la estructura aprobada por Julio el 11/12 y declara pendientes los procesos y diagramas. Se respeta la jerarquía empresa → dirección → departamento → área → proceso. Las actividades se ubican dentro de procesos; las personas, los canales y los proyectos no se convierten en áreas. Se conservan los códigos existentes y la trazabilidad de los integrados o retirados.

La nota de criterios del 18/11, identificada como propuesta por validar, recoge un máximo de cuatro áreas por departamento y al menos dos procesos por área; se usa aquí como criterio de diseño, sin presentarla como aprobación posterior. Los nombres de áreas agrupan trabajo de naturaleza afín; los procesos se nombran con verbo. Que un código tenga prefijo PR no implica que el procedimiento esté aprobado ni que el proceso esté operativo.

## 2. Estructura recomendada

```text
Suspensiones Caracas
└── Dirección de Operaciones
    └── Departamento de Ventas
        ├── Área 01 · Gestión de clientes
        │   ├── PR-VENT-001 · Atender consultas de clientes
        │   ├── PR-VENT-005 · Dar seguimiento a oportunidades de venta
        │   │                  [declarado no operativo; por confirmar]
        │   └── PR-VENT-013 · Gestionar la atención posventa
        │                      [alcance por levantar y validar]
        │
        ├── Área 02 · Gestión de ventas
        │   ├── PR-VENT-007 · Gestionar órdenes y cotizaciones de venta o servicio
        │   ├── PR-VENT-008 · Gestionar el despacho de repuestos
        │   │                  [ubicación y responsable por validar]
        │   ├── PR-VENT-009 · Gestionar la entrega del vehículo
        │   │                  [ubicación y responsable por validar]
        │   └── PR-VENT-010 · Gestionar la facturación y el cobro de ventas
        │
        └── Área 03 · Gestión interna
            ├── PR-VENT-018 · Gestionar la apertura y el cierre de caja
            ├── PR-VENT-019 · Elaborar y comunicar reportes de ventas
            └── PR-VENT-021 · Capacitar al equipo de ventas
                               [por levantar; ejecución por confirmar]
```

**Recomendación:** conservar estas tres áreas y los diez códigos de la ficha, sin cerrar la ubicación de 008 y 009. Si se confirma que sus pasos principales pertenecen a Almacén o Servicios, se presentará su reubicación con la trazabilidad correspondiente. No se atribuyen automáticamente a Ventas por figurar en su ficha.

## 3. Cuadro para revisión y aprobación

**Cómo leerlo:** «Sí» identifica información respaldada en las fuentes; «No confirmado» señala lo que todavía no puede darse por aprobado u operativo. La columna de propuesta muestra cómo se recomienda tratar cada proceso en la estructura. Los nombres de personas describen participación relatada, no una asignación formal.

| Área | Código y proceso | ¿De qué trata? | Sí está respaldado | No está confirmado / qué falta | Propuesta para decidir |
|---|---|---|---|---|---|
| Gestión de clientes | **001 · Atender consultas de clientes** | Recibir y atender consultas por redes, WhatsApp, tienda o taller y canalizarlas. | Hay atención en esos canales; participan vendedores y Saraí apoya en casos relatados. | Reparto exacto por canal, cobertura, datos mínimos y aprobador. | **Sí, mantener** en Gestión de clientes. Unifica 002, 003 y 004. |
| Gestión de clientes | **005 · Dar seguimiento a oportunidades de venta** | Seguir oportunidades comerciales para saber su avance. | El formulario lo marca «a veces»; Saraí indicó que el CRM no estaba operativo y la ficha lo marca no operativo. | Si existía seguimiento informal, qué herramienta se usa y quién es responsable. | **Sí, conservar en el mapa**, marcado no operativo / por confirmar. No presentarlo como funcionamiento comprobado. |
| Gestión de clientes | **013 · Gestionar la atención posventa** | Recibir y seguir opiniones, incidencias y garantías después de la venta o servicio. | El formulario registra seguimiento, garantías e incidencias; Compras gestiona reclamos ante proveedores. | Dueño del caso al cliente, pasos, autoridad de decisión y cierre; frontera con Taller, Almacén y Compras. | **Sí, mantener como proceso por levantar**. Agrupa 012 y 014; no absorbe COMP-004. |
| Gestión de ventas | **007 · Gestionar órdenes y cotizaciones de venta o servicio** | Preparar y comunicar la cotización, gestionar la aprobación del cliente y mantener su orden de venta o servicio. | Saraí describió datos del cliente, diagnóstico, lista de precios, grupos y carga de órdenes. | Plantilla formal, autorizaciones, cambios en Odoo y responsables de cada paso. | **Sí, mantener** en Gestión de ventas; 006 se integra aquí. |
| Gestión de ventas | **008 · Gestionar el despacho de repuestos** | Coordinar la entrega de las piezas necesarias para una venta o servicio. | Ventas solicita o sigue la necesidad; Almacén interviene en entrega y expedición; Taller verifica aplicación. | Dueño del despacho, secuencia de salida/expedición y departamento al que pertenece el proceso. | **Provisional:** mostrar en Ventas por continuidad de la ficha y decidir ubicación con Almacén. |
| Gestión de ventas | **009 · Gestionar la entrega del vehículo** | Coordinar la entrega del vehículo al cliente una vez completado el servicio. | El formulario menciona a Ismael y Guillermo; existen intercambios con Taller/Servicios. | Secuencia de entrega, validación, responsable y ubicación. El traslado a terceros es una actividad distinta. | **Provisional:** mostrar en Ventas por continuidad de la ficha y decidir ubicación con Servicios. |
| Gestión de ventas | **010 · Gestionar la facturación y el cobro de ventas** | Facturar, registrar y aplicar los pagos de las ventas y servicios dentro del alcance que se valide. | Saraí describió facturación, pagos, anticipos y conciliación con factura; Carlos/Pablo apoyan la confirmación los sábados. | Dueño y límites con Contabilidad/Tesorería, cobertura y autorizaciones. 023 sigue provisional. | **Sí, mantener** en Gestión de ventas. 011 se integra; validar incorporación de 023. |
| Gestión interna | **018 · Gestionar la apertura y el cierre de caja** | Abrir, contar, reportar y cerrar la caja de tienda. | Saraí lo hace y Carlos cubre los sábados, según la entrevista. | Custodia, arqueo, diferencias, entrega de efectivo y aprobador. | **Sí, mantener** en Gestión interna, con controles pendientes de validar. |
| Gestión interna | **019 · Elaborar y comunicar reportes de ventas** | Preparar y compartir la información comercial de las ventas. | Saraí relata un reporte a Génesis al día siguiente; el formulario también marca a Carlos. | Papel de Carlos, fuente, corte, formato y conciliación con reportes fiscales/financieros. | **Sí, mantener** en Gestión interna. |
| Gestión interna | **021 · Capacitar al equipo de ventas** | Formar al equipo en los productos, herramientas y procesos que necesite para trabajar. | El tema figura en el formulario, que dice «no se hace» y marca a Carlos/Pablo. | Si hay formación informal, quién responde por ella y qué alcance tendría. | **Sí, conservar como proceso por levantar**, sin afirmar que ya se ejecuta. |

**Propuesta general:** conservar las tres áreas y los diez códigos de la ficha. El «sí» de este cuadro indica que se recomienda conservar el elemento en la estructura; no representa aprobación de los procesos ni de sus responsables.

## 4. Alcance y relación con otras áreas

| Área / código | Resultado o alcance para ordenar la estructura | Participantes relatados y frontera | Estado |
|---|---|---|---|
| Clientes · 001 | Atender consultas por canales digitales, tienda o taller y canalizarlas según corresponda. Incluye las modalidades antes separadas en 002–004. | Samuel, Carlos, Pablo y apoyo de Saraí según canal; Ismael y Guillermo participan en atención en taller según formulario. Funciones y aprobador por confirmar. | Parcial, por validar. |
| Clientes · 005 | Seguimiento de oportunidades comerciales. | Carlos y Pablo figuran en el formulario; Saraí dijo que el CRM no estaba operativo y Julio lo marcó no operativo. No se asume que la herramienta y todo seguimiento informal sean lo mismo. | No operativo según ficha; práctica y alcance por aclarar. |
| Clientes · 013 | Atención posventa: reunir el contacto por opinión, incidencia o garantía y su seguimiento. | Responsable comercial por definir; Taller/Mecánica, Almacén, Compras y Administración intervienen según el caso. El reclamo al proveedor tiene su propio proceso COMP-004. | Agrupación en ficha; alcance y dueño por validar. |
| Ventas · 007 | Gestionar la cotización y la orden comercial/de servicio: datos, propuesta, aprobación del cliente y actualización de la orden. | Vendedores y Saraí según entrevista; Taller aporta diagnóstico; Almacén/Compras consulta disponibilidad y costos. Autorizaciones por confirmar. | Parcial; cotización integrada como alcance de la propuesta de ficha. |
| Ventas · 008 | Coordinar el despacho de repuestos vinculado a la venta o servicio. | Almacén localiza/entrega/expide según su levantamiento preliminar; Taller verifica aplicación; Ventas solicita y da seguimiento. Quién es dueño del proceso y su ubicación siguen abiertos. | Frontera pendiente; mantener código sin asignar dueño por supuesto. |
| Ventas · 009 | Gestionar la entrega del vehículo al cliente. | Formulario menciona Ismael y Guillermo. Servicios y Ventas deben precisar la entrega; traslado a tercero es otra actividad y no se equipara automáticamente a entrega al cliente. | Por levantar y decidir ubicación. |
| Ventas · 010 | Gestionar facturación y cobro comercial, incluyendo la aplicación de pagos y anticipos en el alcance que se valide. | Saraí registra y aplica según entrevista; Carlos/Pablo confirman pagos los sábados. Contabilidad concilia bancos; Administración aprueba compromisos según relato. Dueño y límites por validar. | Parcial; integración de 023 provisional. |
| Interna · 018 | Gestionar apertura y cierre de caja de tienda. | Saraí; Carlos cubre los sábados según entrevista. Tesorería consolida posición de caja; arqueo, custodia y aprobador por confirmar. | Parcial, por validar. |
| Interna · 019 | Elaborar y comunicar reportes comerciales. | Saraí reporta a Génesis; el formulario marca también a Carlos. Administración y Finanzas reciben otros reportes; confirmar fuente, corte y responsable. | Parcial, por validar. |
| Interna · 021 | Capacitar al equipo de Ventas. | El formulario dice «no se hace» y marca Carlos/Pablo; no se deduce que haya capacitación formal ni que sean dueños. Coordinar con quien lidere Ventas y la función de RRHH. | Por levantar; ejecución y dueño sin confirmar. |

**Responsable del departamento y aprobador de los procesos:** pendientes de designación. Los nombres anteriores reflejan participación en fuentes y no constituyen asignaciones formales.

## 5. Qué queda dentro de los procesos y no como áreas nuevas

- **Canales:** WhatsApp, redes, tienda y taller son formas de entrada o contacto dentro de 001 y otros procesos, no departamentos ni áreas independientes.
- **Modalidades:** detal, venta con servicio y al mayor se conservan como modalidades dentro de los procesos comerciales; no se crea un proceso 022 nuevo. Su tratamiento al mayor aún requiere levantamiento.
- **Cotización:** se mantiene en 007 con la orden, como registra la ficha. Una lista de cotización está relatada; la existencia de una plantilla formal sigue por confirmar.
- **Cuentas por cobrar y confirmación de pagos:** 011 se integra en 010; 023 continúa provisional, con integración en 010 sujeta a validación. Registrar/aplicar cobros no es lo mismo que conciliar bancos.
- **Controles internos:** 020 deja de ser proceso; sus controles se colocan en 007, 010 y 019 cuando corresponda. La coordinación de carga queda por definir.
- **Marketing:** se conserva como función independiente en la ficha, fuera del departamento de Ventas en esta propuesta. Su dependencia organizativa exacta sigue por decidir. Los códigos históricos 015–017 se conservan como referencia, sin reasignarlos ni convertirlos en procesos de Ventas.

## 6. Trazabilidad de códigos

| Códigos históricos | Tratamiento registrado en la ficha v1.4 |
|---|---|
| 002, 003, 004 | Integrados en 001: atención por tienda, taller y canales generales. |
| 006 | Integrado en 007: cotización y pedido. |
| 011 | Integrado en 010: seguimiento de cuentas por cobrar. |
| 012, 014 | Integrados en 013: seguimiento posventa e incidencias. |
| 020 | Retirado como proceso; controles en 007, 010 y 019 según corresponda. |
| 022 | Retirado como proceso; modalidades de venta conservadas. |
| 023 | Código provisional; validar integración como actividad de 010. |
| 015, 016, 017 | Referencias históricas de Marketing, función independiente; ubicación y alcance por decidir. |

Los códigos retirados no se reutilizan. La ficha consolidada de Dirección de Operaciones todavía muestra algunas referencias históricas como procesos; debe sincronizarse una vez aprobada la estructura, sin borrar su trazabilidad.

## 7. Decisión de Julio y continuidad

Julio aprobó la propuesta presentada: tres áreas, denominación «Gestión interna», diez códigos, 008 y 009 provisionalmente en Ventas y estados pendientes de 005 y 021. Marketing permanece como función independiente con dependencia organizativa por decidir. Los responsables, ejecución y fronteras con otras áreas continúan pendientes de validación.

**Para NT-EMP-5-031 y 032:** contrastar los diagramas y fichas con los macroprocesos interdepartamentales existentes en Drive y en Control de procesos. El modelo INT_A «Orden de servicio» ya incluye interacción entre Ventas, Taller, Almacén, Compras, Finanzas y Contabilidad; su secuencia es material de referencia sujeto a validación. Revisar también las conexiones documentadas de tercerizados, cobros y garantías, sin presuponer que todo el trabajo pertenezca a Ventas ni crear macroprocesos adicionales sin sustento.

La aprobación de la estructura no sustituye la validación operativa con Saraí, vendedores, Almacén, Servicios, Administración y demás participantes.

## 8. Fuentes

- [Ficha de Ventas v1.4, sección 0](Ficha-de-levantamiento_Ventas_v1_24-11-2026.md): estructura y trazabilidad registradas el 11/12.
- [Normas de levantamiento y estandarización](../../../00_Metodologia/00_Normas_de_Levantamiento_y_Estandarizacion.md): jerarquía y conservación de IDs.
- [Criterios para departamento, área, proceso y actividad](../../../00_Metodologia/Criterios_departamento_area_proceso_actividad_18-11-2026.md): nota metodológica propuesta para validar.
- [Consolidado de entrevistas NT-EMP-5-026](../../../Reuniones/Reunion%20levantamiento%20Sara-%20Julio/NT-EMP-5-026_Recopilacion-integral-levantamiento-Ventas.md) y [comparación con formulario NT-EMP-5-027](../../../Reuniones/Reunion%20levantamiento%20Sara-%20Julio/NT-EMP-5-027_Comparacion-consolidado-formulario-Ventas.md).
- [Contraste entre áreas NT-EMP-5-028](../../../Reuniones/Reunion%20levantamiento%20Sara-%20Julio/NT-EMP-5-028_Contraste-interareas-Ventas.md) y [aclaraciones NT-EMP-5-029](../../../Reuniones/Reunion%20levantamiento%20Sara-%20Julio/NT-EMP-5-029_Aclaraciones-y-validaciones-pendientes-Ventas.md): en particular IA-01–04, 09–19, 26 y 27.
- [Ficha de Cadena de Suministros](../Cadena-de-Suministros/Ficha-de-levantamiento_Cadena-de-Suministros_v1_24-11-2026.md): Almacén preliminar y garantías, pendientes de validación directa.
- [Ficha de Servicios](../Departamento-de-Servicios/Ficha-de-levantamiento_Taller_v1_24-11-2026.md): departamento por levantar.
- [Panel local de Control de procesos](../../../../site-control-de-procesos/index.html): copia del 11/12; advierte que postventa y cotización figuran como propuestas y que 008/009 requieren revisión. Su contenido debe contrastarse y sincronizarse después de decidir la estructura.
