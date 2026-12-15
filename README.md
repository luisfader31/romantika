# Radio Romántica

Una emisora online que **nunca duerme**: no es una lista de reproducción, es emisión continua sincronizada por reloj. Todos los oyentes escuchan el mismo segundo de la misma canción; si pausas y vuelves, la música ya habrá avanzado.

## Cómo funciona

Cada segundo, el motor de `index.html` calcula la posición de la emisora:

```
posición = (hora UTC en segundos) módulo (duración total de la parrilla)
```

Con esa posición sabe qué pista toca y en qué segundo va, y coloca el audio ahí. No hay servidor de streaming: la sincronía la da el reloj universal. Al pausar, la emisora sigue su curso; al reanudar, te reconectas al minuto exacto en el que va el mundo.

```
romantika/
├── index.html      → la emisora (motor de sincronía + interfaz)
├── playlist.json   → la parrilla: títulos, artistas, archivos y duraciones
├── audio/          → los mp3 que suenan en el directo
└── LEEME.txt       → guía completa (cómo añadir tus canciones, cómo publicar)
```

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
4. Commit y push: en el siguiente bucle suena para todos.

Las canciones de la parrilla actual son las 6 piezas de la casa (el bucle completo dura 20 min 58 s). Para añadir más, sigue los pasos de arriba.

---

Hecha con amor. *Radio Romántica, la emisora que no duerme.*
