---
title: Encuentra en ChatGPT artículos de BoxHero por debajo del stock mínimo
description: Pide a ChatGPT que lea tus artículos de BoxHero con el stock por ubicación y liste los que tienen menos unidades que su valor de Minimum Stock.
date: 2026-12-27
products: boxhero
lang: es
translation: find-boxhero-items-below-minimum-stock-in-chatgpt
source: e0403fd715a383d5fb8de5d76d7f79abe5eb1eecc6dc1bca5e29d6cde9a7125f
---
Antes de hacer un pedido de reposición, pregunta a ChatGPT qué artículos de BoxHero están por debajo de su stock mínimo. ChatGPT lee cada artículo con su stock en cada ubicación y compara el total con el valor de stock mínimo del artículo. Agrega `https://boxhero.usefulapi.io/mcp` como conector para empezar.

## ¿Qué le pregunto para empezar?

> ¿Qué artículos de BoxHero están por debajo de su Minimum Stock? Muestra el stock por ubicación y cuántas unidades le faltan a cada uno.

Usa el nombre de tu propio atributo de stock mínimo si es otro. También puedes preguntar por una sola ubicación, o por los artículos que no tienen stock en ninguna ubicación.

## ¿Cómo encuentra ChatGPT los artículos con poco stock?

1. ChatGPT lee tus ubicaciones con `boxhero_list_locations` para cambiar los identificadores de ubicación por nombres.
2. Lee tus atributos personalizados de artículos con `boxhero_list_item_attributes` y busca el atributo numérico del stock mínimo. La API de BoxHero no tiene un campo fijo de stock mínimo. La revisión solo funciona si tu equipo guarda este valor en un atributo numérico personalizado.
3. Lee todos los artículos con `boxhero_list_items`. Pide páginas de 100: la herramienta da 25 artículos por página si la IA no indica un tamaño. ChatGPT pasa el siguiente cursor de cada respuesta hasta que no quedan más páginas. Si el servidor indica que acortó una respuesta, pide a ChatGPT que lea otra vez esa página con el mismo cursor y un tamaño de página menor. El siguiente cursor de una respuesta acortada puede saltarse artículos. Si un artículo no muestra un valor de stock mínimo después de una respuesta acortada, pide a ChatGPT que lo abra con `boxhero_get_item`.
4. Para cada artículo, compara la cantidad total con el valor de stock mínimo y lista los artículos que están por debajo, con las unidades que faltan. El desglose por ubicación solo muestra las ubicaciones donde el artículo tiene stock, así que una ubicación activa que no aparece significa cero en esa ubicación. Los artículos sin valor de stock mínimo no se pueden revisar, y ChatGPT los lista aparte.

Para revisar una sola ubicación, ChatGPT puede leer igualmente todos los artículos y mirar la cantidad de esa ubicación. No dejes que filtre la lista por ubicación: en ese caso BoxHero deja fuera los artículos sin stock en esa ubicación, que son justo los que más necesitas ver.

BoxHero limita las solicitudes a la API por equipo, y todos los tokens del equipo comparten ese límite. Si BoxHero rechaza una solicitud por el límite, espera el tiempo que indica el mensaje de error, o aproximadamente un minuto si no indica ninguno. Después pide a ChatGPT que continúe.

Cada llamada a datos de BoxHero que tiene éxito cuenta para tu plan. El servidor intenta descontar la llamada fallida del uso registrado en tu plan.

## ¿Puede ChatGPT cambiar mi stock?

Este flujo solo lee datos. El conector también puede escribir en BoxHero. `boxhero_record_stock_transaction` registra una entrada, una salida, un traslado o un ajuste de stock. Guarda en cuanto se llama, y cada llamada registra un movimiento nuevo, así que pide a ChatGPT que te muestre el movimiento antes. Un ajuste suma o resta la cantidad que das; no fija un nuevo nivel de stock. `boxhero_update_stock_transaction` corrige un movimiento existente; solo guarda con `confirm: true`, y sin él la IA puede mostrarte una vista previa. Las nuevas líneas de artículos reemplazan todas las líneas del movimiento. `boxhero_create_item` también puede fijar el stock inicial de un artículo nuevo. Si da un error, comprueba si el artículo ya existe antes de intentarlo otra vez. `boxhero_update_item` puede cambiar o borrar valores de atributos personalizados, incluido tu valor de stock mínimo. Otras herramientas crean o actualizan ubicaciones, proveedores y clientes. Ninguna herramienta elimina un artículo, una ubicación, un proveedor, un cliente o un movimiento. Tu cliente de IA puede pedirte que apruebes cada llamada a una herramienta; esto depende del cliente y de su configuración. Elige **Read only** (solo lectura) en la página de inicio de sesión de UsefulAPI para ocultar las herramientas de escritura.

Las herramientas de tu cuenta de UsefulAPI son independientes. `boxhero_usage_status` muestra tu uso y tu plan. `boxhero_upgrade` da opciones de plan o un enlace de pago; el cambio de Pro a Pro+ requiere confirmación. `boxhero_cancel_subscription` también requiere confirmación y termina la suscripción al final del periodo actual. `boxhero_request_feature` nos envía una solicitud de función. Estas herramientas no cambian datos de BoxHero.

## ¿Qué necesito?

Un token de API de BoxHero creado por un administrador. Créalo en BoxHero en **Settings → Integrations**. Un token pertenece a un solo equipo y da acceso a todos los datos de ese equipo. Las herramientas de artículos, ubicaciones y stock solo funcionan para equipos en modo Location.

Pega el token en la página de inicio de sesión que se abre al agregar el conector. [Configuración de BoxHero para ChatGPT](/boxhero/)
