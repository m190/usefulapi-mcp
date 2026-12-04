---
title: Registra horas y revisa los totales semanales de Clockify en ChatGPT
description: Pide a ChatGPT, Claude o Cursor que registre tus horas en Clockify desde una lista corta y que muestre tu tiempo de la semana por proyecto.
date: 2026-12-17
products: clockify
lang: es
translation: log-time-and-check-weekly-totals-in-clockify-from-chatgpt
source: e2ea840afeff598c1443f6ad85832482395237966e61306d087b6bdedc86ab72
---
Puedes pedirle a ChatGPT, Claude o Cursor que registre tus horas en Clockify a partir de una lista corta que escribes, y que luego muestre tus horas de la semana por proyecto. La IA relaciona cada línea con un proyecto, te muestra las entradas, espera tu aprobación, registra las entradas que apruebas y genera un informe resumido de la semana. Agrega `https://clockify.usefulapi.io/mcp` como servidor MCP y pregunta con tus propias palabras.

## ¿Qué le pregunto para empezar?

> Muéstrame estas entradas de Clockify, espera mi OK y luego regístralas: lunes 9-12 sitio web de Acme, 13-17 app Beta. Después suma mis horas de esta semana por proyecto.

Puedes agregar más días y líneas. También puedes agregar a una línea una descripción, una tarea o etiquetas, o marcarla como facturable o no facturable. Para los totales, puedes pedir tus horas por cliente o por día en lugar de por proyecto.

## ¿Qué hace la IA, paso a paso?

1. Usa tu espacio de trabajo activo, o tu espacio de trabajo predeterminado si no hay uno activo. Si tienes más de un espacio de trabajo, puede listarlos con `clockify_list_workspaces` y preguntarte cuál usar. Lee tu perfil con `clockify_get_current_user` para obtener tu ID de usuario, tu zona horaria y el primer día de tu semana. Usa la zona horaria para indicar el desfase respecto de UTC de cada hora de inicio y de fin.
2. Busca el proyecto de cada línea con `clockify_list_projects`, filtrado por nombre. Si nombras una tarea, la busca en ese proyecto con `clockify_list_tasks`, y busca las etiquetas con `clockify_list_tags`. Un filtro por nombre puede coincidir con más de un elemento, y una llamada da una página, así que la IA lee las páginas siguientes antes de decidir. Si un nombre no coincide con nada o coincide con más de un elemento, la IA te pregunta. No crea un proyecto, una tarea ni una etiqueta a menos que se lo pidas.
3. Busca las entradas que ya tienes en esos días con `clockify_list_time_entries`, filtradas por hora de inicio y de fin, y lee todas las páginas. Si el servidor acorta una página, la IA empieza la lista de nuevo en la página 1 con un tamaño de página menor, para no saltarse entradas. Marca las líneas que parecen corresponder a entradas que ya tienes. Esta revisión reduce los duplicados, pero puede pasar por alto una entrada, y la herramienta de registro no revisa si hay duplicados.
4. Te muestra la lista: espacio de trabajo, día, inicio, fin, proyecto, tarea, etiquetas, descripción y si es facturable. Cuando la apruebas, registra cada entrada con `clockify_create_time_entry`, una llamada por entrada. La IA debe dar una hora de inicio y una hora de fin para cada entrada. Si falta la hora de fin, la herramienta pone en marcha un temporizador. Después de la última llamada, te dice qué entradas registró, cuáles fallaron y cuáles debes revisar en Clockify porque la respuesta no fue clara.
5. Si no indicas si es facturable, la herramienta copia la configuración de facturación del proyecto. Si no hay proyecto ni configuración de facturación, Clockify guarda la entrada como no facturable. Clockify documenta el tiempo facturable como una función de sus planes de pago. Si tu espacio de trabajo tiene campos obligatorios, Clockify puede rechazar una entrada. La herramienta no admite campos personalizados, así que registra tú esas entradas en Clockify.
6. Ejecuta `clockify_summary_report` para tu ID de usuario, del primer al último día de la semana, agrupado por proyecto. Usa el primer día de la semana de tu perfil, así que la semana no siempre empieza el lunes. Sin tu ID de usuario, el informe puede incluir el tiempo de otras personas que puedes ver. El informe cuenta el tiempo en segundos, y la IA lo convierte a horas. Las fechas usan la zona horaria de tu perfil, a menos que la IA indique otra. En el plan Free de Clockify, un informe abarca 31 días o menos.
7. Si una entrada está mal y apruebas el cambio, la IA la cambia con `clockify_update_time_entry` y luego genera el informe de nuevo. Solo cambian los campos que indica la IA. Si indica otro proyecto sin una tarea nueva, la entrada se queda sin tarea. Si alguien edita la misma entrada en la app de Clockify al mismo tiempo, esa edición se puede perder.

