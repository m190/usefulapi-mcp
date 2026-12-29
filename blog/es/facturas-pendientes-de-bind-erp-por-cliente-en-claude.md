---
title: Facturas de Bind ERP con saldo pendiente por cliente en Claude
description: Pregunta a Claude, ChatGPT o Cursor qué facturas de Bind ERP ya vencieron y obtén el saldo pendiente estimado por cliente y por moneda.
date: 2027-01-19
products: bind-erp
lang: es
translation: find-unpaid-bind-erp-invoices-by-client-in-claude
source: bacad3263faca76e991cbc3b6fa484a044c37e074664444032e99dd21d218413
---
Puedes preguntar a Claude, ChatGPT o Cursor qué facturas de venta tienen saldo pendiente en Bind ERP y qué clientes deben más. La IA lee las facturas, resta los pagos y las notas de crédito registrados y agrupa el resultado por cliente. Agrega `https://bind-erp.usefulapi.io/mcp` como servidor MCP, inicia sesión y pregunta con tus propias palabras.

## ¿Qué le pregunto para empezar?

> Lista las facturas de Bind ERP pendientes de pago de los últimos 90 días, por cliente, con vencimiento y saldo. Omite las canceladas y pon primero las vencidas.

El periodo de 90 días toma en cuenta la fecha de emisión de cada factura. Las facturas más antiguas también pueden tener saldo pendiente. Si quieres ver todo lo que te deben, haz la consulta sin límite de fechas. También puedes indicar un cliente, una sucursal o fechas exactas.

## ¿Qué hace la IA, paso a paso?

1. Lee las facturas con `binderp_list_invoices`. Puede filtrar por fecha de emisión y buscar primero las facturas cuyo total supera los pagos registrados.
2. Lee una página tras otra. Una página tiene 25 facturas de forma predeterminada y 100 como máximo. Si el servidor devuelve solo una parte de una página larga, la respuesta indica cómo consultar el resto. La IA debe terminar de leer esa página antes de pasar a la siguiente. Pide a la IA que te avise si la lista no está completa.
3. Calcula el saldo pendiente de cada factura: total menos pagos menos notas de crédito. Conserva solo las facturas con un saldo mayor que cero.
4. Revisa el estatus. La lista muestra el estatus con un código numérico, y la referencia de la API de Bind ERP no explica qué significa cada código. `binderp_get_invoice` da el estatus como texto, con una llamada por factura. La IA debe excluir las facturas canceladas antes de sumar los importes.
5. Compara la fecha de vencimiento con la fecha de hoy. Indica tu zona horaria y di si para ti una factura que vence hoy ya está vencida.
6. Agrupa las facturas por cliente y por moneda. La lista da el identificador de la moneda, y `binderp_list_catalog` da los nombres de las monedas. Pide un subtotal por moneda, sin sumar importes de distintas monedas.
7. Para revisar un pago, lee los pagos registrados de una factura con `binderp_list_invoice_payments`: la fecha, el importe y el estatus.

Si te conectas solo con una API Key, Bind ERP permite 150 consultas cada 5 minutos y 5,000 cada 24 horas. Leer una página o abrir el detalle de una factura requiere al menos una consulta. Si la lista es larga, pide a la IA que revise primero el estatus de las facturas de mayor importe o de las más antiguas y que marque las demás como no revisadas.

## ¿El saldo pendiente siempre es correcto?

No, es una estimación a partir de los datos que hay en Bind ERP. Si un cliente pagó y nadie registró el pago, el saldo que aparece será mayor que el real. Revisa la factura en Bind ERP antes de cobrarle a un cliente.

## ¿Puede la IA cambiar mis facturas?

Este servidor no tiene ninguna herramienta que cree, edite, cancele o timbre una factura, registre un pago o envíe un correo. Sí tiene cuatro herramientas que agregan registros: `binderp_create_prospect`, `binderp_create_client`, `binderp_create_order` y `binderp_add_comment`. Los cambios se aplican en cuanto se usa la herramienta, sin vista previa. Un pedido nuevo reserva inventario, y un comentario no se puede eliminar desde este servidor.

Si solo quieres listas y reportes, elige **Read only** (solo lectura) al conectarte, porque el acceso completo es la opción predeterminada. En esa conexión, el servidor oculta las cuatro herramientas y rechaza cualquier intento de usarlas. La API Key conserva los permisos del usuario de Bind ERP que la generó.

Por lo general, cada llamada a una herramienta de Bind ERP que tiene éxito cuenta una vez para tu plan de UsefulAPI. Si una llamada falla, el servidor intenta devolverla al saldo de llamadas de tu plan. Las herramientas de la cuenta de UsefulAPI son independientes y siguen disponibles en Read only. `binderp_usage_status` muestra tu uso y tu plan. `binderp_upgrade` da opciones de plan o un enlace de pago, y puede anular una cancelación programada. `binderp_cancel_subscription` requiere confirmación. Programa la cancelación de todas tus suscripciones de pago de UsefulAPI para Bind ERP al final del periodo pagado de cada una. `binderp_request_feature` nos envía tu solicitud para agregar una función. Estas herramientas no cambian tus datos de Bind ERP.

## ¿Qué necesito?

Un usuario de Bind ERP y una API Key. En Bind ERP, haz clic en tu nombre de usuario en la parte superior derecha, abre **Perfil → Integraciones**, escribe tu contraseña y haz clic en **Generar API Key**. La clave funciona con los permisos de ese usuario, así que mantenla en secreto. Pégala en la página de inicio de sesión de UsefulAPI cuando te conectes, no en el chat.

Consulta los [pasos de configuración de Bind ERP](/bind-erp/) para Claude, ChatGPT, Cursor y otros clientes MCP.
