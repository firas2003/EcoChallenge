/**
 * EcoChallenge — Conseils, Quiz de sensibilisation et Contact (conseils-contact.html)
 * Fiches conseils filtrables, quiz interactif à 5 questions avec correction et score,
 * et validation côté client du formulaire de contact avec confirmation locale.
 */
(function (global) {
  'use strict';

  var activeTipCategory = 'all';
  var quizSubmitted = false;

  document.addEventListener('DOMContentLoaded', function () {
    if (!global.EcoData || !global.EcoUI || !global.EcoStorage) return;

    initTipsSection();
    initQuiz();
    initContactForm();
  });

  /* ---------- 1. Fiches conseils par catégorie ---------- */
  function initTipsSection() {
    var bar = document.getElementById('tips-filter-bar');
    if (!bar) return;

    var buttonsHtml = '<button type="button" class="tab-btn is-active" data-tip-cat="all">Toutes les catégories</button>';
    global.EcoData.CATEGORIES.forEach(function (cat) {
      buttonsHtml += '<button type="button" class="tab-btn" data-tip-cat="' + global.EcoUI.escapeHtml(cat.id) + '">' + global.EcoUI.escapeHtml(cat.nom) + '</button>';
    });
    bar.innerHTML = buttonsHtml;

    bar.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-tip-cat]');
      if (!btn) return;
      activeTipCategory = btn.getAttribute('data-tip-cat');
      bar.querySelectorAll('.tab-btn').forEach(function (el) {
        el.classList.toggle('is-active', el === btn);
      });
      renderTips();
    });

    renderTips();
  }

  function renderTips() {
    var grid = document.getElementById('tips-grid');
    if (!grid) return;

    var tips = global.EcoData.CONSEILS.filter(function (tip) {
      return activeTipCategory === 'all' || tip.categorie === activeTipCategory;
    });

    grid.innerHTML = tips.map(function (tip) {
      return (
        '<article class="card tip-card">' +
          '<div class="tip-card-head">' +
            global.EcoUI.renderCategoryPill(tip.categorie) +
            '<span class="pill pill-sim">Lecture : ' + global.EcoUI.escapeHtml(tip.tempsLecture) + '</span>' +
          '</div>' +
          '<h3>' + global.EcoUI.escapeHtml(tip.titre) + '</h3>' +
          '<p style="margin:0;color:var(--text-muted);font-size:0.94rem;">' + global.EcoUI.escapeHtml(tip.contenu) + '</p>' +
          '<div class="tip-astuce"><strong>Astuce pratique :</strong> ' + global.EcoUI.escapeHtml(tip.astuce) + '</div>' +
        '</article>'
      );
    }).join('');
  }

  /* ---------- 2. Quiz de sensibilisation (5 questions) ---------- */
  function initQuiz() {
    var form = document.getElementById('quiz-form');
    var retryBtn = document.getElementById('quiz-retry-btn');
    if (!form) return;

    renderSavedQuizNotice();
    renderQuizQuestions();

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (quizSubmitted) return;
      handleQuizSubmit();
    });

    if (retryBtn) {
      retryBtn.addEventListener('click', function () {
        quizSubmitted = false;
        renderQuizQuestions();
        var banner = document.getElementById('quiz-score-banner');
        var errorEl = document.getElementById('quiz-error');
        var submitBtn = document.getElementById('quiz-submit-btn');
        if (banner) banner.hidden = true;
        if (errorEl) errorEl.hidden = true;
        if (submitBtn) submitBtn.disabled = false;
      });
    }
  }

  function renderSavedQuizNotice() {
    var prevEl = document.getElementById('quiz-previous-score');
    if (!prevEl) return;
    var saved = global.EcoStorage.getQuizResult();
    if (saved) {
      prevEl.hidden = false;
      prevEl.textContent = 'Dernier score enregistré localement : ' + saved.score + ' / ' + saved.total + ' (le ' + saved.date + ').';
    } else {
      prevEl.hidden = true;
    }
  }

  function renderQuizQuestions() {
    var container = document.getElementById('quiz-questions');
    if (!container) return;

    container.innerHTML = global.EcoData.QUIZ_QUESTIONS.map(function (q, qIndex) {
      var optionsHtml = q.options.map(function (opt, optIndex) {
        var inputId = q.id + '-opt-' + optIndex;
        return (
          '<label class="quiz-option" for="' + global.EcoUI.escapeHtml(inputId) + '" data-q-option="' + q.id + '-' + optIndex + '">' +
            '<input type="radio" id="' + global.EcoUI.escapeHtml(inputId) + '" name="' + global.EcoUI.escapeHtml(q.id) + '" value="' + optIndex + '">' +
            '<span>' + global.EcoUI.escapeHtml(opt) + '</span>' +
          '</label>'
        );
      }).join('');

      return (
        '<fieldset class="quiz-question-card" id="card-' + global.EcoUI.escapeHtml(q.id) + '">' +
          '<legend class="quiz-question-title">Question ' + (qIndex + 1) + ' / ' + global.EcoData.QUIZ_QUESTIONS.length + ' — ' + global.EcoUI.escapeHtml(q.question) + '</legend>' +
          '<div class="quiz-options">' + optionsHtml + '</div>' +
          '<div class="quiz-explanation" id="exp-' + global.EcoUI.escapeHtml(q.id) + '" hidden></div>' +
        '</fieldset>'
      );
    }).join('');
  }

  function handleQuizSubmit() {
    var questions = global.EcoData.QUIZ_QUESTIONS;
    var errorEl = document.getElementById('quiz-error');
    var answers = [];
    var firstMissing = null;

    questions.forEach(function (q) {
      var selected = document.querySelector('input[name="' + q.id + '"]:checked');
      if (!selected && !firstMissing) {
        firstMissing = q.id;
      }
      answers.push(selected ? Number(selected.value) : null);
    });

    if (firstMissing) {
      if (errorEl) {
        errorEl.textContent = 'Veuillez répondre aux 5 questions avant de valider le quiz.';
        errorEl.hidden = false;
      }
      var firstInput = document.querySelector('input[name="' + firstMissing + '"]');
      if (firstInput) firstInput.focus();
      return;
    }

    if (errorEl) errorEl.hidden = true;
    quizSubmitted = true;

    var score = 0;
    questions.forEach(function (q, idx) {
      var chosen = answers[idx];
      if (chosen === q.correctIndex) {
        score += 1;
      }

      // Afficher correction visuelle et verrouiller les options
      q.options.forEach(function (_opt, optIdx) {
        var label = document.querySelector('[data-q-option="' + q.id + '-' + optIdx + '"]');
        var input = document.getElementById(q.id + '-opt-' + optIdx);
        if (input) input.disabled = true;
        if (!label) return;

        if (optIdx === q.correctIndex) {
          label.classList.add('is-correct');
        } else if (optIdx === chosen && chosen !== q.correctIndex) {
          label.classList.add('is-wrong');
        }
      });

      var expEl = document.getElementById('exp-' + q.id);
      if (expEl) {
        var prefix = chosen === q.correctIndex ? 'Bonne réponse : ' : 'À retenir : ';
        expEl.textContent = prefix + q.explication;
        expEl.hidden = false;
      }
    });

    global.EcoStorage.saveQuizResult(score, questions.length);
    renderSavedQuizNotice();

    var submitBtn = document.getElementById('quiz-submit-btn');
    if (submitBtn) submitBtn.disabled = true;

    var banner = document.getElementById('quiz-score-banner');
    var scoreTitle = document.getElementById('quiz-score-title');
    var scoreComment = document.getElementById('quiz-score-comment');

    var comment = score === 5
      ? 'Parfait ! Vous maîtrisez tous les réflexes éco-responsables.'
      : score >= 3
        ? 'Bon score ! Consultez les explications pour peaufiner les derniers points.'
        : 'Bon début ! Parcourez nos fiches conseils et réessayez le quiz.';

    if (scoreTitle) scoreTitle.textContent = 'Score final : ' + score + ' / ' + questions.length;
    if (scoreComment) scoreComment.textContent = comment;
    if (banner) banner.hidden = false;
  }

  /* ---------- 3. Formulaire de contact & validation locale ---------- */
  function initContactForm() {
    var form = document.getElementById('contact-form');
    var messageInput = document.getElementById('contact-message');
    var countEl = document.getElementById('contact-message-count');
    if (!form) return;

    var fields = ['nom', 'email', 'sujet', 'message'];

    if (messageInput && countEl) {
      messageInput.addEventListener('input', function () {
        countEl.textContent = messageInput.value.length + ' / 1000 caractères';
      });
    }

    fields.forEach(function (field) {
      var input = document.getElementById('contact-' + field);
      if (!input) return;
      input.addEventListener('input', function () {
        setFieldError(field, '');
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var values = {
        nom: document.getElementById('contact-nom').value.trim(),
        email: document.getElementById('contact-email').value.trim(),
        sujet: document.getElementById('contact-sujet').value.trim(),
        message: document.getElementById('contact-message').value.trim()
      };

      var errors = validateContact(values);
      var firstErrorField = null;

      fields.forEach(function (field) {
        setFieldError(field, errors[field] || '');
        if (errors[field] && !firstErrorField) {
          firstErrorField = field;
        }
      });

      var feedback = document.getElementById('contact-feedback');
      if (firstErrorField) {
        if (feedback) {
          feedback.hidden = false;
          feedback.className = 'form-feedback is-error';
          feedback.textContent = 'Merci de corriger les champs signalés avant de valider.';
        }
        document.getElementById('contact-' + firstErrorField).focus();
        return;
      }

      global.EcoStorage.addContactMessage(values);
      form.reset();
      if (countEl) countEl.textContent = '0 / 1000 caractères';

      if (feedback) {
        feedback.hidden = false;
        feedback.className = 'form-feedback is-success';
        feedback.textContent = 'Message enregistré localement pour la démonstration (simulation sans envoi d’e-mail ni serveur).';
      }

      global.EcoUI.showToast('Message enregistré localement (simulation).');
      renderSavedMessages();
    });

    renderSavedMessages();
  }

  function validateContact(values) {
    var errors = {};
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (values.nom.length < 2) {
      errors.nom = 'Le nom doit contenir au moins 2 caractères.';
    }
    if (!emailPattern.test(values.email)) {
      errors.email = 'Veuillez saisir une adresse e-mail valide (ex. nom@exemple.tn).';
    }
    if (values.sujet.length < 3) {
      errors.sujet = 'Le sujet doit contenir au moins 3 caractères.';
    }
    if (values.message.length < 15) {
      errors.message = 'Votre message doit contenir au moins 15 caractères.';
    } else if (values.message.length > 1000) {
      errors.message = 'Votre message ne doit pas dépasser 1000 caractères.';
    }

    return errors;
  }

  function setFieldError(fieldName, message) {
    var input = document.getElementById('contact-' + fieldName);
    var errEl = document.getElementById('error-' + fieldName);
    if (input) {
      if (message) {
        input.setAttribute('aria-invalid', 'true');
      } else {
        input.removeAttribute('aria-invalid');
      }
    }
    if (errEl) {
      errEl.textContent = message;
    }
  }

  function renderSavedMessages() {
    var container = document.getElementById('saved-messages-box');
    var listEl = document.getElementById('saved-messages-list');
    if (!container || !listEl) return;

    var messages = global.EcoStorage.getContactMessages();
    if (!messages.length) {
      container.hidden = true;
      return;
    }

    container.hidden = false;
    listEl.innerHTML = messages.map(function (msg) {
      return (
        '<li style="padding:0.65rem 0;border-bottom:1px solid var(--bg-subtle);">' +
          '<strong>' + global.EcoUI.escapeHtml(msg.sujet) + '</strong> ' +
          '<span style="color:var(--text-muted);font-size:0.85rem;">— ' + global.EcoUI.escapeHtml(msg.nom) + ' (' + global.EcoUI.escapeHtml(msg.date) + ')</span>' +
          '<p style="margin:0.25rem 0 0;font-size:0.88rem;color:var(--text-muted);">' + global.EcoUI.escapeHtml(msg.message) + '</p>' +
        '</li>'
      );
    }).join('');
  }
})(window);
