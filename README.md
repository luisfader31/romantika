# Luz Romántica

Una emisora online que **nunca duerme**: no es una lista de reproducción, es emisión continua sincronizada por reloj. Todos los oyentes escuchan el mismo segundo de la misma canción; si pausas y vuelves, la música ya habrá avanzado.

## Cómo funciona

Cada segundo, el motor de `index.html` calcula, con el reloj universal (UTC), **qué tramo del día rige, en qué punto de su rotación está y en qué segundo va la canción**. No hay servidor de streaming: la sincronía la da el reloj universal. Al pausar, la emisora sigue su curso; al reanudar, te reconectas al minuto exacto en el que va el mundo.

```
romantika/
├── index.html      → la emisora (motor de sincronía + interfaz)
├── switcher.js   → botón «Cambiar de radio» con las demás emisoras de Radio Fader
├── playlist.json   → la parrilla: canciones y tramos del día (dayparts)
├── audio/          → los mp3 que suenan en el directo
└── LEEME.txt       → guía completa (cómo añadir tus canciones, cómo publicar)
```

## La parrilla sigue el día

La programación acompaña las horas (siempre en UTC de la emisora): los **temas de noche solo suenan de noche** (21:00–06:00, con *La Dueña de la Noche*, *Apariciones*, *Любовь в космосе* o *Тайный дождь*) y los **de despertar, por la mañana** (06:00–12:00, abriendo con *Despertar en abrazos*). La tarde (12:00–18:00) abre con *Танцуй со мной* y el anochecer (18:00–21:00), con *Canzone del Violoncello*. Cada tramo repite su rotación y a la hora exacta cede el testigo al siguiente; en la página, la programación muestra la pieza en el aire y las cinco próximas, con el nombre del tramo cuando cruza una frontera. Para reasignar una canción a otro tramo, mueve su número en la lista `rotation` del `daypart` correspondiente en `playlist.json`.

## Spots cada 15 minutos

Cada 15 minutos suena un spot de la emisora (`audio/spots/`): entre canciones, justo después de las :00, :15, :30 y :45, sin cortar ninguna. Los cuatro spots se turnan en orden (1, 2, 3, 4). Se configuran en `playlist.json`, en `"spots"`: `everyMin` es el intervalo en minutos y `items` la lista de spots, con su duración exacta.

## Escuchar

Abre la página, pulsa **Sintonizar el directo** y ya estás dentro. El disco gira en sincronía con la emisora: todos los visitantes lo ven en la misma posición.

Con GitHub Pages activado (Settings → Pages → Deploy from a branch → `main` / `/`), la radio queda en:

```
https://luisfader31.github.io/romantika/
```

## Idiomas

La interfaz está disponible en **español, русский, italiano e English**. El selector ES · RU · IT · EN está en la cabecera; en la primera visita se detecta el idioma del navegador y la elección se recuerda. La música y la sincronía son idénticas en los cuatro idiomas.

## Añadir tus canciones

1. Exporta tu canción a MP3 estéreo 160 kbps y guárdala en `audio/`.
2. Obtén su duración exacta con `ffprobe -v error -show_entries format=duration -of csv=p=0 audio/tu-cancion.mp3`.
3. Añade la entrada a `playlist.json` con esa duración exacta (con dos decimales).
4. Mete su número en la `rotation` del tramo donde quieras que suene (mañana, tarde, anochecer o noche).
5. Commit y push: en el siguiente bucle suena para todos.

La parrilla actual son 147 piezas: las 20 de la casa y 127 canciones románticas, lentas y suaves, de los otros discos de Luis Fader (40 de ellas de Luis Fader Música). Las 127 no se copian: `file` apunta directo al MP3 en el sitio donde ya está publicado (`https://luisfader.github.io/...`), así la emisora no ocupa más espacio. En cada tramo la canción de la casa sigue abriendo y se alterna con las nuevas. Para añadir más o cambiar de tramo una canción, sigue los pasos de arriba.

---

Hecha con amor. *Luz Romántica, la emisora que no duerme.*
