---
title: Revisa con Claude las ventas e inasistencias semanales de Mindbody
description: Pide a Claude, ChatGPT o Cursor que sume las ventas semanales de Mindbody por sucursal y cuente las citas completadas, canceladas e inasistencias.
date: 2027-01-13
products: mindbody
lang: es
translation: review-last-weeks-mindbody-sales-and-no-shows-in-claude
source: c1a2c5143d5229df5f44b6ba3fb3d68e9fd80ac5756b1feefe39e41a5845ec07
---
Puedes pedirle a Claude, ChatGPT o Cursor una revisión semanal de tu negocio en Mindbody. La IA lee las ventas y las citas de la semana. Después suma las ventas por sucursal y cuenta las inasistencias y las cancelaciones de cada empleado. Agrega `https://mindbody.usefulapi.io/mcp` como servidor MCP y pregunta con tus propias palabras.

## ¿Qué le pregunto para empezar?

> Revisa la semana pasada en Mindbody: suma las ventas por sucursal y cuenta, por empleado, las citas completadas, las canceladas y las inasistencias.

También puedes indicar una sucursal, un empleado u otras fechas. Para comparar, pide los mismos números de la semana anterior.

## ¿Qué hace la IA, paso a paso?

1. Lee los nombres de tus sucursales con `mindbody_list_locations`. Las ventas y las citas pueden traer un id de sucursal, así que la IA necesita esta lista para mostrar los nombres. Un registro sin sucursal va en un grupo aparte.
2. Lee las ventas con `mindbody_list_sales`, desde el primer día hasta el último. El filtro de inicio significa "después de esta hora". Por eso la IA empieza justo antes de la medianoche y descarta las ventas del día anterior. El filtro final significa "antes de esta hora", así que la IA lo pone en la medianoche después del último día. Una venta puede traer la fecha, el id del cliente, el id de la sucursal, los artículos comprados y los pagos.
3. Suma el importe total de los artículos comprados en cada sucursal. Este importe ya tiene los descuentos aplicados y puede incluir impuestos. Un artículo devuelto puede traer una marca de devolución, y un producto puede tener una cantidad negativa. Pídele a la IA que muestre las devoluciones en una línea aparte y que no las mezcle con el total.
4. Lee las citas de los mismos días con `mindbody_list_staff_appointments`. Sin fechas, esta herramienta devuelve solo las citas de hoy, así que la IA debe enviar las dos fechas.
5. Agrupa las citas por empleado y estado. Mindbody distingue entre cita completada, inasistencia, cancelada y cancelación tardía. Si una cita pasada sigue como reservada o confirmada, pídele a la IA que la muestre: quizá nadie la actualizó.
6. Si una cita trae solo el id del empleado, la IA busca el nombre con `mindbody_list_staff`.

La consulta cuenta solo citas, no clases. Para revisar la asistencia a clases, la IA lee las clases con `mindbody_list_classes` y los registros de asistencia de una clase con `mindbody_get_class_visits`.

## ¿Cómo sé que los totales están completos?

Mindbody devuelve 100 registros por página de forma predeterminada, y la IA puede pedir hasta 200. Una respuesta también puede traer el número total de resultados. La IA debe leer una página tras otra hasta tenerlos todos. Pídele que muestre cuántas ventas y citas leyó, y el total de Mindbody si la respuesta lo trae.

Una página con muchos detalles puede ser demasiado larga para una sola respuesta. Entonces el servidor la acorta, lo indica y normalmente da la posición inicial exacta para la siguiente llamada. La IA debe continuar desde esa posición, o le faltarán registros. Si la respuesta no da una posición, la IA debe pedir los datos otra vez con un tamaño de página menor. Si un solo registro sigue siendo demasiado largo, la IA debe decir que el total está incompleto. Para una semana con mucho movimiento, pídele a la IA que lea un día a la vez.

Compara el primer resultado con un reporte de Mindbody. La IA suma las ventas por su cuenta, así que su total puede ser distinto del de un reporte de Mindbody que trate de otra forma los impuestos, las devoluciones o los pagos con el saldo de la cuenta del cliente.

## ¿Qué empleado hizo cada venta?

No uses esta revisión para calcular comisiones. Una venta puede traer el id de un representante de ventas, pero no dice quién prestó el servicio. Una cita indica qué empleado está asignado, pero no el precio que pagó el cliente. Para los pagos al personal, usa los reportes de nómina de Mindbody.

## ¿Puede cambiar mis reservas o los datos de mis clientes?

La revisión de arriba solo lee datos. Otras herramientas de este servidor pueden modificar datos: inscriben a un cliente en una clase, reservan o actualizan una cita, y agregan o actualizan los datos de un cliente. Guardan de inmediato, salvo que la IA active la opción de prueba. Con esta opción, Mindbody revisa la solicitud y no guarda nada. Ninguna herramienta hace cargos a tarjetas ni cancela una cita.

Al conectarte, eliges **Full access** (acceso completo) o **Read only** (solo lectura) en la página de UsefulAPI. Para una revisión semanal, **Read only** es suficiente. Oculta las herramientas que modifican datos en esa conexión y rechaza las llamadas a ellas. Tu cliente de IA puede pedirte que apruebes cada llamada a una herramienta; esto depende del cliente y de su configuración.

Las herramientas de tu cuenta de UsefulAPI son independientes. `mindbody_usage_status` muestra tu uso y tu plan. `mindbody_upgrade` da opciones de plan o un enlace de pago; el cambio de Pro a Pro+ requiere confirmación. `mindbody_cancel_subscription` también requiere confirmación y termina la suscripción al final del periodo actual. `mindbody_request_feature` nos envía una solicitud de función. Estas herramientas no cambian datos de Mindbody.

## ¿Qué necesito?

Necesitas una clave de API de desarrollador de Mindbody y el ID del sitio (site ID) de tu negocio. La integración también debe estar activada en el sitio para tu clave de API. El usuario y la contraseña de un empleado son opcionales en la página de conexión. Agrégalos para esta revisión, porque sin ellos Mindbody puede rechazar el acceso a los datos del negocio. Ese empleado debe tener permiso para ver las ventas y las citas.

Una conexión lee un solo sitio. Si tu negocio tiene varios ID de sitio en Mindbody, conecta cada uno por separado. Cada sitio tiene su propio uso y su propio plan de UsefulAPI. El usuario del empleado forma parte de la cuenta: si conectas el mismo sitio con otro empleado, o sin ninguno, esa conexión tiene su propio uso y su propio plan. Varias sucursales con el mismo ID de sitio necesitan una sola conexión.

Cada llamada a una herramienta que tiene éxito cuenta una vez para tu plan de UsefulAPI, y cada página es una llamada. El servidor intenta devolver una llamada fallida al saldo de llamadas de tu plan. Mindbody también mide las llamadas a la API de tu cuenta de desarrollador y puede cobrártelas.

Consulta los [pasos de configuración de Mindbody](/mindbody/) para Claude, ChatGPT, Cursor y otros clientes MCP.
