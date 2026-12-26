---
title: Llegadas de la próxima semana y saldos de WuBook en ChatGPT
description: Pide a ChatGPT, Claude o Cursor la lista de próximas llegadas en WuBook ZaK, con nombres, tipos de habitación, totales y el importe pendiente de pago.
date: 2027-01-16
products: wubook
lang: es
translation: list-next-weeks-wubook-arrivals-and-balances-in-chatgpt
source: c3c43ad3da74eb82e1a04735c6de754d2347c66605057bff95fb3c106efa62c4
---
Puedes preguntar a ChatGPT, Claude o Cursor qué huéspedes llegan en los próximos días y qué reservas todavía tienen un saldo pendiente. La IA lee las reservas de WuBook ZaK, el sistema de gestión hotelera de WuBook, y compara el precio con el pago registrado. Agrega `https://wubook.usefulapi.io/mcp` como conector y pregunta con tus propias palabras.

## ¿Qué le pregunto para empezar?

> Muéstrame las llegadas de la próxima semana en WuBook con nombre del huésped, tipo de habitación, noches, precio total e importe pendiente.

También puedes indicar fechas exactas, pedir las salidas o pedir las reservas que se crearon ayer.

## ¿Qué hace la IA, paso a paso?

1. Lee las reservas con `wubook_list_reservations` y filtra por fecha de llegada. Indica la primera y la última fecha del periodo. La herramienta también puede filtrar por fecha de salida o por fecha de creación.
2. Lee todas las páginas. Una página tiene hasta 32 reservas de forma predeterminada, y la IA puede pedir 8, 16, 32 o 64. Si el servidor acorta una página larga, la IA debe leer primero el resto de esa página. Después mantiene las mismas fechas y el mismo tamaño de página y pide la página siguiente, hasta que la respuesta no indique ninguna más. El orden de la lista no está garantizado, así que pide a la IA que ordene el resultado por fecha de llegada.
3. Revisa el estado de cada reserva, porque la herramienta no tiene filtro por estado. Pide a la IA que muestre el estado y que ponga en una lista aparte las reservas que no están confirmadas.
4. Si falta un dato en la lista, abre la reserva con `wubook_get_reservation`. Esa respuesta tiene el precio total, el pago registrado y, para cada habitación, las fechas, la ocupación y los identificadores de los huéspedes.
5. Cuenta las noches a partir de las fechas de llegada y salida de cada habitación. En una reserva con más de una habitación, las fechas pueden ser distintas para cada una.
6. Obtiene los nombres de los tipos de habitación con `wubook_list_room_types`. Si la reserva ya tiene una habitación asignada, `wubook_list_rooms` da el nombre de esa habitación. Si no la tiene, todavía tienes que asignar una.
7. Lee los nombres con `wubook_get_customer`, una llamada por persona. La persona que hizo la reserva y los huéspedes de la habitación pueden ser distintos, así que indica qué nombre quieres. Si no necesitas nombres, dilo, y la IA hará menos llamadas.
8. Resta el pago registrado del precio total, una vez por reserva. Pídele que muestre los dos importes y la moneda, no solo la diferencia.

Cada llamada a una herramienta de WuBook que tiene éxito cuenta una vez para tu plan de UsefulAPI. Si una llamada falla, el servidor intenta devolverla al saldo de llamadas de tu plan.

## ¿El saldo pendiente siempre es correcto?

No siempre. Es una estimación a partir de los importes que hay en ZaK. Si un huésped pagó en un portal de reservas y nadie registró el pago en ZaK, el saldo es demasiado alto. La respuesta también puede tener impuestos en un campo aparte, así que pide a la IA que los muestre por separado. Revisa la reserva en ZaK antes de solicitar el pago a un huésped.

## ¿Puedo preguntar solo por el día de hoy?

Sí. `wubook_list_todays_reservations` lee en ZaK la lista de reservas de hoy. No hace falta indicar fechas. Pide a la IA que agrupe la lista en llegadas, salidas y huéspedes que siguen alojados.

## ¿Puede la IA cambiar mis reservas o mis precios?

Los pasos de arriba solo leen datos. El servidor también tiene herramientas que cambian datos en ZaK: `wubook_create_reservation`, `wubook_check_in`, `wubook_check_out`, `wubook_undo_check_in`, `wubook_undo_check_out` y `wubook_update_inventory`. Estas herramientas no tienen vista previa ni campo de confirmación: una llamada válida va directamente a ZaK. Los cambios de precios o de disponibilidad también pueden reflejarse en los portales de reservas que tienes conectados.

Si solo quieres listas e informes, elige **Read only** (solo lectura) al conectarte, porque el acceso completo es la opción predeterminada. Read only oculta las herramientas que cambian datos en ZaK y rechaza cualquier llamada a esas herramientas. Con acceso completo, tu cliente de IA puede pedirte que apruebes cada llamada a una herramienta; esto depende del cliente y de su configuración.

Las herramientas de tu cuenta de UsefulAPI son independientes. `wubook_usage_status` muestra tu uso y tu plan. `wubook_upgrade` da opciones de plan o un enlace de pago; el cambio de Pro a Pro+ requiere confirmación. `wubook_cancel_subscription` también requiere confirmación y termina la suscripción al final del periodo actual. `wubook_request_feature` nos envía una solicitud de función. Estas herramientas no cambian datos de WuBook.

## ¿Qué datos de los huéspedes ve la IA?

La ficha de un huésped puede tener nombre, dirección, datos de contacto, datos de nacimiento y datos de facturación. La IA recibe estos datos cuando lee la ficha. De forma predeterminada, el servidor solo muestra cuántos documentos de identidad hay registrados. Para ver los detalles de los documentos hace falta una opción aparte. Si no quieres que la IA lea las fichas, dile que use solo los códigos de reserva. Es una petición a la IA, no un bloqueo en el servidor, y las reservas siguen conteniendo los identificadores de los huéspedes.

## ¿Qué necesito?

Un alojamiento en WuBook ZaK con el módulo Essentials y una clave de la API de ZaK. Si la API todavía no está activa en tu cuenta, pide primero al equipo de WuBook que la active. Después abre **Configuración Avanzada → Complementos → Zak API** en ZaK, genera la clave, que empieza por wb_, y activa la API con el interruptor de la esquina superior derecha. Deja vacía la lista de direcciones IP permitidas, porque puede bloquear este servidor. Al conectarte, pega la clave en la página de UsefulAPI. Cada clave da acceso a un solo alojamiento. La clave de Wired, la interfaz anterior de WuBook, no funciona aquí.

Consulta los [pasos de configuración de WuBook](/wubook/) para ChatGPT, Claude, Cursor y otros clientes MCP.
