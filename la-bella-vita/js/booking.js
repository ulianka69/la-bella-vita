document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('reservationForm');
  const modal = document.getElementById('modal');
  const modalTitle = modal?.querySelector('h3');
  const modalText = modal?.querySelector('p');
  const modalIcon = modal?.querySelector('.modal-icon');

  if (!form || !modal) return;

  const dateInput = document.getElementById('dateInput');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
  }

  function validate(form) {
    const name = form.name.value.trim();
    const phone = form.phone.value.trim();
    const date = form.date.value;
    const time = form.time.value;

    if (name.length < 2) {
      showError('Введите имя (минимум 2 символа)');
      return false;
    }
    if (!/^[\d\s\+\-\(\)]{10,}$/.test(phone)) {
      showError('Введите корректный номер телефона');
      return false;
    }
    if (!date) {
      showError('Выберите дату');
      return false;
    }
    if (!time) {
      showError('Выберите время');
      return false;
    }
    return true;
  }

  function showError(msg) {
    let toast = document.getElementById('toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast';
      toast.style.cssText = `
        position: fixed; top: 24px; left: 50%; transform: translateX(-50%);
        background: #c0392b; color: #fff; padding: 14px 28px;
        border-radius: 40px; font-family: Poppins, sans-serif; font-size: 14px;
        z-index: 9999; box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        opacity: 0; transition: opacity 0.3s;
      `;
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.style.opacity = '1';
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toast.style.opacity = '0', 3000);
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (!validate(form)) return;

    const data = {
      name: form.name.value.trim(),
      phone: form.phone.value.trim(),
      date: form.date.value,
      time: form.time.value,
      guests: form.guests.value,
      email: form.email?.value.trim() || '',
      comment: form.comment?.value.trim() || '',
      createdAt: new Date().toISOString(),
    };

    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    bookings.push(data);
    localStorage.setItem('bookings', JSON.stringify(bookings));

    console.log('📅 Бронь сохранена:', data);

    if (modalTitle) modalTitle.textContent = 'Заявка принята!';
    if (modalText) {
      modalText.innerHTML = `
        <strong>${data.name}</strong>, спасибо за бронирование!<br><br>
        📅 Дата: <strong>${formatDate(data.date)}</strong><br>
        🕐 Время: <strong>${data.time}</strong><br>
        👥 Гостей: <strong>${data.guests}</strong><br><br>
        Мы позвоним на номер <strong>${data.phone}</strong> в течение 15 минут для подтверждения.
      `;
    }
    if (modalIcon) modalIcon.textContent = '✓';

    modal.classList.add('active');
    form.reset();
  });

  window.closeModal = () => modal.classList.remove('active');

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
  });

  function formatDate(iso) {
    const d = new Date(iso);
    return d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
  }
});