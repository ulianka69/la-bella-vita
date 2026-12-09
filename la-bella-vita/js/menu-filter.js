document.addEventListener('DOMContentLoaded', () => {
  const tabs = document.querySelectorAll('.menu-tab');
  const items = document.querySelectorAll('.menu-item');

  console.log('Tabs found:', tabs.length, '| Items found:', items.length);

  if (!tabs.length || !items.length) {
    console.warn('Меню или табы не найдены. Проверьте разметку.');
    return;
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const cat = tab.dataset.cat;
      console.log('Filter:', cat);

      items.forEach(item => {
        const visible = cat === 'all' || item.dataset.cat === cat;
        item.style.display = visible ? 'flex' : 'none';

        if (visible) {
          item.style.animation = 'none';
          void item.offsetWidth;
          item.style.animation = 'fadeUp 0.5s ease';
        }
      });
    });
  });
});