---
title: Revisa en Claude las tareas de limpieza de iGMS de la próxima semana
description: Pregunta a Claude, ChatGPT o Cursor qué tareas de limpieza de iGMS no tienen responsable y compáralas con el calendario de cada alojamiento vacacional.
date: 2027-01-22
products: igms
lang: es
translation: check-next-weeks-igms-cleaning-tasks-in-claude
source: bf2098f85db6e84b2cc1db4d5f81965b1c2ccf6c262bd62e45216cab8c5cd4e4
---
Puedes preguntar a Claude, ChatGPT o Cursor qué tareas de limpieza hay planificadas en iGMS, quién las hace y cuáles todavía no tienen a nadie asignado. La IA también puede leer el calendario de cada propiedad junto con las tareas. Agrega `https://igms.usefulapi.io/mcp` como servidor MCP, inicia sesión con iGMS y pregunta con tus propias palabras.

## ¿Qué le pregunto para empezar?

> Muestra las tareas de limpieza de iGMS de la próxima semana por día, con propiedad, hora de inicio y responsable. Pon primero las que no tienen a nadie asignado.

También puedes indicar algunas propiedades, una persona del equipo o fechas exactas. Para comparar con el calendario, agrega: "Muestra también qué noches no están disponibles en cada propiedad".

## ¿Qué hace la IA, paso a paso?

1. Lee las tareas con `igms_list_tasks` para las fechas que indicas. iGMS filtra por el inicio de la tarea, así que una tarea que empezó el día anterior no aparece en la lista. Cada tarea tiene un tipo, un estado, una propiedad, una persona del equipo si hay alguien asignado, y la hora local de inicio y de fin. La lista solo tiene tareas activas, así que las tareas canceladas no aparecen.
2. Obtiene los nombres. En cada tarea, la propiedad y la persona asignada figuran solo con su identificador. `igms_list_properties` da los nombres de las propiedades y `igms_list_team_members` da los nombres del equipo.
3. Lee estas listas página por página. Si el servidor acorta una página larga, la IA debe leer el resto de esa página antes de pasar a la siguiente. Pide a la IA que te avise si una lista no está completa.
4. Ordena las tareas por día y pone primero las que no tienen a nadie asignado.
5. Si quieres comparar las tareas con el calendario, consulta el de cada propiedad por separado con `igms_get_calendar`. La respuesta muestra si cada día está disponible, el motivo, la estancia mínima y el precio por noche antes de los recargos de cada canal. Una propiedad que está en más de un canal tiene filas separadas para cada anuncio.
6. Puede señalar los días que conviene revisar, por ejemplo cuando una propiedad queda libre y no hay ninguna tarea ese día. Es solo una pista: una noche también puede quedar libre porque terminó un bloqueo. Revisa las reservas en iGMS antes de llamar a alguien para la limpieza.

Si tienes muchas propiedades, pide una semana o un grupo de propiedades a la vez. La IA debe consultar el calendario al menos una vez por cada propiedad.

## ¿Puede la IA ver mis reservas y mis huéspedes?

No puede consultar reservas, fichas de huéspedes, mensajes con huéspedes ni reseñas. Si alguien escribió datos de un huésped en la descripción de una tarea o en una nota del calendario, la IA puede ver ese texto. El calendario muestra que una noche no está disponible, pero no muestra dónde termina una estancia y empieza la siguiente. Si hay dos reservas seguidas sin una noche libre, la IA no puede ver el cambio de huéspedes en el calendario. Usa las reservas de iGMS para la revisión final.

La lista del equipo puede tener el correo y el teléfono de cada persona. La IA recibe estos datos cuando lee esa lista.

## ¿Puede la IA asignar una limpieza o cambiar un precio?

Sí, si se lo pides y te conectas con acceso completo, que es la opción predeterminada. `igms_create_task`, `igms_update_task` y `igms_cancel_task` crean, cambian y cancelan tareas, e iGMS puede avisar a la persona asignada. `igms_set_calendar` cambia los precios, la disponibilidad y la estancia mínima, también en los canales conectados. `igms_set_listing_status` publica u oculta una propiedad en Airbnb.

Estas cinco herramientas aplican los cambios en cuanto se usan y no tienen vista previa. Después de un cambio en el calendario, pide a la IA que lo lea otra vez. Después de publicar u ocultar un anuncio, pídele que revise el estado con `igms_get_request_status`. Tu cliente de IA puede pedirte que apruebes cada llamada; esto depende del cliente y de su configuración. Si solo quieres listas, elige **Read only** (solo lectura) al conectarte. En esa conexión, el servidor oculta las cinco herramientas y rechaza cualquier intento de usarlas. Ninguna herramienta de este servidor acepta, rechaza o cancela una reserva ni envía mensajes a un huésped.

Por lo general, cada llamada exitosa a una herramienta de iGMS cuenta una vez para tu plan de UsefulAPI. Si una llamada falla, el servidor intenta devolverla al saldo de llamadas de tu plan. Las herramientas de la cuenta de UsefulAPI son independientes y siguen disponibles en Read only. `igms_usage_status` muestra tu uso y tu plan. `igms_upgrade` ofrece opciones de plan o un enlace de pago, y puede anular una cancelación programada para que el plan se renueve de nuevo. `igms_cancel_subscription` requiere confirmación. Programa la cancelación de todas tus suscripciones de pago de UsefulAPI para iGMS al final del periodo pagado de cada una. `igms_request_feature` nos envía tu solicitud para agregar una función. Estas herramientas no cambian tus datos de iGMS.

## ¿Qué necesito?

Una cuenta de iGMS. No necesitas una clave de API: inicias sesión en iGMS y apruebas el acceso allí. UsefulAPI no recibe tu contraseña de iGMS. Puedes quitar el acceso más adelante en iGMS.

Consulta los [pasos de configuración de iGMS](/igms/) para Claude, ChatGPT, Cursor y otros clientes MCP.
