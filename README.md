# Carnicería · Pollería · Pescadería · Sistema VB (demo de Vincular Business)

Demo para **carnicerías, pollerías y pescaderías** que venden **por menor y por mayor**, por kilo y con balanza. Misma base que la demo **Mayorista**. Viene armada: no hay que configurar nada para probarla.

**Demo en línea:** https://raveholding.github.io/SVB-Carniceria.Balanzas/ · Usuario **ADMIN** · PIN **1234**

## Lo que muestra
- **Balanza que se conecta sola:** el sistema reconoce la balanza **Systel o Kretz** por USB o puerto serie (prueba los protocolos y las velocidades solo) y pasa el **peso estable** a la venta, con control anti-duplicado (si no volvió a cero, pregunta). En la demo la balanza está simulada: al tocar un corte por kilo aparece el visor, el peso se estabiliza y entra solo al ticket.
- **Etiquetas de la balanza (EAN-13):** prefijo 20 = peso, 21 = importe, PLU de 5 cifras. Se leen con el lector o con la **cámara del celular (📷)** y el corte entra con su peso. Todos los cortes tienen PLU (vacuno 001xx, cerdo 002xx, pollería 003xx, pescadería 004xx, achuras 005xx, elaborados 006xx).
- **Vender por kilo, por importe o fraccionado** (¼, ½, ¾, «$ 5.000 de picada»), con unidades (huevos, carbón, chimichurri) y un **combo parrillero** que descuenta cada corte del stock.
- **Stock en kilos** por corte, mermas, proveedores (frigorífico, avícola y pesquera con deuda y una orden pendiente).
- **Por mayor:** el precio por kilo baja solo según la cantidad (desde 5 kg, caja de 10 kg y bulto de 20 kg, cobrado por tramos) para cualquier cliente.
- **Clientes mayoristas con CUIT** (parrillas, rotiserías, restaurantes, hotel y una carnicería de reventa) con **cuenta corriente**, plazo y **límite de crédito** (si se pasa, pide autorización); libreta para vecinos, Club de clientes y cupón.
- **Caja y cierres:** 5 semanas de ventas con un cierre sellado por día.
- **Tienda online** para pedir por kilo (100 g, 250 g, 500 g, 1 kg), con pie fiscal, Data Fiscal de ARCA y botón de arrepentimiento.
- Aviso por voz y notificación de **transferencias acreditadas**.
- Plan **VB Mayorista**. Sin Finanzas ni Contabilidad (se habilitan si el cliente los pide).

**Antes de cada presentación:** «↺ Reiniciar demo» borra lo cargado y vuelve a los ejemplos, fechados hoy.

## Cómo se compila
Sale de la fuente del Sistema VB (repositorio AlmacenRAVE): `sh tools/demos/build-demos.sh <salida> carniceria` (perfil `kini`, `DEMO_CATALOGO=carniceria`, `DEMO_CANAL=both`, plan mayorista, con `QA=1 POS3=1`).
Después, en esta carpeta: `python3 tools/vb_guia.py carniceria index.html` y `python3 tools/vb_post.py .` (cierres de ejemplo, Finanzas oculto, balanza simulada, pie fiscal, cobros y escáner).

Desarrollado por **VINCULAR BUSINESS** · Celular (387) 4484132 · https://www.vincularbusiness.com.ar/ · vincularbusiness@gmail.com · *“Tu idea, en buenas manos.”*

## V27.49 · Botones flotantes ordenados
- Escanear 📷, Cobros 💸, «Cómo probar la demo» 💡 y el Asistente van en **una sola columna** abajo a la derecha, por encima de la barra inferior del celular y de la barra «Ver ticket y cobrar».
- En el celular son botones redondos de 44 px; se esconden mientras se desplaza la pantalla y mientras hay un diálogo abierto, y la página deja espacio abajo para que nada quede tapado. En compu el escáner aparece sólo en equipos táctiles.

