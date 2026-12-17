---
title: Encuentra órdenes de ServiceMonster con saldo pendiente en ChatGPT
description: Pregunta a ChatGPT, Claude o Cursor qué órdenes de ServiceMonster tienen saldo pendiente, con el cliente, el monto y las fechas de los trabajos.
date: 2027-01-08
products: servicemonster
lang: es
translation: find-servicemonster-orders-with-a-balance-due-in-chatgpt
source: 2c9485402a7e1bd463cca11ada6c1d4658d58892ca035941c62f2a7b4016ce25
---
Puedes preguntarle a ChatGPT, Claude o Cursor qué órdenes de ServiceMonster todavía tienen un saldo pendiente. La IA lee las órdenes con saldo, busca el cliente y los trabajos de cada orden, y te hace una sola lista. Así ves quién te debe dinero, cuánto y por qué trabajo. Agrega `https://servicemonster.usefulapi.io/mcp` como servidor MCP y pregunta con tus propias palabras.

## ¿Qué le pregunto para empezar?

> ¿Qué facturas de ServiceMonster tienen saldo pendiente? Muestra cliente, número de orden, saldo, y el estado y las fechas de cada trabajo. Primero el saldo mayor.

También puedes poner un mínimo, por ejemplo «solo saldos de más de 100 dólares», o preguntar por un solo cliente. Para incluir órdenes de trabajo que todavía no son facturas, dilo en la pregunta.

## ¿Qué hace la IA, paso a paso?

1. Lee las órdenes con `servicemonster_list_orders` y filtra por un saldo pendiente mayor que 0. La herramienta acepta un filtro por llamada. Por eso la IA revisa ella misma el tipo de orden. En ServiceMonster, una orden puede ser una orden de trabajo (Work Order), una factura (Invoice), un presupuesto (Estimate) o estar anulada (Voided), y la pregunta de arriba deja solo las facturas. Si la lista no muestra el tipo o el número de una orden, la IA puede abrir la orden con `servicemonster_get_order`.
2. Lee una página tras otra con el mismo filtro hasta que no quedan órdenes. Una página tiene 25 órdenes de forma predeterminada, o hasta 100 si la IA pide más.
3. Busca el cliente de cada factura con `servicemonster_get_account`.
4. Lee los trabajos de cada factura con `servicemonster_list_order_jobs`. Esta lista también tiene páginas, así que la IA lee más páginas si una orden tiene muchos trabajos. Una orden puede tener más de un trabajo, y un trabajo cancelado también puede tener fecha. Por eso la lista debe mostrar el estado junto a cada fecha y decir si la fecha es la prevista o la real. Si una factura no tiene ningún trabajo, la IA debe decirlo.
5. Ordena las facturas de mayor a menor saldo. Si quieres el total, pídelo también.

Si el servidor indica que acortó una respuesta larga, puede faltar algo en la lista. Entonces la IA debe pedir de nuevo solo los campos que necesita, o empezar otra vez desde la primera página con un tamaño de página menor. Si una respuesta sigue cortada, la lista queda incompleta. Pídele a la IA que te avise si eso ocurre.

## ¿Cuántas llamadas necesita?

Cada llamada a una herramienta de ServiceMonster que tiene éxito cuenta una vez para tu plan de UsefulAPI. Cada página de órdenes es una llamada. Para cada factura, los trabajos necesitan al menos una llamada más, y el cliente necesita una. Las facturas del mismo cliente pueden compartir la llamada del cliente. El servidor intenta devolver una llamada fallida al saldo de llamadas de tu plan.

Si tienes muchas facturas abiertas, pide primero la lista con los saldos. Después pide los clientes y las fechas de los trabajos solo de los 10 saldos más altos.

## ¿Puedo revisar un cliente antes de llamarlo?

Sí. Di el nombre del cliente. La IA busca la cuenta con `servicemonster_list_accounts`. Si coincide más de una cuenta, dile cuál debe usar. Después lee `servicemonster_get_account_profile`. El perfil muestra el saldo pendiente, el número de facturas, el monto promedio por factura y la fecha y el monto de la última factura. `servicemonster_list_account_orders` muestra las órdenes de ese cliente, y `servicemonster_list_account_notes` muestra las notas, por ejemplo sobre una llamada anterior.

Las herramientas no muestran los pagos uno por uno. Si un saldo parece incorrecto, abre la orden en ServiceMonster para ver qué se pagó.

## ¿Puede cambiar órdenes o contactar a mis clientes?

No. Ninguna herramienta de este servidor cambia una orden, un trabajo o la agenda, registra un pago ni envía un mensaje a un cliente. La pregunta de arriba solo lee datos.

Una herramienta escribe en ServiceMonster: `servicemonster_create_note` agrega una nota a un cliente, una orden o un sitio. Solo funciona si el rol de tu API User puede crear notas. Guarda la nota de inmediato y no muestra antes una vista previa. Al conectarte, elige **Read only** (solo lectura) en la página de UsefulAPI para ocultar esta herramienta y rechazar las llamadas a ella. Para una lista de saldos pendientes, **Read only** es suficiente. Tu cliente de IA puede pedirte que apruebes cada llamada a una herramienta; esto depende del cliente y de su configuración.

Las herramientas de tu cuenta de UsefulAPI son independientes. `servicemonster_usage_status` muestra tu uso y tu plan. `servicemonster_upgrade` da opciones de plan o un enlace de pago; el cambio de Pro a Pro+ requiere confirmación. `servicemonster_cancel_subscription` también requiere confirmación y termina la suscripción al final del periodo actual. `servicemonster_request_feature` nos envía una solicitud de función. Estas herramientas no cambian datos de ServiceMonster.

## ¿Qué necesito?

Un plan de ServiceMonster con acceso a la API (Grow o Premier) y un API User. Un administrador lo crea en ServiceMonster en **Settings → API Users → +API User**. El rol **Read Only** es suficiente para esta lista. Guarda la contraseña en ese momento, porque ServiceMonster no la vuelve a mostrar. Al conectarte, escribes el usuario y la contraseña del API User en la página de UsefulAPI, no los de tu cuenta personal de ServiceMonster.

Consulta los [pasos de configuración de ServiceMonster](/servicemonster/) para ChatGPT, Claude, Cursor y otros clientes MCP.
