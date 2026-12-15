---
title: Actualiza en Cursor las oportunidades vencidas de Copper
description: Pregunta a Cursor, Claude o ChatGPT qué oportunidades abiertas de Copper pasaron su fecha de cierre y cambia su etapa, fecha o estado tras tu aprobación.
date: 2027-01-02
products: copper
lang: es
translation: update-overdue-copper-deals-in-cursor
source: dad159de30f0ac235ebeeea9e8637be0f4db4f70e0549effe8278fb4d19c1770
---
Puedes preguntar a Cursor, Claude o ChatGPT cuáles de tus oportunidades abiertas de Copper pasaron su fecha de cierre prevista. La IA las lista con su etapa del pipeline y su fecha de cierre, y con el valor y la empresa si la oportunidad los tiene. Después le dices qué cambió en cada oportunidad, y la IA guarda en Copper la nueva etapa, fecha de cierre o estado. También puede agregar una nota a la oportunidad. Agrega `https://copper.usefulapi.io/mcp` como servidor MCP y pregunta con tus propias palabras.

## ¿Qué le pregunto para empezar?

> ¿Cuáles de mis oportunidades abiertas de Copper pasaron su fecha de cierre? Lístalas y espera mis cambios.

Después de la lista, dile a la IA qué cambiar, por ejemplo "pasa la primera a Negotiation, fecha de cierre a fin de enero". También puedes preguntar por un solo pipeline o por las oportunidades de otro usuario.

## ¿Qué hace la IA, paso a paso?

1. Lee los usuarios de Copper con `copper_list_users` y encuentra tu identificador de usuario por tu correo. Si la IA no conoce tu correo, te lo pregunta.
2. Lista tus oportunidades abiertas con `copper_search_opportunities`, con el estado Open y tu identificador de usuario como responsable. Lee hasta 200 oportunidades por página y pide la página siguiente hasta que una respuesta completa tenga menos oportunidades que el tamaño de página. Si el servidor indica que acortó una respuesta, la IA empieza otra vez en la página 1 con un tamaño de página menor y mantiene ese tamaño para las páginas siguientes. Esta herramienta no tiene un filtro por fecha de cierre. Por eso la IA compara la fecha de cierre de cada oportunidad con la fecha de hoy y se queda con las que tienen una fecha pasada. Una oportunidad sin fecha de cierre no aparece en la lista.
3. Lee tus pipelines y sus etapas con `copper_list_pipelines`. Una oportunidad solo da los identificadores de su pipeline y de su etapa, así que la IA usa esta lista para mostrar los nombres de las etapas.
4. Muestra cada oportunidad vencida con su nombre, etapa y fecha de cierre, y con su empresa y valor si los tiene. Después espera tus cambios.
5. Para cada oportunidad que cambias, llama a `copper_update_opportunity` con el identificador de la oportunidad y solo los campos que pides cambiar, por ejemplo la etapa, la fecha de cierre, el valor, el responsable o el estado (Open, Won, Lost o Abandoned). Copper cambia solo los campos de la solicitud y registra la hora del cambio.
6. Si pides una nota, lee los tipos de actividad con `copper_list_activity_types` y agrega la nota a la oportunidad con `copper_log_activity`.

Copper permite 180 llamadas a la API por minuto. Una lista larga de cambios puede llegar a este límite. Si Copper rechaza una llamada con HTTP 429, espera aproximadamente un minuto y pide a la IA que continúe.

Cada llamada a una herramienta de Copper que tiene éxito cuenta una vez para tu plan de UsefulAPI. Cada página de oportunidades es una llamada, y cada cambio es una llamada. Si una llamada falla, el servidor intenta devolverla al saldo de llamadas de tu plan.

## ¿Cambia una oportunidad sin mi aprobación?

La lista de los pasos 1 a 4 solo lee datos. `copper_update_opportunity` y `copper_log_activity` guardan en cuanto se llaman. No muestran una vista previa antes. Por eso la pregunta inicial pide a la IA que espere tus cambios, y puedes pedirle que te muestre cada cambio antes de llamar a la herramienta. Tu cliente de IA puede pedirte que apruebes cada llamada a una herramienta; esto depende del cliente y de su configuración. El conector también puede crear personas, empresas, oportunidades, leads, tareas y proyectos, actualizar personas y proyectos, y relacionar proyectos con personas, empresas, oportunidades o tareas. Ninguna herramienta elimina un registro. Elige **Read only** (solo lectura) en la página de inicio de sesión de UsefulAPI para ocultar las herramientas de escritura.

Las herramientas de tu cuenta de UsefulAPI son independientes. `copper_usage_status` muestra tu uso y tu plan. `copper_upgrade` da opciones de plan o un enlace de pago; el cambio de Pro a Pro+ requiere confirmación. `copper_cancel_subscription` también requiere confirmación y termina la suscripción al final del periodo actual. `copper_request_feature` nos envía una solicitud de función. Estas herramientas no cambian datos de Copper.

## ¿Qué necesito?

Una cuenta de Copper y una clave de API. En Copper, ve a **Settings → Integrations → API Keys** y crea una clave. Al conectar, pegas la clave y el correo del usuario de Copper al que pertenece.

Consulta los [pasos de configuración de Copper](/copper/) para Cursor, Claude, ChatGPT y otros clientes MCP.
