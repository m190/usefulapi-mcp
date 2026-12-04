---
title: Revisa una lista de correos con Reoon antes de una campaña en Claude
description: Pide a Claude, ChatGPT o Cursor que revise una lista de correos con Reoon después de tu aprobación y muestre cuáles marca Reoon como seguros para enviar.
date: 2026-11-07
products: reoon-email-verifier
lang: es
translation: check-an-email-list-with-reoon-in-claude
source: bf318cfa586b2a0c27928b9e2707b217dd8170d8b8aebcaa32469445c80771bd
---
Puedes pedirle a Claude, ChatGPT o Cursor que revise una lista de direcciones de correo con Reoon Email Verifier antes de enviar una campaña. Para 10 a 1.000 direcciones, la IA crea una tarea de verificación masiva en Reoon, espera a que termine y agrupa las direcciones según el estado que da Reoon: seguras, no válidas, desechables, catch-all y otras. Añade `https://reoon-email-verifier.usefulapi.io/mcp` como servidor MCP y pregunta con tus propias palabras.

## ¿Qué le pregunto para empezar?

> Revisa estas direcciones de correo con Reoon y dime a cuáles es seguro enviar mensajes. Pregúntame antes de gastar créditos.

Pega las direcciones después de la instrucción. También puedes pedirle que revise primero tus créditos, que le ponga un nombre a la tarea o que liste solo las direcciones que conviene quitar.

## ¿Qué hace la IA paso a paso?

1. Lee tus créditos diarios e instantáneos restantes con `reoon_account_balance`. Esto no gasta créditos.
2. Comprueba que cada entrada sea una dirección de correo. Basta con que una entrada no sea una dirección de correo para que falle toda la llamada masiva, así que la IA aparta esas entradas y te dice cuáles son. Una lista de más de 1.000 direcciones se reparte en varias tareas.
3. Crea una tarea masiva con `reoon_create_bulk_verification`. Reoon revisa las tareas masivas en modo POWER. Si la IA hace la llamada sin `confirm: true`, la herramienta solo devuelve el número de direcciones y una solicitud de confirmación, y no se envía nada a Reoon. Una llamada con `confirm: true` crea la tarea, así que la IA debe pedirte confirmación primero. La respuesta da el id de la tarea e indica cuántas direcciones se enviaron, cuántas se eliminaron por duplicadas, cuántas se rechazaron y cuántas siguen en proceso. No indica qué direcciones rechazó Reoon.
4. Lee la tarea con `reoon_bulk_results` y el id de la tarea. Mientras la tarea espera o se ejecuta, la respuesta da el estado y, cuando Reoon lo envía, el progreso. La IA debe esperar entre una lectura y la siguiente. Leer una tarea no inicia una nueva verificación. Si Reoon informa de un error de archivo en la tarea, la IA te lo indica.
5. Cuando la tarea termina, los resultados llegan en páginas de 50 direcciones por defecto y de 100 como máximo. Si quedan más resultados, la respuesta da un siguiente desplazamiento, y la IA vuelve a preguntar con ese desplazamiento hasta que ya no aparece ninguno. Si una respuesta indica que se recortó, la IA vuelve a pedir el mismo desplazamiento con una página más pequeña, para no saltarse direcciones. Los resultados muy grandes se descargan en el panel de Reoon.
6. Agrupa las direcciones según el estado que da Reoon: segura, válida, no válida, desactivada, desechable, buzón lleno, catch-all, cuenta de rol, trampa de spam o desconocida. Para responder a tu pregunta, lista las direcciones que Reoon marca como seguras para enviar. El estado «válida» por sí solo no indica que Reoon haya marcado la dirección como segura. Si un resultado no incluye esa marca o falta el resultado de una dirección, la IA te lo indica.
7. Para una sola dirección, o para una lista de menos de 10, usa `reoon_verify_email`. Es una revisión QUICK de la sintaxis, el dominio y sus servidores de correo, y las direcciones desechables. No comprueba que el buzón exista, así que la IA debe decirte que estos resultados no confirman la entrega. Esta herramienta también se ejecuta solo con `confirm: true`, y su descripción le indica a la IA que no haga más de cinco revisiones al mismo tiempo.

Las llamadas a las herramientas de Reoon cuentan para tu plan mensual. El servidor intenta reembolsar una llamada fallida.

## ¿Gasta mis créditos de Reoon sin preguntarme?

Revisar el saldo y leer los resultados de una tarea no gastan créditos. `reoon_verify_email` y `reoon_create_bulk_verification` pueden gastar créditos de Reoon en cuanto la IA envía `confirm: true`. El servidor no puede saber si lo aprobaste, así que pídele a la IA que espere tu aprobación. Tu cliente de IA también puede pedirte que apruebes cada llamada a una herramienta; esto depende del cliente y de su configuración.

El servidor nunca repite una verificación por su cuenta. Si se pierde la respuesta de una verificación, Reoon puede haber gastado ya créditos, y una tarea masiva puede seguir en marcha. Revisa el panel de Reoon antes de enviar de nuevo la misma lista. Si Reoon rechaza la clave o deniega el acceso, la herramienta devuelve un error que te indica revisar la clave y los créditos disponibles.

Si eliges **Read only** (solo lectura) al conectar, el servidor oculta las dos herramientas que pueden gastar créditos y rechaza las llamadas a ellas. Aún puedes revisar el saldo y leer las tareas que ya existen.

Las herramientas de tu cuenta de UsefulAPI son independientes. `reoon_usage_status` muestra tu uso y tu plan. `reoon_upgrade` da opciones de plan o un enlace de pago; el cambio de Pro a Pro+ requiere confirmación. `reoon_cancel_subscription` también requiere confirmación y termina la suscripción al final del periodo actual. `reoon_request_feature` nos envía una solicitud de función. Estas herramientas no cambian datos de Reoon.

## ¿Qué necesito?

Una cuenta de Reoon Email Verifier con créditos y una clave de API del panel de Reoon Email Verifier. Al conectarte, el servidor solo revisa tu saldo de créditos; no verifica ninguna dirección.

Consulta los [pasos de configuración de Reoon Email Verifier](/reoon-email-verifier/) para Claude, ChatGPT, Cursor y otros clientes MCP.
