# Revisión `feature/topbar`

## Errores a corregir

- [ ] El botón **"Continuar"** del formulario de negocio no hace nada. Por ahora basta con un `console.log` de los datos, ya que el diseño de las siguientes fases aún no está definido.
- [ ] La **hora de las ventas y movimientos** puede salir diferente en producción: se calcula con la zona horaria de la máquina donde se compila. Fijar `timeZone: "America/Mexico_City"` en `shared/utils/date.ts`.
- [ ] No hay forma de llegar al workspace desde el login. Mientras no exista el backend, que el botón de iniciar sesión redirija a `/dashboard` para poder probar.

## Screen dashboard

- [ ] Pasar el título de dashboard a la topbar así como aparece en creación de negocio y punto de venta, mismo estilo de tipografía, no en negrita. Quitar el título de la pantalla para que solo quede el de la topbar.
- [ ] El dashboard hoy solo tiene un texto de relleno. Por ahora se pueden crear cards que hagan referencia a la información de las otras pantallas, usando los mismos datos de ejemplo. Propuesta:
  - **Resumen del día:** ganancia de hoy, número de ventas y ticket promedio (se puede reutilizar el resumen de consultar movimientos).
  - **Últimos movimientos:** los 5 más recientes con fecha, método e importe, y un enlace "Ver todos" a consultar movimientos.
  - **Ventas que requieren atención:** cuántas ventas están denegadas o con error, con enlace a la pantalla de venta filtrada por ese estado.
  - **Acceso rápido:** botón de "Crear venta nueva".

  Esto es solo una sugerencia: puedes agregarlo tú y después yo me encargo del diseño, o si prefieres, lo hago yo completo. Dime cómo te acomoda.

## Screen negocio

- [ ] Hubo un error: coloqué un input extra en la dirección. Borrar el input más pequeño de colonia y solo dejar seleccionar ciudad y código postal.
- [ ] En tipo de compañía, los ejemplos que puse son negocios de USA. Hay que cambiarlos por negocios de México, pero no se descarta que se puedan usar igual para otros países.
- [ ] En número de empleados hay un hueco entre rangos (21-48 y luego 50+). Ajustar a 21-49.
- [ ] Las ciudades deberían depender del país seleccionado.
- [ ] Cuando se reduce el tamaño del navegador desaparece el listado de pasos de configuración y solo se muestra la card para empezar a escribir. Investigar cómo hacer que ambos aparezcan, o colocar el seguimiento de los pasos de manera horizontal en la parte superior, como una barra de progreso.

## Screen de venta

- [ ] Detalles de la compra no debe estar siempre a la vista; solo se mostrará cuando el usuario presione el botón de crear venta nueva.
- [ ] Procurar que el historial de ventas siempre cumpla una cuadrícula de 3 × número de ventas (crecerá hacia abajo si hay varias).
- [ ] Añadir un botón para organizar en lista o cuadrícula al lado del filtro con el texto "Todos".
- [ ] Distribución de la card del historial de venta (mismo caso que en el login): el botón de mostrar QR y el total con la cantidad deben estar siempre aislados y en la parte inferior de la card. No importa si solo hay tres ítems en la lista, eso no debe afectar la posición de los demás elementos. Lo mismo con el header (fecha, hora y badge de estado), que siempre va arriba y no se mueve.
- [ ] En la card de detalles de la compra se tiene pensado colocar una imagen del producto por cada ítem. Como por ahora es difícil implementarlo, colocar un icono de bolsa de compras.
- [ ] La lista de ítems de una venta puede tener muchos productos: debe soportar una lista grande o, si no, mostrarse en columnas. Investigar cómo manejarlo y procurar que solo crezca el contenido de los ítems; los demás elementos deben quedarse en la misma posición.
- [ ] Los folios llevan `#` dentro del id (por ejemplo `#DD945252`). Cuando se use la ruta `/points-of-sale/[id]`, el `#` rompe la URL porque el navegador lo toma como ancla. Guardar el id sin `#` y agregarlo solo al mostrarlo.

## Screen de consultar movimientos

- [ ] En el filtro de fecha quitar la opción "Fecha": si ya tiene por mes, últimos días, etc., es innecesaria.
- [ ] El filtro de QR es incorrecto, porque el QR es el mismo que CoDi. Debe filtrar solo por transferencia, efectivo, CoDi y terminal.
- [ ] En el filtro de método, la primera opción dice "Filtros". Cambiarla por algo como "Todos los métodos".
- [ ] Cambio de diseño: en vez de una sola barra para la ganancia total y el ticket promedio, colocarlas en cards individuales alineadas horizontalmente (revisar diseño actualizado).
- [ ] Agregar el título de la pantalla en la topbar, igual que en las demás.

## Topbar (barra superior)

- [ ] En el código se llama `NavBar` y la barra lateral se llama `Topbar`, están al revés. Renombrar a `Topbar` (superior) y `Sidebar` (lateral).
- [ ] El usuario que aparece es fijo ("William Brinko"). Dejarlo marcado como pendiente hasta conectar la sesión real.

## Sidebar

- [ ] El color de la pestaña seleccionada no es el del diseño (ver colores).

## Colores (revisar contra el diseño)

- [ ] `#F8F8F8` para fondo de las screens: no se aplica, el fondo sale más oscuro (gris con transparencia aplicado dos veces).
- [ ] `#C4F842` con 40% de opacidad al seleccionar una pestaña de la sidebar: no se aplica, está usando `#C2EE53` sólido.
- [x] `#A7C658` la barrita al lado de la pestaña seleccionada: correcto.
- [ ] `#F5F5F5` para los círculos de ganancias en consultar movimientos: parecido pero no exacto, está hecho con una mezcla de gris y blanco.
- [ ] `#FAFFFA` y `#E9F2E9` relleno y borde del recuadro de notificaciones: no se aplica, el relleno es `#E9F2E9` y no tiene borde.
- [ ] `#AFCE5D` cualquier botón: correcto en la mayoría, falta en el botón "Limpiar filtros" y en el de login (que está en negro).
- [ ] `#BDBDBD` líneas divisorias: no se aplica, cada pantalla usa un gris diferente.
- [ ] `#BDBDBD` con 50% de opacidad en los bordes de los recuadros: no se aplica, se usan mezclas de gris y blanco.
- [ ] `#CBED72` y `#A8C758` degradado en el recuadro de iniciales del usuario: parecido pero no exacto, usa `#A7C658` y `#C2EE53`.
- [ ] `#CBED72` y `#A8C758` degradado en badges: no se aplica, los badges tienen colores planos sin degradado.
- [x] `#C2EE53` en login y register: correcto.

**Sugerencia:** definir cada color del diseño como variable en `globals.css` con su valor exacto y usar esas variables en todos los estilos, en lugar de mezclas con `color-mix`.

## Recomendaciones para las siguientes partes

- Manejar los importes en centavos (números enteros) en lugar de decimales, para evitar errores de redondeo en los totales.
- Los estados de una venta (aceptada, denegada, error) y de un movimiento (aceptado, cancelado) son diferentes. Definirlos una sola vez en `packages/contracts`, igual que el backend.
- Los datos de ejemplo se importan directo en las vistas. Sacarlos a un hook (por ejemplo `features/points-of-sale/hooks/useSales`) para que, al conectar la API, solo cambie ese archivo.
- El título de la topbar se carga después de mostrar la página, por lo que se ve un instante sin título al navegar. Buscar la forma de que aparezca desde el inicio.
- Mover `dashboard.module.css` y `workspace.module.css` fuera de `app/` (a `features/` o `shared/`), porque `app/` es solo para rutas.
