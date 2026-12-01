/**
 * EcoChallenge — Logique de la page d'accueil (index.html)
 * Carrousel rotatif du défi de la semaine, catégories dynamiques et stats simulées.
 */
(function (global) {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    if (!global.EcoData || !global.EcoUI || !global.EcoStorage) return;

    renderGlobalStats();
    renderCategories();
    initFeaturedCarousel();
  });

  function renderGlobalStats() {
    var container = document.getElementById('global-stats-grid');
    if (!container) return;

    var stats = global.EcoData.GLOBAL_STATS_SIMULES;
    container.innerHTML = stats.map(function (item) {
      return (
        '<article class="card stat-card">' +
          '<span class="stat-value">' + global.EcoUI.escapeHtml(item.valeur) + '</span>' +
          '<span class="stat-label">' + global.EcoUI.escapeHtml(item.label) + '</span>' +
          '<span class="stat-detail">' + global.EcoUI.escapeHtml(item.detail) + '</span>' +
        '</article>'
      );
    }).join('');
  }

  function renderCategories() {
    var container = document.getElementById('categories-grid');
    if (!container) return;

    var defis = global.EcoData.DEFIS;
    var categories = global.EcoData.CATEGORIES;

    container.innerHTML = categories.map(function (cat) {
      var count = defis.filter(function (d) { return d.categorie === cat.id; }).length;
      return (
        '<a class="card card-interactive category-card" href="defis.html?categorie=' + encodeURIComponent(cat.id) + '">' +
          '<div class="category-icon pill-' + global.EcoUI.escapeHtml(cat.couleur) + '">' +
            cat.icone +
          '</div>' +
          '<h3>' + global.EcoUI.escapeHtml(cat.nom) + '</h3>' +
          '<p>' + global.EcoUI.escapeHtml(cat.description) + '</p>' +
          '<span class="category-count">' + count + ' défis disponibles &rarr;</span>' +
        '</a>'
      );
    }).join('');
  }

  function initFeaturedCarousel() {
    var root = document.getElementById('featured-carousel');
    if (!root) return;

    var featured = global.EcoData.DEFIS.filter(function (d) { return d.featured; });
    if (!featured.length) featured = global.EcoData.DEFIS.slice(0, 3);

    var currentIndex = 0;
    var timerId = null;
    var prefersReducedMotion = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var slideTitle = document.getElementById('carousel-title');
    var slideDesc = document.getElementById('carousel-desc');
    var slideBadges = document.getElementById('carousel-badges');
    var slideActionBtn = document.getElementById('carousel-action-btn');
    var slideDetailLink = document.getElementById('carousel-detail-link');
    var dotsContainer = document.getElementById('carousel-dots');
    var prevBtn = document.getElementById('carousel-prev');
    var nextBtn = document.getElementById('carousel-next');

    function renderDots() {
      if (!dotsContainer) return;
      dotsContainer.innerHTML = featured.map(function (defi, idx) {
        var activeClass = idx === currentIndex ? ' is-active' : '';
        return (
          '<button type="button" class="carousel-dot' + activeClass + '" ' +
          'aria-label="Afficher le défi vedette ' + (idx + 1) + ' : ' + global.EcoUI.escapeHtml(defi.titre) + '" ' +
          'aria-pressed="' + (idx === currentIndex ? 'true' : 'false') + '" ' +
          'data-slide-index="' + idx + '"></button>'
        );
      }).join('');
    }

    function updateActionButton(defi) {
      if (!slideActionBtn) return;
      var statut = global.EcoStorage.getDefiStatut(defi.id);
      if (statut === 'en_cours') {
        slideActionBtn.textContent = 'Déjà en cours';
        slideActionBtn.className = 'btn btn-secondary btn-sm';
        slideActionBtn.disabled = true;
      } else if (statut === 'termine') {
        slideActionBtn.textContent = 'Défi déjà terminé';
        slideActionBtn.className = 'btn btn-success btn-sm';
        slideActionBtn.disabled = true;
      } else {
        slideActionBtn.textContent = 'Relever ce défi';
        slideActionBtn.className = 'btn btn-primary btn-sm';
        slideActionBtn.disabled = false;
      }
      slideActionBtn.setAttribute('data-defi-id', defi.id);
    }

    function renderSlide() {
      var defi = featured[currentIndex];
      if (!defi) return;

      slideTitle.textContent = defi.titre;
      slideDesc.textContent = defi.resume;
      slideBadges.innerHTML =
        global.EcoUI.renderCategoryPill(defi.categorie) +
        global.EcoUI.renderDifficultyPill(defi.difficulte) +
        global.EcoUI.renderPointsPill(defi.points) +
        '<span class="pill pill-sim">' + global.EcoUI.escapeHtml(defi.dureeLabel) + '</span>';

      if (slideDetailLink) {
        slideDetailLink.href = 'defis.html?defi=' + encodeURIComponent(defi.id);
      }

      updateActionButton(defi);
      renderDots();
    }

    function goToSlide(nextIdx) {
      currentIndex = (nextIdx + featured.length) % featured.length;
      renderSlide();
    }

    function startAutoRotate() {
      if (prefersReducedMotion || timerId !== null) return;
      timerId = global.setInterval(function () {
        goToSlide(currentIndex + 1);
      }, 6000);
    }

    function stopAutoRotate() {
      if (timerId !== null) {
        global.clearInterval(timerId);
        timerId = null;
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        goToSlide(currentIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        goToSlide(currentIndex + 1);
      });
    }

    if (dotsContainer) {
      dotsContainer.addEventListener('click', function (e) {
        var dot = e.target.closest('[data-slide-index]');
        if (!dot) return;
        goToSlide(Number(dot.getAttribute('data-slide-index')));
      });
    }

    if (slideActionBtn) {
      slideActionBtn.addEventListener('click', function () {
        var defiId = slideActionBtn.getAttribute('data-defi-id');
        if (!defiId) return;
        global.EcoStorage.setDefiStatut(defiId, 'en_cours');
        global.EcoUI.updateNavCount();
        global.EcoUI.showToast('Défi ajouté à « Mon parcours » !');
        renderSlide();
      });
    }

    root.addEventListener('mouseenter', stopAutoRotate);
    root.addEventListener('mouseleave', startAutoRotate);
    root.addEventListener('focusin', stopAutoRotate);
    root.addEventListener('focusout', startAutoRotate);

    renderSlide();
    startAutoRotate();
  }
})(window);
