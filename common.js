/**
 * EcoChallenge — Utilitaires DOM, navigation et notifications partagés
 */
(function (global) {
  'use strict';

  function escapeHtml(value) {
    return String(value === null || value === undefined ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getCategoryById(catId) {
    var categories = (global.EcoData && global.EcoData.CATEGORIES) || [];
    return categories.find(function (c) { return c.id === catId; }) || {
      id: catId,
      nom: catId,
      couleur: 'dechets',
      icone: ''
    };
  }

  function getDifficultyClass(difficulte) {
    if (difficulte === 'Facile') return 'pill-facile';
    if (difficulte === 'Moyen') return 'pill-moyen';
    return 'pill-avance';
  }

  function getStatusLabel(statut) {
    if (statut === 'en_cours') return 'En cours';
    if (statut === 'termine') return 'Terminé';
    if (statut === 'abandonne') return 'Abandonné';
    return 'Disponible';
  }

  function renderCategoryPill(catId) {
    var cat = getCategoryById(catId);
    return (
      '<span class="pill pill-' + escapeHtml(cat.couleur) + '">' +
        cat.icone +
        '<span>' + escapeHtml(cat.nom) + '</span>' +
      '</span>'
    );
  }

  function renderDifficultyPill(difficulte) {
    return (
      '<span class="pill ' + getDifficultyClass(difficulte) + '">' +
        escapeHtml(difficulte) +
      '</span>'
    );
  }

  function renderPointsPill(points) {
    return '<span class="pill pill-points">+' + Number(points) + ' pts</span>';
  }

  function updateNavCount() {
    if (!global.EcoStorage) return;
    var stats = global.EcoStorage.computeStats();
    var counters = document.querySelectorAll('[data-nav-parcours-count]');
    counters.forEach(function (el) {
      el.textContent = String(stats.enCoursCount);
      el.setAttribute('aria-label', stats.enCoursCount + ' défis en cours');
    });
  }

  function showToast(message, variant) {
    var container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      container.setAttribute('aria-live', 'polite');
      container.setAttribute('aria-atomic', 'true');
      document.body.appendChild(container);
    }

    var toast = document.createElement('div');
    toast.className = 'toast' + (variant === 'warning' ? ' is-warning' : '');
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(function () {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 4200);
  }

  function initNavigation() {
    var toggleBtn = document.getElementById('nav-toggle');
    var navMenu = document.getElementById('main-nav');

    if (toggleBtn && navMenu) {
      toggleBtn.addEventListener('click', function () {
        var expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
        toggleBtn.setAttribute('aria-expanded', String(!expanded));
        navMenu.classList.toggle('is-open', !expanded);
      });

      // Ferme le menu mobile après clic sur un lien
      navMenu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          if (navMenu.classList.contains('is-open')) {
            toggleBtn.setAttribute('aria-expanded', 'false');
            navMenu.classList.remove('is-open');
          }
        });
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && navMenu.classList.contains('is-open')) {
          toggleBtn.setAttribute('aria-expanded', 'false');
          navMenu.classList.remove('is-open');
          toggleBtn.focus();
        }
      });
    }

    updateNavCount();
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (global.EcoStorage) {
      global.EcoStorage.initIfEmpty();
    }
    initNavigation();
  });

  global.EcoUI = {
    escapeHtml: escapeHtml,
    getCategoryById: getCategoryById,
    getDifficultyClass: getDifficultyClass,
    getStatusLabel: getStatusLabel,
    renderCategoryPill: renderCategoryPill,
    renderDifficultyPill: renderDifficultyPill,
    renderPointsPill: renderPointsPill,
    updateNavCount: updateNavCount,
    showToast: showToast
  };
})(window);
