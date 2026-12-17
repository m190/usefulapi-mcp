---
title: Encuentra órdenes de compra atrasadas de Inventory Planner en Claude
description: Pregunta a Claude, ChatGPT o Cursor qué órdenes de compra de Inventory Planner pasaron su fecha prevista y qué unidades faltan por llegar.
date: 2027-01-09
products: inventory-planner
lang: es
translation: find-late-inventory-planner-purchase-orders-in-claude
source: 01478be13816604c48a2de2649c85a0c8f6b6fb6204e3b4b3ea5bd75889e356b
---
Puedes preguntarle a Claude, ChatGPT o Cursor qué órdenes de compra de Inventory Planner están atrasadas. La IA lee tus órdenes abiertas, se queda con las que pasaron su fecha prevista y compara la cantidad pedida y la recibida de cada línea. Así ves a qué proveedor contactar y qué SKU faltan todavía. Agrega `https://inventory-planner.usefulapi.io/mcp` como servidor MCP y pregunta con tus propias palabras.

## ¿Qué le pregunto para empezar?

> ¿Qué órdenes de compra abiertas de Inventory Planner pasaron su fecha prevista? Muestra proveedor, almacén, referencia, fecha prevista y unidades pedidas y recibidas. Primero las más antiguas.

También puedes preguntar por un solo proveedor o un solo almacén, o por las órdenes que esperas en los próximos 14 días. Si no sabes qué estados cuentan como abiertos, pídele a la IA que te muestre primero los estados que encuentra.

## ¿Qué hace la IA, paso a paso?

1. Lee las órdenes con `inventoryplanner_list_purchase_orders`. Puede filtrar por estado, proveedor, almacén y fecha prevista en la misma llamada. El filtro de estado necesita el valor que devuelve Inventory Planner. Por eso la IA lee primero algunas órdenes sin este filtro y mira el estado de cada una.
2. Revisa el tipo de cada orden. La misma lista también contiene transferencias y órdenes de ensamblaje. Para revisar a los proveedores, la IA se queda solo con las órdenes de compra.
3. Compara la cantidad total pedida con la cantidad total recibida. Una orden puede estar atrasada y recibida en parte. Una búsqueda con filtro de fecha puede dejar fuera una orden que no tiene fecha prevista. Para encontrar esas órdenes, pídele a la IA una búsqueda aparte sin el filtro de fecha.
4. Para cada orden atrasada, lee las líneas con `inventoryplanner_list_purchase_order_items`. Cada línea tiene el SKU, el título, la cantidad pedida y la cantidad recibida. Si la cantidad pedida es mayor, la diferencia es lo que falta por llegar. Si una línea no tiene cantidad recibida, la IA debe decirlo.
5. Ordena las órdenes por fecha prevista y muestra las unidades que faltan en cada una.

La lista de órdenes tiene 10 órdenes por página de forma predeterminada, y la lista de líneas tiene 25 líneas. La IA puede pedir hasta 1,000 por página. Debe mantener el mismo tamaño de página y seguir con la página siguiente hasta que no quede ninguna. Si el servidor indica que acortó una respuesta, puede faltar algo en la lista. Entonces la IA debe empezar otra vez desde la primera página con un tamaño de página menor o con menos campos. Pídele a la IA que te avise si una lista queda incompleta.

## ¿Qué SKU atrasados son los más urgentes?

Pregunta esto después de la primera lista:

> Para cada SKU que falta por llegar, muestra los días previstos hasta que se agote el inventario y la cantidad recomendada de pedido. Primero los más urgentes.

Cada línea de una orden tiene el id de variante de su SKU. Con este id, la IA lee los números de una variante con `inventoryplanner_get_variant`. Para muchos SKU, puede filtrar `inventoryplanner_list_variants` por SKU y leer todas las páginas. Los dos números vienen de Inventory Planner; la IA no hace su propio pronóstico. Ponlos junto a las unidades que faltan para decidir a qué proveedor contactar primero.

Para buscar otra fuente, pregunta qué proveedores pueden suministrar un SKU. `inventoryplanner_list_variant_vendors` muestra los proveedores que esa variante tiene asignados en Inventory Planner, con el precio de costo, el SKU del proveedor y la cantidad mínima de pedido, si completaste esos datos.

## ¿Cuántas llamadas necesita?

Cada llamada a una herramienta de Inventory Planner que tiene éxito cuenta una vez para tu plan de UsefulAPI. Cada página de órdenes es una llamada. En los pasos de arriba, cada orden atrasada necesita al menos una llamada más para sus líneas. El servidor intenta devolver una llamada fallida al saldo de llamadas de tu plan. Si tienes muchas órdenes atrasadas, pide primero la lista de órdenes. Después pide las líneas solo de las 10 órdenes más antiguas.

## ¿Puede cambiar o enviar una orden de compra?

Las preguntas de arriba solo leen datos. Otras dos herramientas pueden escribir en Inventory Planner, y las dos funcionan solo con borradores. `inventoryplanner_create_draft_purchase_order` crea una orden de compra nueva como borrador. `inventoryplanner_update_draft_purchase_order` cambia la referencia, la fecha prevista o las notas de un borrador. Lee primero la orden y rechaza una orden que no es un borrador o que es de solo lectura en Inventory Planner. Por eso la IA no puede mover la fecha prevista de una orden que ya está en curso. Si la orden se puede editar, cambia la fecha en Inventory Planner.

Las dos herramientas guardan de inmediato y no muestran antes una vista previa. Pídele a la IA que te muestre el proveedor, el almacén y las cantidades antes de crear un borrador. Ninguna herramienta envía una orden a un proveedor, recibe inventario ni elimina una orden.

Al conectarte, eliges **Full access** (acceso completo) o **Read only** (solo lectura) en la página de UsefulAPI. Para revisar órdenes atrasadas, **Read only** es suficiente. Oculta las dos herramientas de escritura en esa conexión y rechaza las llamadas a ellas. Tu cliente de IA puede pedirte que apruebes cada llamada a una herramienta; esto depende del cliente y de su configuración.

Las herramientas de tu cuenta de UsefulAPI son independientes. `inventoryplanner_usage_status` muestra tu uso y tu plan. `inventoryplanner_upgrade` da opciones de plan o un enlace de pago; el cambio de Pro a Pro+ requiere confirmación. `inventoryplanner_cancel_subscription` también requiere confirmación y termina la suscripción al final del periodo actual. `inventoryplanner_request_feature` nos envía una solicitud de función. Estas herramientas no cambian datos de Inventory Planner.

## ¿Qué necesito?

El id de tu cuenta de Inventory Planner y una clave de API. En Inventory Planner, abre **Account → Settings → API** y haz clic en **Generate key**. La clave funciona solo para un usuario con acceso completo a la cuenta. Pegas los dos datos en la página de UsefulAPI al conectarte.

Consulta los [pasos de configuración de Inventory Planner](/inventory-planner/) para Claude, ChatGPT, Cursor y otros clientes MCP.
