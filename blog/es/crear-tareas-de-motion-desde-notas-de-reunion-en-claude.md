---
title: Crea tareas de Motion desde tus notas de reunión en Claude
description: Pide a Claude, ChatGPT o Cursor que busque tareas abiertas parecidas y cree tareas en Motion con fecha límite y duración a partir de tus notas.
date: 2027-01-18
products: motion
lang: es
translation: add-motion-tasks-from-meeting-notes-in-claude
source: 0d73261899882a711e1376f35e7bb31609b5f218b1d60859daa6c4eeb4033795
---
Puedes pegar tus notas de reunión en Claude, ChatGPT o Cursor para convertir las acciones acordadas en tareas de Motion. La IA busca tareas abiertas parecidas, te muestra la lista y crea las tareas que apruebas. Después, Motion puede colocarlas en tu calendario. Agrega `https://motion.usefulapi.io/mcp` como servidor MCP y pide lo que necesitas con tus propias palabras.

## ¿Qué le pregunto para empezar?

> Convierte estas notas de reunión en tareas de Motion para mí. Busca tareas abiertas parecidas, muéstrame la lista y espera mi OK.

Pega las notas debajo de la instrucción. También puedes indicar el espacio de trabajo o el proyecto, una prioridad o una etiqueta. Para las tareas que Motion debe programar, indica una fecha límite y una duración, por ejemplo "45 minutos, para el viernes a las 17:00". Indica también tu zona horaria.

## ¿Qué hace la IA, paso a paso?

1. Encuentra el espacio de trabajo con `motion_list_workspaces`. Cada tarea pertenece a un solo espacio de trabajo, así que di cuál quieres si tienes varios. La respuesta también muestra los estados y las etiquetas de cada espacio.
2. Si nombras un proyecto, obtiene su identificador con `motion_list_projects`.
3. Busca tareas parecidas con `motion_list_tasks`. El filtro por nombre busca el texto indicado en el nombre de la tarea, sin distinguir entre mayúsculas y minúsculas. Las tareas completadas no aparecen si no las pides. Si hay muchos resultados, se devuelven en varias páginas. Si el servidor acorta una página e indica cómo continuar, la IA debe leer el resto de esa página antes de pasar a la siguiente.
4. Si las tareas son para ti, lee tu identificador de usuario con `motion_get_my_user`. Si quieres un horario especial, lee los nombres con `motion_get_schedules`.
5. Te muestra la lista: el nombre, el espacio de trabajo y los detalles de cada tarea nueva, junto con las tareas parecidas que encontró. Después espera tu OK. Si no hay coincidencias, solo significa que esas búsquedas no encontraron nada.
6. Después de tu OK, llama a `motion_create_task` una vez por cada tarea aprobada. La misma llamada puede indicar la persona asignada, la fecha límite y la duración. Para una tarea que Motion debe programar, también activa la programación automática. La programación automática requiere una fecha límite, y el estado de la tarea debe permitirla. Para una tarea de otra persona, Motion permite solo el horario Work Hours.
7. Te dice qué tareas creó y cuáles no pudo confirmar. Vuelve a leer con `motion_get_task` cada tarea que Motion debe programar y muestra el inicio y el fin programados, si Motion los indica. Si Motion informa de un problema de programación, revisa la tarea en Motion.

El límite básico de Motion para cuentas individuales es de 12 solicitudes por minuto. Los equipos pueden solicitar un límite de hasta 120. Pide a la IA que cree muchas tareas una tras otra, no al mismo tiempo. Si Motion rechaza una llamada con HTTP 429, espera el tiempo que indica el error, o cerca de un minuto si no indica ninguno. Después pide a la IA que continúe con las tareas que faltan.

## ¿Puede la IA duplicar una tarea o cambiar mis otras tareas?

El servidor no comprueba si hay duplicados. Cada llamada a `motion_create_task` que tiene éxito agrega una tarea nueva, aunque ya exista la misma. La búsqueda del paso 3 reduce este riesgo, pero solo encuentra nombres que contienen el texto. Después de un error, mira en Motion o pide a la IA que busque otra vez antes de repetir una solicitud.

El servidor también puede cambiar una tarea con `motion_update_task` y agregar un proyecto con `motion_create_project`. No tiene ninguna herramienta que elimine una tarea o un proyecto. Estas herramientas de escritura aplican los cambios en cuanto se ejecutan y no tienen vista previa. La instrucción inicial pide a la IA que espere tu aprobación, pero el servidor no exige esa aprobación. Tu cliente de IA puede pedirte que apruebes cada llamada; esto depende del cliente y de su configuración. Si solo quieres leer tareas, elige **Read only** (solo lectura) al conectar: el servidor oculta entonces las herramientas de escritura en esa conexión y rechaza las llamadas a ellas.

Por lo general, cada llamada a una herramienta de Motion que se completa correctamente cuenta una vez en la cuota de tu plan de UsefulAPI. Si una llamada falla, el servidor intenta corregir el contador de uso. Las herramientas de la cuenta de UsefulAPI son independientes. `motion_usage_status` muestra tu uso y tu plan. `motion_upgrade` da las opciones de plan o un enlace de pago, y puede anular una cancelación programada; el cambio de Pro a Pro+ lo confirmas en una página de Stripe. `motion_cancel_subscription` requiere confirmación. Programa la cancelación de todas tus suscripciones de pago de UsefulAPI para Motion al final del periodo de facturación de cada una. `motion_request_feature` nos envía una petición para añadir una función. Estas herramientas no cambian tus tareas de Motion.

## ¿Qué necesito?

Una cuenta de Motion y una clave de API de Motion. Crea la clave en Motion, en **Settings → API**. Motion muestra la clave una sola vez, así que cópiala enseguida. Para crear tareas, no elijas **Read only** al conectar.

Consulta los [pasos de configuración de Motion](/motion/) para Claude, ChatGPT, Cursor y otros clientes MCP.
