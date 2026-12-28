---
title: Pedidos de ShippingEasy pendientes de envío en Claude
description: Pregunta a Claude, ChatGPT o Cursor qué pedidos de ShippingEasy están listos para enviar, hace cuánto se hicieron y de qué tienda es cada uno.
date: 2027-01-17
products: shippingeasy
lang: es
translation: list-shippingeasy-orders-waiting-to-ship-in-claude
source: 0336b6d144bc6313b47a6b80d5f3790cc1c866cb7f6ba8be6dec00ea595a2fd7
---
Puedes preguntar a Claude, ChatGPT o Cursor qué pedidos de ShippingEasy todavía esperan el envío. La IA busca en todas tus tiendas los pedidos que se actualizaron en el periodo que eliges. Los ordena por antigüedad y muestra la tienda, los artículos y el método de envío solicitado de cada pedido. Agrega `https://shippingeasy.usefulapi.io/mcp` como servidor MCP y pregunta con tus propias palabras.

## ¿Qué le pregunto para empezar?

> Muéstrame todos los pedidos de ShippingEasy listos para enviar y actualizados en los últimos 30 días. Agrúpalos por tienda y pon primero los más antiguos.

También puedes pedir que busque los pedidos de una sola tienda o que filtre por número de pedido. Para una revisión diaria, pregunta cuáles de los pedidos de este periodo se hicieron hace más de dos días.

## ¿Qué hace la IA, paso a paso?

1. Busca los pedidos de todas las tiendas con `shippingeasy_search_orders` y el estado "listo para enviar" (ready for shipment). El estado es importante: si la búsqueda no indica ninguno, ShippingEasy devuelve solo los pedidos enviados.
2. Fija el inicio del periodo. ShippingEasy filtra por la fecha de la última actualización, no por la fecha del pedido. Sin una fecha de inicio, la búsqueda cubre solo la última semana, así que falta un pedido más antiguo que nadie modificó. La fecha de inicio puede ser de hace 3 meses como máximo.
3. Lee todas las páginas. Una página tiene 50 pedidos de forma predeterminada y 200 como máximo. La respuesta indica el número total de pedidos y de páginas, así que pide a la IA que compare su lista con ese total. Si el servidor acorta una respuesta larga e indica cómo continuar, la IA debe leer el resto de esa página antes de pasar a la siguiente.
4. Obtiene los nombres de las tiendas con `shippingeasy_list_stores`. Cada pedido lleva la clave de su tienda, y esta lista relaciona la clave con un nombre. Para una sola tienda, usa `shippingeasy_search_store_orders`.
5. Calcula la antigüedad a partir de la fecha del pedido y ordena la lista. La búsqueda no tiene opción de orden.
6. Muestra los artículos, las cantidades y el método de envío solicitado. Estos datos ya están en la respuesta de la búsqueda. Para volver a leer un pedido, usa `shippingeasy_get_order` con el identificador de pedido de ShippingEasy. Este identificador no es el número de pedido de tu tienda.

Cada herramienta de búsqueda de este servidor acepta un solo estado por llamada. Los otros valores son envío pendiente (pending shipment), enviado (shipped) y cleared. Si también quieres los pedidos con envío pendiente, pídelos por su nombre, y la IA hace una segunda búsqueda.

Los pedidos pueden cambiar mientras la IA lee las páginas. Si imprimes etiquetas o actualizas pedidos al mismo tiempo, vuelve a preguntar antes de actuar según la lista.

ShippingEasy permite 120 llamadas a la API por minuto para cada clave de API. Si rechaza una llamada con HTTP 429, espera el tiempo que indica el error, o cerca de un minuto si no indica ninguno. Después pide a la IA que continúe. Una llamada a una herramienta de ShippingEasy que tiene éxito cuenta normalmente una vez para tu plan de UsefulAPI. Si una llamada falla, el servidor intenta devolverla al saldo de llamadas de tu plan.

## ¿Puede la IA cambiar o cancelar mis pedidos?

Los pasos anteriores solo leen datos. El servidor no puede comprar una etiqueta ni crear un envío. Tiene dos herramientas que cambian un pedido: `shippingeasy_update_order_status` cambia el estado que aparece para el pedido en la columna **Status** de ShippingEasy, y `shippingeasy_cancel_order` cancela un pedido en ShippingEasy. Actúan en el momento de la llamada y no tienen vista previa. Pide a la IA que primero te muestre el pedido y el cambio exacto. Si eliges **Read only** (solo lectura) al conectar, el servidor oculta estas dos herramientas en esa conexión y rechaza las llamadas a ellas. Tu cliente de IA puede pedirte que apruebes cada llamada; esto depende del cliente y de su configuración.

Las respuestas pueden contener datos personales: nombres, direcciones, teléfonos y correos electrónicos de tus clientes. También contienen claves de API de tus tiendas. El cliente de IA recibe estos datos, aunque no los pidas.

Las herramientas de la cuenta de UsefulAPI son independientes. `shippingeasy_usage_status` muestra tu uso y tu plan. `shippingeasy_upgrade` da las opciones de plan o un enlace de pago, y puede anular una cancelación programada; el cambio de Pro a Pro+ lo confirmas en una página de Stripe. `shippingeasy_cancel_subscription` requiere confirmación. Termina cada una de tus suscripciones pagadas de UsefulAPI para ShippingEasy al final de su periodo pagado. `shippingeasy_request_feature` nos envía una solicitud de función. Estas herramientas no cambian tus pedidos de ShippingEasy.

## ¿Qué necesito?

Una cuenta de ShippingEasy, con su clave de API (API key) y su secreto de API (API secret). Ambos están en ShippingEasy, en **Settings → API Credentials**. Para esta revisión, **Read only** es suficiente al conectar.

Consulta los [pasos de configuración de ShippingEasy](/shippingeasy/) para Claude, ChatGPT, Cursor y otros clientes MCP.
