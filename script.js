/* Italiano con Junaid — Form & Interazione */
document.addEventListener('DOMContentLoaded', function () {

  // --- Menu mobile ---
  var menuBtn = document.getElementById('menuBtn');
  var mainNav = document.getElementById('mainNav');
  if (menuBtn && mainNav) {
    menuBtn.addEventListener('click', function () {
      var open = mainNav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuBtn.setAttribute('aria-label', open ? 'Chiudi menu' : 'Apri menu');
    });
    mainNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mainNav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.setAttribute('aria-label', 'Apri menu');
      });
    });
  }

  // --- Reveal on scroll ---
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('visible'); });
  }

  // --- Form iscrizione ---
  var form = document.getElementById('enrollForm');
  var pacchettoSelect = document.getElementById('pacchetto');
  var formSummary = document.getElementById('formSummary');
  var formError = document.getElementById('formError');
  var submitBtn = document.getElementById('submitBtn');
  var successBox = document.getElementById('successBox');
  var successName = document.getElementById('successName');
  var successText = document.getElementById('successText');
  var newEnrollBtn = document.getElementById('newEnrollBtn');

  function updateSummary() {
    if (!pacchettoSelect || !formSummary) return;
    var val = pacchettoSelect.value || 'Standard — €540';
    var parts = val.split('—').map(function (s) { return s.trim(); });
    var name = parts[0] || 'Standard';
    var price = parts[1] || '€540';
    formSummary.innerHTML = 'Percorso <strong>' + name + '</strong> · <strong>' + price + '</strong> una tantum';
  }
  if (pacchettoSelect) pacchettoSelect.addEventListener('change', updateSummary);
  updateSummary();

  function goToForm() {
    var target = document.getElementById('iscrizione');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // Pulsanti piano nelle card prezzi
  document.querySelectorAll('.plan-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var plan = btn.getAttribute('data-plan');
      if (pacchettoSelect && plan) {
        for (var i = 0; i < pacchettoSelect.options.length; i++) {
          if (pacchettoSelect.options[i].text === plan || pacchettoSelect.options[i].value === plan) {
            pacchettoSelect.selectedIndex = i;
            break;
          }
        }
        updateSummary();
      }
      goToForm();
    });
  });

  function showError(msg) {
    if (!formError) return;
    formError.textContent = msg;
    formError.hidden = false;
  }
  function hideError() {
    if (!formError) return;
    formError.textContent = '';
    formError.hidden = true;
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      hideError();

      var nome = document.getElementById('nome').value.trim();
      var cognome = document.getElementById('cognome').value.trim();
      var email = document.getElementById('email').value.trim();
      var livello = document.getElementById('livello').value;
      var privacy = document.getElementById('privacy').checked;

      if (!nome || !cognome) { showError('Inserisci nome e cognome.'); e.preventDefault(); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showError('Inserisci un indirizzo email valido.'); e.preventDefault(); return; }
      if (!livello) { showError('Seleziona il tuo livello attuale.'); document.getElementById('livello').focus(); e.preventDefault(); return; }
      if (!privacy) { showError('Devi accettare la politica di riservatezza per continuare.'); e.preventDefault(); return; }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Invio in corso…';
      }

      // Non preveniamo il submit: lo lascia andare a Formsubmit.co
    });
  }

  if (newEnrollBtn) {
    newEnrollBtn.addEventListener('click', function () {
      form.reset();
      if (pacchettoSelect) pacchettoSelect.value = 'Standard — €540';
      updateSummary();
      hideError();
      if (successBox) successBox.hidden = true;
      if (form) {
        form.hidden = false;
        form.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  // Email: validazione live
  var emailInput = document.getElementById('email');
  if (emailInput) {
    emailInput.addEventListener('input', function () {
      var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      this.setCustomValidity(re.test(this.value) || this.value === '' ? '' : 'Inserisci un indirizzo email valido');
    });
  }

  // --- Quiz interattivi sotto ogni livello ---
  document.querySelectorAll('.quiz-toggle-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var targetId = btn.getAttribute('data-target');
      var box = document.getElementById(targetId);
      if (box) {
        box.hidden = !box.hidden;
        btn.textContent = box.hidden ? 'Fai una prova per il livello ' + targetId.split('-')[2] : 'Nascondi quiz';
      }
    });
  });

  var quizCorrectAnswers = {
    'A0': { 'q-a0-1': 'b', 'q-a0-2': 'a', 'q-a0-3': 'c', 'q-a0-4': 'b', 'q-a0-5': 'c' },
    'A1': { 'q-a1-1': 'a', 'q-a1-2': 'b', 'q-a1-3': 'c', 'q-a1-4': 'a', 'q-a1-5': 'b' },
    'A2': { 'q-a2-1': 'a', 'q-a2-2': 'b', 'q-a2-3': 'b', 'q-a2-4': 'a', 'q-a2-5': 'b' }
  };

  var explanations = {
    'A0': {
      'q-a0-1': '“Ciao” è il saluto informale standard in italiano.',
      'q-a0-2': 'Si usa "Mi chiamo" seguito dal proprio nome.',
      'q-a0-3': '“Grazie” si usa per ringraziare.',
      'q-a0-4': 'Il numero 3 si scrive "tre".',
      'q-a0-5': '“Acqua” è la bevanda essenziale.'
    },
    'A1': {
      'q-a1-1': 'Con il pronome Io si usa la desinenza in -o (parlo).',
      'q-a1-2': 'Casa è un nome femminile singolare, quindi vuole "La".',
      'q-a1-3': 'Con Voi si coniuga il verbo essere con "siete".',
      'q-a1-4': 'Io mangio (presente indicativo).',
      'q-a1-5': '“Quanto costa?” è la domanda corretta per il prezzo.'
    },
    'A2': {
      'q-a2-1': '“Ieri” indica il passato prossimo con l\'ausiliare essere (sono andato).',
      'q-a2-2': 'Un\'azione abituale nel passato richiede l\'imperfetto (mangiavo).',
      'q-a2-3': '“Domani” richiede il futuro semplice (andrò).',
      'q-a2-4': 'Libro è maschile singolare, quindi il pronome diretto è "lo".',
      'q-a2-5': '“Vorrei” è il condizionale per una richiesta gentile.'
    }
  };

  // Feedback immediato alla selezione di ogni opzione radio
  document.querySelectorAll('.quiz-question').forEach(function (fieldset) {
    fieldset.querySelectorAll('input[type="radio"]').forEach(function (radio) {
      radio.addEventListener('change', function () {
        var level = radio.name.split('-')[1].toUpperCase();
        var answers = quizCorrectAnswers[level];
        var radioName = radio.name;
        var feedbackEl = fieldset.querySelector('.quiz-feedback-text');

        // Disabilita le altre opzioni per focus
        fieldset.querySelectorAll('input').forEach(function (input) {
          input.disabled = true;
        });

        // Rimuovi classi precedenti dal fieldset
        fieldset.querySelectorAll('.quiz-option').forEach(function (opt) {
          opt.classList.remove('correct', 'wrong');
        });

        if (radio.value === answers[radioName]) {
          radio.parentElement.classList.add('correct');
          if (feedbackEl) {
            feedbackEl.innerHTML = '<span style="color:var(--success); font-weight:bold;">✅ Esatto!</span> ' + levelExplanationsFor(level)[radioName];
          }
        } else {
          radio.parentElement.classList.add('wrong');
          var correctOpt = fieldset.querySelector('input[value="' + answers[radioName] + '"]');
          if (correctOpt) correctOpt.parentElement.classList.add('correct');
          if (feedbackEl) {
            feedbackEl.innerHTML = '<span style="color:var(--accent); font-weight:bold;">❌ Ops!</span> ' + levelExplanationsFor(level)[radioName];
          }
        }
      });
    });
  });

  function levelExplanationsFor(level) {
    return explanations[level] || {};
  }

  // Nascondi i pulsanti "Verifica risposte" superflui
  document.querySelectorAll('.quiz-submit-btn').forEach(function (btn) {
    btn.style.display = 'none';
  });

  // --- Toggle tema chiaro/scuro ---
  var themeToggle = document.getElementById('themeToggle');
  function applyTheme(light) {
    document.body.classList.toggle('light', light);
    if (themeToggle) {
      themeToggle.textContent = light ? '☀️' : '🌙';
      themeToggle.setAttribute('aria-pressed', light ? 'true' : 'false');
      themeToggle.setAttribute('aria-label', light ? 'Tema chiaro attivo' : 'Tema scuro attivo');
    }
    try { localStorage.setItem('ij-theme', light ? 'light' : 'dark'); } catch (e) {}
  }
  var savedTheme = null;
  try { savedTheme = localStorage.getItem('ij-theme'); } catch (e) {}
  applyTheme(savedTheme === 'light');
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      applyTheme(!document.body.classList.contains('light'));
    });
  }

});