Clockify limita cuántas solicitudes a la API puede hacer un espacio de trabajo. Un espacio de trabajo nuevo en el plan Free tiene 30 solicitudes por hora, y una llamada de registro puede usar hasta tres solicitudes. Una lista larga de entradas puede llegar a este límite. Si una llamada falla con un error de límite de solicitudes o sin una respuesta clara, espera. Después pide a la IA que lea de nuevo las entradas de esos días y que registre solo las entradas aprobadas que aún faltan. Cada llamada a una herramienta de Clockify que tiene éxito cuenta una vez para tu plan de UsefulAPI, aparte del límite de solicitudes de Clockify. El servidor intenta reembolsar una llamada fallida.

## ¿Puede cambiar mis datos de Clockify sin mi aprobación?

El mensaje de arriba le pide a la IA que espere tu OK antes de registrar algo. Es una instrucción para la IA. Las herramientas no exigen un paso de vista previa: una herramienta de escritura actúa cuando la IA la llama.

El servidor tiene diez herramientas que escriben datos en Clockify. `clockify_create_time_entry` registra tiempo o inicia un temporizador, y `clockify_stop_timer` detiene un temporizador en marcha. `clockify_update_time_entry` cambia una entrada. `clockify_delete_time_entry` elimina una entrada, y el servidor no tiene una herramienta para deshacerlo. `clockify_create_project`, `clockify_create_task`, `clockify_create_client` y `clockify_create_tag` agregan un proyecto, una tarea, un cliente o una etiqueta. `clockify_create_time_off_request` pide días libres completos según una política de ausencias. `clockify_set_time_off_request_status` aprueba o rechaza una solicitud si tienes ese permiso en Clockify. Si al conectarte eliges **Read only** (solo lectura), el servidor oculta estas diez herramientas en esa conexión y rechaza las llamadas a ellas. Tu cliente de IA también puede pedirte que apruebes cada llamada a una herramienta; esto depende del cliente y de su configuración.

Las herramientas de tu cuenta de UsefulAPI son independientes. `clockify_usage_status` muestra tu uso y tu plan. `clockify_upgrade` da opciones de plan o un enlace de pago; el cambio de Pro a Pro+ requiere confirmación. `clockify_cancel_subscription` también requiere confirmación y termina la suscripción al final del periodo actual. `clockify_request_feature` nos envía una solicitud de función. Estas herramientas no cambian datos de Clockify.

## ¿Qué necesito?

Una clave de API de Clockify y la región de datos de tu espacio de trabajo. Crea la clave en Clockify en **Profile settings**, **Advanced**, **Manage API keys**, **Generate new**. La clave actúa con tus permisos en cada espacio de trabajo. La región aparece en la configuración de tu espacio de trabajo, y **Global** es la predeterminada. Al conectarte, pegas la clave, eliges la región y eliges **Full access** (acceso completo) o **Read only** (solo lectura). Para registrar tiempo, elige **Full access**. Si tu espacio de trabajo es regional y tiene su propio subdominio, también debes indicar ese subdominio.

Consulta los [pasos de configuración de Clockify](/clockify/) para ChatGPT, Claude, Cursor y otros clientes MCP.
