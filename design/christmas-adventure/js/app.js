/* ==========================================================
   Состояние урока: звёзды, прогресс, навигация, финал
   ========================================================== */

(function () {
  'use strict';

  const E = window.LessonEngine;
  const STORE_KEY = 'christmas-adventure-v1';
  const STAGES = [1, 2, 3, 4, 5, 6, 7];

  /* ---- какие задания дают звезду ---- */
  const starTasks = {};
  STAGES.forEach(function (s) {
    starTasks[s] = (LESSON[s] || []).filter(t => t.star !== false).map(t => t.id);
  });

  const done = new Set();
  const stars = new Set();

  /* ---- восстановление ---- */
  function load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return;
      JSON.parse(raw).forEach(id => done.add(id));
    } catch (e) { /* пусто — начинаем с нуля */ }
  }

  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(Array.from(done))); } catch (e) {}
  }

  /* ---- элементы страницы ---- */
  const starSlots = document.querySelectorAll('[data-stars]');
  const progressFill = document.querySelector('[data-progress]');
  const progressBar = document.getElementById('progress');
  const pop = document.getElementById('star-pop');

  function paint() {
    let count = 0;
    STAGES.forEach(function (s) {
      const ids = starTasks[s];
      const all = ids.length > 0 && ids.every(id => done.has(id));
      if (all) { stars.add(s); count++; } else { stars.delete(s); }
      const nav = document.querySelector('[data-nav="' + s + '"]');
      if (nav) nav.classList.toggle('is-done', all);
    });

    starSlots.forEach(el => { el.textContent = String(count); });
    if (progressFill) progressFill.style.width = (count / STAGES.length * 100) + '%';
    if (progressBar) progressBar.setAttribute('aria-valuenow', String(count));
    paintFinale(count);
  }

  let popTimer = null;
  function celebrate(label) {
    if (!pop) return;
    pop.querySelector('span').textContent = label || 'Звезда найдена';
    pop.classList.add('is-on');
    clearTimeout(popTimer);
    popTimer = setTimeout(() => pop.classList.remove('is-on'), 2600);
  }

  /* ---- финал ---- */
  const finaleText = document.querySelector('[data-finale-text]');
  const finaleWords = document.getElementById('finale-words');
  const REVIEW = [
    ['suitcase', 'чемодан'], ['passport', 'паспорт'], ['ticket', 'билет'],
    ['boarding pass', 'посадочный талон'], ['airport', 'аэропорт'], ['hotel', 'отель'],
    ['menu', 'меню'], ['hot chocolate', 'горячий шоколад']
  ];

  if (finaleWords) {
    finaleWords.innerHTML = REVIEW.map(w => '<li>' + w[0] + ' <span>· ' + w[1] + '</span></li>').join('');
  }

  function paintFinale(count) {
    if (!finaleText) return;
    const finale = document.getElementById('finale');
    const title = document.querySelector('[data-finale-title]');
    const lights = document.getElementById('finale-stars');

    if (lights && lights.children.length === 0) {
      for (let i = 1; i <= 7; i++) {
        const s = document.createElement('span');
        s.className = 'finale__light';
        s.dataset.light = String(i);
        s.innerHTML = '<svg aria-hidden="true"><use href="#i-star"/></svg>';
        lights.appendChild(s);
      }
    }
    if (lights) {
      Array.from(lights.children).forEach(function (el, i) {
        el.classList.toggle('is-on', i < count);
      });
    }

    if (finale) finale.classList.toggle('is-lit', count === 7);
    if (title) {
      title.textContent = count === 7 ? 'Ёлка зажглась'
        : count >= 4 ? 'Ёлка почти зажглась'
        : 'Ёлка ждёт тебя';
    }

    if (count === 7) {
      finaleText.innerHTML = 'Все <b>7</b> звёзд на месте. Ёлка горит целиком. Путь от чемодана до рассказа о путешествии пройден — и всё это на английском.';
    } else if (count >= 4) {
      finaleText.innerHTML = 'Собрано <b>' + count + '</b> из 7 звёзд. Хороший результат — и видно, где ещё есть запас. Слова ниже стоит повторить перед следующим уроком.';
    } else {
      finaleText.innerHTML = 'Пока <b>' + count + '</b> из 7 звёзд. Это нормально: этапы можно проходить в любом порядке и возвращаться. Начни с того, что было интереснее всего.';
    }
  }

  /* ---- реакция на выполненное задание ---- */
  window.addEventListener('task-done', function (e) {
    const id = e.detail && e.detail.id;
    if (!id) return;
    const wasNew = !done.has(id);
    done.add(id);

    let stageOf = null;
    STAGES.forEach(function (s) {
      if (starTasks[s].indexOf(id) !== -1) stageOf = s;
    });

    const before = stars.size;
    paint();
    const after = stars.size;

    if (wasNew && stageOf && after > before) {
      celebrate('Этап ' + stageOf + ' — звезда');
    } else if (wasNew) {
      celebrate('Ещё одно задание готово');
    }
    save();
  });

  /* ---- навигация: активный этап ---- */
  const sections = STAGES.map(s => document.getElementById('stage-' + s)).filter(Boolean);
  const finaleSection = document.getElementById('finale');
  const allSections = sections.concat(finaleSection ? [finaleSection] : []);

  if ('IntersectionObserver' in window && allSections.length) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        document.querySelectorAll('.route__link').forEach(function (a) {
          const match = a.getAttribute('href') === '#' + id;
          a.classList.toggle('is-active', match);
          if (match) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });
    allSections.forEach(s => io.observe(s));
  }

  /* ---- сброс ---- */
  document.querySelectorAll('[data-reset]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      done.clear();
      stars.clear();
      save();
      paint();
      document.querySelectorAll('.task').forEach(function (t) {
        t.classList.remove('is-done');
        t.dataset.done = '';
      });
      celebrate('Начинаем заново');
      location.hash = '#stage-1';
      location.reload();
    });
  });

  /* ---- старт ---- */
  load();
  STAGES.forEach(function (s) {
    E.renderLesson('t' + s, LESSON[s]);
  });

  // задания, отмеченные как выполненные в прошлый раз, гасим без звезды
  paint();

  if (done.size > 0) {
    // визуально вернуть состояние уже пройденных заданий
    done.forEach(function (id) {
      const art = document.querySelector('[data-task="' + id + '"]');
      if (art && art.dataset.done !== '1') {
        art.dataset.done = '1';
        art.classList.add('is-done');
      }
    });
  }
})();
