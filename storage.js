/**
 * EcoChallenge — Gestion de la persistance locale (LocalStorage)
 * Toutes les sauvegardes restent strictement locales dans le navigateur.
 */
(function (global) {
  'use strict';

  var KEYS = {
    PARCOURS: 'ecochallenge_parcours_v1',
    PROFILE: 'ecochallenge_profile_v1',
    QUIZ: 'ecochallenge_quiz_v1',
    MESSAGES: 'ecochallenge_messages_v1'
  };

  var DEFAULT_PROFILE = {
    nom: 'Vous (Éco-étudiant)',
    filiere: 'Profil local (navigateur)'
  };

  function safeRead(key, fallback) {
    try {
      var raw = global.localStorage.getItem(key);
      if (raw === null) return fallback;
      return JSON.parse(raw);
    } catch (err) {
      return fallback;
    }
  }

  function safeWrite(key, value) {
    try {
      global.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (err) {
      return false;
    }
  }

  function formatTodayISO() {
    var d = new Date();
    var yyyy = d.getFullYear();
    var mm = String(d.getMonth() + 1).padStart(2, '0');
    var dd = String(d.getDate()).padStart(2, '0');
    return yyyy + '-' + mm + '-' + dd;
  }

  function cloneObject(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  /**
   * Initialise les données de démonstration au tout premier chargement
   * si aucune donnée n'est encore enregistrée dans LocalStorage.
   */
  function initIfEmpty() {
    var existing = safeRead(KEYS.PARCOURS, null);
    if (existing === null && global.EcoData && global.EcoData.DEMO_INITIAL_PARCOURS) {
      safeWrite(KEYS.PARCOURS, cloneObject(global.EcoData.DEMO_INITIAL_PARCOURS));
    }
    var profile = safeRead(KEYS.PROFILE, null);
    if (profile === null) {
      safeWrite(KEYS.PROFILE, cloneObject(DEFAULT_PROFILE));
    }
  }

  function getParcours() {
    initIfEmpty();
    var data = safeRead(KEYS.PARCOURS, {});
    return data && typeof data === 'object' ? data : {};
  }

  function saveParcours(parcours) {
    return safeWrite(KEYS.PARCOURS, parcours);
  }

  function getDefiStatut(defiId) {
    var parcours = getParcours();
    return parcours[defiId] ? parcours[defiId].statut : null;
  }

  function getUnlockedBadges(points) {
    var badges = (global.EcoData && global.EcoData.BADGES) || [];
    return badges.filter(function (badge) {
      return points >= badge.seuilPoints;
    });
  }

  function computeStats() {
    var parcours = getParcours();
    var defis = (global.EcoData && global.EcoData.DEFIS) || [];
    var badges = (global.EcoData && global.EcoData.BADGES) || [];
    var maxPoints = (global.EcoData && global.EcoData.OBJECTIF_POINTS_MAX) || 800;

    var totalPoints = 0;
    var enCoursCount = 0;
    var terminesCount = 0;
    var abandonnesCount = 0;

    defis.forEach(function (defi) {
      var entry = parcours[defi.id];
      if (!entry) return;
      if (entry.statut === 'en_cours') {
        enCoursCount += 1;
      } else if (entry.statut === 'termine') {
        terminesCount += 1;
        totalPoints += defi.points;
      } else if (entry.statut === 'abandonne') {
        abandonnesCount += 1;
      }
    });

    var unlockedBadges = getUnlockedBadges(totalPoints);
    var nextBadge = badges.find(function (b) {
      return totalPoints < b.seuilPoints;
    }) || null;

    var progressPercent = Math.min(100, Math.round((totalPoints / maxPoints) * 100));

    return {
      totalPoints: totalPoints,
      maxPoints: maxPoints,
      progressPercent: progressPercent,
      enCoursCount: enCoursCount,
      terminesCount: terminesCount,
      abandonnesCount: abandonnesCount,
      unlockedBadges: unlockedBadges,
      nextBadge: nextBadge
    };
  }

  function setDefiStatut(defiId, newStatut) {
    var beforeStats = computeStats();
    var beforeIds = beforeStats.unlockedBadges.map(function (b) { return b.id; });

    var parcours = getParcours();
    var previousStatut = parcours[defiId] ? parcours[defiId].statut : null;

    parcours[defiId] = {
      statut: newStatut,
      dateMaj: formatTodayISO()
    };
    saveParcours(parcours);

    var afterStats = computeStats();
    var newlyUnlockedBadges = afterStats.unlockedBadges.filter(function (badge) {
      return beforeIds.indexOf(badge.id) === -1;
    });

    return {
      previousStatut: previousStatut,
      newStatut: newStatut,
      totalPoints: afterStats.totalPoints,
      newlyUnlockedBadges: newlyUnlockedBadges
    };
  }

  function resetDemoData() {
    if (global.EcoData && global.EcoData.DEMO_INITIAL_PARCOURS) {
      safeWrite(KEYS.PARCOURS, cloneObject(global.EcoData.DEMO_INITIAL_PARCOURS));
    } else {
      safeWrite(KEYS.PARCOURS, {});
    }
    return computeStats();
  }

  function getProfile() {
    initIfEmpty();
    var profile = safeRead(KEYS.PROFILE, DEFAULT_PROFILE);
    if (!profile || typeof profile.nom !== 'string' || !profile.nom.trim()) {
      return cloneObject(DEFAULT_PROFILE);
    }
    return profile;
  }

  function saveProfile(nom) {
    var cleanName = String(nom || '').trim();
    var nextProfile = {
      nom: cleanName || DEFAULT_PROFILE.nom,
      filiere: DEFAULT_PROFILE.filiere
    };
    safeWrite(KEYS.PROFILE, nextProfile);
    return nextProfile;
  }

  function getQuizResult() {
    return safeRead(KEYS.QUIZ, null);
  }

  function saveQuizResult(score, total) {
    var result = {
      score: score,
      total: total,
      date: formatTodayISO()
    };
    safeWrite(KEYS.QUIZ, result);
    return result;
  }

  function getContactMessages() {
    var list = safeRead(KEYS.MESSAGES, []);
    return Array.isArray(list) ? list : [];
  }

  function addContactMessage(payload) {
    var list = getContactMessages();
    var item = {
      id: 'msg-' + Date.now(),
      nom: payload.nom,
      email: payload.email,
      sujet: payload.sujet,
      message: payload.message,
      date: formatTodayISO()
    };
    list.unshift(item);
    safeWrite(KEYS.MESSAGES, list.slice(0, 10));
    return item;
  }

  global.EcoStorage = {
    initIfEmpty: initIfEmpty,
    getParcours: getParcours,
    getDefiStatut: getDefiStatut,
    setDefiStatut: setDefiStatut,
    computeStats: computeStats,
    resetDemoData: resetDemoData,
    getProfile: getProfile,
    saveProfile: saveProfile,
    getQuizResult: getQuizResult,
    saveQuizResult: saveQuizResult,
    getContactMessages: getContactMessages,
    addContactMessage: addContactMessage
  };
})(window);
