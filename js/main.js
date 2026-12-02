/* =========================================================
   ATLAS Barbershop — логика сайта
   Все данные (контакты, цены, мастера) редактируются здесь,
   в блоках CONFIG, SERVICES и MASTERS.
   ========================================================= */

const CONFIG = {
  name: 'ATLAS Barbershop',
  phone: '+996700000000',            // телефон для звонков
  phoneText: '+996 700 000 000',     // как показывать на сайте
  whatsapp: '996700000000',          // номер WhatsApp без «+»
  telegram: 'https://t.me/',          // ссылка на Telegram
  instagram: 'https://instagram.com/',// ссылка на Instagram
  address: 'пр. Чуй, 150, Бишкек',
  twoGis: 'https://2gis.kg/bishkek',  // ссылка на карточку в 2ГИС
  open: 10,                           // открытие, час
  close: 22,                          // закрытие, час
  slotStep: 30,                       // шаг записи, минут
  daysAhead: 14,                      // на сколько дней вперёд можно записаться
  timeZone: 'Asia/Bishkek',
};

const CATEGORIES = [
  { id: 'hair', name: 'Стрижки' },
  { id: 'beard', name: 'Борода и бритьё' },
  { id: 'combo', name: 'Комплексы' },
  { id: 'care', name: 'Уход' },
];

const SERVICES = [
  { id: 's1',  cat: 'hair',  name: 'Мужская стрижка',         desc: 'Консультация, мытьё головы, стрижка, укладка', dur: 60,  price: 1200, hit: true },
  { id: 's2',  cat: 'hair',  name: 'Skin fade',               desc: 'Плавный переход «в ноль», чёткий контур',      dur: 60,  price: 1400 },
  { id: 's3',  cat: 'hair',  name: 'Стрижка машинкой',        desc: 'Одна или две насадки, окантовка',               dur: 30,  price: 800 },
  { id: 's4',  cat: 'hair',  name: 'Удлинённая стрижка',      desc: 'Работа ножницами, сложные формы',               dur: 75,  price: 1500 },
  { id: 's5',  cat: 'hair',  name: 'Детская стрижка',         desc: 'Для мальчиков от 4 до 12 лет',                  dur: 45,  price: 900 },
  { id: 's6',  cat: 'beard', name: 'Моделирование бороды',    desc: 'Форма, контур, горячее полотенце, масло',       dur: 30,  price: 800 },
  { id: 's7',  cat: 'beard', name: 'Королевское бритьё',      desc: 'Опасная бритва, горячие и холодные полотенца',  dur: 45,  price: 1000 },
  { id: 's8',  cat: 'beard', name: 'Камуфляж седины бороды',  desc: 'Естественный оттенок за 10 минут',              dur: 30,  price: 900 },
  { id: 's9',  cat: 'combo', name: 'Стрижка + борода',        desc: 'Самый популярный комплекс',                      dur: 90,  price: 1800, hit: true },
  { id: 's10', cat: 'combo', name: 'Отец + сын',              desc: 'Две стрижки в одно время, выгоднее на 15%',      dur: 90,  price: 1800 },
  { id: 's11', cat: 'combo', name: 'ATLAS Signature',         desc: 'Стрижка, борода, бритьё, уход и укладка',        dur: 120, price: 2800, badge: 'Премиум' },
  { id: 's12', cat: 'care',  name: 'Камуфляж седины головы',  desc: 'Тонирование без эффекта окрашивания',           dur: 30,  price: 1000 },
  { id: 's13', cat: 'care',  name: 'Чёрная маска',            desc: 'Очищение пор, свежий вид',                       dur: 20,  price: 500 },
  { id: 's14', cat: 'care',  name: 'Укладка',                 desc: 'Профессиональная косметика',                     dur: 15,  price: 400 },
  { id: 's15', cat: 'care',  name: 'Удаление волос воском',   desc: 'Нос или уши',                                    dur: 10,  price: 300 },
];

