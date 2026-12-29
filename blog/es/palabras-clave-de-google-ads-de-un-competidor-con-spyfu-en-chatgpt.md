---
title: Palabras clave de Google Ads de un competidor en ChatGPT con SpyFu
description: Pregunta a ChatGPT, Claude o Cursor qué palabras clave de pago muestra SpyFu para un competidor, con costo por clic estimado y anuncios registrados.
date: 2027-01-21
products: spyfu
lang: es
translation: see-competitor-google-ads-keywords-from-spyfu-in-chatgpt
source: faeea2e894c6d0168050ea1379304216bc4373415985743b6a4a9f7533ffb93e
---
Puedes preguntar a ChatGPT, Claude o Cursor para qué palabras clave registró SpyFu anuncios de un competidor, cuál es el costo estimado por clic y qué decían esos anuncios. La IA lee los datos de SpyFu y puede ponerlos en una tabla. Agrega `https://spyfu.usefulapi.io/mcp` como conector, inicia sesión y pregunta con tus propias palabras.

## ¿Qué le pregunto para empezar?

> Muestra las 10 palabras clave de pago más exitosas de competitor.com en SpyFu para EE. UU., con volumen y costo por clic. Después, 5 anuncios recientes.

Escribe el dominio sin https. Si no indicas un país, se usa Estados Unidos. También puedes pedir las palabras clave de pago nuevas u omitir las que SpyFu también muestra para tu propio dominio.

## ¿Qué hace la IA, paso a paso?

1. Si todavía no conoces a tus competidores, los busca con `spyfu_get_top_competitors`. Pídele que se limite a la búsqueda de pago. De forma predeterminada, la herramienta combina la búsqueda de pago y la orgánica.
2. Lee las palabras clave de pago con `spyfu_get_ppc_keywords`. SpyFu tiene dos listas: las palabras clave más exitosas y las nuevas. SpyFu decide qué contiene cada lista. La herramienta puede omitir las palabras clave de otro dominio, por ejemplo el tuyo.
3. Para tu propia lista de hasta 20 palabras clave, `spyfu_get_keyword_information` da el volumen de búsqueda, la dificultad y el costo por clic estimado.
4. Lee los anuncios del competidor con `spyfu_get_domain_ad_history`. Puedes pedirle que filtre los anuncios por una palabra clave. Para ver los anuncios que SpyFu registró para una palabra clave, y quién los publicó, usa `spyfu_get_term_ad_history`.
5. Para comparar hasta 20 dominios, usa `spyfu_get_bulk_domain_stats`. De forma predeterminada recibes los datos del mes más reciente de cada dominio, con los clics en anuncios y el presupuesto publicitario.
6. Si pides una tabla, reúne los resultados. Pídele que muestre el país y el mes de los datos, si SpyFu los indica.

## ¿SpyFu cobra por cada búsqueda?

Sí, puede cobrar. SpyFu cobra el uso de su API por el número de filas que devuelve, y el precio de una fila depende del tipo de datos. Consulta en SpyFu el precio del historial de anuncios antes de pedir una lista larga. Este costo es independiente de tu plan de UsefulAPI.

Por eso, la mayoría de las listas de este servidor devuelven 5 filas si no pides más, y 100 como máximo en una llamada. Di cuántas filas quieres, empieza con pocas y pide a la IA que te pregunte antes de leer más. Si se recorta una respuesta larga, la IA debe volver a consultar la misma página para obtener el resto, y SpyFu puede volver a cobrar por esas filas. `spyfu_get_api_usage` muestra las filas y el costo de un mes, en total, por día o por método. `spyfu_get_domain_stats_history` solicita a SpyFu los datos de todos los meses disponibles, así que úsala solo si necesitas el historial completo.

## ¿Qué tan exactas son las cifras?

Los clics, los presupuestos y los costos son estimaciones de SpyFu. No son datos de la cuenta de Google Ads del competidor. Úsalas para comparar dominios y encontrar ideas, y revisa cada palabra clave en tu propia cuenta de Google Ads antes de invertir en ella.

## ¿Puede la IA cambiar mis campañas?

No. Las herramientas que leen SpyFu no pueden cambiar nada allí, y el servidor no tiene conexión con tu cuenta de Google Ads.

Por lo general, cada llamada exitosa a una herramienta de SpyFu cuenta una vez para tu plan de UsefulAPI. Si una llamada falla, el servidor intenta devolverla al saldo de llamadas de tu plan, pero SpyFu puede cobrar las filas que ya devolvió. Las herramientas de la cuenta de UsefulAPI son independientes. `spyfu_usage_status` muestra tu uso y tu plan en UsefulAPI, no en SpyFu. `spyfu_upgrade` ofrece opciones de plan o un enlace de pago, y puede anular una cancelación programada para que el plan se renueve de nuevo. `spyfu_cancel_subscription` requiere confirmación. Programa la cancelación de todas tus suscripciones de pago de UsefulAPI para SpyFu al final del periodo pagado de cada una. `spyfu_request_feature` nos envía tu solicitud para agregar una función.

## ¿Qué necesito?

Un plan de SpyFu con acceso a la API, es decir, Pro + AI o Team/Agency. En SpyFu, abre **Account Settings → API Usage** y copia el API ID y la Secret Key. Pega los dos en la página de inicio de sesión de UsefulAPI cuando te conectes, no en el chat.

Consulta los [pasos de configuración de SpyFu](/spyfu/) para ChatGPT, Claude, Cursor y otros clientes MCP.
