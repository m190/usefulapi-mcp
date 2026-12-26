---
title: Comprueba una dirección y envía una carta con Lob en Cursor
description: Pide a Cursor, Claude o ChatGPT que verifique una dirección en Lob, busque cartas anteriores con ese nombre y dirección, y envíe una nueva si la apruebas.
date: 2027-01-15
products: lob
lang: es
translation: check-an-address-and-send-a-lob-letter-in-cursor
source: 518b50e4d9efb857773db06bf321d50841b37177639e6b73798bb23f847bca90
---
Puedes pedir a Cursor, Claude o ChatGPT que prepare y envíe una carta con Lob. La IA verifica la dirección, busca cartas anteriores con el mismo nombre y la misma dirección, y te muestra los detalles. Pídele que espere tu aprobación antes de enviar la carta. Agrega `https://lob.usefulapi.io/mcp` como servidor MCP y pregunta con tus propias palabras.

## ¿Qué le pregunto para empezar?

> Verifica esta dirección con Lob y mira si ya enviamos una carta a esta persona. Muéstrame el borrador y espera mi aprobación antes de enviarla.

Escribe en el mismo mensaje el nombre y la dirección del destinatario, tu dirección como remitente y el texto de la carta. También puedes pedir solo la verificación de la dirección, o solo la lista de cartas anteriores.

## ¿Qué hace la IA, paso a paso?

1. Verifica una dirección de Estados Unidos con `lob_verify_us_address`. La respuesta tiene la dirección en el formato estándar y uno de los cinco resultados de abajo. Para otro país usa `lob_verify_intl_address`, que tiene sus propios resultados.
2. Lee tus cartas anteriores con `lob_list_letters` y compara el nombre y la dirección. Las cartas más nuevas aparecen primero, y la lista también incluye las cartas programadas. La herramienta no permite buscar por nombre ni por fecha. Una página tiene 10 cartas de forma predeterminada, o hasta 100 si la IA pide más. Por eso, dile a la IA cuántos días hacia atrás debe buscar, por ejemplo 90, y pídele que te indique hasta qué fecha revisó. Si el servidor acorta una página larga, la IA debe leer el resto de esa página antes de pasar a la siguiente.
3. Te muestra el borrador: destinatario, dirección del remitente, texto, color o blanco y negro, clase de correo y servicios adicionales con costo. Lob también necesita un tipo de uso: operational (por ejemplo, facturas y avisos) o marketing. Solo puedes omitirlo si tu cuenta de Lob tiene un valor predeterminado. Si quieres enviar la carta más tarde, revisa la fecha, la hora y la zona horaria.
4. Cuando lo apruebas, envía la carta con `lob_create_letter`. La dirección del remitente debe estar en Estados Unidos.
5. Abre la carta nueva con `lob_get_letter`. Cuando Lob ha creado el PDF, la respuesta tiene un enlace a él. Abre el enlace y revisa todas las páginas. Lob puede cortar una carta muy larga que la IA escribió en HTML. Esta revisión ocurre después del pedido. Para revisar las páginas antes de pedir la carta, crea primero la misma carta con una clave de prueba.

Los cinco resultados de la verificación de una dirección de Estados Unidos son:

- **deliverable**: el Servicio Postal de Estados Unidos (USPS) puede entregar en la dirección.
- **deliverable_unnecessary_unit**: USPS puede entregar, pero el número de apartamento o suite no es necesario.
- **deliverable_incorrect_unit**: USPS puede entregar en el edificio, pero es posible que el número de apartamento o suite no exista.
- **deliverable_missing_unit**: USPS puede entregar en el edificio, pero falta el número de apartamento o suite.
- **undeliverable**: USPS no entrega en la dirección.

Si el número de apartamento o suite es incorrecto o falta, es posible que la carta no llegue a la persona. Consigue el dato correcto antes de enviarla. Si el resultado es undeliverable, corrige la dirección y verifícala otra vez. La verificación no te dice quién vive allí.

Cada llamada a una herramienta de Lob que tiene éxito cuenta una vez para tu plan de UsefulAPI. Si una llamada falla, el servidor intenta devolverla al saldo de llamadas de tu plan. Lob te cobra el correo por separado, y las verificaciones de direcciones también pueden tener un costo.

## ¿Puede la IA enviar una carta sin mi aprobación?

