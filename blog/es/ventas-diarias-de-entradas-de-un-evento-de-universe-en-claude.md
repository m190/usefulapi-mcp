---
title: Ventas diarias de entradas de un evento de Universe en Claude
description: Pregunta a Claude, ChatGPT o Cursor cómo van las ventas de un evento de Universe: entradas vendidas frente al aforo, ventas por día y tipos casi agotados.
date: 2027-01-11
products: universe
lang: es
translation: track-daily-ticket-sales-of-a-universe-event-in-claude
source: 9dc456ff3cc29eaa27526a10415ec17e1755bc804e78ee58d003dcad7b7a1075
---
Puedes preguntarle a Claude, ChatGPT o Cursor cómo van las ventas de entradas de un próximo evento de Universe. La IA encuentra el evento, consulta el número de entradas vendidas y el aforo, y muestra las cifras de ventas por día de las últimas semanas y los tipos de entrada que están cerca de su límite. Agrega `https://universe.usefulapi.io/mcp` como conector y pregunta con tus propias palabras.

## ¿Qué le pregunto para empezar?

> ¿Cómo van las ventas de entradas de mi próximo evento de Universe? Muestra las ventas diarias de los últimos 14 días y los tipos de entrada casi agotados.

Puedes indicar el nombre del evento o pedir otro número de días. También puedes pedir una tabla con todos tus eventos que figuran como publicados en este momento, con el número de entradas vendidas y el aforo de cada uno.

## ¿Qué hace la IA, paso a paso?

1. Lista tus eventos con `universe_list_events` y el estado POSTED (publicado). Sin un id de organizador (host), la herramienta lista los eventos de tu propia cuenta de Universe. Si tus eventos pertenecen a un equipo, la IA primero llama a `universe_get_viewer` para encontrar las cuentas de organizador que puedes administrar, y luego lista los eventos de ese organizador. Una página tiene 25 eventos, o hasta 100 si la IA pide más. La respuesta tiene el número total, así que la IA sabe si debe leer la página siguiente. Si indicas el nombre de un evento de tu propia cuenta, la herramienta filtra cada página por título después de leerla. Por eso una página puede no tener ninguna coincidencia mientras una página posterior sí la tiene. La IA lee todas las páginas y, para pasar a la siguiente, avanza según el tamaño completo de la página, no según el número de coincidencias.
2. Encuentra el próximo evento. La primera fecha de la lista es la primera fecha del evento, y puede estar en el pasado en un evento con más de una fecha. Para ese evento, la IA lee las franjas horarias (time slots) con `universe_list_time_slots`, página por página, y encuentra la próxima franja por su hora de inicio en la zona horaria del evento. La próxima franja puede empezar más tarde hoy. Cada franja horaria tiene su propio aforo y su propio número de entradas vendidas, y puede haber más de una franja en un mismo día.
3. Abre el evento con `universe_get_event`. La respuesta incluye el número de entradas vendidas, el aforo, el monto de las ventas y la zona horaria, e indica si se agotaron las entradas del evento o si terminó la venta. Estos valores son del evento completo, con todas las fechas juntas. Para una fecha, la IA suma por separado el aforo y las entradas vendidas de las franjas horarias de ese día que leyó en el paso 2. Si el campo de aforo está vacío, la IA muestra el aforo como desconocido. El monto de las ventas está en la unidad más pequeña de la moneda, por ejemplo, en centavos. La respuesta da el número de decimales, y la IA lo usa para mostrar el monto.
4. Lee las ventas por día con `universe_event_sales_by_day`, con un primer día y un último día (YYYY-MM-DD). La respuesta tiene una cifra por cada día que Universe devuelve. Si un día no está en la respuesta, la IA lo muestra vacío, no como 0. La referencia de la API de Universe llama a esta cifra "Sales" (ventas). No dice si la cifra es dinero o un número de entradas, ni qué zona horaria define el día. Por eso la IA muestra la cifra tal como Universe la da.
5. Lista los tipos de entrada con `universe_list_ticket_types` y lee todas las páginas. Cada tipo de entrada tiene un nombre, un precio, un cupo, un número de entradas vendidas, un estado y un periodo de venta. Si un tipo tiene un cupo y un número de entradas vendidas, la IA muestra qué tan cerca está de su límite. Los dos valores son opcionales, y el número de entradas vendidas es del evento completo. Un tipo también puede tener un número máximo de entradas para cada franja horaria. Estas herramientas no dan el número de entradas de un tipo que quedan para una fecha.
6. Para ver a los compradores de los pedidos que se crearon en un día, la IA puede listar los pedidos con el estado PAID (pagado) con `universe_list_orders`. Lee la fecha y hora de creación de cada pedido y comprueba si corresponde a ese día en la zona horaria del evento. El filtro de estado usa el estado que un pedido tiene ahora, así que un pedido que se pagó y luego cambió no está en la lista. La fecha y hora de creación no siempre son las del pago. La herramienta no tiene un filtro por fecha de creación, y su filtro por fecha y hora se basa en el último cambio de un pedido. Por eso la IA lee todas las páginas, con hasta 50 pedidos en cada página. Los pedidos contienen los nombres y los correos de los compradores.

Cada llamada a una herramienta de Universe que tiene éxito cuenta una vez para tu plan de UsefulAPI, y cada página es una llamada. El servidor intenta devolver una llamada fallida al saldo de llamadas de tu plan.

## ¿Puede cambiar mis eventos o pedidos?

No. Todas las herramientas de Universe de este servidor solo leen datos. Ninguna herramienta crea ni cambia un evento, un tipo de entrada, un pedido o un asistente, y ninguna herramienta reembolsa un pedido. Tu cliente de IA puede pedirte que apruebes cada llamada a una herramienta; esto depende del cliente y de su configuración.

Las herramientas de tu cuenta de UsefulAPI son independientes. `universe_usage_status` muestra tu uso y tu plan. `universe_upgrade` da opciones de plan o un enlace de pago; el cambio de Pro a Pro+ requiere confirmación. `universe_cancel_subscription` también requiere confirmación y termina la suscripción al final del periodo actual. `universe_request_feature` nos envía una solicitud de función. Estas herramientas no cambian datos de Universe.

## ¿Qué necesito?

Una cuenta de Universe que organiza eventos, o que puede administrar los eventos de un equipo organizador. Al conectarte, inicias sesión con Universe y apruebas el acceso.

Consulta los [pasos de configuración de Universe](/universe/) para Claude, ChatGPT, Cursor y otros clientes MCP.
