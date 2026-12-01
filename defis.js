/**
 * EcoChallenge — Catalogue des défis (defis.html)
 * Recherche instantanée, filtres multicritères, tri Array.filter()/sort(),
 * modale de détails et ajout à « Mon parcours » dans LocalStorage.
 */
(function (global) {
  'use strict';

  var state = {
    search: '',
    categorie: 'all',
    difficulte: 'all',
    sort: 'default'
  };

  var lastFocusedElement = null;

  document.addEventListener('DOMContentLoaded', function () {
    if (!global.EcoData || !global.EcoUI || !global.EcoStorage) return;

    populateCategorySelect();
    applyUrlParams();
    bindFilterEvents();
    bindModalEvents();
    renderCatalog();

    // Si un paramètre ?defi=... est présent, ouvrir automatiquement sa fiche
    var params = new URLSearchParams(global.location.search);
    var requestedDefiId = params.get('defi');
    if (requestedDefiId) {
      openDefiModal(requestedDefiId);
    }
  });

  function normalizeText(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function populateCategorySelect() {
    var select = document.getElementById('filter-categorie');
    if (!select) return;

    var optionsHtml = '<option value="all">Toutes les catégories</option>';
    global.EcoData.CATEGORIES.forEach(function (cat) {
      optionsHtml += '<option value="' + global.EcoUI.escapeHtml(cat.id) + '">' + global.EcoUI.escapeHtml(cat.nom) + '</option>';
    });
    select.innerHTML = optionsHtml;
  }

  function applyUrlParams() {
    var params = new URLSearchParams(global.location.search);
    var catParam = params.get('categorie');
    if (catParam) {
      var exists = global.EcoData.CATEGORIES.some(function (c) { return c.id === catParam; });
      if (exists) {
        state.categorie = catParam;
        var select = document.getElementById('filter-categorie');
        if (select) select.value = catParam;
      }
    }
  }

  function bindFilterEvents() {
    var searchInput = document.getElementById('filter-search');
    var catSelect = document.getElementById('filter-categorie');
    var diffSelect = document.getElementById('filter-difficulte');
    var sortSelect = document.getElementById('filter-sort');
    var resetBtn = document.getElementById('reset-filters');
    var emptyResetBtn = document.getElementById('empty-reset-btn');

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        state.search = searchInput.value;
        renderCatalog();
      });
    }

    if (catSelect) {
      catSelect.addEventListener('change', function () {
        state.categorie = catSelect.value;
        renderCatalog();
      });
    }

    if (diffSelect) {
      diffSelect.addEventListener('change', function () {
        state.difficulte = diffSelect.value;
        renderCatalog();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', function () {
        state.sort = sortSelect.value;
        renderCatalog();
      });
    }

    function handleReset() {
      state.search = '';
      state.categorie = 'all';
      state.difficulte = 'all';
      state.sort = 'default';
      if (searchInput) searchInput.value = '';
      if (catSelect) catSelect.value = 'all';
      if (diffSelect) diffSelect.value = 'all';
      if (sortSelect) sortSelect.value = 'default';
      renderCatalog();
    }

    if (resetBtn) resetBtn.addEventListener('click', handleReset);
    if (emptyResetBtn) emptyResetBtn.addEventListener('click', handleReset);
  }

  function getFilteredAndSortedDefis() {
    var query = normalizeText(state.search).trim();

    var filtered = global.EcoData.DEFIS.filter(function (defi) {
      if (state.categorie !== 'all' && defi.categorie !== state.categorie) {
        return false;
      }
      if (state.difficulte !== 'all' && defi.difficulte !== state.difficulte) {
        return false;
      }
      if (query) {
        var haystack = normalizeText(
          defi.titre + ' ' + defi.resume + ' ' + defi.consignes.join(' ') + ' ' + defi.categorie
        );
        if (haystack.indexOf(query) === -1) {
          return false;
        }
      }
      return true;
    });

    var sorted = filtered.slice();
    if (state.sort === 'points-desc') {
      sorted.sort(function (a, b) { return b.points - a.points; });
    } else if (state.sort === 'points-asc') {
      sorted.sort(function (a, b) { return a.points - b.points; });
    } else if (state.sort === 'duree-asc') {
      sorted.sort(function (a, b) { return a.dureeJours - b.dureeJours; });
    } else if (state.sort === 'duree-desc') {
      sorted.sort(function (a, b) { return b.dureeJours - a.dureeJours; });
    }
    return sorted;
  }

  function getActionButtonConfig(defiId) {
    var statut = global.EcoStorage.getDefiStatut(defiId);
    if (statut === 'en_cours') {
      return { label: 'Déjà en cours', cls: 'btn-secondary', disabled: true };
    }
    if (statut === 'termine') {
      return { label: 'Terminé', cls: 'btn-success', disabled: true };
    }
    if (statut === 'abandonne') {
      return { label: 'Reprendre le défi', cls: 'btn-primary', disabled: false };
    }
    return { label: 'Relever le défi', cls: 'btn-primary', disabled: false };
  }

  function renderCatalog() {
    var grid = document.getElementById('challenges-grid');
    var counter = document.getElementById('results-counter');
    var emptyState = document.getElementById('empty-state');
    if (!grid) return;

    var list = getFilteredAndSortedDefis();
    var total = global.EcoData.DEFIS.length;

    if (counter) {
      counter.textContent = list.length + ' défi' + (list.length > 1 ? 's' : '') + ' affiché' + (list.length > 1 ? 's' : '') + ' sur ' + total;
    }

    if (list.length === 0) {
      grid.innerHTML = '';
      if (emptyState) emptyState.hidden = false;
      return;
    }

    if (emptyState) emptyState.hidden = true;

    grid.innerHTML = list.map(function (defi) {
      var btnCfg = getActionButtonConfig(defi.id);
      var statut = global.EcoStorage.getDefiStatut(defi.id);
      var statutBadge = statut
        ? '<span class="pill pill-statut-' + global.EcoUI.escapeHtml(statut) + '">' + global.EcoUI.escapeHtml(global.EcoUI.getStatusLabel(statut)) + '</span>'
        : '';

      return (
        '<article class="card card-interactive challenge-card">' +
          '<div class="challenge-card-badges">' +
            '<div class="challenge-card-badges-left">' +
              global.EcoUI.renderCategoryPill(defi.categorie) +
              global.EcoUI.renderDifficultyPill(defi.difficulte) +
            '</div>' +
            global.EcoUI.renderPointsPill(defi.points) +
          '</div>' +
          '<h2>' + global.EcoUI.escapeHtml(defi.titre) + '</h2>' +
          '<p class="challenge-card-desc">' + global.EcoUI.escapeHtml(defi.resume) + '</p>' +
          '<div class="challenge-meta-row">' +
            '<span>Durée estimée : <strong>' + global.EcoUI.escapeHtml(defi.dureeLabel) + '</strong></span>' +
            statutBadge +
          '</div>' +
          '<div class="challenge-actions">' +
            '<button type="button" class="btn btn-secondary btn-sm" data-open-modal="' + global.EcoUI.escapeHtml(defi.id) + '">Consignes</button>' +
            '<button type="button" class="btn ' + btnCfg.cls + ' btn-sm" data-start-defi="' + global.EcoUI.escapeHtml(defi.id) + '"' + (btnCfg.disabled ? ' disabled' : '') + '>' +
              global.EcoUI.escapeHtml(btnCfg.label) +
            '</button>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    grid.querySelectorAll('[data-open-modal]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openDefiModal(btn.getAttribute('data-open-modal'));
      });
    });

    grid.querySelectorAll('[data-start-defi]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        handleStartDefi(btn.getAttribute('data-start-defi'));
      });
    });
  }

  function handleStartDefi(defiId) {
    var defi = global.EcoData.DEFIS.find(function (d) { return d.id === defiId; });
    if (!defi) return;

    global.EcoStorage.setDefiStatut(defiId, 'en_cours');
    global.EcoUI.updateNavCount();
    global.EcoUI.showToast('« ' + defi.titre + ' » ajouté à Mon parcours !');
    renderCatalog();
  }

  function bindModalEvents() {
    var backdrop = document.getElementById('defi-modal');
    var closeBtn = document.getElementById('modal-close-btn');
    if (!backdrop) return;

    if (closeBtn) {
      closeBtn.addEventListener('click', closeDefiModal);
    }

    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) {
        closeDefiModal();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && backdrop.classList.contains('is-open')) {
        closeDefiModal();
      }
    });
  }

  function openDefiModal(defiId) {
    var defi = global.EcoData.DEFIS.find(function (d) { return d.id === defiId; });
    var backdrop = document.getElementById('defi-modal');
    if (!defi || !backdrop) return;

    lastFocusedElement = document.activeElement;

    document.getElementById('modal-title').textContent = defi.titre;
    document.getElementById('modal-resume').textContent = defi.resume;
    document.getElementById('modal-impact').textContent = defi.impactEstime;

    document.getElementById('modal-badges').innerHTML =
      global.EcoUI.renderCategoryPill(defi.categorie) +
      global.EcoUI.renderDifficultyPill(defi.difficulte) +
      global.EcoUI.renderPointsPill(defi.points) +
      '<span class="pill pill-sim">Durée : ' + global.EcoUI.escapeHtml(defi.dureeLabel) + '</span>';

    document.getElementById('modal-steps').innerHTML = defi.consignes.map(function (step) {
      return '<li>' + global.EcoUI.escapeHtml(step) + '</li>';
    }).join('');

    var actionBtn = document.getElementById('modal-start-btn');
    var btnCfg = getActionButtonConfig(defi.id);
    actionBtn.textContent = btnCfg.label;
    actionBtn.className = 'btn ' + btnCfg.cls;
    actionBtn.disabled = btnCfg.disabled;

    actionBtn.onclick = function () {
      handleStartDefi(defi.id);
      closeDefiModal();
    };

    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    var closeBtn = document.getElementById('modal-close-btn');
    if (closeBtn) closeBtn.focus();
  }

  function closeDefiModal() {
    var backdrop = document.getElementById('defi-modal');
    if (!backdrop) return;
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }
})(window);
