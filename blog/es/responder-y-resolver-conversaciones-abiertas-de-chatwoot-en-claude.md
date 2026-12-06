---
title: Responde y resuelve conversaciones abiertas de Chatwoot en Claude
description: Pide a Claude, ChatGPT o Cursor que lea tus conversaciones abiertas de Chatwoot, redacte respuestas, envíe las que apruebas y resuelva esas conversaciones.
date: 2026-12-18
products: chatwoot
lang: es
translation: answer-and-resolve-open-chatwoot-conversations-in-claude
source: d63d48b011315dc34af3b9cd90ac7f8d63fae09ecec289dae33897023d4ae904
---
Puedes pedirle a Claude, ChatGPT o Cursor que revise contigo tus conversaciones abiertas de Chatwoot. La IA lista las conversaciones abiertas, lee los mensajes de cada una, redacta una respuesta y te muestra los borradores. Con el mensaje de abajo, envía solo las respuestas que apruebas y luego marca esas conversaciones como resueltas. Agrega `https://chatwoot.usefulapi.io/mcp` como servidor MCP y pregunta con tus propias palabras.

## ¿Qué le pregunto para empezar?

> Lee mis conversaciones abiertas de Chatwoot y redacta respuestas sin detalles de notas privadas. Antes de enviar, revisa mensajes nuevos. Envía solo las respuestas que apruebe y resuelve esas conversaciones.

Puedes limitar la lista a las conversaciones asignadas a ti o sin asignar, o a una bandeja de entrada, un equipo o una etiqueta. También puedes pedirle a la IA que guarde un borrador como nota privada para un compañero en lugar de enviarlo, o que asigne a un agente o a un equipo una conversación en la que la IA no pueda responder.

## ¿Qué hace la IA, paso a paso?

1. Lista las conversaciones con `chatwoot_list_conversations`. De forma predeterminada, el filtro de estado muestra solo las conversaciones abiertas. Cada conversación es una fila corta: el contacto, el agente asignado, el equipo, las etiquetas, las fechas y una vista previa del último mensaje. Una página de Chatwoot tiene hasta 25 conversaciones. Si el servidor acorta una página, la respuesta normalmente le indica a la IA cómo leer el resto de la misma página. Si no lo indica, la IA usa filtros más restrictivos y vuelve a leer la página. Después, la IA pasa a la página siguiente. Para filtrar por bandeja de entrada, equipo o etiqueta, busca los ID y los nombres con `chatwoot_list_inboxes`, `chatwoot_list_teams` y `chatwoot_list_labels`.
2. Lee los mensajes de cada conversación con `chatwoot_list_messages`. Una llamada da los mensajes más recientes de la conversación, hasta 20, del más antiguo al más nuevo. Si la página es demasiado grande para una respuesta, la IA lee el resto con el cursor que da la respuesta. En una conversación larga, pide los mensajes anteriores con el ID del mensaje más antiguo que tiene. Los mensajes marcados como `private` son notas internas de tu equipo. El cliente no las ve, pero la IA sí puede leerlas, también en la vista previa del último mensaje. El mensaje de arriba le pide a la IA que no ponga en los borradores detalles de las notas privadas.
3. Si necesita el historial de un cliente, usa el ID del contacto de la fila de la conversación y lista las conversaciones recientes de ese contacto con `chatwoot_list_contact_conversations`. Si la fila no tiene ID de contacto, puede buscarlo con `chatwoot_search_contacts`, y comprueba la coincidencia antes de usar otra conversación. También puede leer las respuestas guardadas de tu equipo con `chatwoot_list_canned_responses` y usarlas en un borrador.
4. Te muestra los borradores, uno por conversación, con el ID de la conversación y el contacto. Puedes cambiar un borrador, saltar una conversación o pedirle a la IA que guarde un borrador como nota privada.
5. Antes de enviar una respuesta, la IA lee los mensajes nuevos de esa conversación. Si el cliente o un compañero escribió después del borrador, primero te muestra los mensajes nuevos. Cuando apruebas, envía cada respuesta con `chatwoot_send_message` y `private` en false. El remitente de la respuesta es el usuario de Chatwoot asociado a tu token de acceso. Si la IA no pone `private` en false, la herramienta guarda una nota privada que el cliente no ve. La respuesta queda publicada solo cuando Chatwoot devuelve el mensaje nuevo. Después, Chatwoot intenta enviarla al cliente por correo electrónico o por chat, según el canal de la bandeja de entrada. Si la bandeja de entrada muestra un estado de entrega, revísalo en Chatwoot. La herramienta no comprueba duplicados. Si una llamada falla, devuelve un aviso en lugar del mensaje nuevo o el resultado de la llamada no está claro, la IA lee de nuevo los mensajes y busca la respuesta antes de enviar algo otra vez. Después de la última llamada, te dice qué respuestas publicó, cuáles fallaron y cuáles debes revisar en Chatwoot.
6. Usa `chatwoot_set_conversation_status` para marcar como resuelta cada conversación en la que se publicó una respuesta. Deja abierta una conversación si el envío falló, si no quedó claro si se publicó la respuesta o si el cliente escribió de nuevo. También puede poner una conversación como pendiente, o posponerla hasta el momento que indiques. Si tu bandeja de entrada envía encuestas de satisfacción del cliente (CSAT), Chatwoot puede enviar la encuesta al cliente cuando la conversación se resuelve. Si el cliente escribe de nuevo en la misma conversación, Chatwoot normalmente la vuelve a abrir.
7. Si la IA no puede responder en una conversación, puede asignarla con `chatwoot_assign_conversation`. Una llamada asigna un agente o un equipo, no los dos, y la IA busca los ID con `chatwoot_list_agents` o `chatwoot_list_teams`. Si el nuevo equipo no incluye al agente actual, Chatwoot puede cambiar el agente. La IA también puede fijar la prioridad con `chatwoot_set_conversation_priority`.

