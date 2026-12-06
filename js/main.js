/* =========================================================
   Ritmos Afro-Brasileiros: interatividade em JavaScript puro
   ========================================================= */
(function () {
  'use strict';

  var doc = document.documentElement;
  doc.classList.add('js');
  var reduzMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Tema claro/escuro (salvo no localStorage) ---------- */
  var botaoTema = document.querySelector('.tema');
  function salvarTema(valor) {
    try { localStorage.setItem('tema', valor); } catch (e) { /* armazenamento indisponível */ }
  }
  botaoTema.addEventListener('click', function () {
    var claro = doc.dataset.tema === 'claro';
    if (claro) { delete doc.dataset.tema; salvarTema('escuro'); }
    else { doc.dataset.tema = 'claro'; salvarTema('claro'); }
    botaoTema.setAttribute('aria-pressed', String(!claro));
  });
  botaoTema.setAttribute('aria-pressed', String(doc.dataset.tema === 'claro'));

  /* ---------- Menu hambúrguer ---------- */
  var hamburguer = document.querySelector('.nav__hamburguer');
  var menu = document.getElementById('menu');
  function fecharMenu() {
    menu.classList.remove('aberto');
    hamburguer.setAttribute('aria-expanded', 'false');
    hamburguer.setAttribute('aria-label', 'Abrir menu');
  }
  hamburguer.addEventListener('click', function () {
    var aberto = menu.classList.toggle('aberto');
    hamburguer.setAttribute('aria-expanded', String(aberto));
    hamburguer.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
  });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) fecharMenu(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fecharMenu(); });

  /* ---------- Seção ativa no menu (IntersectionObserver) ---------- */
  var links = Array.prototype.slice.call(menu.querySelectorAll('a'));
  var porId = {};
  links.forEach(function (a) { porId[a.getAttribute('href').slice(1)] = a; });
  // O quiz fica entre Conclusão e Referências; destaca "Conclusão" enquanto ele estiver na tela.
  var alias = { quiz: 'conclusao' };

  function marcar(id) {
    var alvo = porId[alias[id] || id];
    if (!alvo) return;
    links.forEach(function (a) { a.classList.remove('ativo'); a.removeAttribute('aria-current'); });
    alvo.classList.add('ativo');
    alvo.setAttribute('aria-current', 'true');
  }

  if ('IntersectionObserver' in window) {
    var obsSecoes = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) { if (en.isIntersecting) marcar(en.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach(function (s) { obsSecoes.observe(s); });

    /* ---------- Animações de entrada ---------- */
    var revelar = document.querySelectorAll('.revelar');
    if (reduzMovimento) {
      revelar.forEach(function (el) { el.classList.add('visivel'); });
    } else {
      var obsRevelar = new IntersectionObserver(function (entradas, obs) {
        entradas.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('visivel'); obs.unobserve(en.target); }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      revelar.forEach(function (el) { obsRevelar.observe(el); });
    }
  } else {
    document.querySelectorAll('.revelar').forEach(function (el) { el.classList.add('visivel'); });
  }

  /* ---------- Abas da comparação (celular) ---------- */
  var abas = Array.prototype.slice.call(document.querySelectorAll('.abas [role="tab"]'));
  function ativarAba(aba, focar) {
    abas.forEach(function (b) {
      var sel = b === aba;
      b.setAttribute('aria-selected', String(sel));
      b.tabIndex = sel ? 0 : -1;
      document.getElementById(b.getAttribute('aria-controls')).classList.toggle('ativo', sel);
    });
    if (focar) aba.focus();
  }
  abas.forEach(function (aba, i) {
    aba.addEventListener('click', function () { ativarAba(aba); });
    aba.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') ativarAba(abas[(i + 1) % abas.length], true);
      if (e.key === 'ArrowLeft') ativarAba(abas[(i - 1 + abas.length) % abas.length], true);
    });
  });

  /* ---------- Lightbox ---------- */
  var lb = document.getElementById('lightbox');
  var lbImg = lb.querySelector('img');
  var lbLegenda = lb.querySelector('.lightbox__legenda');
  var lbCredito = lb.querySelector('.lightbox__credito');
  var lbFechar = lb.querySelector('.lightbox__fechar');
  var ultimoFoco = null;

  function versaoGrande(src) {
    // Fotos do Pexels: pede uma versão maior para a ampliação.
    return src.replace(/([?&])w=\d+/, '$1w=1600');
  }
  function abrir(img) {
    ultimoFoco = document.activeElement;
    lbImg.src = versaoGrande(img.currentSrc || img.src);
    lbImg.alt = img.alt;
    lbLegenda.textContent = img.dataset.legenda || img.alt;
    lbCredito.textContent = img.dataset.credito ? 'Crédito: ' + img.dataset.credito : '';
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    lbFechar.focus();
  }
  function fechar() {
    if (lb.hidden) return;
    lb.hidden = true;
    lbImg.removeAttribute('src');
    document.body.style.overflow = '';
    if (ultimoFoco) ultimoFoco.focus();
  }
  document.querySelectorAll('img.zoom').forEach(function (img) {
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', 'Ampliar foto: ' + img.alt);
    img.addEventListener('click', function () { abrir(img); });
    img.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abrir(img); }
    });
  });
  lbFechar.addEventListener('click', fechar);
  lb.addEventListener('click', function (e) { if (e.target === lb) fechar(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') fechar();
    if (e.key === 'Tab') { e.preventDefault(); lbFechar.focus(); }
  });

  /* ---------- Vídeos do YouTube: só carregam quando a pessoa toca ---------- */
  var ytAtivo = null;
  function pararAtivo() {
    if (!ytAtivo) return;
    // Volta o vídeo anterior para a capa, assim só um som toca por vez.
    ytAtivo.el.innerHTML = '';
    ytAtivo.el.appendChild(ytAtivo.botao);
    ytAtivo = null;
  }
  document.querySelectorAll('.yt').forEach(function (el) {
    var botao = el.querySelector('.yt__play');
    botao.addEventListener('click', function () {
      pararAtivo();
      var iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(el.dataset.id) +
        '?autoplay=1&rel=0&playsinline=1';
      iframe.title = el.dataset.titulo || 'Vídeo do YouTube';
      iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      iframe.setAttribute('allowfullscreen', '');
      el.innerHTML = '';
      el.appendChild(iframe);
      ytAtivo = { el: el, botao: botao };
    });
  });

  /* ---------- Quiz ---------- */
  var perguntas = [
    { p: 'Em que ano a roda de capoeira foi reconhecida pela UNESCO como Patrimônio Cultural Imaterial da Humanidade?',
      o: ['1890', '1930', '2014'], c: 2 },
    { p: 'Qual mestre criou a Capoeira Regional?',
      o: ['Mestre Bimba', 'Mestre Pastinha', 'Mestre Popó'], c: 0 },
    { p: 'O Ijexá tem raízes em qual povo?',
      o: ['Iorubá, de Ijesha (atual Nigéria)', 'Tupi-guarani', 'Português'], c: 0 },
    { p: 'Como se chamam os bastões de madeira usados no Maculelê?',
      o: ['Caxixis', 'Grimas', 'Agogôs'], c: 1 },
    { p: 'Qual instrumento é feito de cabaça envolvida por uma rede de contas ou sementes?',
      o: ['Berimbau', 'Atabaque', 'Agbê (xequerê)'], c: 2 }
  ];
  var form = document.getElementById('form-quiz');
  var area = document.getElementById('quiz-perguntas');
  var resultado = document.getElementById('quiz-resultado');

  perguntas.forEach(function (q, i) {
    var fs = document.createElement('fieldset');
    var lg = document.createElement('legend');
    lg.textContent = (i + 1) + '. ' + q.p;
    fs.appendChild(lg);
    q.o.forEach(function (op, j) {
      var lb2 = document.createElement('label');
      var inp = document.createElement('input');
      inp.type = 'radio'; inp.name = 'q' + i; inp.value = String(j);
      lb2.appendChild(inp);
      lb2.appendChild(document.createTextNode(op));
      fs.appendChild(lb2);
    });
    area.appendChild(fs);
  });

  function limparMarcas() {
    form.querySelectorAll('label').forEach(function (l) { l.classList.remove('certo', 'errado'); });
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    limparMarcas();
    var pontos = 0, respondidas = 0;
    perguntas.forEach(function (q, i) {
      var marcada = form.querySelector('input[name="q' + i + '"]:checked');
      var opcoes = form.querySelectorAll('input[name="q' + i + '"]');
      opcoes[q.c].parentElement.classList.add('certo');
      if (marcada) {
        respondidas++;
        if (Number(marcada.value) === q.c) pontos++;
        else marcada.parentElement.classList.add('errado');
      }
    });
    var msg = 'Você acertou ' + pontos + ' de ' + perguntas.length + '. ';
    if (respondidas < perguntas.length) msg += '(' + (perguntas.length - respondidas) + ' sem resposta) ';
    msg += pontos === perguntas.length ? 'Axé! Parabéns! 🎉' : pontos >= 3 ? 'Muito bem!' : 'Releia as seções e tente de novo.';
    resultado.textContent = msg;
  });
  form.addEventListener('reset', function () {
    limparMarcas();
    resultado.textContent = '';
  });
})();
