/* ==========================================================
   Движок заданий. Один рендерер на каждый вид задания.
   ========================================================== */

(function () {
  'use strict';

  const SIG = (id, cls) => `<svg class="${cls || ''}" aria-hidden="true"><use href="#${id}"/></svg>`;

  /* ---------- общие помощники ---------- */

  function makeTask(t, idx) {
    const art = document.createElement('article');
    art.className = 'task';
    art.dataset.task = t.id;
    art.innerHTML =
      '<div class="task__head">' +
        '<div class="task__index">' + idx + '</div>' +
        '<div class="task__headText">' +
          '<h3 class="task__title">' + t.title + '</h3>' +
          (t.instr ? '<p class="task__instr">' + t.instr + '</p>' : '') +
        '</div>' +
        '<div class="task__state">' + SIG('i-check') + '<span>' + (t.doneText || 'готово') + '</span></div>' +
      '</div>' +
      '<div class="task__body"></div>';
    return art;
  }

  function finish(art, t) {
    if (art.dataset.done === '1') return;
    art.dataset.done = '1';
    art.classList.add('is-done');
    if (t.star !== false) {
      window.dispatchEvent(new CustomEvent('task-done', { detail: { id: t.id } }));
    }
  }

  function fb(body) {
    let f = body.querySelector(':scope > .feedback');
    if (!f) {
      f = document.createElement('div');
      f.className = 'feedback';
      body.appendChild(f);
    }
    return f;
  }

  function say(body, kind, msg) {
    const f = fb(body);
    const cls = kind === 'ok' ? 'feedback--ok' : kind === 'note' ? 'feedback--note' : 'feedback--no';
    const icon = kind === 'ok' ? 'i-check' : kind === 'note' ? 'i-bulb' : 'i-x';
    f.className = 'feedback is-on ' + cls;
    f.innerHTML = SIG(icon) + '<span>' + msg + '</span>';
  }

  function quiet(body) {
    const f = fb(body);
    f.className = 'feedback';
    f.innerHTML = '';
  }

  /* одно перемешивание на страницу, без повторов подряд */
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function joinChips(list) {
    return list.reduce((acc, w) => {
      if (/^[.,!?;:]$/.test(w)) return acc + w;
      return acc ? acc + ' ' + w : w;
    }, '');
  }

  function norm(s) {
    return s.replace(/\s+/g, ' ').trim();
  }

  const RENDERERS = {};

  /* ---------- 1. разминка, карточки с подсказкой ---------- */
  RENDERERS.warmup = function (t, body, art) {
    const grid = document.createElement('div');
    grid.className = 'warmup__grid';
    let open = 0;

    t.cards.forEach(function (c) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'wcard';
      b.innerHTML =
        '<span class="wcard__q">' + c.q + '</span>' +
        '<ul class="wcard__answers">' + c.a.map(a => '<li>' + a + '</li>').join('') + '</ul>' +
        '<span class="wcard__tap">нажми — покажу, как ответить</span>';
      b.addEventListener('click', function () {
        if (b.classList.contains('is-open')) return;
        b.classList.add('is-open');
        open++;
        b.setAttribute('aria-expanded', 'true');
        if (open === t.cards.length) finish(art, t);
      });
      grid.appendChild(b);
    });

    body.appendChild(grid);
  };

  /* ---------- 2. чемодан ---------- */
  RENDERERS.pack = function (t, body, art) {
    const total = t.items.filter(i => i.ok).length;

    const wrap = document.createElement('div');
    wrap.className = 'pack';

    const items = document.createElement('div');
    items.className = 'pack__items';

    const bag = document.createElement('div');
    bag.className = 'suitcase';
    bag.innerHTML =
      '<span class="suitcase__label">Bon voyage</span>' +
      '<ul class="suitcase__list"></ul>' +
      '<span class="suitcase__empty">Пока пусто. Начни с самого нужного.</span>' +
      '<span class="suitcase__count">0 / ' + total + '</span>';

    const list = bag.querySelector('.suitcase__list');
    const empty = bag.querySelector('.suitcase__empty');
    const count = bag.querySelector('.suitcase__count');
    let taken = 0;

    t.items.forEach(function (it) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'item';
      b.innerHTML =
        SIG(it.icon) +
        '<span class="item__en">' + it.en + '</span>' +
        '<span class="item__ru"></span>' +
        SIG('i-check', 'item__flag');
      b.addEventListener('click', function () {
        if (b.classList.contains('is-taken')) return;

        if (it.ok) {
          b.classList.add('is-taken');
          taken++;
          if (empty) empty.style.display = 'none';
          const li = document.createElement('li');
          li.innerHTML = it.en + (it.ru ? '<em style="font-style:normal;opacity:.62;font-weight:500"> · ' + it.ru + '</em>' : '');
          list.appendChild(li);
          count.textContent = taken + ' / ' + total;
          quiet(body);
          if (taken === total) {
            say(body, 'ok', 'Чемодан собран. Паспорт, билет и посадочный талон — всё на месте.');
            finish(art, t);
          }
        } else {
          b.classList.add('is-nope');
          b.querySelector('.item__ru').textContent = it.ru;
          setTimeout(() => b.classList.remove('is-nope'), 420);
          say(body, 'no', '<b>' + it.en + '</b> — ' + it.ru + '. ' + (it.why || 'Не для поездки.'));
        }
      });
      items.appendChild(b);
    });

    wrap.appendChild(items);
    wrap.appendChild(bag);
    body.appendChild(wrap);
  };

  /* ---------- 3. найди предмет ---------- */
  RENDERERS.desk = function (t, body, art) {
    let step = 0;
    const grid = document.createElement('div');
    grid.className = 'deskgrid';
    const label = document.createElement('p');
    label.className = 'hand';
    label.style.margin = '0 0 12px';
    label.textContent = t.find[0].prompt;

    t.items.forEach(function (it) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'item';
      b.innerHTML = SIG(it.icon) + '<span class="item__en">' + it.en + '</span><span class="item__ru">' + it.ru + '</span>';
      b.addEventListener('click', function () {
        const want = t.find[step];
        if (!want) return;
        if (it.en === want.target) {
          b.classList.add('is-passed');
          step++;
          if (step < t.find.length) {
            label.textContent = t.find[step].prompt;
            say(body, 'ok', 'Есть. ' + want.target + ' найден.');
          } else {
            label.textContent = 'Оба предмета в руках. Можно идти на посадку.';
            say(body, 'ok', 'Паспорт и посадочный талон — на месте.');
            finish(art, t);
          }
        } else {
          b.classList.add('is-nope');
          setTimeout(() => b.classList.remove('is-nope'), 420);
          say(body, 'no', 'Это <b>' + it.en + '</b> — ' + it.ru + '. Мне нужен <b>' + want.target + '</b>.');
        }
      });
      grid.appendChild(b);
    });

    body.appendChild(label);
    body.appendChild(grid);
  };

  /* ---------- 4. карточки с переворотом ---------- */
  RENDERERS.flip = function (t, body, art) {
    const grid = document.createElement('div');
    grid.className = 'flipgrid';
    let flipped = 0;

    t.cards.forEach(function (c) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'flip';
      b.setAttribute('aria-label', c.en + ' — перевернуть карточку');
      b.innerHTML =
        '<span class="flip__inner">' +
          '<span class="flip__face flip__face--front">' +
            '<span class="flip__en">' + c.en + '</span>' +
            '<span class="flip__hint">переверни</span>' +
          '</span>' +
          '<span class="flip__face flip__face--back">' +
            '<span class="flip__ru">' + c.ru + '</span>' +
            '<span class="flip__say">' + c.say + '</span>' +
          '</span>' +
        '</span>';
      b.addEventListener('click', function () {
        if (b.classList.contains('is-flipped')) return;
        b.classList.add('is-flipped');
        flipped++;
        if (flipped === t.cards.length) {
          say(body, 'ok', 'Шесть слов — шесть карточек. Скажи их ещё раз подряд, без перевода.');
          finish(art, t);
        }
      });
      grid.appendChild(b);
    });

    body.appendChild(grid);
  };

  /* ---------- 5. статичная панель слов ---------- */
  RENDERERS.words = function (t, body) {
    const grid = document.createElement('div');
    grid.className = 'wordbank';
    t.words.forEach(function (w) {
      const d = document.createElement('div');
      d.className = 'wordbank__item' + (w.isNew ? ' wordbank__item--new' : '');
      d.innerHTML =
        (w.isNew ? '<span class="newflag">новое</span>' : '') +
        '<div class="wordbank__en">' + w.en + ' <span class="say">' + (w.say || '') + '</span></div>' +
        '<div class="wordbank__ru">' + w.ru + '</div>';
      grid.appendChild(d);
    });
    body.appendChild(grid);
  };

  /* ---------- 6. открытки-подсказки ---------- */
  RENDERERS.postcards = function (t, body) {
    const grid = document.createElement('div');
    grid.className = 'postcards';
    t.cards.forEach(function (c) {
      const d = document.createElement('div');
      d.className = 'postcard';
      d.innerHTML = '<h4>' + c.title + '</h4>' +
        c.lines.map(l => '<p class="en" style="font-weight:600">' + l + '</p>').join('');
      grid.appendChild(d);
    });
    body.appendChild(grid);
  };

  /* ---------- 7. задание «сказала вслух» ---------- */
  RENDERERS.speak = function (t, body, art) {
    if (t.cards && t.cards.length) {
      const grid = document.createElement('div');
      grid.className = 'pronounce';
      t.cards.forEach(function (c) {
        const d = document.createElement('div');
        d.className = 'pronounce__card';
        d.innerHTML =
          '<div class="pronounce__word">' + c.w + '</div>' +
          (c.ipa ? '<div class="pronounce__ipa">' + c.ipa + '</div>' : '') +
          (c.ru ? '<div class="pronounce__ru">' + c.ru + '</div>' : '') +
          (c.tip ? '<div class="pronounce__tip">' + c.tip + '</div>' : '');
        grid.appendChild(d);
      });
      body.appendChild(grid);
    }

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn--sage btn--sm';
    btn.style.marginTop = '18px';
    btn.innerHTML = SIG('i-check') + (t.action || 'Отметить как выполнено');
    btn.addEventListener('click', function () {
      btn.disabled = true;
      btn.innerHTML = SIG('i-check') + 'Готово';
      say(body, 'ok', 'Отлично. Идём дальше.');
      finish(art, t);
    });
    body.appendChild(btn);
  };

  /* ---------- 8. вставь пропущенное слово ---------- */
  RENDERERS.choose = function (t, body, art) {
    const wrap = document.createElement('div');
    wrap.className = 'choose';
    let solved = 0;

    t.questions.forEach(function (q) {
      const row = document.createElement('div');
      row.className = 'choose__row';

      const parts = q.text.split('___');
      const p = document.createElement('p');
      p.className = 'choose__text';
      p.innerHTML = parts[0] + '<span class="blank">___</span>' + (parts[1] || '');
      row.appendChild(p);

      const opts = document.createElement('div');
      opts.className = 'options options--chips';

      t.options.forEach(function (o, oi) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'option';
        b.innerHTML = '<span class="option__text">' + o + '</span>';
        b.addEventListener('click', function () {
          if (row.dataset.solved === '1') return;
          if (oi === q.answer) {
            row.dataset.solved = '1';
            const blank = row.querySelector('.blank');
            blank.textContent = o;
            blank.classList.add('is-filled');
            opts.querySelectorAll('.option').forEach(x => { x.disabled = true; });
            b.classList.add('is-right');
            solved++;
            if (solved === t.questions.length) {
              say(body, 'ok', 'Все шесть верно. Это и есть to be в Present Simple.');
              finish(art, t);
            }
          } else {
            b.classList.add('is-wrong');
            setTimeout(() => b.classList.remove('is-wrong'), 800);
            say(body, 'no', 'Пока нет. Найди подлежащее: кто или что в начале предложения.');
          }
        });
        opts.appendChild(b);
      });

      row.appendChild(opts);
      wrap.appendChild(row);
    });

    body.appendChild(wrap);
  };

  /* ---------- 9. вопросы с вариантами ---------- */
  RENDERERS.quiz = function (t, body, art) {
    if (t.board) {
      const fig = document.createElement('figure');
      fig.className = 'boardwrap';
      const table =
        '<div class="board"><table aria-label="' + (t.board.caption || 'Departures') + '"><thead><tr>' +
        t.board.head.map(h => '<th>' + h + '</th>').join('') +
        '</tr></thead><tbody>' +
        t.board.rows.map(r => '<tr>' + r.map((c, ci) =>
          '<td class="' + (ci === 1 ? 'city' : ci === 2 ? 'gate' : ci === 3 ? 'time' : '') + '">' + c + '</td>'
        ).join('') + '</tr>').join('') +
        '</tbody></table></div>' +
        '<figcaption class="hand" style="margin-top:8px">' + (t.board.caption || '') + '</figcaption>';
      fig.innerHTML = table;
      body.appendChild(fig);
    }

    let solved = 0;
    const list = document.createElement('div');
    list.className = 'qlist';

    t.questions.forEach(function (q, qi) {
      const block = document.createElement('div');
      block.className = 'qblock';
      block.innerHTML =
        '<p class="qblock__q"><span class="qblock__n">' + (qi + 1) + '</span>' +
        '<span>' + q.q + '</span></p>';

      const opts = document.createElement('div');
      opts.className = 'options options--chips';

      q.options.forEach(function (o, oi) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'option' + (t.variant === 'tf' ? ' option--wide' : '');
        b.innerHTML = '<span class="option__text">' + o + '</span>';
        b.addEventListener('click', function () {
          if (block.dataset.solved === '1') return;
          if (oi === q.answer) {
            block.dataset.solved = '1';
            opts.querySelectorAll('.option').forEach(x => { x.disabled = true; });
            b.classList.add('is-right');
            const note = document.createElement('p');
            note.className = 'qblock__note';
            note.innerHTML = SIG('i-check') + '<span>' + (q.why || 'Верно.') + '</span>';
            block.appendChild(note);
            solved++;
            if (solved === t.questions.length) {
              say(body, 'ok', 'Всё верно — ' + t.questions.length + ' из ' + t.questions.length + '.');
              finish(art, t);
            }
          } else {
            b.classList.add('is-wrong');
            setTimeout(() => b.classList.remove('is-wrong'), 800);
            say(body, 'no', 'Не то. Прочитай ещё раз и выбери другой вариант.');
          }
        });
        opts.appendChild(b);
      });

      block.appendChild(opts);
      list.appendChild(block);
    });

    body.appendChild(list);
  };

  /* ---------- 10. сопоставление пар ---------- */
  RENDERERS.match = function (t, body, art) {
    const wrap = document.createElement('div');
    wrap.className = 'match';

    const left = document.createElement('div');
    left.className = 'match__col match__col--left';
    left.innerHTML = '<span class="match__colTitle">' + (t.leftTitle || 'A') + '</span>';

    const right = document.createElement('div');
    right.className = 'match__col match__col--right';
    right.innerHTML = '<span class="match__colTitle">' + (t.rightTitle || 'B') + '</span>';

    let selected = null;
    let solved = 0;

    t.pairs.forEach(function (pair, i) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.dataset.key = String(i);
      b.textContent = pair.l;
      b.addEventListener('click', function () {
        if (b.classList.contains('is-matched')) return;
        left.querySelectorAll('.chip').forEach(x => x.classList.remove('is-sel'));
        b.classList.add('is-sel');
        selected = b;
        say(body, 'note', 'Теперь выбери национальность справа.');
      });
      left.appendChild(b);
    });

    shuffle(t.pairs.map((p, i) => ({ r: p.r, i: i }))).forEach(function (item) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.dataset.key = String(item.i);
      b.textContent = item.r;
      b.addEventListener('click', function () {
        if (b.classList.contains('is-matched')) return;
        if (!selected) {
          say(body, 'no', 'Сначала нажми на страну слева.');
          return;
        }
        if (selected.dataset.key === b.dataset.key) {
          selected.classList.add('is-matched');
          selected.classList.remove('is-sel');
          b.classList.add('is-matched');
          selected = null;
          solved++;
          quiet(body);
          if (solved === t.pairs.length) {
            say(body, 'ok', 'Шесть пар — всё совпало. Chinese и British больше не потеряются.');
            finish(art, t);
          }
        } else {
          b.classList.add('is-bad');
          setTimeout(() => b.classList.remove('is-bad'), 420);
          say(body, 'no', 'Не эта пара. <b>' + selected.textContent + '</b> — какая национальность?');
        }
      });
      right.appendChild(b);
    });

    wrap.appendChild(left);
    wrap.appendChild(right);
    body.appendChild(wrap);
  };

  /* ---------- 11. собери предложение ---------- */
  RENDERERS.order = function (t, body, art) {
    let solved = 0;
    const list = document.createElement('div');
    list.className = 'buildlist';

    t.sentences.forEach(function (s) {
      const PUNCT = /^[.,!?;:]$/;
      const punct = PUNCT.test(s.chips[s.chips.length - 1]) ? s.chips[s.chips.length - 1] : '';
      const words = s.chips.filter(w => !PUNCT.test(w));
      const target = words.join(' ');

      const block = document.createElement('div');
      block.className = 'build';

      const slots = document.createElement('div');
      slots.className = 'build__slots';

      const punctEl = document.createElement('span');
      punctEl.className = 'build__punct';
      punctEl.textContent = punct;

      const ghost = document.createElement('span');
      ghost.className = 'build__ghost';
      ghost.textContent = 'собери здесь';

      slots.appendChild(ghost);
      slots.appendChild(punctEl);

      const pool = document.createElement('div');
      pool.className = 'build__pool';

      const reset = document.createElement('button');
      reset.type = 'button';
      reset.className = 'minilink';
      reset.textContent = 'сбросить';

      function wordsInSlots() {
        return Array.from(slots.querySelectorAll('.word')).map(w => w.dataset.w);
      }

      function check() {
        const mine = wordsInSlots();
        if (mine.length !== words.length) return;
        if (norm(mine.join(' ')) === norm(target)) {
          block.dataset.solved = '1';
          slots.classList.add('is-ok');
          slots.classList.remove('is-bad');
          solved++;
          if (solved === t.sentences.length) {
            say(body, 'ok', 'Собрано. Прочитай вслух то, что получилось.');
            finish(art, t);
          }
        } else {
          slots.classList.add('is-bad');
          setTimeout(() => slots.classList.remove('is-bad'), 500);
          say(body, 'no', 'Порядок другой. Вспомни: кто → форма to be → остальное.');
        }
      }

      function makeWord(w) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'word';
        b.dataset.w = w;
        b.textContent = w;
        b.addEventListener('click', function () {
          if (block.dataset.solved === '1') return;
          if (b.parentNode === slots) {
            /* слово уже в предложении — вернуть в запас */
            slots.removeChild(b);
            b.classList.remove('is-used');
            pool.appendChild(b);
            slots.classList.remove('is-ok', 'is-bad');
            if (!slots.querySelector('.word')) slots.insertBefore(ghost, punctEl);
          } else {
            if (ghost.parentNode === slots) slots.removeChild(ghost);
            slots.insertBefore(b, punctEl);
            b.classList.add('is-used');
            check();
          }
        });
        return b;
      }

      shuffle(words).forEach(function (w) {
        pool.appendChild(makeWord(w));
      });

      reset.addEventListener('click', function () {
        if (block.dataset.solved === '1') return;
        slots.querySelectorAll('.word').forEach(function (w) {
          w.classList.remove('is-used');
          pool.appendChild(w);
        });
        if (!slots.querySelector('.word') && ghost.parentNode !== slots) slots.insertBefore(ghost, punctEl);
        slots.classList.remove('is-bad');
        quiet(body);
      });

      block.appendChild(slots);
      block.appendChild(pool);

      const foot = document.createElement('div');
      foot.className = 'build__foot';
      if (s.hint) {
        const h = document.createElement('span');
        h.className = 'hand';
        h.textContent = s.hint;
        foot.appendChild(h);
      }
      foot.appendChild(reset);
      block.appendChild(foot);

      list.appendChild(block);
    });

    body.appendChild(list);
  };

  /* ---------- 12. найди и исправь ошибку ---------- */
  RENDERERS.fix = function (t, body, art) {
    let solved = 0;
    const list = document.createElement('div');
    list.className = 'buildlist';

    t.items.forEach(function (it) {
      const block = document.createElement('div');
      block.className = 'fixblock';

      const line = document.createElement('div');
      line.className = 'fixline';

      it.words.forEach(function (w, wi) {
        if (/^[.,!?;:]$/.test(w)) {
          const p = document.createElement('span');
          p.className = 'punct';
          p.textContent = w;
          line.appendChild(p);
          return;
        }
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'word';
        b.textContent = w;
        b.dataset.wi = String(wi);
        b.addEventListener('click', function () {
          if (block.dataset.stage !== undefined) return;
          if (wi === it.wrong) {
            b.classList.add('is-wrongpick');
            block.dataset.stage = 'fixme';
            showFix();
          } else {
            say(body, 'no', 'Это слово на месте. Ищи форму <b>to be</b> — am, is или are.');
          }
        });
        line.appendChild(b);
      });

      const opts = document.createElement('div');
      opts.className = 'fixopts';
      opts.hidden = true;

      function showFix() {
        opts.hidden = false;
        it.options.forEach(function (o, oi) {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'option option--wide';
          b.innerHTML = '<span class="option__text">' + o + '</span>';
          b.addEventListener('click', function () {
            if (block.dataset.solved === '1') return;
            if (oi === it.answer) {
              block.dataset.solved = '1';
              const old = line.querySelector('.is-wrongpick');
              old.classList.remove('is-wrongpick');
              old.classList.add('is-solved');
              const fixed = document.createElement('button');
              fixed.type = 'button';
              fixed.className = 'word is-fixed';
              fixed.textContent = o;
              fixed.disabled = true;
              old.parentNode.insertBefore(fixed, old.nextSibling);
              opts.hidden = true;
              solved++;
              say(body, 'ok', 'Исправлено.');
              if (solved === t.items.length) {
                say(body, 'ok', 'Четыре из четырёх. Теперь скажи каждое предложение правильно.');
                finish(art, t);
              }
            } else {
              b.classList.add('is-wrong');
              setTimeout(() => b.classList.remove('is-wrong'), 700);
              say(body, 'no', 'Нет. Смотри, кто впереди: she / he / it или they / we / you.');
            }
          });
          opts.appendChild(b);
        });
      }

      block.appendChild(line);
      block.appendChild(opts);
      list.appendChild(block);
    });

    body.appendChild(list);
  };

  /* ---------- 13. впиши слово ---------- */
  RENDERERS.type = function (t, body, art) {
    let solved = 0;
    const list = document.createElement('div');
    list.className = 'buildlist';

    t.questions.forEach(function (q) {
      const row = document.createElement('div');
      row.className = 'typerow';

      const p = document.createElement('p');
      p.className = 'typerow__text';
      p.innerHTML = q.text + ' <span class="typerow__dots">…</span>';

      const form = document.createElement('form');
      form.className = 'typein';
      form.innerHTML =
        '<input class="typein__input" type="text" autocomplete="off" spellcheck="false" aria-label="Ответ">' +
        '<button class="btn btn--sm" type="submit">Проверить</button>';

      const input = form.querySelector('input');

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (row.dataset.solved === '1') return;
        const val = input.value.replace(/[.]$/, '').trim().toLowerCase();
        const want = q.answer.toLowerCase();
        if (val === want) {
          row.dataset.solved = '1';
          input.classList.add('is-ok');
          input.value = q.answer;
          input.disabled = true;
          form.querySelector('button').disabled = true;
          solved++;
          say(body, 'ok', 'Верно — ' + q.answer + '.');
          if (solved === t.questions.length) {
            say(body, 'ok', 'Четыре из четырёх. Nationality готова.');
            finish(art, t);
          }
        } else {
          input.classList.add('is-bad');
          setTimeout(() => input.classList.remove('is-bad'), 700);
          say(body, 'no', 'Почти. Подсказка: <b>' + (q.hint || '') + '</b>');
          input.focus();
        }
      });

      row.appendChild(p);
      row.appendChild(form);
      list.appendChild(row);
    });

    body.appendChild(list);
  };

  /* ---------- 14. чек-лист ---------- */
  RENDERERS.checklist = function (t, body, art) {
    const list = document.createElement('div');
    list.className = 'checklist';
    let on = 0;

    t.items.forEach(function (it) {
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'checklist__row';
      row.innerHTML =
        '<span class="checklist__box">' + SIG('i-check') + '</span>' +
        '<span class="checklist__text"><b>' + it.t + '</b>' +
          '<span class="checklist__note">' + it.n + '</span>' +
        '</span>';
      row.addEventListener('click', function () {
        const now = !row.classList.contains('is-on');
        row.classList.toggle('is-on', now);
        row.setAttribute('aria-pressed', now ? 'true' : 'false');
        on += now ? 1 : -1;
        if (on === t.items.length) {
          say(body, 'ok', 'Все шесть пунктов на месте. Теперь говори — не читай.');
          finish(art, t);
        }
      });
      list.appendChild(row);
    });

    body.appendChild(list);
  };

  /* ---------- сборка этапа ---------- */
  function renderLesson(containerId, tasks) {
    const root = document.getElementById(containerId);
    if (!root || !tasks) return;
    tasks.forEach(function (t, i) {
      const art = makeTask(t, i + 1);
      root.appendChild(art);
      const body = art.querySelector('.task__body');
      const render = RENDERERS[t.kind];
      if (render) render(t, body, art);
    });
  }

  window.LessonEngine = {
    RENDERERS: RENDERERS,
    renderLesson: renderLesson,
    makeTask: makeTask,
    finish: finish,
    say: say,
    quiet: quiet,
    shuffle: shuffle,
    joinChips: joinChips,
    norm: norm,
    SIG: SIG
  };
})();