const MASTERS = [
  { id: 'm1', name: 'Азамат', role: 'Арт-директор', top: true, exp: '10 лет опыта', tags: ['Fade', 'Классика', 'Бритьё'],
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=700&q=75&auto=format&fit=crop' },
  { id: 'm2', name: 'Бекжан', role: 'Топ-барбер', top: true, exp: '7 лет опыта', tags: ['Борода', 'Королевское бритьё'],
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=700&q=75&auto=format&fit=crop' },
  { id: 'm3', name: 'Эрлан', role: 'Барбер', exp: '5 лет опыта', tags: ['Skin fade', 'Детские стрижки'],
    img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=700&q=75&auto=format&fit=crop' },
  { id: 'm4', name: 'Тимур', role: 'Барбер', exp: '5 лет опыта', tags: ['Удлинённые', 'Текстура'],
    img: 'https://images.unsplash.com/photo-1503443207922-dff7d543fd0e?w=700&q=75&auto=format&fit=crop' },
];

/* ---------- Утилиты ---------- */
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const fmtPrice = n => n.toLocaleString('ru-RU').replace(/[  ]/g, ' ') + ' сом';
const fmtDur = m => (m >= 60 ? `${Math.floor(m / 60)} ч${m % 60 ? ' ' + (m % 60) + ' мин' : ''}` : `${m} мин`);
const pad = n => String(n).padStart(2, '0');
const toHM = mins => `${pad(Math.floor(mins / 60))}:${pad(mins % 60)}`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ICON = id => `<svg class="ic"><use href="#${id}"/></svg>`;

/** Текущее время по Бишкеку (поля Date = местное время Бишкека) */
function nowBishkek() {
  return new Date(new Date().toLocaleString('en-US', { timeZone: CONFIG.timeZone }));
}
const dateKey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

function waLink(text) {
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
}

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('is-show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove('is-show'), 2600);
}

/* ---------- Контакты из CONFIG ---------- */
function applyConfig() {
  $$('[data-phone-link]').forEach(a => (a.href = `tel:${CONFIG.phone}`));
  $$('[data-phone-text]').forEach(el => (el.textContent = CONFIG.phoneText));
  $$('[data-address]').forEach(el => (el.textContent = CONFIG.address));
  $$('[data-wa-link]').forEach(a => (a.href = waLink('Здравствуйте! Пишу с сайта ATLAS.')));
  $$('[data-telegram]').forEach(a => (a.href = CONFIG.telegram));
  $$('[data-instagram]').forEach(a => (a.href = CONFIG.instagram));
  $$('[data-2gis]').forEach(a => (a.href = CONFIG.twoGis));
  $$('[data-wa-text]').forEach(a => (a.href = waLink(a.dataset.waText)));
  $('#year').textContent = new Date().getFullYear();
}

/* ---------- Статус «Открыто / Закрыто» ---------- */
function updateStatus() {
  const n = nowBishkek();
  const h = n.getHours() + n.getMinutes() / 60;
  const open = h >= CONFIG.open && h < CONFIG.close;
  const text = open
    ? `Открыто · до ${pad(CONFIG.close)}:00`
    : `Закрыто · откроемся ${h < CONFIG.open ? 'сегодня' : 'завтра'} в ${pad(CONFIG.open)}:00`;
  $$('[data-status]').forEach(el => {
    el.classList.toggle('is-closed', !open);
    $('span', el).textContent = text;
  });
}

/* ---------- Шапка, меню, навигация ---------- */
function initHeader() {
  const header = $('#header');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 20);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const burger = $('#burger');
  const menu = $('#mobile-menu');
  const setMenu = open => {
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    menu.hidden = !open;
    document.body.classList.toggle('no-scroll', open);
    header.classList.toggle('is-scrolled', open || window.scrollY > 20);
  };
  burger.addEventListener('click', () => setMenu(menu.hidden));
  menu.addEventListener('click', e => { if (e.target.closest('a, button')) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) setMenu(false); });
  window.addEventListener('resize', () => { if (window.innerWidth > 1100 && !menu.hidden) setMenu(false); });

  // Подсветка активного пункта меню
  const links = $$('.nav a');
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        links.forEach(l => l.classList.toggle('is-active', l.getAttribute('href') === '#' + en.target.id));
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  links.forEach(l => { const s = $(l.getAttribute('href')); if (s) io.observe(s); });
}

/* ---------- Появление при прокрутке + счётчики ---------- */
function initReveal() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add('is-in');
      io.unobserve(en.target);
    });
  }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 70}ms`;
    io.observe(el);
  });

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cio = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      cio.unobserve(en.target);
      const el = en.target;
      const to = parseFloat(el.dataset.count);
      const dec = +(el.dataset.decimals || 0);
      const suf = el.dataset.suffix || '';
      const show = v => (el.textContent = (dec ? v.toFixed(dec).replace('.', ',') : Math.round(v).toLocaleString('ru-RU')) + suf);
      if (reduce) return show(to);
      const t0 = performance.now(), D = 1600;
      const step = t => {
        const p = Math.min((t - t0) / D, 1);
        show(to * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: .5 });
  $$('[data-count]').forEach(el => cio.observe(el));
}

/* ---------- Прайс-лист ---------- */
function initPrices() {
  const tabs = $('#service-tabs');
  const list = $('#price-list');
  const all = [{ id: 'all', name: 'Все' }, ...CATEGORIES];

  tabs.innerHTML = all.map((c, i) => {
    const n = c.id === 'all' ? SERVICES.length : SERVICES.filter(s => s.cat === c.id).length;
    return `<button class="tab" role="tab" aria-selected="${i === 0}" data-cat="${c.id}">${c.name}<small>${n}</small></button>`;
  }).join('');

  const render = cat => {
    const items = cat === 'all' ? SERVICES : SERVICES.filter(s => s.cat === cat);
    list.innerHTML = items.map((s, i) => `
      <button class="price" data-service="${s.id}" style="animation-delay:${i * 30}ms" aria-label="Записаться: ${esc(s.name)}, ${fmtPrice(s.price)}">
        <span class="price__name">${esc(s.name)}${s.hit ? '<span class="price__badge">Хит</span>' : ''}${s.badge ? `<span class="price__badge">${esc(s.badge)}</span>` : ''}</span>
        <span class="price__desc">${esc(s.desc)}</span>
        <span class="price__right">
          <span class="price__val"><b>${fmtPrice(s.price)}</b><small>${fmtDur(s.dur)}</small></span>
          <span class="price__add">${ICON('i-plus')}</span>
        </span>
      </button>`).join('');
  };
  render('all');

  tabs.addEventListener('click', e => {
    const b = e.target.closest('.tab');
    if (!b) return;
    $$('.tab', tabs).forEach(t => t.setAttribute('aria-selected', t === b));
    render(b.dataset.cat);
  });
  list.addEventListener('click', e => {
    const b = e.target.closest('[data-service]');
    if (b) Booking.open({ service: b.dataset.service });
  });
}

/* ---------- Мастера ---------- */
function initMasters() {
  $('#masters-grid').innerHTML = MASTERS.map(m => `
    <article class="master reveal">
      <div class="master__photo">
        <span class="master__initials" aria-hidden="true">${esc(m.name[0])}</span>
        <img loading="lazy" src="${m.img}" alt="Мастер ${esc(m.name)}" onerror="this.remove()">
        <span class="master__role ${m.top ? 'master__role--top' : ''}">${esc(m.role)}</span>
      </div>
      <div class="master__body">
        <h3 class="master__name">${esc(m.name)}</h3>
        <p class="master__meta">${esc(m.exp)}</p>
        <div class="master__tags">${m.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>
        <button class="btn btn--ghost btn--sm" data-master="${m.id}">Записаться к мастеру</button>
      </div>
    </article>`).join('');
  $('#masters-grid').addEventListener('click', e => {
    const b = e.target.closest('[data-master]');
    if (b) Booking.open({ master: b.dataset.master });
  });
}

/* ---------- Галерея + лайтбокс ---------- */
function initGallery() {
  const items = $$('.gallery__item');
  const lb = $('#lightbox');
  const img = $('#lb-img');
  const cap = $('#lb-cap');
  let idx = 0;
  const show = i => {
    idx = (i + items.length) % items.length;
    const it = items[idx];
    img.src = it.dataset.full;
    img.alt = $('img', it).alt;
    cap.textContent = $('span', it).textContent;
  };
  items.forEach((it, i) => it.addEventListener('click', () => { show(i); lb.showModal(); }));
  lb.addEventListener('click', e => {
    const a = e.target.closest('[data-lb]')?.dataset.lb;
    if (a === 'close' || e.target === lb) lb.close();
    if (a === 'prev') show(idx - 1);
    if (a === 'next') show(idx + 1);
  });
  lb.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });
  // Свайп на телефоне
  let x0 = null;
  lb.addEventListener('touchstart', e => (x0 = e.touches[0].clientX), { passive: true });
  lb.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
    x0 = null;
  });
}

/* =========================================================
   Онлайн-запись
   ========================================================= */
const Booking = (() => {
  const dlg = $('#booking');
  const STEPS = {
    1: 'Выберите услуги',
    2: 'Выберите мастера',
    3: 'Дата и время',
    4: 'Ваши контакты',
    5: 'Заявка готова',
  };
  const DAY_SHORT = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
  const MONTHS = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  const WEEKDAYS = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];

  const state = { step: 1, services: [], master: 'any', date: null, time: null };

  const selected = () => SERVICES.filter(s => state.services.includes(s.id));
  const totalPrice = () => selected().reduce((a, s) => a + s.price, 0);
  const totalDur = () => selected().reduce((a, s) => a + s.dur, 0) || 30;
  const masterName = () => (state.master === 'any' ? 'Любой свободный' : MASTERS.find(m => m.id === state.master).name);
  const dateLabel = d => `${d.getDate()} ${MONTHS[d.getMonth()]}, ${WEEKDAYS[d.getDay()]}`;

  /* Псевдо-занятость слотов (детерминированная, чтобы не «прыгала»).
     При подключении CRM замените эту функцию на реальные данные. */
  const hash = s => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return (h >>> 0) % 100; };
  const isBusy = (dKey, mins, masterId) => {
    if (masterId === 'any') return MASTERS.every(m => isBusy(dKey, mins, m.id));
    return hash(`${dKey}|${mins}|${masterId}`) < 34;
  };

  function slotsFor(date) {
    const now = nowBishkek();
    const isToday = dateKey(date) === dateKey(now);
    const nowMins = now.getHours() * 60 + now.getMinutes();
    const dur = totalDur();
    const res = [];
    for (let m = CONFIG.open * 60; m + dur <= CONFIG.close * 60; m += CONFIG.slotStep) {
      const past = isToday && m < nowMins + 30;
      // для длинных услуг проверяем все занятые интервалы
      let busy = false;
      for (let t = m; t < m + dur; t += CONFIG.slotStep) if (isBusy(dateKey(date), t, state.master)) { busy = true; break; }
      res.push({ mins: m, disabled: past || busy, past });
    }
    return res;
  }

  /* ----- Рендер шагов ----- */
  function renderServices() {
    $('#bk-services').innerHTML = CATEGORIES.map(c => `
      <div class="bk-group">
        <h4>${c.name}</h4>
        ${SERVICES.filter(s => s.cat === c.id).map(s => `
          <button type="button" class="bk-option" role="checkbox" aria-checked="${state.services.includes(s.id)}" data-id="${s.id}">
            <span class="bk-option__check">${ICON('i-check')}</span>
            <span class="bk-option__main"><b>${esc(s.name)}</b><small>${fmtDur(s.dur)}</small></span>
            <span class="bk-option__price">${fmtPrice(s.price)}</span>
          </button>`).join('')}
      </div>`).join('');
  }

  function renderMasters() {
    const opts = [{ id: 'any', name: 'Любой свободный мастер', exp: 'Покажем больше свободного времени' }, ...MASTERS];
    $('#bk-masters').innerHTML = opts.map(m => `
      <button type="button" class="bk-option" role="radio" aria-checked="${state.master === m.id}" data-id="${m.id}">
        <span class="bk-master-ava ${m.id === 'any' ? 'bk-master-ava--any' : ''}">
          ${m.id === 'any' ? ICON('i-star') : `${esc(m.name[0])}<img src="${m.img.replace('w=700', 'w=160')}" alt="" onerror="this.remove()">`}
        </span>
        <span class="bk-option__main"><b>${esc(m.name)}</b><small>${esc(m.role ? m.role + ' · ' + m.exp : m.exp)}</small></span>
        <span class="bk-option__check">${ICON('i-check')}</span>
      </button>`).join('');
  }

  function renderDates() {
    const today = nowBishkek();
    today.setHours(0, 0, 0, 0);
    const days = [];
    for (let i = 0; i < CONFIG.daysAhead; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      // пропускаем сегодня, если свободного времени уже нет
      if (i === 0 && !slotsFor(d).some(s => !s.disabled)) continue;
      days.push(d);
    }
    if (!state.date || !days.some(d => dateKey(d) === dateKey(state.date))) state.date = days[0];
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    $('#bk-dates').innerHTML = days.map(d => {
      const k = dateKey(d);
      const lbl = k === dateKey(today) ? 'Сег' : k === dateKey(tomorrow) ? 'Зав' : DAY_SHORT[d.getDay()];
      return `<button type="button" class="bk-date" aria-pressed="${dateKey(d) === dateKey(state.date)}" data-date="${dateKey(d)}" aria-label="${dateLabel(d)}"><small>${lbl}</small><b>${d.getDate()}</b></button>`;
    }).join('');
    renderTimes();
  }

  function renderTimes() {
    const slots = slotsFor(state.date);
    if (state.time !== null && !slots.some(s => s.mins === state.time && !s.disabled)) state.time = null;
    const visible = slots.filter(s => !s.past);
    $('#bk-times').innerHTML = visible.length && visible.some(s => !s.disabled)
      ? visible.map(s => `<button type="button" class="bk-time" data-time="${s.mins}" aria-pressed="${state.time === s.mins}" ${s.disabled ? 'disabled aria-label="' + toHM(s.mins) + ' — занято"' : ''}>${toHM(s.mins)}</button>`).join('')
      : `<p class="bk-empty">На этот день свободного времени нет — выберите другую дату${state.master !== 'any' ? ' или любого мастера' : ''}.</p>`;
  }

  function summaryHTML() {
    const rows = [
      ['Услуги', selected().map(s => esc(s.name)).join(', ')],
      ['Мастер', esc(masterName())],
      ['Когда', state.date ? `${dateLabel(state.date)}, ${toHM(state.time)}` : '—'],
      ['Длительность', fmtDur(totalDur())],
    ];
    return rows.map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`).join('') +
      `<div class="bk-summary__total"><span>Итого</span><b>${fmtPrice(totalPrice())}</b></div>`;
  }

  /* ----- Навигация по шагам ----- */
  function canNext() {
    switch (state.step) {
      case 1: return state.services.length > 0;
      case 2: return !!state.master;
      case 3: return state.date && state.time !== null;
      case 4: return true; // проверяем при отправке, чтобы показать ошибки
      default: return false;
    }
  }

  function updateFoot() {
    const n = selected().length;
    $('#bk-total').textContent = fmtPrice(totalPrice());
    $('#bk-total-label').textContent = n
      ? `${n} ${n === 1 ? 'услуга' : n < 5 ? 'услуги' : 'услуг'} · ${fmtDur(totalDur())}`
      : 'Ничего не выбрано';
    const next = $('#bk-next');
    next.disabled = !canNext();
    next.innerHTML = state.step === 4 ? `Записаться ${ICON('i-check')}` : `Далее ${ICON('i-arrow')}`;
  }

  function go(step) {
    state.step = step;
    $$('.bk-step', dlg).forEach(el => (el.hidden = +el.dataset.step !== step));
    $('#booking-title').textContent = STEPS[step];
    $('#bk-step-label').textContent = step <= 4 ? `Шаг ${step} из 4` : 'Готово';
    $('#bk-progress').style.width = `${Math.min(step, 4) * 25}%`;
    $('#bk-back').hidden = step === 1 || step === 5;
    $('#bk-foot').hidden = step === 5;
    if (step === 1) renderServices();
    if (step === 2) renderMasters();
    if (step === 3) renderDates();
    if (step === 4) {
      $('#bk-summary').innerHTML = summaryHTML();
      let saved = {};
      try { saved = JSON.parse(localStorage.getItem('atlas-client') || '{}'); } catch (e) { /* хранилище недоступно */ }
      if (saved.name && !$('#bk-name').value) $('#bk-name').value = saved.name;
      if (saved.phone && !$('#bk-phone').value) $('#bk-phone').value = saved.phone;
    }
    $('#bk-body').scrollTop = 0;
    updateFoot();
  }

  /* ----- Телефон: маска +996 (XXX) XXX-XXX ----- */
  function formatPhone(v) {
    let d = v.replace(/\D/g, '');
    if (d.startsWith('996')) d = d.slice(3);
    else if (d.startsWith('0')) d = d.slice(1);
    d = d.slice(0, 9);
    let out = '+996';
    if (d.length) out += ' (' + d.slice(0, 3);
    if (d.length >= 3) out += ')';
    if (d.length > 3) out += ' ' + d.slice(3, 6);
    if (d.length > 6) out += '-' + d.slice(6, 9);
    return out;
  }
  const phoneDigits = v => v.replace(/\D/g, '').replace(/^996/, '');

  function setError(input, msg) {
    const f = input.closest('.field');
    f.classList.toggle('is-invalid', !!msg);
    $('.field__err', f)?.remove();
    if (msg) f.insertAdjacentHTML('beforeend', `<span class="field__err">${msg}</span>`);
  }

  function validate() {
    const name = $('#bk-name'), phone = $('#bk-phone');
    let ok = true;
    if (name.value.trim().length < 2) { setError(name, 'Введите имя'); ok = false; } else setError(name);
    if (phoneDigits(phone.value).length !== 9) { setError(phone, 'Введите номер полностью: +996 (XXX) XXX-XXX'); ok = false; } else setError(phone);
    if (!ok) $('.is-invalid input', dlg)?.focus();
    return ok;
  }

  function submit() {
    if (!validate()) return;
    const name = $('#bk-name').value.trim();
    const phone = $('#bk-phone').value;
    const comment = $('#bk-comment').value.trim();
    try { localStorage.setItem('atlas-client', JSON.stringify({ name, phone })); } catch (e) { /* не критично */ }

    const msg = [
      `Здравствуйте! Хочу записаться в ${CONFIG.name}.`,
      ``,
      `Услуги: ${selected().map(s => s.name).join(', ')}`,
      `Мастер: ${masterName()}`,
      `Дата: ${dateLabel(state.date)}`,
      `Время: ${toHM(state.time)}`,
      `Сумма: ${fmtPrice(totalPrice())}`,
      ``,
      `Имя: ${name}`,
      `Телефон: ${phone}`,
      comment ? `Комментарий: ${comment}` : '',
    ].filter((l, i, a) => l !== '' || a[i - 1] !== '').join('\n').trim();

    $('#bk-wa').href = waLink(msg);
    $('#bk-summary-done').innerHTML = summaryHTML();
    go(5);
  }

  /* ----- Файл .ics для календаря ----- */
  function downloadICS() {
    const d = state.date;
    const start = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), 0, state.time - 6 * 60)); // Бишкек = UTC+6
    const end = new Date(start.getTime() + totalDur() * 60000);
    const f = x => x.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const ics = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//ATLAS//Booking//RU', 'BEGIN:VEVENT',
      `UID:${Date.now()}@atlas`, `DTSTAMP:${f(new Date())}`, `DTSTART:${f(start)}`, `DTEND:${f(end)}`,
      `SUMMARY:${CONFIG.name}: ${selected().map(s => s.name).join(', ')}`,
      `LOCATION:${CONFIG.address}`, `DESCRIPTION:Мастер: ${masterName()}. Телефон: ${CONFIG.phoneText}`,
      'BEGIN:VALARM', 'TRIGGER:-PT2H', 'ACTION:DISPLAY', 'DESCRIPTION:Напоминание о записи', 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR',
    ].join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
    a.download = 'atlas-zapis.ics';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  /* ----- Открытие / закрытие ----- */
  // Если мастер выбран заранее (кнопка «Записаться к мастеру»),
  // после услуг сразу переходим к дате и времени.
  let skipMasterStep = false;

  function open(opts = {}) {
    if (state.step === 5) Object.assign(state, { services: [], master: 'any', date: null, time: null });
    if (opts.service && !state.services.includes(opts.service)) state.services.push(opts.service);
    if (opts.master) state.master = opts.master;
    if (opts.date) { state.date = opts.date; state.time = opts.time ?? null; }
    skipMasterStep = !!opts.master;

    // Сразу открываем нужный шаг — меньше кликов
    go(opts.service ? (opts.master ? 3 : 2) : 1);
    if (!dlg.open) dlg.showModal();
    document.body.classList.add('no-scroll');
  }

  function close() {
    dlg.close();
  }

  /* ----- События ----- */
  dlg.addEventListener('close', () => document.body.classList.remove('no-scroll'));
  dlg.addEventListener('click', e => { if (e.target === dlg) close(); });
  $('#bk-close').addEventListener('click', close);
  $('#bk-back').addEventListener('click', () => go(state.step === 3 && skipMasterStep ? 1 : Math.max(1, state.step - 1)));
  $('#bk-next').addEventListener('click', () => {
    if (!canNext()) return;
    if (state.step === 4) return submit();
    if (state.step === 1 && skipMasterStep) return go(3);
    go(state.step + 1);
  });

  $('#bk-services').addEventListener('click', e => {
    const b = e.target.closest('.bk-option');
    if (!b) return;
    const id = b.dataset.id;
    state.services = state.services.includes(id) ? state.services.filter(x => x !== id) : [...state.services, id];
    b.setAttribute('aria-checked', state.services.includes(id));
    updateFoot();
  });

  $('#bk-masters').addEventListener('click', e => {
    const b = e.target.closest('.bk-option');
    if (!b) return;
    state.master = b.dataset.id;
    $$('.bk-option', $('#bk-masters')).forEach(o => o.setAttribute('aria-checked', o === b));
    updateFoot();
    setTimeout(() => go(3), 180); // автопереход — меньше кликов
  });

  $('#bk-dates').addEventListener('click', e => {
    const b = e.target.closest('.bk-date');
    if (!b) return;
    const [y, m, d] = b.dataset.date.split('-').map(Number);
    state.date = new Date(y, m - 1, d);
    $$('.bk-date', dlg).forEach(x => x.setAttribute('aria-pressed', x === b));
    renderTimes();
    updateFoot();
  });

  $('#bk-times').addEventListener('click', e => {
    const b = e.target.closest('.bk-time');
    if (!b || b.disabled) return;
    state.time = +b.dataset.time;
    $$('.bk-time', dlg).forEach(x => x.setAttribute('aria-pressed', x === b));
    updateFoot();
  });

  const phone = $('#bk-phone');
  phone.addEventListener('focus', () => { if (!phone.value) phone.value = '+996 '; });
  phone.addEventListener('input', () => { phone.value = formatPhone(phone.value); if (phone.closest('.is-invalid')) setError(phone); });
  phone.addEventListener('blur', () => { if (phoneDigits(phone.value).length === 0) phone.value = ''; });
  $('#bk-name').addEventListener('input', e => { if (e.target.closest('.is-invalid')) setError(e.target); });
  $('#bk-form').addEventListener('submit', e => { e.preventDefault(); submit(); });
  $('#bk-ics').addEventListener('click', () => { downloadICS(); toast('Файл календаря сохранён'); });
  $('#bk-wa').addEventListener('click', () => toast('Открываем WhatsApp…'));

  return { open, slotsFor };
})();