## V27.49 · Vender más limpio
- **Renglón compacto:** nombre, cantidad con − y +, precio e importe en una línea; la categoría del renglón se oculta.
- **Fraccionar** aparece sólo en el renglón que estás editando, detrás del botón ✂️ (abierto si el renglón ya está fraccionado).
- **Compu:** el ticket es una columna fija; si hay muchos renglones se desplazan ellos y el **Total y «Cobrar» quedan siempre a la vista**.
- **Más acciones** (presupuesto, envío, ingreso y egreso de efectivo, pantalla del cliente, tickets en espera) plegadas debajo de «Cobrar».
- **Celular:** teclas F1–F12 y rubros en una fila deslizable, sin el texto de ayuda ni los avisos de impresora y lector, y barra «Ver ticket y cobrar» con el total.

## V27.49 · Mismo orden en todas las demos
- Al entrar al panel se abre **Resumen con «¿Qué querés hacer?»** (también en Centro de Salud y Gimnasio, que abrían en su tablero; el tablero sigue primero en su sección).
- El menú usa los mismos nombres: la web pública se llama **Tienda online**, **Carta online** (gastronomía), **Turnero online** (spa y salud) o **Web del gimnasio**; «Launch pad» pasa a **Primeros pasos**; la sección de clientes es **Clientes y fidelidad**; en Salud, **Gestión de caja** va primero en «Ventas y caja».

## V27.49 · Caja del día con movimiento y listas cómodas en el celular
- En la demo, la **caja abierta arranca a la mañana** y las ventas de ejemplo de hoy quedan dentro del turno, con un ingreso y un egreso de ejemplo: «Gestión de caja» muestra ventas, ticket promedio y efectivo esperado en lugar de ceros. Se hace una sola vez por juego de datos de ejemplo y nunca toca ventas reales.
- En el celular, las pestañas de categorías (Stock, Precios…) van en una fila deslizable en lugar de ocupar media pantalla.

## V27.49 · Productos sin foto con ícono
- En Vender, los productos que no tienen foto muestran un **ícono del producto sobre un color suave** (🧉 yerba, 🍷 vino, ⌚ reloj, 🧢 gorra…) en lugar del carrito gris. Si no hay ícono para ese producto, va la inicial. Es sólo visual: no cambia los datos.

## V27.64 · estética final de Vincular Business, planes de la web y elegir el rubro (06/12/2026)
- Diseño negro y naranja como el Punto de Venta gratis; Configuración con secciones a la izquierda y filas con interruptores.
- **Funciones que se prenden y apagan** (Configuración → Funciones): cobros digitales, recargos y descuentos por medio de pago, fiado y cuenta corriente, ticket en espera, precios, verificador y huella.
- **Planes Base · Crecer · Pro · Total** (como la web). Launch pad, Centro inteligente, Estudio de diseño, Cartelera TV, Notificaciones push y Finanzas sólo en Pro y Total; Portero y seguridad opcional desde Pro; asistente de voz e IA sólo en Total. «Módulos» muestra una vista previa de cada plan.
- **Al entrar se elige el rubro** y la demo se arma con sus productos y ejemplos («Cambiar rubro» en el ingreso y en Configuración → Negocio).
- Se arma con `sh tools/demos/armar-demos.sh <salida>` en AlmacenRAVE.

## V27.65 · frente de la tienda online según el rubro (06/12/2026)
- La tienda pública abre con un frente moderno hecho para el rubro elegido: barra con la marca, portada con colores y textos del rubro, beneficios, «Comprá por categoría», «Lo más pedido» con Agregar, «Cómo comprar» y pie con contacto. Abajo sigue la tienda de siempre (mismo carrito y pedido por WhatsApp).

## V27.76 · misma estética que Almacén RAVE (19/12/2026)
- Rearmada desde la fuente única de AlmacenRAVE (`sh tools/demos/armar-demos.sh` en AlmacenRAVE): barra lateral oscura también en tema claro, listas nuevas, Vender con cantidad, Periféricos, acceso por doble clic en el logo y sin Centro Inteligente, todo ya incluido en la compilación (no hace falta `tools/vb_v2.py`).
