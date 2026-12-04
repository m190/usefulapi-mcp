---
title: Encuentra clientes de HDPhotoHub con saldo pendiente en Cursor
description: Pide a Cursor, Claude o ChatGPT que lea tus clientes y pedidos de HDPhotoHub y liste cada pedido con saldo pendiente, agrupado por cliente.
date: 2026-12-16
products: hdphotohub
lang: es
translation: find-hdphotohub-clients-with-a-balance-due-in-cursor
source: 78f905e97de19639c9880cff15b8147f5b1ec0e9432c15f0cbc60445d0fe33d0
---
Puedes preguntarle a Cursor, Claude o ChatGPT cuáles de tus clientes de HDPhotoHub tienen pedidos con saldo pendiente. La IA lee tus clientes, lee los pedidos de cada cliente y lista los pedidos que todavía tienen saldo pendiente, agrupados por cliente. Cuando HDPhotoHub los tiene, agrega la dirección de la propiedad y el enlace de la factura. Agrega `https://hdphotohub.usefulapi.io/mcp` como servidor MCP y pregunta con tus propias palabras.

## ¿Qué le pregunto para empezar?

> Lista mis pedidos de HDPhotoHub con saldo pendiente, agrupados por cliente, con la dirección, el enlace de la factura y el total pendiente de cada cliente.

También puedes nombrar a un solo cliente por correo o por nombre. Puedes nombrar un grupo, como una inmobiliaria: la IA busca el grupo con `hdphotohub_list_groups` y conserva los usuarios que HDPhotoHub vincula a ese grupo. Puedes pedir los pedidos de un rango de fechas: la herramienta de pedidos no tiene filtro de fecha, así que la IA lee los pedidos y los filtra por su fecha ella misma.

## ¿Qué hace la IA, paso a paso?

1. Lee tus usuarios con `hdphotohub_list_users`. Una llamada da una página de 25 usuarios de forma predeterminada y hasta 200. La respuesta da el total, y un desplazamiento siguiente (next offset) cuando hay más usuarios. La IA vuelve a llamar hasta leer todas las páginas. Los usuarios pueden tener un tipo: cliente, miembro del equipo, administrador de grupo o asistente. La IA conserva los clientes, y también los administradores de grupo si se lo pides. Si un usuario no tiene tipo, la IA lo lista aparte y no lo descarta. Si nombras a un cliente, la IA busca por correo o por nombre y comprueba que encontró a la persona correcta.
2. Para cada cliente, lee los pedidos con `hdphotohub_list_orders` y el ID de usuario del cliente. Una llamada da una página de 50 pedidos de forma predeterminada y hasta 200, con un desplazamiento siguiente cuando hay más. La IA lee todas las páginas de cada cliente. HDPhotoHub ha respondido con un error a una lista de pedidos sin filtro de sitio o de usuario, así que la IA pide los pedidos de un cliente a la vez. Si HDPhotoHub responde "no encontrado" para un cliente, la IA comprueba el ID de usuario. Si el ID es correcto, dice que no pudo leer los pedidos de ese cliente y no da por saldada su cuenta.
3. Cada pedido puede tener una fecha, un ID de sitio, un subtotal, el impuesto, un total, un saldo pendiente, los pagos y un enlace de factura. La IA conserva los pedidos con un saldo pendiente mayor que cero. Usa el saldo pendiente del pedido, no el total, porque una parte del pedido puede estar ya pagada. Si en la lista falta el saldo pendiente de un pedido o su enlace de factura, la IA lo abre con `hdphotohub_get_order`. Si el saldo sigue sin conocerse, lista el pedido aparte y dice que los totales no están completos. Suma el saldo pendiente de cada cliente. Los pedidos no tienen un campo de moneda, así que la IA no indica ninguna moneda.
4. Para mostrar la dirección de cada pedido, lee los sitios del cliente con `hdphotohub_list_sites` y el ID de usuario, y relaciona cada pedido con su ID de sitio. Una llamada da 10 sitios de forma predeterminada y hasta 200, con un desplazamiento siguiente. Si HDPhotoHub tarda en enviar la lista, una página puede llegar antes de tiempo con un total desconocido. En ese caso, la IA usa el siguiente desplazamiento para continuar. Una lista con filtro de usuario es mucho más rápida que una lista de todos los sitios, que puede tardar más de un minuto en una cuenta grande. Si un ID de sitio no coincide, la IA abre ese sitio con `hdphotohub_get_site`. Si sigue sin dirección, lo dice.
5. Si preguntas por un pedido, la IA lo abre con `hdphotohub_get_order` para leer las tareas, los impuestos, los pagos y el enlace de la factura.

Si una respuesta supera el límite de tamaño del resultado, el servidor la acorta y agrega una nota. La IA debe pedir de nuevo la página con el mismo desplazamiento y un tamaño de página menor, para no saltarse filas. Con muchos clientes, la IA hace al menos una llamada de pedidos por cliente. Para revisar menos clientes, nómbralos o nombra un grupo. Las llamadas de datos de HDPhotoHub que tienen éxito cuentan para tu plan. El servidor intenta reembolsar una llamada fallida.

## ¿Puede cambiar pedidos o pagos en HDPhotoHub?

No. Ninguna herramienta cambia un pedido o una factura, cobra un pago ni hace un reembolso. `hdphotohub_list_user_transactions` solo lee las transacciones de un usuario. La revisión de saldos de arriba usa solo herramientas de lectura.

El servidor tiene seis herramientas que escriben datos en HDPhotoHub. `hdphotohub_create_site` agrega un sitio de propiedad para un usuario, y `hdphotohub_update_site` cambia los campos de un sitio. `hdphotohub_set_site_status` pone un sitio como activo, inactivo o archivado. `hdphotohub_set_site_media_order` fija el orden de los elementos multimedia de un sitio, y `hdphotohub_update_media` cambia un elemento multimedia. `hdphotohub_upsert_user` agrega un usuario o cambia uno. Estas herramientas actúan cuando la IA las llama; no exigen un paso de vista previa. Si al conectarte eliges **Read only** (solo lectura), el servidor oculta estas seis herramientas en esa conexión y rechaza las llamadas a ellas. Tu cliente de IA también puede pedirte que apruebes cada llamada a una herramienta; esto depende del cliente y de su configuración.

Las herramientas de tu cuenta de UsefulAPI son independientes. `hdphotohub_usage_status` muestra tu uso y tu plan. `hdphotohub_upgrade` da opciones de plan o un enlace de pago; el cambio de Pro a Pro+ requiere confirmación. `hdphotohub_cancel_subscription` también requiere confirmación y termina la suscripción al final del periodo actual. `hdphotohub_request_feature` nos envía una solicitud de función. Estas herramientas no cambian datos de HDPhotoHub.

## ¿Qué necesito?

Una clave de API de empresa de HDPhotoHub. La encuentras en HDPhotoHub en **Business**, **Webhooks & API**. Al conectarte, pegas la clave y eliges **Full access** (acceso completo) o **Read only** (solo lectura).

Consulta los [pasos de configuración de HDPhotoHub](/hdphotohub/) para Cursor, Claude, ChatGPT y otros clientes MCP.