/* ---------- Ближайшие окна в hero ---------- */
function initHeroSlots() {
  const box = $('#hero-slots');
  const render = () => {
    const today = nowBishkek();
    today.setHours(0, 0, 0, 0);
    let free = Booking.slotsFor(today).filter(s => !s.disabled).slice(0, 6);
    let day = today;
    let label = 'Ближайшие окна сегодня';
    if (!free.length) {
      day = new Date(today.getTime() + 864e5);
      free = Booking.slotsFor(day).filter(s => !s.disabled).slice(0, 6);
      label = 'Ближайшие окна завтра';
    }
    $('.hero__card-label').textContent = label;
    box.innerHTML = free.length
      ? free.map(s => `<button data-mins="${s.mins}" aria-label="Записаться на ${toHM(s.mins)}">${toHM(s.mins)}</button>`).join('')
      : '<p>Свободных окон нет — выберите другую дату</p>';
    box.onclick = e => {
      const b = e.target.closest('[data-mins]');
      if (b) Booking.open({ date: day, time: +b.dataset.mins });
    };
  };
  render();
  setInterval(render, 60000);
}

/* ---------- Запуск ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-book]');
  if (b) { e.preventDefault(); Booking.open(); }
});

applyConfig();
updateStatus();
setInterval(updateStatus, 60000);
initHeader();
initPrices();
initMasters();
initGallery();
initReveal();
initHeroSlots();