Cada llamada a una herramienta de Chatwoot que se completa correctamente cuenta una vez para tu plan de UsefulAPI. Cada página de conversaciones, cada página de mensajes y cada continuación de una página es una llamada. El servidor intenta reembolsar una llamada que falla.

## ¿Puede cambiar mis datos de Chatwoot sin mi aprobación?

El mensaje de arriba le pide a la IA que envíe solo las respuestas que apruebas. Es una instrucción para la IA. Las herramientas no exigen un paso de vista previa: una herramienta de escritura actúa cuando la IA la llama.

El servidor tiene cuatro herramientas que cambian datos de Chatwoot. `chatwoot_send_message` agrega una nota privada o una respuesta que recibe el cliente, y el servidor no tiene una herramienta para eliminar un mensaje. `chatwoot_set_conversation_status` abre, resuelve, pone como pendiente o pospone una conversación. `chatwoot_set_conversation_priority` fija o borra la prioridad. `chatwoot_assign_conversation` asigna una conversación a un agente o a un equipo. Si al conectarte eliges **Read only** (solo lectura), el servidor oculta estas cuatro herramientas en esa conexión y rechaza las llamadas a ellas. Tu cliente de IA también puede pedirte que apruebes cada llamada a una herramienta; esto depende del cliente y de su configuración.

Las herramientas de tu cuenta de UsefulAPI son independientes. `chatwoot_usage_status` muestra tu uso y tu plan. `chatwoot_upgrade` da opciones de plan o un enlace de pago; el cambio de Pro a Pro+ requiere confirmación. `chatwoot_cancel_subscription` también requiere confirmación y termina la suscripción al final del periodo actual. `chatwoot_request_feature` nos envía una solicitud de función. Estas herramientas no cambian datos de Chatwoot.

## ¿Qué necesito?

Una cuenta de Chatwoot Cloud en app.chatwoot.com, tu token de acceso y el ID de tu cuenta. Este servidor no se conecta a un Chatwoot autoalojado. Copia el token de acceso en Chatwoot, en **Profile Settings**. El ID de la cuenta es el número que aparece después de `/app/accounts/` en la URL de Chatwoot. El token actúa con los permisos de tu usuario de Chatwoot, así que solo ves y cambias lo que ese usuario puede ver y cambiar. Al conectarte, pegas el token y el ID de la cuenta, y eliges **Full access** (acceso completo) o **Read only** (solo lectura). Para enviar respuestas y resolver conversaciones, elige **Full access**.

Consulta los [pasos de configuración de Chatwoot](/chatwoot/) para Claude, ChatGPT, Cursor y otros clientes MCP.
