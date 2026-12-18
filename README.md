# dev.voidtime.es · Tienda de NmanBlast

Descomprime el ZIP y abre index.html para revisar la tienda. Es una web estática en español e inglés. El servidor de referencia es Purpur 1.21.8 con Java 21 y WorldGuard. La demostración ilustra los niveles de VoidClaims 2.9.0-beta1 con sus valores iniciales. Folia no está soportado en 2.9.0-beta1. Comprueba otras versiones antes del cobro. Las monedas del juego son independientes del precio de compra en USD.

## Pedidos y cobro

Con la configuración inicial, el cliente copia su pedido, abre Discord y añade a NmanBlast. Confirma la versión de su servidor, dependencias, precio, condiciones de licencia, soporte y actualizaciones antes de facilitarle el enlace de pago por privado. Discord no envía el mensaje automáticamente.

Los precios iniciales son 16,99 USD para VoidClaims (claims), 4,99 USD para VoidDeathMessages (deaths) y 19,99 USD para el pack (pack). El simulador incluye 27 mensajes de muestra en español. Cada producto tiene su propio enlace de Wise. Para cambiar el precio, edita su campo priceUSD en config.js en USD con punto decimal, sin comillas. Puedes mantener wiseURL vacío para enviar enlaces individuales. Si quieres mostrar el botón de pago, pega entre las comillas de wiseURL un enlace público reutilizable de Wise Business en HTTPS de wise.com con el mismo importe en USD. Evita enlaces de un solo uso en la web. Comprueba en una ventana privada el destinatario, la moneda y el precio antes de difundirlo. La web comprueba el dominio, pero no puede validar el destinatario ni el importe del enlace.

Comprueba cada ingreso en tu propia cuenta de Wise y asócialo al pedido antes de entregar el JAR por privado. Una captura de pantalla no acredita el ingreso. La web no procesa pagos, registra pedidos ni automatiza entregas. Nunca publiques claves, datos privados o el JAR en el sitio.

## Música

1. Copia a music/ solo pistas que puedas distribuir públicamente. Puedes quitar Gymnopedie.mp3. Se recomienda MP3 para mayor compatibilidad.
2. En Windows ejecuta Actualizar-playlist.cmd con doble clic. Ordena los archivos por nombre. Si quieres un orden concreto, usa prefijos 01, 02, etc.
3. También puedes editar music/playlist.js a mano con los nombres exactos, por ejemplo `window.musicFiles = ["01 Tema.mp3", "02 Tema.mp3"];`. Una lista vacía se escribe `window.musicFiles = [];`.
4. Publica tanto las pistas como playlist.js. La música intenta comenzar al 22 % de volumen. Si el navegador bloquea el audio, se vuelve a intentar con el primer clic o pulsación fuera del panel. La pausa manual se respeta. Los archivos que selecciona un visitante desde el reproductor solo se escuchan en su navegador durante esa sesión.

La muestra es Gymnopédie n.º 1 de Erik Satie, grabación de Teknopazzo convertida a MP3, CC0. https://commons.wikimedia.org/wiki/File:Gymnopedie_No._1..ogg
Las fuentes locales incluyen sus respectivas licencias OFL en assets/fonts/.

## Publicación

Guarda una copia de la versión anterior. Actualiza los archivos de la raíz del sitio en el repositorio o alojamiento existente, conservando su configuración, dominio y carpeta .git. CNAME.example es una referencia. No se requiere compilación. README.md y Actualizar-playlist.cmd son herramientas para el administrador y pueden quedarse en tu equipo. Revisa las condiciones comerciales y los datos de contacto antes de abrir ventas. Prueba los dos idiomas, la música, el pedido y el enlace desde el dominio publicado.
