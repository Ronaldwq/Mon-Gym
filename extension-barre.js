/* Mon Gym - extension de 8 exercices a la barre. Compatible avec version 8. */
(function () {
  'use strict';
  if (typeof DATA === 'undefined' || typeof renderLibrary !== 'function') return;
  const variants = [
    ['Développé couché à la barre (bench press)', 'Poitrine'],
    ['Développé incliné à la barre', 'Poitrine'],
    ['Développé décliné à la barre', 'Poitrine'],
    ['Développé couché prise serrée à la barre', 'Triceps'],
    ['Développé couché à la barre guidée Smith', 'Poitrine'],
    ['Développé incliné à la barre guidée Smith', 'Poitrine'],
    ['Développé couché avec pause à la barre', 'Poitrine'],
    ['Développé couché à la barre suisse', 'Poitrine']
  ];
  let nextId = Math.max(0, ...DATA.map(item => Number(item.id) || 0)) + 1;
  for (const [name, cat] of variants) {
    if (!DATA.some(item => item.name === name)) {
      DATA.push({id: nextId++, name, cat, equip: 'Barre'});
    }
  }
  const equipment = document.getElementById('equip');
  if (equipment && !Array.from(equipment.options).some(o => o.value === 'Barre')) {
    const option = document.createElement('option');
    option.value = 'Barre';
    option.textContent = 'Barre';
    equipment.append(option);
  }
  const subtitle = document.querySelector('header p');
  if (subtitle) subtitle.textContent = subtitle.textContent.replace(/80 exercices/g, '88 exercices').replace(/Version 8/g, 'Version 9');
  const heading = document.querySelector('#library h2');
  if (heading) heading.textContent = heading.textContent.replace(/80 exercices/g, '88 exercices');
  renderLibrary();
})();
