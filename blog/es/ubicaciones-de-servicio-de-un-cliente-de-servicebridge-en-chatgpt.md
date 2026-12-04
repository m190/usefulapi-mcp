---
title: Ubicaciones de servicio de un cliente de ServiceBridge en ChatGPT
description: Pide a ChatGPT, Claude o Cursor que busque a un cliente de ServiceBridge y liste cada ubicación de servicio con su dirección, información de acceso y contactos.
date: 2026-12-10
products: servicebridge
lang: es
translation: list-servicebridge-customer-service-locations-in-chatgpt
source: 602d370842075b24570425d77f36b509d7d37bf2f8fe7a527cbb89d7e85f18f6
---
Puedes pedir a ChatGPT, Claude o Cursor las ubicaciones de servicio de un cliente de ServiceBridge. La IA busca al cliente y después lee cada ubicación de ese cliente con la dirección, la información de acceso y los contactos. Agrega `https://servicebridge.usefulapi.io/mcp` como servidor MCP y pregunta con tus propias palabras.

## ¿Qué le pregunto para empezar?

> Busca al cliente Smith en ServiceBridge y lista todas sus ubicaciones de servicio con direcciones, información de acceso y contactos.

También puedes buscar al cliente por dirección, teléfono o correo electrónico en lugar del nombre. Puedes pedir los teléfonos y correos de los contactos, o las órdenes de trabajo de cada ubicación en un rango de fechas.

## ¿Qué hace la IA paso a paso?

1. Busca al cliente con `servicebridge_list_customers`. La búsqueda por nombre busca tu texto en el nombre visible y en el nombre de la empresa. Para buscar por dirección, teléfono o correo electrónico, la IA usa la búsqueda de texto libre de la misma herramienta. Los clientes inactivos quedan fuera, a menos que los pidas. Si la búsqueda encuentra más de un cliente, dile a la IA a cuál te refieres.
2. Lee las ubicaciones de ese cliente con `servicebridge_list_locations`. Filtra por el id del cliente y activa la opción de incluir los contactos de cada ubicación. Para un cliente inactivo, también debe activar en esta llamada la opción de incluir clientes inactivos. ServiceBridge da 50 ubicaciones por página de forma predeterminada, y el servidor acepta hasta 100 por página. La respuesta da el número total, así que la IA pide el siguiente número de página hasta tener todas las ubicaciones. Si el servidor indica que acortó una respuesta, pide a la IA que empiece otra vez en la página 1 con un tamaño de página menor, para no saltarse ubicaciones.
3. Para cada ubicación, muestra el nombre de la ubicación, la dirección, la sucursal, la información de acceso y las notas. También muestra cuál es la ubicación de facturación. Para cada contacto, la respuesta de ubicaciones da el nombre, el rol en esa ubicación y cuál es el contacto principal.
4. Si pides teléfonos y correos, lee los contactos de cada ubicación con `servicebridge_list_contacts`, filtrados por el id de la ubicación. La lista de ubicaciones no incluye estos datos. Si el cliente está inactivo, la IA activa la misma opción para incluir clientes inactivos.
5. Si pides órdenes de trabajo, las lee con `servicebridge_list_work_orders`, filtradas por el id de la ubicación y por las fechas de visita que des. Esta herramienta da solo las órdenes de trabajo de clientes activos. Para ver las visitas y las partidas de una orden de trabajo, la IA la abre con `servicebridge_get_work_order`.

La respuesta de ubicaciones también contiene las notas privadas de cada ubicación. Si compartes la lista con un cliente, pide a la IA que deje fuera las notas privadas.

Las llamadas a datos de ServiceBridge que tienen éxito cuentan para tu plan. El servidor intenta reembolsar una llamada fallida.

## ¿Puede cambiar clientes o ubicaciones en ServiceBridge?

Ninguna herramienta de este servidor cambia ni elimina una ubicación o un contacto, y ninguna herramienta elimina datos. Cinco herramientas escriben en ServiceBridge. `servicebridge_create_customer` agrega un cliente; ServiceBridge también crea una ubicación principal y un contacto principal para un cliente nuevo. `servicebridge_create_lead` agrega un cliente potencial. `servicebridge_update_customer` cambia el nombre, el nombre de la empresa, el tipo o las notas de un cliente. `servicebridge_create_task` agrega una tarea, y `servicebridge_add_activity_note` agrega una nota a un cliente, una orden de trabajo, una factura o una ubicación. El servidor le indica a la IA que te pregunte antes de cambiar datos de ServiceBridge, pero el propio servidor no te pregunta. Tu cliente de IA también puede pedirte que apruebes cada llamada a una herramienta; esto depende del cliente y de su configuración. Si al conectarte eliges **Read only** (solo lectura) en lugar del acceso completo predeterminado, el servidor oculta las cinco herramientas de escritura y rechaza cualquier intento de usarlas.

Las herramientas de tu cuenta de UsefulAPI son independientes y siguen disponibles con **Read only**. `servicebridge_usage_status` muestra tu uso y tu plan. `servicebridge_upgrade` da opciones de plan o un enlace de pago; el cambio de Pro a Pro+ requiere confirmación. `servicebridge_cancel_subscription` también requiere confirmación y termina la suscripción al final del periodo actual. `servicebridge_request_feature` nos envía una solicitud de función. Estas herramientas no cambian datos de ServiceBridge.

## ¿Qué necesito?

Un usuario de API de ServiceBridge: su API User ID y su contraseña. Créalo en ServiceBridge en **Settings**, **Public API Settings**, **API Users**. El acceso a la Public API debe estar activado. El usuario de API ve los datos que permite su rol de Personnel.

Consulta los [pasos de configuración de ServiceBridge](/servicebridge/) para ChatGPT, Claude, Cursor y otros clientes MCP.
