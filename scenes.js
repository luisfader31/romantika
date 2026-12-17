(() => {
  'use strict';
  const scenes = [
    ['art/natasha-andes.webp', 'Natasha en Mendoza'],
    ['art/lucy-acuarela.webp', 'Lucy pintando junto a la ventana'],
    ['art/natalia-luis-piano.webp', 'Natalia y Luis junto al piano'],
    ['art/alicia-tren.webp', 'Alicia leyendo una carta en el tren']
  ];
  const interval = 15 * 60 * 1000;
  const picture = document.getElementById('romantic-scene');
  if (!picture) return;
  let current = -1;
  let timer;
  function updateScene() {
    clearTimeout(timer);
    const now = Date.now();
    const index = Math.floor(now / interval) % scenes.length;
    if (index !== current) {
      picture.src = scenes[index][0];
      picture.alt = scenes[index][1];
      current = index;
      const next = new Image();
      next.src = scenes[(index + 1) % scenes.length][0];
    }
    timer = setTimeout(updateScene, interval - (now % interval) + 50);
  }
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) updateScene();
  });
  window.addEventListener('pageshow', updateScene);
  updateScene();
})();
