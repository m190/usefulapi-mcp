---
title: Encontrar leads estancados de Kommo y planear seguimientos en Claude
description: Pide a Claude, ChatGPT o Cursor que busque leads abiertos en Kommo sin tareas abiertas ni cambios en el registro en dos semanas y redacte tareas de seguimiento.
date: 2026-12-11
products: kommo
lang: es
translation: find-stalled-kommo-leads-and-plan-follow-ups-in-claude
source: cf4d097680fe15421903bac945200a427a8280a93b6e60a75b826a3b74939dca
---
Puedes pedir a Claude, ChatGPT o Cursor los leads abiertos de un embudo de Kommo que no tienen ninguna tarea abierta y cuyo registro no cambió en dos semanas. La IA los lista con la etapa, el responsable y el valor, y redacta una tarea de seguimiento para cada uno. La IA guarda las tareas que apruebes. Agrega `https://kommo.usefulapi.io/mcp` como servidor MCP y pregunta con tus propias palabras.

## ¿Qué le pregunto para empezar?

> Busca en mi embudo Ventas los leads abiertos sin cambios en 14 días o más y sin tareas abiertas. Redacta una tarea de seguimiento para cada uno.

Puedes nombrar otro embudo, otro número de días o un solo responsable. También puedes pedir a la IA que lea las notas de cada lead antes de redactar una tarea.

## ¿Qué hace la IA, paso a paso?

1. Busca el embudo y sus etapas con `kommo_list_pipelines`. De forma predeterminada, cada llamada devuelve hasta 25 embudos. La IA usa el siguiente valor de offset para pedir otro grupo de embudos hasta encontrar el que indicaste. Cada etapa tiene un id. Kommo da a la etapa de ganados el id 142 y a la de perdidos el id 143. Los leads en estas dos etapas están cerrados, así que la IA los deja fuera.
2. Lista los leads de ese embudo con `kommo_list_leads`. Filtra por el id del embudo y por la fecha y hora de actualización: solo los leads cuyo registro Kommo actualizó por última vez hace 14 días o más. Es la fecha y hora de actualización del registro del lead. Kommo guarda las notas, los mensajes y las tareas aparte, así que un lead puede tener notas o mensajes nuevos y una fecha y hora de actualización antiguas. Una llamada da una página de hasta 25 leads, así que la IA pide la página siguiente con el mismo tamaño de página hasta que Kommo no tenga más leads. Si el servidor dice que acortó una respuesta, pide a la IA que empiece de nuevo en la página 1 con un tamaño de página más pequeño, para que no se salte leads.
3. Cada fila de lead tiene el nombre, el valor, la etapa, el id del responsable, la fecha y hora de la última actualización, las etiquetas y los campos personalizados. Para mostrar los nombres de los responsables en lugar de los ids, la IA lee los usuarios con `kommo_list_users`, página por página, hasta encontrar los ids de los responsables o llegar al final. Kommo da la lista de usuarios solo a los administradores. Si la IA no puede identificar a un responsable, muestra su id.
4. Para cada lead, la IA usa `kommo_list_tasks` y filtra por ese lead para obtener solo sus tareas abiertas. Es una llamada por lead. Un lead con una tarea abierta no está estancado, así que la IA lo deja fuera.
5. Si se lo pides, lee las notas de un lead con `kommo_list_notes`, por ejemplo comentarios y llamadas registradas. La herramienta no ofrece una opción para ordenar las notas, así que la IA revisa las páginas de notas y compara las fechas de creación para encontrar la más reciente.
6. Muestra la lista y un borrador de tarea para cada lead: un texto y una fecha y hora de vencimiento. Con este prompt, la IA solo redacta los borradores. Para guardarlas, dile a la IA qué tareas guardar. La IA guarda cada tarea con `kommo_create_task` y la vincula al lead. Cada llamada que tiene éxito agrega una tarea nueva, y la herramienta no revisa si hay duplicados. Si la IA no está segura de que una tarea se guardó, revisa las tareas de ese lead en Kommo antes de que lo intente de nuevo.
7. Si se lo pides, asigna un lead a otro responsable o lo mueve a otra etapa con `kommo_update_lead`.

Las llamadas de datos de Kommo que tienen éxito cuentan para tu plan. El servidor intenta reembolsar una llamada fallida.

## ¿Puede cambiar leads en Kommo?

Sí, cuando la IA llama a una herramienta de escritura. Trece herramientas escriben en Kommo. `kommo_create_lead` y `kommo_update_lead` agregan y cambian leads: el nombre, el valor, el embudo, la etapa y el responsable. `kommo_create_contact`, `kommo_update_contact`, `kommo_create_company` y `kommo_update_company` agregan y cambian contactos y empresas. `kommo_create_task` y `kommo_update_task` agregan y cambian tareas. `kommo_create_custom_field`, `kommo_update_custom_field`, `kommo_create_pipeline_stage` y `kommo_update_pipeline_stage` cambian la configuración de la cuenta. `kommo_close_conversation` pide a Kommo que cierre una conversación de chat. Ninguna herramienta elimina un lead, un contacto, una empresa o una tarea. Las descripciones de las herramientas de contactos, empresas, tareas y conversaciones le indican a la IA que te pregunte primero, pero el propio servidor no te pregunta. Una herramienta de escritura actúa cuando la IA la llama. Tu cliente de IA también puede pedirte que apruebes cada llamada a una herramienta; esto depende del cliente y de su configuración. Si al conectarte eliges **Read only** (solo lectura) en lugar del acceso completo predeterminado, el servidor oculta las herramientas de escritura y rechaza cualquier intento de usarlas.

Las herramientas de tu cuenta de UsefulAPI son independientes y siguen disponibles con **Read only**. `kommo_usage_status` muestra tu uso y tu plan. `kommo_upgrade` da opciones de plan o un enlace de pago; el cambio de Pro a Pro+ requiere confirmación. `kommo_cancel_subscription` también requiere confirmación y termina la suscripción al final del periodo actual. `kommo_request_feature` nos envía una solicitud de función. Estas herramientas no cambian datos de Kommo.

## ¿Qué necesito?

El subdominio de tu cuenta de Kommo y un token de larga duración. Un administrador de la cuenta crea el token en Kommo en **Settings**, **Integrations**: abre una integración privada y luego **Keys and scopes**, **Generate long-lived token**. Elige una fecha de vencimiento y copia el token cuando Kommo lo muestre.

Consulta los [pasos de configuración de Kommo](/kommo/) para Claude, ChatGPT, Cursor y otros clientes MCP.
