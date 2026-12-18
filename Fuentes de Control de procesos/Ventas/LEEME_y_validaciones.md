# Diagramas de Ventas · NT-EMP-5-031

**Corte:** 18/12/2026. **Estado:** borradores para validación operativa. La estructura de tres áreas fue aprobada por Julio; la aprobación de la estructura no aprueba estas secuencias.

## Entregables

- `Diagramas_Ventas_18-12-2026.pdf`: portada y diez láminas.
- `VENT-001.bpmn` a `VENT-021.bpmn` según los diez códigos existentes: modelos XML BPMN 2.0 con carriles, nodos, flujos y coordenadas editables.
- `VENT-*.svg`: imagen individual para revisión y edición vectorial.
- `Diagramas_Ventas_18-12-2026.html`: fuente imprimible de las láminas.

## Correspondencia y estado

| Área | Código | Estado / límite |
|---|---|---|
| Gestión de clientes | 001 | Parcial; confirmar regla de cliente fijo/inactivo y distribución por canal. |
| Gestión de clientes | 005 | Propuesta; ficha indica no operativo. CRM y seguimiento informal por aclarar. |
| Gestión de clientes | 013 | Propuesta parcial; opinión, incidencia y garantía; cierre y responsables por levantar. Reclamo a proveedor se relaciona con COMP-004. |
| Gestión de ventas | 007 | Ruta parcial de servicio por revisión; orden puede preceder al diagnóstico. Aprobación parcial/rechazo por validar. |
| Gestión de ventas | 008 | Ruta parcial; ubicación provisional. Salida física y expedición tienen relatos distintos; validar con Almacén y Taller. |
| Gestión de ventas | 009 | Propuesta; ubicación provisional. Entrega al cliente y traslado al tercero son distintos; Servicios por levantar. |
| Gestión de ventas | 010 | Orden por facturar y pago anticipado o disponible; faltante de pago termina en límite. No describe todas las rutas de cobro ni conciliación bancaria. |
| Gestión interna | 018 | Apertura y cierre relatados; arqueo, diferencia y custodia por levantar. |
| Gestión interna | 019 | Reporte de Saraí a Génesis; papel de Carlos y otros reportes por validar. |
| Gestión interna | 021 | Propuesta de formación; ejecución, dueño y coordinación por confirmar. |

## Macroprocesos y puntos de unión

La referencia local [modelos interdepartamentales](../../../../../site-control-de-procesos/interdepartamentales-bpmn.js) contiene **INT_A Orden de servicio**, **INT_B Servicio tercerizado**, **INT_C Flujo de nómina y compensaciones**, **INT_I1 Comisiones de venta** e **INT_I2 Mano de obra de mecánicos**, además de I3–I5. Son modelos de referencia sujetos a validación. Los diagramas de este paquete no sustituyen esos modelos ni garantizan sincronización automática con el panel.

- **001 → 007 / INT_A:** atención y canalización del cliente, datos y orden de revisión.
- **007 ↔ INT_A:** diagnóstico, cotización y respuesta del cliente. El rechazo o aprobación parcial queda en un límite explícito.
- **007 ↔ INT_B:** si se requiere un tercero, conectar con aprobación del cliente y solicitud/costo a Administración; el detalle no se inventa dentro de 007.
- **008 ↔ INT_A / 010:** salida, verificación técnica y expedición; el orden y responsables precisos siguen abiertos en IA-01–04 de NT-EMP-5-029.
- **010 ↔ INT_A / cartera / I1:** facturación y pago son distintos de aplicación, conciliación bancaria y liquidación de comisiones.
- **009 ↔ INT_A:** la entrega al cliente requiere revisión con Servicios; no equivale al traslado a tercero de INT_B.
- **013 ↔ COMP-004:** atención del cliente y reclamo al proveedor son etapas diferentes. La decisión sobre el producto devuelto debe contrastarse con Almacén y Compras.
- **010 / registro de manos de obra ↔ INT_C e I2:** pago al mecánico por trabajo realizado y comisión del vendedor por factura pagada no se tratan como la misma condición.

Los IDs 002–004 se integran en 001; 006 en 007; 011 en 010; 012 y 014 en 013. 020 y 022 están retirados como procesos; 023 sigue provisional. No se han asignado nuevos códigos.

## Fuentes y revisión necesaria

1. [Estructura aprobada por Julio](../NT-EMP-5-030_Propuesta-estructura-Ventas.md), [ficha de Ventas](../Ficha-de-levantamiento_Ventas_v1_24-11-2026.md).
2. [Consolidado de entrevistas](../../../../Reuniones/Reunion%20levantamiento%20Sara-%20Julio/NT-EMP-5-026_Recopilacion-integral-levantamiento-Ventas.md), [comparación con formulario](../../../../Reuniones/Reunion%20levantamiento%20Sara-%20Julio/NT-EMP-5-027_Comparacion-consolidado-formulario-Ventas.md) y [aclaraciones interáreas](../../../../Reuniones/Reunion%20levantamiento%20Sara-%20Julio/NT-EMP-5-029_Aclaraciones-y-validaciones-pendientes-Ventas.md).
3. [Ficha de Cadena de Suministros](../../Cadena-de-Suministros/Ficha-de-levantamiento_Cadena-de-Suministros_v1_24-11-2026.md), información de Almacén preliminar desde Sabrina; [ficha de Servicios](../../Departamento-de-Servicios/Ficha-de-levantamiento_Taller_v1_24-11-2026.md), por levantar.
4. Para validar: Saraí y vendedores (001/007/010/018/019); Alexander/Gerardo y Taller (008); Servicios, Ismael y Guillermo (009); Ventas, Almacén, Taller y Sabrina (013); responsables de Ventas y formación (005/021). Administración/Contabilidad deben contrastar cobros, terceros y corte de comisiones.

## Comprobaciones

Se comprobaron lectura XML y referencias de flujos de los diez modelos; el PDF contiene 11 páginas. Se revisaron visualmente las imágenes de orden de servicio y facturación. La validación mediante esquema XSD BPMN y la apertura en un modelador BPMN independiente quedan pendientes; la revisión automática de referencias no demuestra conformidad completa ni validación de negocio. Se deben revisar especialmente etiquetas, recorridos, cruces y legibilidad de las demás láminas antes de utilizarlas como versión final.

