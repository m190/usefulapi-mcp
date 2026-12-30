---
title: Revisa en Claude las horas extra de Homebase antes de la nómina
description: Pide a Claude, ChatGPT o Cursor que compare las horas programadas y pagadas en Homebase, y muestre horas extra y registros por revisar antes de la nómina.
date: 2027-01-23
products: homebase
lang: es
translation: check-homebase-hours-and-overtime-before-payroll-in-claude
source: 78e0ae9b062a9428cfb19418a14c66af56b8beb4709dd04c4d54823db3f9f12e
---
Puedes pedir a Claude, ChatGPT o Cursor que revise los registros de horas de Homebase de un periodo de pago antes de procesar la nómina. La IA lee las horas, las horas extra y el costo laboral de cada empleado, y puede comparar esas horas con las programadas. No puede cambiar nada en Homebase. Agrega `https://homebase.usefulapi.io/mcp` como conector, inicia sesión y activa el conector en tu chat. Después, pregunta con tus propias palabras.

## ¿Qué le pregunto para empezar?

> Muestra horas pagadas, horas extra y costo laboral por empleado en Main Street del 4 al 10 de enero. Después, enumera los registros sin hora de salida o aprobación.

Indica la sucursal y las fechas exactas de tu periodo de pago. Si solo tienes una sucursal, puedes omitir el nombre.

## ¿Qué hace la IA, paso a paso?

1. Busca la sucursal y su zona horaria con `homebase_list_locations`.
2. Lee los totales de cada empleado con `homebase_get_labor_by_employee`: horas regulares y pagadas, horas extra, costo laboral, propinas y tiempo libre. Homebase da por separado las horas extra diarias, semanales, con pago doble y del séptimo día, con dos tarifas para el séptimo día. Pide a la IA que muestre cada tipo.
3. Lee cada registro de horas del periodo con `homebase_list_timecards`: entrada, salida, descansos, horas y aprobación.
4. Para comparar con lo planificado, lee los turnos con `homebase_list_shifts`. Esta lista también puede contener turnos abiertos, turnos sin publicar y turnos que Homebase creó cuando alguien marcó su entrada sin tener un turno programado. Pide a la IA que compare solo los turnos programados y publicados de cada empleado, y que muestre aparte el trabajo no programado.
5. Si pides una tabla, reúne los resultados: horas programadas, horas pagadas, la diferencia y los registros por revisar.

Un periodo largo puede tener más de una página de registros o de turnos, y una respuesta larga puede llegar recortada. Pide a la IA que termine de leer cada respuesta recortada antes de pasar a la página siguiente, y que te avise si una lista o un informe no está completo.

Para el costo laboral de cada día, pide `homebase_get_labor`. Para el costo de cada puesto, pide `homebase_get_labor_by_role`.

## ¿Qué reviso antes de confiar en los totales?

- **Tiempo libre:** Homebase siempre muestra cero horas de tiempo libre en un registro individual. Usa los totales por empleado para el tiempo libre y revisa en Homebase el desglose de las horas de licencia por enfermedad.
- **Falta la salida:** un registro sin hora de salida puede ser de alguien que está trabajando en este momento o de alguien que olvidó marcarla. Pregunta al empleado antes de corregirlo.
- **Aprobación:** Homebase marca un registro como aprobado cuando un gerente bloquea la hoja de horas. Los totales por empleado no indican si todos los registros están aprobados, así que revisa antes de la nómina cada registro sin aprobar, aunque tenga hora de salida.
- **Turnos nocturnos:** los registros se seleccionan por su hora de entrada, si no pides otra cosa. Revisa los turnos que cruzan la medianoche al inicio y al final del periodo, según la zona horaria de la sucursal.
- **Más de una sucursal:** cada informe cubre una sola sucursal. Si una persona trabaja en dos, pide los datos de ambas y revisa sus horas extra en Homebase.
- **Propinas con tarjeta de crédito:** Homebase solo las documenta para los comercios que usan Clover.
- **Horas extra:** las calcula Homebase. La IA solo lee el resultado, así que revisa la configuración de horas extra en Homebase si una cifra parece incorrecta.

La IA puede equivocarse al sumar o comparar cifras. Comprueba el resultado en Homebase antes de pagar a tu equipo.

## ¿Puede la IA corregir un registro o procesar la nómina?

No. Todas las herramientas que leen Homebase son de solo lectura, y la clave de API que te da Homebase también lo es. Los registros se corrigen y se aprueban en Homebase, y la nómina se procesa allí o en tu programa de nómina.

Las respuestas pueden contener nombres, datos de contacto y salarios de tus empleados. El servidor elimina de los datos de Homebase el campo del PIN para marcar entradas y salidas antes de que la IA los reciba. Conecta solo una cuenta de IA que esté autorizada a ver estos datos.

## ¿Qué necesito?

Una clave de API de Homebase. Solicítala en Homebase, en **Settings → API**. Homebase debe aprobar la solicitud, y después la clave aparece en esa misma página. Pégala en la página de inicio de sesión de UsefulAPI cuando te conectes, no en el chat.

Homebase puede negar el acceso a la API para una sucursal debido a su plan. En ese caso, la IA te muestra el mensaje de Homebase, y puedes preguntar a Homebase por el acceso a la API para esa sucursal.

Consulta los [pasos de configuración de Homebase](/homebase/) para Claude, ChatGPT, Cursor y otros clientes MCP.
