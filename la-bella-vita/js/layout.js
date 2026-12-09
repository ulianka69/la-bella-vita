document.addEventListener('DOMContentLoaded', () => {
  const path = window.location.pathname.split('/').pop() || 'index.html';

  const links = [
    { href: 'index.html',       label: 'Главная' },
    { href: 'about.html',       label: 'О нас' },
    { href: 'menu.html',        label: 'Меню' },
    { href: 'reservation.html', label: 'Бронирование' },
  ];

  const navHTML = `
    <nav id="navbar">
      <a href="index.html" class="logo">La <span>Bella</span> Vita</a>
      <ul class="nav-links" id="navLinks">
        ${links.map(l => `
          <li><a href="${l.href}" class="${path === l.href ? 'active-page' : ''}">${l.label}</a></li>
        `).join('')}
        <li><a href="reservation.html" class="btn-book">Забронировать</a></li>
      </ul>
      <div class="burger" id="burger"><span></span><span></span><span></span></div>
    </nav>
  `;

  const footerHTML = `
    <footer>
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="logo">La <span>Bella</span> Vita</div>
          <p>Настоящая итальянская кухня в сердце города с 1987 года.</p>
          <div class="socials">
            <a href="#">📷</a><a href="#">📘</a><a href="#">🐦</a><a href="#">▶️</a>
          </div>
        </div>
        <div class="footer-col">
          <h4>Меню</h4>
          <ul>
            <li><a href="menu.html">Антипасти</a></li>
            <li><a href="menu.html">Паста</a></li>
            <li><a href="menu.html">Пицца</a></li>
            <li><a href="menu.html">Десерты</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>О нас</h4>
          <ul>
            <li><a href="about.html">История</a></li>
            <li><a href="index.html#news">Новости</a></li>
            <li><a href="reservation.html">Бронирование</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Контакты</h4>
          <p>📍 ул. Итальянская, 24, Москва</p>
          <p>📞 +7 (495) 123-45-67</p>
          <p>✉️ info@labellavita.ru</p>
        </div>
      </div>
      <div class="footer-bottom">
        <div>© 2024 La Bella Vita. Все права защищены.</div>
        <div>Сделано с ❤️ и пастой</div>
      </div>
    </footer>
  `;

  document.body.insertAdjacentHTML('afterbegin', navHTML);
  document.body.insertAdjacentHTML('beforeend', footerHTML);

  const burger = document.getElementById('burger');
  const navLinks = document.getElementById('navLinks');
  burger?.addEventListener('click', () => navLinks.classList.toggle('open'));

  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });

  if (path !== 'index.html') navbar.classList.add('scrolled');
});