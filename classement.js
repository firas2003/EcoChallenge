/**
 * EcoChallenge — Classement ludique (classement.html)
 * Tri décroissant via Array.sort(), calcul des rangs, podium des 3 premiers
 * et intégration dynamique du profil local de l'utilisateur.
 */
(function (global) {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    if (!global.EcoData || !global.EcoUI || !global.EcoStorage) return;

    initProfileForm();
    renderLeaderboard();
  });

  function initProfileForm() {
    var form = document.getElementById('profile-form');
    var input = document.getElementById('profile-name-input');
    var errorEl = document.getElementById('profile-name-error');
    if (!form || !input) return;

    input.value = global.EcoStorage.getProfile().nom;

    input.addEventListener('input', function () {
      input.removeAttribute('aria-invalid');
      if (errorEl) errorEl.textContent = '';
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var val = input.value.trim();

      if (val.length < 2 || val.length > 30) {
        input.setAttribute('aria-invalid', 'true');
        if (errorEl) {
          errorEl.textContent = 'Veuillez saisir un pseudo entre 2 et 30 caractères.';
        }
        input.focus();
        return;
      }

      global.EcoStorage.saveProfile(val);
      global.EcoUI.showToast('Pseudo local mis à jour dans le classement !');
      renderLeaderboard();
    });
  }

  function buildRankedParticipants() {
    var stats = global.EcoStorage.computeStats();
    var profile = global.EcoStorage.getProfile();

    var list = global.EcoData.PARTICIPANTS_FICTIFS.map(function (p) {
      return {
        id: p.id,
        nom: p.nom,
        filiere: p.filiere,
        points: p.points,
        defisTermines: p.defisTermines,
        isCurrentUser: false
      };
    });

    list.push({
      id: 'local-user',
      nom: profile.nom,
      filiere: profile.filiere,
      points: stats.totalPoints,
      defisTermines: stats.terminesCount,
      isCurrentUser: true
    });

    list.sort(function (a, b) {
      if (b.points !== a.points) return b.points - a.points;
      if (b.defisTermines !== a.defisTermines) return b.defisTermines - a.defisTermines;
      return a.nom.localeCompare(b.nom, 'fr');
    });

    // Attribution des rangs (avec gestion des ex æquo sur les points)
    for (var i = 0; i < list.length; i += 1) {
      if (i > 0 && list[i].points === list[i - 1].points) {
        list[i].rang = list[i - 1].rang;
      } else {
        list[i].rang = i + 1;
      }
    }

    return list;
  }

  function renderLeaderboard() {
    var ranked = buildRankedParticipants();
    renderUserSummary(ranked);
    renderPodium(ranked.slice(0, 3));
    renderTable(ranked);
  }

  function renderUserSummary(ranked) {
    var summaryEl = document.getElementById('user-rank-summary');
    if (!summaryEl) return;

    var userEntry = ranked.find(function (p) { return p.isCurrentUser; });
    if (!userEntry) return;

    summaryEl.innerHTML =
      'Votre position actuelle : <strong>#' + userEntry.rang + '</strong> sur ' + ranked.length +
      ' &middot; <strong>' + userEntry.points + ' pts</strong> (' + userEntry.defisTermines + ' défi' + (userEntry.defisTermines > 1 ? 's' : '') + ' terminé' + (userEntry.defisTermines > 1 ? 's' : '') + ')';
  }

  function renderPodium(topThree) {
    var podiumEl = document.getElementById('podium-grid');
    if (!podiumEl) return;

    podiumEl.innerHTML = topThree.map(function (participant, idx) {
      var position = idx + 1;
      var userTag = participant.isCurrentUser
        ? '<span class="pill pill-statut-termine">Votre profil local</span>'
        : '<span class="pill pill-sim">Participant simulé</span>';

      return (
        '<article class="card podium-card podium-rank-' + position + '">' +
          '<div class="podium-medal" aria-label="Position ' + position + '">#' + participant.rang + '</div>' +
          '<h3>' + global.EcoUI.escapeHtml(participant.nom) + '</h3>' +
          '<span class="podium-points">' + participant.points + ' pts</span>' +
          '<span style="font-size:0.86rem;color:var(--text-muted);">' + participant.defisTermines + ' défi' + (participant.defisTermines > 1 ? 's' : '') + ' terminé' + (participant.defisTermines > 1 ? 's' : '') + '</span>' +
          userTag +
        '</article>'
      );
    }).join('');
  }

  function renderTable(ranked) {
    var tbody = document.getElementById('leaderboard-body');
    if (!tbody) return;

    tbody.innerHTML = ranked.map(function (p) {
      var rowClass = p.isCurrentUser ? ' class="row-current-user"' : '';
      var badge = p.isCurrentUser
        ? '<span class="pill pill-statut-termine">Vous</span>'
        : '<span class="pill pill-sim">Simulation</span>';

      return (
        '<tr' + rowClass + '>' +
          '<td><strong>#' + p.rang + '</strong></td>' +
          '<td>' + global.EcoUI.escapeHtml(p.nom) + ' ' + badge + '</td>' +
          '<td>' + global.EcoUI.escapeHtml(p.filiere) + '</td>' +
          '<td>' + p.defisTermines + '</td>' +
          '<td><strong>' + p.points + ' pts</strong></td>' +
        '</tr>'
      );
    }).join('');
  }
})(window);
