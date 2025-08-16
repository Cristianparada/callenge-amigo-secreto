# Amigo Secreto

Aplicación web sencilla para gestionar un sorteo de “Amigo Secreto”. Permite ingresar nombres de amigos, listarlos y realizar un sorteo aleatorio para elegir a uno de ellos. Este proyecto forma parte de un desafío orientado a fortalecer habilidades de lógica de programación con JavaScript.

## Requisitos
- Navegador web moderno (Chrome, Firefox, Edge, Safari).
- No se requieren dependencias ni servidor: es 100% HTML, CSS y JavaScript del lado del cliente.

## Estructura del proyecto
- index.html: Estructura de la interfaz y referencias a estilos y scripts.
- app.js: Lógica de la aplicación (agregar amigos, renderizar la lista y sortear).
- style.css: Estilos de la interfaz (referenciado desde index.html).
- assets/: Imágenes y recursos gráficos.

## Ejecución local
1. Descarga o clona este repositorio.
2. Abre el archivo index.html en tu navegador (doble clic o arrastrar y soltar en la ventana del navegador).
   - Opcional: si usas VS Code, puedes utilizar la extensión “Live Server” para una recarga más cómoda mientras editas.

## Uso
1. En el campo de texto “Escribe un nombre”, introduce el nombre de un amigo y haz clic en “Añadir”.
2. Repite el paso anterior para agregar tantos nombres como necesites. Los nombres se mostrarán en la lista.
3. Haz clic en “Sortear amigo” para elegir aleatoriamente un amigo secreto entre los agregados.
4. Si intentas sortear sin haber agregado nombres, la aplicación mostrará un mensaje de advertencia.

![alt text](./assets/image.png)


## Funcionalidades
- Agregar nombres con validación básica (evita entradas vacías o solo con espacios).
- Visualización dinámica de la lista de amigos ingresados.
- Sorteo aleatorio de un único “amigo secreto”.
- Mensajes informativos y de alerta para guiar el uso.
- Consideraciones de accesibilidad (uso de aria-live y textos alternativos en imágenes) para una mejor experiencia.

## Detalles técnicos de la lógica (app.js)
- Estado:
  - amigos: arreglo en memoria que almacena los nombres ingresados.
- Funciones:
  - agregarAmigo():
    - Lee el valor del input con id "amigo".
    - Valida que el nombre no esté vacío (trim()).
    - Agrega el nombre al arreglo amigos y limpia el input.
    - Llama a mostrarAmigos() para refrescar la lista en la UI.
  - mostrarAmigos():
    - Renderiza la lista de amigos en el elemento con id "listaAmigos".
  - sortearAmigo():
    - Verifica que exista al menos un nombre en el arreglo.
    - Selecciona un nombre aleatorio y lo muestra en el elemento con id "resultado".

## Pruebas manuales sugeridas
- No permitir agregar nombre vacío: deja el input en blanco y pulsa “Añadir” (debería mostrar alerta).
- Espacios innecesarios: introduce un nombre con espacios al inicio/fin; el sistema debe recortarlo.
- Sorteo sin datos: intenta “Sortear amigo” sin añadir nombres (debería mostrar alerta).
- Múltiples entradas: agrega varios nombres y verifica que todos se muestren correctamente.
- Resultado del sorteo: realiza varios sorteos y verifica que el nombre mostrado corresponda a alguno de la lista.

## Posibles mejoras (siguientes pasos)
- Evitar nombres duplicados.
- Eliminar o editar nombres de la lista.
- Deshabilitar el botón “Sortear amigo” si la lista está vacía.
- Validaciones adicionales (longitud mínima, caracteres válidos, etc.).

## Compatibilidad
Probado en navegadores modernos. No requiere configuración adicional.

## Licencia
Uso educativo. Si planeas reutilizarlo, ajusta o añade una licencia según tus necesidades.

## Créditos
Desafío de práctica de lógica de programación. Inspirado en el contexto de ejercicios de aprendizaje web con HTML, CSS y JavaScript.
