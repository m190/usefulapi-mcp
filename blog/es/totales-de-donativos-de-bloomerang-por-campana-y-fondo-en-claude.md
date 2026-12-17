---
title: Suma donativos de Bloomerang por campaña, fondo y solicitud en Claude
description: Consulta en Claude o ChatGPT cuánto recibiste en Bloomerang en un periodo por campaña, fondo y solicitud de donativos, sin contar promesas de donación.
date: 2027-01-06
products: bloomerang
lang: es
translation: total-bloomerang-gifts-by-campaign-fund-and-appeal-in-claude
source: a7cf8de964b7489ea84a494f61fa7145b0d5dd2ec883a730e9be5f95bee2138c
---
Puedes preguntarle a Claude o ChatGPT cuánto dinero recibió tu organización sin fines de lucro en un periodo, con totales por cada campaña, fondo y solicitud de donativos (appeal) de Bloomerang. La IA lee los donativos del periodo y suma el dinero recibido. Cuenta los pagos de una promesa de donación, no la promesa en sí. Agrega `https://bloomerang.usefulapi.io/mcp` como conector y pregunta con tus propias palabras.

## ¿Qué le pregunto para empezar?

> ¿Cuánto recibimos en Bloomerang en diciembre de 2026? Muestra los totales por campaña, fondo y solicitud de donativos, de mayor a menor.

También puedes preguntar por un trimestre o un año, por una sola campaña, o pedir una comparación con el mismo mes del año pasado. Una fecha de inicio más antigua y más donativos requieren más llamadas.

## ¿Qué hace la IA, paso a paso?

1. Lee los donativos con `bloomerang_list_transactions`, desde la fecha más reciente. Pide los tipos donación, pago de promesa de donación y pago de donación recurrente. Son los tipos de los donativos que entraron. Una promesa (pledge) es un compromiso de donar, y el registro de una donación recurrente es el calendario de los pagos, así que la IA deja fuera los dos.
2. La herramienta no tiene un filtro por fecha del donativo. Por eso la IA lee una página tras otra, omite los donativos posteriores al periodo y se detiene cuando llega a un donativo anterior al primer día. Una página tiene 10 donativos, o hasta 50 si la IA pide más. Si el servidor acorta una respuesta larga, una nota en la respuesta lo indica. Entonces la IA debe ignorar esa respuesta y pedir de nuevo desde la misma posición con un tamaño de página menor, para no saltarse donativos ni contarlos dos veces.
3. Lee las designaciones de cada donativo. Un donativo puede estar dividido en más de una designación, y cada designación tiene su propio monto, fondo, campaña y solicitud de donativos. La IA suma las designaciones, no el total del donativo. Cuenta solo las designaciones de los tres tipos del paso 1. Si una designación no tiene campaña o no tiene solicitud de donativos, su monto va en una fila «ninguno».
4. Para el dinero recibido, usa el valor Revenue de cada designación. Bloomerang pone este valor en 0 si el donativo se reembolsó. El donativo conserva su fecha original. Por eso, un reembolso en enero de un donativo de diciembre baja el total de diciembre, no el de enero.
5. Hace una tabla de campañas, una de fondos y una de solicitudes de donativos. Cada tabla muestra el mismo dinero de otra manera, así que no sumes las tablas entre sí.
6. Para mostrar las campañas, los fondos o las solicitudes sin donativos en el periodo, lee las listas completas con `bloomerang_list_campaigns`, `bloomerang_list_funds` y `bloomerang_list_appeals`. La lista de campañas también tiene la meta, la fecha de inicio y la fecha de fin.

Los donativos en especie son bienes o servicios, no dinero. Los tipos del paso 1 pueden incluirlos. Tienen el método de pago InKind, así que la IA debe dejar fuera los donativos con este método. Pide una fila aparte si quieres verlos.

Cada llamada a una herramienta de Bloomerang que tiene éxito cuenta una vez para tu plan de UsefulAPI, y cada página es una llamada. El servidor intenta devolver una llamada fallida al saldo de llamadas de tu plan. Si la IA no puede terminar las páginas del periodo, por ejemplo porque llegaste al límite de tu plan, los totales no están completos. Pídele que te avise si eso ocurre.

## ¿Por qué el total es diferente del de un informe de Bloomerang?

Bloomerang da dos valores para una designación. Revenue es el dinero recibido. Raised es el monto que cuenta como recaudado, y puede incluir promesas de donación y cambiar con los créditos de reconocimiento (soft credits). El total de una campaña en `bloomerang_list_campaigns` es un total Raised de toda la campaña, no de tu periodo. Por eso, compara el resultado con un informe de Bloomerang del dinero recibido, con las mismas fechas y los mismos tipos de donativo.

## ¿Puede cambiar donativos o registros de donantes?

Ninguna herramienta crea, cambia, reembolsa ni elimina un donativo, y ninguna herramienta elimina a un donante. Los pasos anteriores solo leen datos.

Cinco herramientas escriben en Bloomerang. `bloomerang_create_constituent` y `bloomerang_update_constituent` agregan un donante o cambian un perfil. `bloomerang_create_interaction`, `bloomerang_create_note` y `bloomerang_create_task` registran una interacción (como una llamada o un correo), una nota o una tarea de seguimiento. Guardan cuando la IA las llama y no muestran antes una vista previa. Al conectarte, elige **Read only** (solo lectura) en la página de UsefulAPI para ocultar estas herramientas y rechazar las llamadas a ellas. Para este informe, **Read only** es suficiente. Tu cliente de IA puede pedirte que apruebes cada llamada a una herramienta; esto depende del cliente y de su configuración.

Las herramientas de tu cuenta de UsefulAPI son independientes. `bloomerang_usage_status` muestra tu uso y tu plan. `bloomerang_upgrade` da opciones de plan o un enlace de pago; el cambio de Pro a Pro+ requiere confirmación. `bloomerang_cancel_subscription` también requiere confirmación y termina la suscripción al final del periodo actual. `bloomerang_request_feature` nos envía una solicitud de función. Estas herramientas no cambian datos de Bloomerang.

## ¿Qué necesito?

Una clave de API privada de Bloomerang. Solo un usuario administrador (Administrator User) puede crearla: haz clic en el icono de usuario (**User icon**), luego en **Edit My User**, y genera la clave. La clave tiene todos los permisos de ese usuario, así que protégela como una contraseña. Al conectarte, la pegas en la página de UsefulAPI.

Consulta los [pasos de configuración de Bloomerang](/bloomerang/) para Claude, ChatGPT, Cursor y otros clientes MCP.
