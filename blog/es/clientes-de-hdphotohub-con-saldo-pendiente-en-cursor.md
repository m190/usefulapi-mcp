---
title: Encuentra clientes de HDPhotoHub con saldo pendiente en Cursor
description: Pide a Cursor, Claude o ChatGPT que lea tus pedidos de HDPhotoHub y liste cada pedido con saldo pendiente, agrupado por cliente, con su dirección.
date: 2026-12-16
products: hdphotohub
lang: es
translation: find-hdphotohub-clients-with-a-balance-due-in-cursor
source: 68752012374eede3cded49b50aec3862d5629cbc2fcf7b088cc378bb44146b2a
---
Puedes preguntarle a Cursor, Claude o ChatGPT cuáles de tus clientes de HDPhotoHub tienen pedidos con saldo pendiente. La IA busca tus pedidos, conserva los pedidos que no están pagados por completo y los lista agrupados por cliente, con la dirección de la propiedad y el importe pendiente. Agrega `https://hdphotohub.usefulapi.io/mcp` como servidor MCP y pregunta con tus propias palabras.

## ¿Qué le pregunto para empezar?

> Lista mis pedidos de HDPhotoHub con saldo pendiente, agrupados por cliente, con la dirección y el total pendiente de cada cliente.

También puedes nombrar a un solo cliente, un rango de fechas (por ejemplo, los pedidos creados el mes pasado) o un grupo, como una inmobiliaria. La IA busca el grupo con `hdphotohub_list_groups` y pasa su id a la búsqueda de pedidos.

## ¿Qué hace la IA, paso a paso?

1. Busca los pedidos con `hdphotohub_list_orders` y su filtro de solo no pagados. Cada fila tiene el id del pedido, el nombre y el id del cliente, el id del sitio, la dirección de la propiedad, las tareas y `unpaid`, el importe que aún se debe. Una llamada da una página de 25 pedidos por defecto y como máximo 100, y un siguiente offset cuando hay más. La IA vuelve a llamar con el siguiente offset hasta que no llega ninguno. La búsqueda de pedidos no da un total.
2. Con ese filtro, el servidor filtra las filas después de que HDPhotoHub envía una página. Por eso una página puede tener menos filas que el tamaño de página, o ninguna, y aun así traer un siguiente offset. La IA sigue el siguiente offset hasta el final y no se detiene en una página corta.
3. Suma `unpaid` para cada cliente. Los pedidos no tienen un campo de moneda, así que la IA no agrega una moneda. Para un rango de fechas, pasa la primera y la última fecha de creación. Para un solo cliente, pasa el id del cliente: el servidor busca entonces por el nombre del cliente y conserva las filas de ese cliente.
4. Para comprobar el total de cada cliente, puede leer tus clientes con `hdphotohub_list_users`. Cada fila de cliente tiene el saldo pendiente y los fondos de cuenta del cliente. El saldo de un cliente puede ser distinto de la suma de sus pedidos abiertos cuando el cliente tiene fondos de cuenta o transacciones manuales. `hdphotohub_list_user_transactions` muestra el libro de cuentas del cliente con saldos acumulados.
5. Si preguntas por un pedido, lo abre con `hdphotohub_get_order` para leer las tareas, los impuestos, los pagos, los totales y `unpaid`. La API de HDPhotoHub no da un enlace a la factura.

La búsqueda de pedidos necesita un token de API que actúe como el propietario del negocio, o como un usuario con la llave Order Management. Con otro token, HDPhotoHub rechaza la búsqueda de pedidos y la IA te lo dice. Si una respuesta es demasiado grande para el límite de tamaño de resultados, el servidor la acorta y agrega una nota. La IA debe entonces leer el mismo offset otra vez con un tamaño de página más pequeño, para no saltarse filas. Las llamadas de datos de HDPhotoHub que tienen éxito cuentan para tu plan. El servidor intenta reembolsar una llamada fallida.

## ¿Puede cambiar pedidos o pagos en HDPhotoHub?

No. Ninguna herramienta cambia un pedido o una factura, cobra un pago o hace un reembolso. La revisión de saldos de arriba usa solo herramientas de lectura.

El servidor tiene cuatro herramientas que escriben datos de HDPhotoHub. `hdphotohub_update_site` cambia los campos de un sitio, como el precio de venta o el banner. `hdphotohub_set_site_status` cambia el estado de un sitio. `hdphotohub_update_media` cambia un elemento multimedia, por ejemplo para ocultarlo o marcarlo como destacado. `hdphotohub_upsert_user` agrega un cliente o cambia uno. Estas herramientas actúan cuando se llaman; no imponen un paso de vista previa aparte. Si eliges **Read only** (solo lectura) al conectarte, el servidor oculta estas cuatro herramientas en esa conexión y rechaza las llamadas a ellas. Tu cliente de IA puede pedirte que apruebes cada llamada a una herramienta; esto depende del cliente y de su configuración.

Las herramientas de la cuenta de UsefulAPI son aparte. `hdphotohub_usage_status` muestra tu uso y tu plan. `hdphotohub_upgrade` da opciones de plan o un enlace de pago; un cambio de Pro a Pro+ requiere confirmación. `hdphotohub_cancel_subscription` también requiere confirmación y termina la suscripción al final del periodo actual. `hdphotohub_request_feature` nos envía una solicitud de función. Estas herramientas no cambian datos de HDPhotoHub.

## ¿Qué necesito?

Un token de API de HDPhotoHub. Lo creas en HDPhotoHub en **Business Tools**, **API & Webhooks**, **API Tokens**, **Create Token**. Un token actúa como un usuario: elige al propietario para ver todos los pedidos. Al conectarte, pegas el token y eliges **Full access** (acceso completo) o **Read only** (solo lectura).

¿Te conectaste antes de diciembre de 2026 con una clave de API de negocio de HDPhotoHub? HDPhotoHub va a retirar esa API antigua. Crea un token de API, conéctate de nuevo y pega la clave antigua en el segundo campo opcional. Tu plan y tu uso pasan entonces a la nueva conexión.

Consulta los [pasos de configuración de HDPhotoHub](/hdphotohub/) para Cursor, Claude, ChatGPT y otros clientes MCP.
