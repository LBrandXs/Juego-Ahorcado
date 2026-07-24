# Proyecto Ahorcado

Juego del ahorcado clásico, desarrollado en HTML, CSS y JavaScript puro, con dibujo animado del muñeco mediante `<canvas>`.

## Descripción
El jugador debe adivinar una palabra ingresando una letra a la vez. Si acierta, la letra aparece en su lugar dentro de la palabra; si falla, se suma un intento fallido y avanza el dibujo del ahorcado. El jugador puede escoger entre 3 niveles de dificultad, cada uno con su propio banco de palabras y cantidad de intentos permitidos.

## Tecnologías
- HTML5
- CSS3
- JavaScript (Canvas API para el dibujo del muñeco)

## Requisitos
- Un navegador web (Chrome, Firefox, Edge, etc.)
- No requiere instalación de dependencias ni servidor backend

## Cómo ejecutar
Haz doble click en `index.html` y se abre en tu navegador.

(Opcional, recomendado para evitar problemas de rutas relativas) usa la extensión **Live Server** de VS Code: click derecho sobre `index.html` → **Open with Live Server**.

## Cómo jugar
1. Desde la página de inicio, presiona **Iniciar Juego**
2. Elige un nivel de dificultad:
   - **Fácil** → palabras cortas, 7 intentos
   - **Normal** → palabras medias, 5 intentos
   - **Difícil** → palabras largas, 3 intentos
3. Ingresa una letra a la vez. Si aciertas, se revela en la palabra; si fallas, avanza el dibujo del ahorcado
4. También puedes escribir la palabra completa si crees saberla — si aciertas ganas de inmediato, pero si fallas pierdes la partida
5. Pierdes si llegas al máximo de intentos fallidos según la dificultad elegida

## Estructura del proyecto
- `index.html` → página de bienvenida con instrucciones
- `niveles.html` → selección de dificultad
- `Facil.html` / `Medio.html` / `Dificil.html` → pantallas de juego por nivel
- `script/script1.js` → dibujo animado del ahorcado con Canvas
- `script/script2.js` → configuración de niveles y bancos de palabras
- `styles/` → hojas de estilo
- `Img/` → recursos gráficos

## Autor
Louis Brando Xiloj Subuyu