La herramienta por sí misma no lo impide. Con una clave live, `lob_create_letter` hace un pedido real en cuanto se llama, y no tiene vista previa ni campo de confirmación. La instrucción de arriba le indica a la IA que espere tu aprobación. Tu cliente de IA también puede pedirte que apruebes cada llamada a una herramienta; esto depende del cliente y de su configuración. Mantén activa esa aprobación para esta herramienta y lee los detalles antes de aprobar.

Para hacer primero una prueba, conéctate con una clave de prueba de Lob, que empieza por test_. En ese caso, Lob no imprime, no envía y no cobra nada. Aun así, puedes abrir el PDF para revisar el diseño. Pero una clave de prueba no verifica direcciones reales: el resultado está vacío o es simulado. Además, solo muestra cartas de prueba. Conéctate otra vez con tu clave live para verificar una dirección real y ver tus cartas reales. UsefulAPI cuenta cada clave de Lob como una cuenta separada con su propio plan.

Si solo quieres verificar direcciones y leer cartas anteriores, elige **Read only** (solo lectura) al conectarte. Esto oculta todas las herramientas que cambian datos en Lob y rechaza las llamadas a ellas.

## ¿Puedo detener una carta después de enviarla?

No con este servidor. Puede cancelar una postal programada con `lob_cancel_postcard`, pero no tiene ninguna herramienta que cancele una carta. Abre la carta de inmediato en el panel de Lob y cancélala allí. En las cuentas nuevas de Lob, el plazo predeterminado para cancelar es de 5 minutos.

Si tu plan de Lob incluye el correo programado, puedes programar el envío con hasta 180 días de anticipación. Entonces puedes cancelar hasta esa hora exacta. Indica una hora y una zona horaria, porque una fecha sola significa la medianoche UTC al inicio de ese día.

Si se agota el tiempo de espera de una llamada para enviar una carta o recibes una respuesta poco clara, no dejes que la IA lo intente de nuevo enseguida. Es posible que Lob ya tenga la carta, y una segunda llamada puede hacer que se envíe otra carta y que te cobren por ella. Mira en el panel de Lob, o pide a la IA que lea las cartas más nuevas con `lob_list_letters`. Si no estás seguro, no la envíes otra vez.

## ¿Cómo sé si la carta llegó?

Pide la carta otra vez después de unos días. `lob_get_letter` da la fecha de entrega prevista y los eventos de seguimiento que tiene Lob. Un evento con el nombre Delivered no te dice quién recibió una carta ordinaria. El campo de estado no es el estado de la entrega: processed, rendered y failed se refieren solo al PDF.

Si necesitas un número de seguimiento y una prueba de entrega en Estados Unidos, pide ese servicio adicional antes de enviar la carta. Tiene un costo y requiere correo de primera clase. También puedes pedir un acuse de recibo, que agrega una copia de la firma del destinatario.

## ¿Qué otras herramientas cambian algo?

`lob_create_address` guarda una dirección en Lob y no envía correo. Con una clave live, `lob_create_postcard`, `lob_create_self_mailer` y `lob_create_check` envían correo real. Un cheque se emite contra tu cuenta bancaria verificada en Lob, así que revisa primero el nombre del destinatario, el monto y la cuenta bancaria. Las herramientas para piezas postales sin sobre (self-mailers) y para cheques necesitan un valor de confirmación, pero la IA pone ese valor. Las herramientas de postales no lo tienen.

Las herramientas de tu cuenta de UsefulAPI son independientes. `lob_usage_status` muestra tu uso y tu plan. `lob_upgrade` da opciones de plan o un enlace de pago; el cambio de Pro a Pro+ requiere confirmación. `lob_cancel_subscription` también requiere confirmación y termina la suscripción al final del periodo actual. `lob_request_feature` nos envía una solicitud de función. Estas herramientas no envían correo ni cambian datos de Lob.

## ¿Qué necesito?

Una cuenta de Lob y una clave de API secreta. En el panel de Lob, abre **Settings → API Keys**. Copia la clave live para correo real, o la clave test para una prueba. Para el correo real, Lob también necesita una dirección de facturación y un método de pago verificado. Al conectarte, pegas la clave en la página de UsefulAPI.

Consulta los [pasos de configuración de Lob](/lob/) para Cursor, Claude, ChatGPT y otros clientes MCP.
