---
title: Claude: busca donantes de Neon CRM que donaron el año pasado y no este
description: Pide a Claude o ChatGPT la lista de donantes de Neon CRM que donaron el año pasado y aún no este, con sus totales de ese año, y planea tareas de seguimiento.
date: 2026-12-13
products: neon-crm
lang: es
translation: find-neon-crm-donors-who-gave-last-year-but-not-this-year-in-claude
source: 283e2512d7705776f32e77a96eb68f59e6322b9a95998eda18652be078085326
---
Puedes pedirle a Claude o ChatGPT que encuentre a los donantes de tu cuenta de Neon CRM que donaron el año pasado pero que aún no han donado este año. La IA busca las donaciones de los dos años, compara las cuentas de los donantes y muestra cuáles de esos donantes aún no han donado este año y cuánto donaron el año pasado. Si se lo pides, también redacta una tarea de seguimiento para cada donante y registra las tareas que le indiques guardar. Agrega `https://neon-crm.usefulapi.io/mcp` como conector y pregunta con tus propias palabras.

## ¿Qué le pregunto para empezar?

> ¿Qué donantes de Neon CRM donaron el año pasado pero no este año? Muestra el total de cada uno el año pasado, de mayor a menor.

También puedes especificar una sola campaña o un solo fondo, o fijar un total mínimo. A fin de año, esta lista te ayuda a planear las llamadas y las cartas de cierre de año.

## ¿Qué hace la IA, paso a paso?

1. Lee los campos de las donaciones con `neon_list_search_fields`: una llamada para los campos de búsqueda (los filtros y sus operadores) y una llamada para los campos de salida (las columnas). Los campos estándar tienen nombres y los campos personalizados tienen ID numéricos. La IA usa solo los nombres y los ID de estas listas, porque Neon rechaza una búsqueda con un campo que no conoce.
2. Busca las donaciones del año pasado con `neon_search`, con un filtro de fecha del 1 de enero al 31 de diciembre del año pasado. Pide columnas como el ID de la cuenta, el nombre de la cuenta, el monto y la fecha. Una llamada da una página de filas: 50 de forma predeterminada y hasta 200 (el límite de Neon para una búsqueda). La IA pide la página siguiente hasta tener todas las filas. Si el servidor dice que acortó una respuesta, la IA empieza de nuevo en la página 0 con un tamaño de página menor, para no saltarse filas.
3. Busca las donaciones de este año de la misma forma, del 1 de enero a hoy. Neon permite solo una búsqueda de donaciones a la vez, así que la IA hace las dos búsquedas una después de la otra.
4. La búsqueda de donaciones de Neon también puede devolver promesas de donación (pledges), pagos de promesas de donación y donaciones que fallaron o que aún no se pagaron. Antes de comparar los años, la IA conserva solo las donaciones recibidas, con los mismos filtros de tipo y de estado para los dos años. Una donación fallida de este año no debe quitar a un donante de la lista. Si los campos no muestran la diferencia, la IA te dice que la lista no está completa.
5. Suma las donaciones recibidas del año pasado por ID de cuenta y deja fuera cada cuenta con una donación recibida este año. Muestra los donantes que quedan, ordenados por el total del año pasado.
6. Si preguntas por un donante, abre la cuenta con `neon_get_account` para ver los datos de contacto, o el historial de donaciones con `neon_list_account_donations`.
7. Si quieres tareas de seguimiento, pide a la IA que te muestre primero los borradores. Por cada tarea que apruebes, registra una actividad con `neon_create_activity`, vinculada a la cuenta del donante. Una actividad necesita un estado y una zona horaria de tus listas de Neon, así que la IA los lee con `neon_list_properties`. La herramienta no tiene un paso de vista previa: guarda la actividad cuando la IA la llama. Cada llamada que tiene éxito agrega una actividad nueva, y la herramienta no revisa si hay duplicados.

Las llamadas de datos de Neon CRM que tienen éxito cuentan para tu plan. Cada página de una búsqueda es una llamada aparte. El servidor intenta reembolsar una llamada fallida.

## ¿Puede cambiar donaciones en Neon CRM?

No. Ninguna herramienta crea, cambia ni elimina una donación, una membresía, una inscripción a un evento o un pago, y ninguna herramienta elimina una cuenta o una actividad.

Cuatro herramientas escriben en Neon CRM. `neon_create_account` agrega una cuenta con nombres, correos, un cargo, una dirección, un teléfono, un origen y la marca para excluir la cuenta de las solicitudes de donación. `neon_update_account` cambia los nombres, los correos, el cargo y las marcas de exclusión de solicitudes de donación y de baja de los envíos por correo electrónico. `neon_create_activity` registra una actividad, como una llamada o una tarea que el asunto y la nota describen. `neon_update_activity` cambia el asunto, la nota, el estado y la prioridad de una actividad. Estas herramientas actúan cuando la IA las llama. Tu cliente de IA también puede pedirte que apruebes cada llamada a una herramienta; esto depende del cliente y de su configuración. Si al conectarte eliges **Read only** (solo lectura) en lugar del acceso completo predeterminado, el servidor oculta las herramientas de escritura y rechaza cualquier intento de usarlas.

Las herramientas de tu cuenta de UsefulAPI son independientes. `neon_usage_status` muestra tu uso y tu plan. `neon_upgrade` da opciones de plan o un enlace de pago; el cambio de Pro a Pro+ requiere confirmación. `neon_cancel_subscription` también requiere confirmación y termina la suscripción al final del periodo actual. `neon_request_feature` nos envía una solicitud de función. Estas herramientas no cambian datos de Neon CRM.

## ¿Qué necesito?

El ID de tu organización en Neon CRM y una clave de API. El ID de la organización está en Neon CRM en **Settings**, **Organization Profile**. Para la clave de API, abre **Settings**, **User Management**, luego un usuario, y activa **API Access**. La clave tiene los permisos de ese usuario. Si usas una instancia de prueba de Neon CRM, elige **Trial instance** al conectarte.

Consulta los [pasos de configuración de Neon CRM](/neon-crm/) para Claude, ChatGPT, Cursor y otros clientes MCP.
