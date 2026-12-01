/**
 * EcoChallenge — Mon parcours (parcours.html)
 * Gestion des défis en cours, terminés et abandonnés, barre de progression
 * et attribution automatique des badges selon des seuils de points.
 */
(function (global) {
  'use strict';

  var currentTab = 'all';
  var pendingConfirmAction = null;
  var lastFocusedEl = null;

  document.addEventListener('DOMContentLoaded', function () {
    if (!global.EcoData || !global.EcoUI || !global.EcoStorage) return;

    bindTabs();
    bindConfirmModal();
    bindResetButton();
    renderAll();
  });

  function bindTabs() {
    var tabsContainer = document.getElementById('status-tabs');
    if (!tabsContainer) return;

    tabsContainer.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-status-tab]');
      if (!btn) return;
      currentTab = btn.getAttribute('data-status-tab');
      tabsContainer.querySelectorAll('.tab-btn').forEach(function (el) {
        var isActive = el === btn;
        el.classList.toggle('is-active', isActive);
        el.setAttribute('aria-selected', String(isActive));
      });
      renderParcoursList();
    });
  }

  function bindResetButton() {
    var resetBtn = document.getElementById('reset-demo-btn');
    if (!resetBtn) return;

    resetBtn.addEventListener('click', function () {
      openConfirmModal(
        'Réinitialiser les données de démonstration ?',
        'Vos défis en cours, terminés et abandonnés reviendront à l’état initial de démonstration.',
        function () {
          global.EcoStorage.resetDemoData();
          global.EcoUI.updateNavCount();
          global.EcoUI.showToast('Données de démonstration réinitialisées.');
          renderAll();
        }
      );
    });
  }

  function bindConfirmModal() {
    var backdrop = document.getElementById('confirm-modal');
    var cancelBtn = document.getElementById('confirm-cancel-btn');
    var acceptBtn = document.getElementById('confirm-accept-btn');
    if (!backdrop) return;

    function closeModal() {
      backdrop.classList.remove('is-open');
      backdrop.setAttribute('aria-hidden', 'true');
      pendingConfirmAction = null;
      if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
        lastFocusedEl.focus();
      }
    }

    if (cancelBtn) cancelBtn.addEventListener('click', closeModal);
    if (acceptBtn) {
      acceptBtn.addEventListener('click', function () {
        var fn = pendingConfirmAction;
        closeModal();
        if (typeof fn === 'function') fn();
      });
    }

    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) closeModal();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && backdrop.classList.contains('is-open')) {
        closeModal();
      }
    });
  }

  function openConfirmModal(title, message, onConfirm) {
    var backdrop = document.getElementById('confirm-modal');
    if (!backdrop) return;
    lastFocusedEl = document.activeElement;
    pendingConfirmAction = onConfirm;

    document.getElementById('confirm-title').textContent = title;
    document.getElementById('confirm-message').textContent = message;
    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');

    var acceptBtn = document.getElementById('confirm-accept-btn');
    if (acceptBtn) acceptBtn.focus();
  }

  function renderAll() {
    var stats = global.EcoStorage.computeStats();
    renderSummary(stats);
    renderBadges(stats);
    updateTabLabels(stats);
    renderParcoursList();
  }

  function renderSummary(stats) {
    var ptsEl = document.getElementById('total-points');
    var barFill = document.getElementById('progress-bar-fill');
    var barTrack = document.getElementById('progress-bar-track');
    var hintEl = document.getElementById('next-badge-hint');
    var enCoursEl = document.getElementById('kpi-encours');
    var terminesEl = document.getElementById('kpi-termines');
    var abandonnesEl = document.getElementById('kpi-abandonnes');

    if (ptsEl) ptsEl.textContent = stats.totalPoints + ' pts';
    if (barFill) barFill.style.width = stats.progressPercent + '%';
    if (barTrack) barTrack.setAttribute('aria-valuenow', String(stats.progressPercent));

    if (hintEl) {
      if (stats.nextBadge) {
        var remaining = stats.nextBadge.seuilPoints - stats.totalPoints;
        hintEl.textContent = 'Objectif suivant : « ' + stats.nextBadge.nom + ' » dans ' + remaining + ' pts (' + stats.progressPercent + ' % du parcours maximal).';
      } else {
        hintEl.textContent = 'Félicitations ! Tous les paliers de badges sont débloqués (' + stats.totalPoints + ' pts).';
      }
    }

    if (enCoursEl) enCoursEl.textContent = String(stats.enCoursCount);
    if (terminesEl) terminesEl.textContent = String(stats.terminesCount);
    if (abandonnesEl) abandonnesEl.textContent = String(stats.abandonnesCount);
  }

  function renderBadges(stats) {
    var grid = document.getElementById('badges-grid');
    if (!grid) return;

    grid.innerHTML = global.EcoData.BADGES.map(function (badge, idx) {
      var unlocked = stats.totalPoints >= badge.seuilPoints;
      var cls = unlocked ? 'is-unlocked' : 'is-locked';
      var statusText = unlocked ? 'Débloqué' : 'Seuil : ' + badge.seuilPoints + ' pts';

      return (
        '<article class="card badge-card ' + cls + '">' +
          '<div class="badge-medallion" aria-hidden="true">' + (unlocked ? '★' : (idx + 1)) + '</div>' +
          '<h3>' + global.EcoUI.escapeHtml(badge.nom) + '</h3>' +
          '<span class="pill ' + (unlocked ? 'pill-statut-termine' : 'pill-sim') + '">' + global.EcoUI.escapeHtml(statusText) + '</span>' +
          '<p style="font-size:0.84rem;color:var(--text-muted);margin:0;">' + global.EcoUI.escapeHtml(badge.description) + '</p>' +
        '</article>'
      );
    }).join('');
  }

  function updateTabLabels(stats) {
    var totalTracked = stats.enCoursCount + stats.terminesCount + stats.abandonnesCount;
    var map = {
      all: 'Tous (' + totalTracked + ')',
      en_cours: 'En cours (' + stats.enCoursCount + ')',
      termine: 'Terminés (' + stats.terminesCount + ')',
      abandonne: 'Abandonnés (' + stats.abandonnesCount + ')'
    };
    Object.keys(map).forEach(function (key) {
      var btn = document.querySelector('[data-status-tab="' + key + '"]');
      if (btn) btn.textContent = map[key];
    });
  }

  function renderParcoursList() {
    var listEl = document.getElementById('parcours-list');
    var emptyEl = document.getElementById('parcours-empty');
    if (!listEl) return;

    var parcours = global.EcoStorage.getParcours();
    var items = [];

    global.EcoData.DEFIS.forEach(function (defi) {
      var entry = parcours[defi.id];
      if (!entry) return;
      if (currentTab !== 'all' && entry.statut !== currentTab) return;
      items.push({ defi: defi, statut: entry.statut, dateMaj: entry.dateMaj });
    });

    // Trier : en_cours d'abord, puis termine, puis abandonne
    var order = { en_cours: 0, termine: 1, abandonne: 2 };
    items.sort(function (a, b) {
      return order[a.statut] - order[b.statut];
    });

    if (items.length === 0) {
      listEl.innerHTML = '';
      if (emptyEl) emptyEl.hidden = false;
      return;
    }

    if (emptyEl) emptyEl.hidden = true;

    listEl.innerHTML = items.map(function (item) {
      var d = item.defi;
      var actionsHtml = '';

      if (item.statut === 'en_cours') {
        actionsHtml =
          '<button type="button" class="btn btn-success btn-sm" data-finish-defi="' + global.EcoUI.escapeHtml(d.id) + '">Terminer (+' + d.points + ' pts)</button>' +
          '<button type="button" class="btn btn-danger-outline btn-sm" data-abandon-defi="' + global.EcoUI.escapeHtml(d.id) + '">Abandonner</button>';
      } else if (item.statut === 'abandonne') {
        actionsHtml =
          '<button type="button" class="btn btn-primary btn-sm" data-resume-defi="' + global.EcoUI.escapeHtml(d.id) + '">Reprendre le défi</button>';
      } else {
        actionsHtml =
          '<span class="pill pill-statut-termine">Validé (+' + d.points + ' pts acquis)</span>';
      }

      return (
        '<article class="card parcours-item">' +
          '<div class="parcours-item-top">' +
            '<div class="challenge-card-badges-left">' +
              global.EcoUI.renderCategoryPill(d.categorie) +
              global.EcoUI.renderDifficultyPill(d.difficulte) +
              '<span class="pill pill-statut-' + global.EcoUI.escapeHtml(item.statut) + '">' + global.EcoUI.escapeHtml(global.EcoUI.getStatusLabel(item.statut)) + '</span>' +
            '</div>' +
            global.EcoUI.renderPointsPill(d.points) +
          '</div>' +
          '<h3>' + global.EcoUI.escapeHtml(d.titre) + '</h3>' +
          '<p style="margin:0;color:var(--text-muted);font-size:0.92rem;">' + global.EcoUI.escapeHtml(d.resume) + '</p>' +
          '<div style="font-size:0.83rem;color:var(--text-muted);">Durée estimée : <strong>' + global.EcoUI.escapeHtml(d.dureeLabel) + '</strong> &middot; Mise à jour : ' + global.EcoUI.escapeHtml(item.dateMaj) + '</div>' +
          '<div class="parcours-item-actions">' + actionsHtml + '</div>' +
        '</article>'
      );
    }).join('');

    listEl.querySelectorAll('[data-finish-defi]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-finish-defi');
        var defi = global.EcoData.DEFIS.find(function (d) { return d.id === id; });
        var result = global.EcoStorage.setDefiStatut(id, 'termine');
        global.EcoUI.updateNavCount();
        global.EcoUI.showToast('Bravo ! +' + (defi ? defi.points : 0) + ' points ajoutés à votre profil.');
        result.newlyUnlockedBadges.forEach(function (badge) {
          global.EcoUI.showToast('Nouveau badge débloqué : ' + badge.nom + ' !');
        });
        renderAll();
      });
    });

    listEl.querySelectorAll('[data-abandon-defi]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-abandon-defi');
        var defi = global.EcoData.DEFIS.find(function (d) { return d.id === id; });
        openConfirmModal(
          'Abandonner ce défi ?',
          'Le défi « ' + (defi ? defi.titre : '') + ' » sera déplacé dans les défis abandonnés. Vous pourrez le reprendre plus tard.',
          function () {
            global.EcoStorage.setDefiStatut(id, 'abandonne');
            global.EcoUI.updateNavCount();
            global.EcoUI.showToast('Défi marqué comme abandonné.', 'warning');
            renderAll();
          }
        );
      });
    });

    listEl.querySelectorAll('[data-resume-defi]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-resume-defi');
        global.EcoStorage.setDefiStatut(id, 'en_cours');
        global.EcoUI.updateNavCount();
        global.EcoUI.showToast('Défi remis en cours !');
        renderAll();
      });
    });
  }
})(window);
