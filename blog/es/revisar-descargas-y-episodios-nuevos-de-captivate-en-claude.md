---
title: Descargas y episodios nuevos de tu pódcast de Captivate en Claude
description: Pide a Claude, ChatGPT o Cursor las descargas de tu pódcast de Captivate de los últimos 30 días, los mejores episodios y cómo van los más nuevos.
date: 2026-12-08
products: captivate
lang: es
translation: check-captivate-podcast-downloads-and-latest-episodes-in-claude
source: b0951c936d1115f36b29b28d3cbf106156ed78185e93266431aaed7cbfac9993
---
Puedes preguntarle a Claude, ChatGPT o Cursor cómo le fue a tu pódcast de Captivate en los últimos 30 días. La IA consulta las estadísticas de descargas del programa para ese periodo, la lista de episodios con mejor rendimiento que da Captivate y las descargas de tus episodios más recientes. Añade `https://captivate.usefulapi.io/mcp` como servidor MCP y pregunta con tus propias palabras.

## ¿Qué le pregunto para empezar?

> ¿Cuántas descargas tuvo mi pódcast de Captivate en los últimos 30 días? Muestra los episodios con mejor rendimiento y cómo van mis tres últimos episodios.

También puedes indicar un programa, otro intervalo de fechas o cuántos episodios quieres ver. Además, puedes pedir las descargas mes a mes para ver la tendencia del último año.

## ¿Qué hace la IA paso a paso?

1. Busca tus programas con `captivate_list_user_shows`. Esta herramienta necesita tu ID de usuario de Captivate, el ID que Captivate muestra junto a tu clave de API. Si la IA todavía no lo tiene, te lo pide. Si tienes más de un programa, la IA te pregunta a cuál te refieres o consulta los datos de cada uno.
2. Consulta las estadísticas de descargas del programa para el intervalo de fechas que indiques con `captivate_get_overview_analytics` y activa la opción de incluir los episodios con mejor rendimiento. Para un periodo como «los últimos 30 días», la IA calcula las fechas de inicio y de fin y se las da a la herramienta en formato aaaa-mm-dd.
3. Lee los episodios del programa con `captivate_list_episodes`. Captivate envía la lista completa de episodios en cada llamada, y el servidor da 10 episodios por respuesta de forma predeterminada (puedes pedir hasta 100). La IA vuelve a llamar a la herramienta con el siguiente desplazamiento que indica la respuesta y repite el proceso hasta que la respuesta ya no incluye otro. Si una respuesta se recorta, la IA vuelve a pedir el mismo desplazamiento con una página más pequeña, para no saltarse episodios. Los episodios programados están en `captivate_list_scheduled_episodes`.
4. La IA no supone ningún orden. Se queda con los episodios con el estado Published, los ordena por fecha de publicación del más nuevo al más antiguo y toma los tres primeros.
5. Para cada uno de esos episodios, lee las descargas desde la fecha de publicación hasta hoy con `captivate_get_episode_overview_analytics`. La documentación de Captivate muestra que esta respuesta incluye las descargas y los oyentes únicos. Si quieres el total histórico de un episodio, la IA usa `captivate_get_episode_total_analytics`.
6. Si pides la tendencia, lee las descargas mensuales con `captivate_get_monthly_analytics`. El último mes de la lista puede ser el mes en curso, que todavía no está completo. Para comparar las descargas de esos 30 días con las de un periodo típico, la IA le pide a `captivate_get_average_analytics` el promedio de descargas en intervalos de 30 días.
7. Muestra las descargas del programa y los episodios con mejor rendimiento en esos 30 días, tal como los reporta Captivate. Muestra hasta tres de los episodios publicados más recientes e indica, para cada uno, el título, la fecha de publicación y las descargas desde esa fecha. Si falta un valor en una respuesta, la IA te lo indica.

La IA informa de las cifras que da Captivate. No explica por qué una cifra sube o baja.

Las llamadas a datos de Captivate que tienen éxito cuentan para tu plan. El servidor intenta reembolsar una llamada fallida.

## ¿Puede cambiar mis episodios en Captivate?

Puede hacerlo si se lo pides. `captivate_update_episode` cambia el texto de un episodio que ya existe: el título, las notas del episodio, el resumen de Apple Podcasts y el subtítulo. Solo envía los campos que da la IA, y el texto nuevo reemplaza el texto anterior de cada uno de esos campos. La herramienta no publica ni elimina episodios ni cambia su audio. Ninguna herramienta de este servidor crea o elimina un episodio. El servidor le indica a la IA que te pregunte antes de cambiar datos de Captivate, pero el propio servidor no te pregunta. Tu cliente de IA también puede pedirte que apruebes cada llamada a una herramienta; esto depende del cliente y de su configuración. Si al conectarte eliges **Read only** (solo lectura) en lugar del acceso completo predeterminado, el servidor oculta `captivate_update_episode` y rechaza las llamadas a esa herramienta.

Las herramientas de tu cuenta de UsefulAPI son independientes y siguen disponibles con **Read only**. `captivate_usage_status` muestra tu uso y tu plan. `captivate_upgrade` da opciones de plan o un enlace de pago; el cambio de Pro a Pro+ requiere confirmación. `captivate_cancel_subscription` también requiere confirmación y termina la suscripción al final del periodo actual. `captivate_request_feature` nos envía una solicitud de función. Estas herramientas no cambian datos de Captivate.

## ¿Qué necesito?

Tu ID de usuario y tu clave de API de Captivate. En el panel de Captivate, haz clic en tu nombre, abre **My Account** y luego **API key**. Al conectarte, pega tu ID de usuario en el campo **Captivate user ID** y tu clave de API en el campo **Captivate API token**.

Consulta los [pasos de configuración de Captivate](/captivate/) para Claude, ChatGPT, Cursor y otros clientes MCP.
