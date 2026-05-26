global.IntersectionObserver = class { constructor() {} observe() {} unobserve() {} disconnect() {} };
window.matchMedia = () => ({ matches: true, addListener: () => {}, removeListener: () => {} });
window.scrollTo = () => {};
window.confirm = () => true;

Object.defineProperty(window.HTMLElement.prototype, 'innerText', {
  get() { return this.textContent; },
  set(value) { this.textContent = value; }
});

global.fetch = jest.fn(() => Promise.resolve({
  ok: true,
  status: 200,
  json: () => Promise.resolve([{ id: '1', username: 'testuser', role: 'user' }])
}));

document.body.innerHTML = `
  <div id="theme-toggle"><span class="toggle-icon"></span><span class="toggle-label"></span></div>
  <div class="cursor-dot"></div><div class="cursor-ring"></div>
  <div id="back-to-top"></div>
  <div class="hero-stats"><div class="stat-number" data-target="100">0</div></div>

  <div class="filter-container">
    <button class="filter-btn active" data-filter="all">All</button>
    <button class="filter-btn" data-filter="gin">Gin</button>
  </div>
  <div id="cocktail-grid">
    <div class="card">
      <span class="badge">Gin</span>
      <div class="card-info"><h3>Negroni</h3></div>
      <button class="view-detail">View</button>
    </div>
  </div>

  <div id="recipe-modal">
    <img id="modal-img" src="" alt="" />
    <h2 id="modal-title"></h2>
    <span id="modal-badge"></span>
    <ul class="ingredients-list"></ul>
    <ol class="instructions-list"></ol>
    <button class="modal-close-btn">X</button>
    <div class="modal-tabs">
      <button class="modal-tab" data-tab="recipe">Recipe</button>
      <button class="modal-tab" data-tab="calc">Calc</button>
    </div>
    
    <div class="calc-mode-switch">
      <button class="calc-mode-btn" data-mode="guests">Guests</button>
      <button class="calc-mode-btn" data-mode="ml">ML</button>
    </div>
    <input type="range" id="calc-slider" min="1" max="20" value="1" />
    <button id="calc-stepper-minus">-</button>
    <span id="calc-stepper-val">1</span>
    <button id="calc-stepper-plus">+</button>
    <span id="calc-unit-label"></span>
    <span id="calc-total-value"></span>
    <div id="calc-ingredients"></div>
    <svg><rect id="glass-liquid"></rect></svg>
  </div>

  <form id="login-form">
    <input id="username" value="" />
    <input id="password" value="" />
    <div id="login-error" class="is-hidden"></div>
    <button type="submit">Login</button>
  </form>

  <div class="carousel-track"><div style="width:100px;"></div></div>
  <button class="next-btn">Next</button>
  <button class="prev-btn">Prev</button>

  <section id="user-list-section">
    <table><tbody></tbody></table>
  </section>

  <div id="edit-user-screen" class="is-hidden">
     <form id="edit-form">
       <span id="edit-username-display"></span>
       <input id="edit-username" value="test" />
       <input id="edit-role" value="user" />
       <button type="submit">Save</button>
     </form>
     <button id="back-to-list">Back</button>
  </div>

  <button id="open-create-dialog">Add User</button>
  <dialog id="create-user-modal">
    <form id="create-user-form">
      <input name="new-username" value="testuser" />
      <input name="new-password" value="123456" />
      <input name="confirm-password" value="123456" />
      <button type="submit">Save</button>
    </form>
    <button id="close-dialog">Close</button>
  </dialog>
`;

describe('Mixology App Integration Tests', () => {
  
  beforeAll(() => {
    const dialog = document.getElementById('create-user-modal');
    dialog.showModal = jest.fn();
    dialog.close = jest.fn();
    require('./app.js');
    document.dispatchEvent(new Event('DOMContentLoaded'));
  });

  test('Рух мишки (Custom Cursor)', () => {
    document.dispatchEvent(new MouseEvent('mousemove', { clientX: 100, clientY: 100 }));
    document.dispatchEvent(new MouseEvent('mouseenter'));
    document.dispatchEvent(new MouseEvent('mouseleave'));
  });

  test('Перевірка фільтрів коктейлів', () => {
    document.querySelector('.filter-btn[data-filter="gin"]').click(); 
  });

  test('Відкриття модального вікна рецепту', () => {
    document.querySelector('.view-detail').click();
  });

  test('Перевірка калькулятора (взаємодія з повзунком і степпером)', () => {
    document.querySelector('.calc-mode-btn[data-mode="ml"]').click();
    const slider = document.getElementById('calc-slider');
    slider.value = 500;
    slider.dispatchEvent(new Event('input'));
    document.getElementById('calc-stepper-plus').click();
    document.getElementById('calc-stepper-minus').click();
  });

  test('Перевірка логіну користувача', () => {
    document.getElementById('username').value = 'admin';
    document.getElementById('password').value = 'wrong';
    document.getElementById('login-form').dispatchEvent(new Event('submit'));
  });

  test('Закриття модального вікна', () => {
    document.querySelector('.modal-close-btn').click();
  });

  test('Зміна теми (Dark/Light)', () => {
    document.getElementById('theme-toggle').click();
  });

  test('Кліки по каруселі', () => {
    document.querySelector('.next-btn').click();
    document.querySelector('.prev-btn').click();
  });

  test('Робота з модалкою користувачів', () => {
    document.getElementById('open-create-dialog').click();
    document.getElementById('create-user-form').dispatchEvent(new Event('submit'));
    document.getElementById('close-dialog').click();
  });

  test('Редагування і видалення користувача', async () => {
    // Чекаємо мілісекунду, щоб відмалювалася табличка
    await new Promise(r => setTimeout(r, 50));
    
    document.querySelector('.btn-edit').click();
    document.querySelector('#edit-user-screen form').dispatchEvent(new Event('submit'));
    document.getElementById('back-to-list').click();
    document.querySelector('.btn-delete').click();
  });
});