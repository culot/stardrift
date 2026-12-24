/** @type {Record<string, Record<string, string>>} */
const translations = {
  en: {},
  fr: {
    "SESSION COMPLETE":"SESSION TERMINÉE","TAKE YOUR TIME":"PRENEZ VOTRE TEMPS","READY TO BREATHE":"PRÊT À RESPIRER",
    "5 SECONDS IN · 5 SECONDS OUT":"5 SECONDES D'INSPIRATION · 5 SECONDES D'EXPIRATION",
    "PAUSED":"EN PAUSE","INHALE":"INSPIREZ","EXHALE":"EXPIREZ","RESUME WHEN READY":"REPRENEZ QUAND VOUS VOULEZ",
    "{seconds} SECONDS":"{seconds} SECONDES","READY WHEN YOU ARE":"PRÊT QUAND VOUS LE SEREZ",
    "SESSION ACTIVE":"SESSION EN COURS","JOURNEY PAUSED":"VOYAGE EN PAUSE","JOURNEY ENDED":"VOYAGE TERMINÉ",
    "JOURNEY COMPLETE":"VOYAGE ACHEVÉ","START ANOTHER JOURNEY":"COMMENCER UN AUTRE VOYAGE"
  },
  fr: {
    "MILKY WAY EXPLORER":"EXPLORATEUR DE LA VOIE LACTÉE","SETTINGS":"PARAMÈTRES","LANGUAGE":"LANGUE",
    "A MOMENT TO WONDER":"UN INSTANT POUR S'ÉMERVEILLER","SEARCH":"RECHERCHE","GO":"OK",
    "VIEW & LAYERS":"VUE ET CALQUES","GALAXY":"GALAXIE","SOLAR SYSTEM":"SYSTÈME SOLAIRE",
    "OBJECT TO FOCUS":"OBJET À OBSERVER","DRIFT MODE":"MODE DÉRIVE",
    "A quiet journey through space, at your own pace.":"Un voyage paisible dans l'espace, à votre rythme.",
    "GUIDED BREATHING":"RESPIRATION GUIDÉE","AMBIENT SOUND":"AMBIANCE SONORE","JOURNEY":"VOYAGE",
    "SESSION LENGTH":"DURÉE DE LA SESSION","BEGIN JOURNEY":"COMMENCER LE VOYAGE","PAUSE":"PAUSE",
    "RESUME":"REPRENDRE","END":"TERMINER","OBJECT INFORMATION":"INFORMATIONS SUR L'OBJET",
    "No object selected":"Aucun objet sélectionné","Select a star or another object to inspect it.":"Sélectionnez une étoile ou un autre objet pour l'observer.",
    "MAP LEGEND":"LÉGENDE","Gaia DR3 catalogue stars":"Étoiles du catalogue Gaia DR3",
    "Procedural spiral-arm stars":"Étoiles procédurales des bras spiraux","Famous comets and illustrative tails":"Comètes célèbres et queues illustratives",
    "Globular and open star clusters":"Amas globulaires et ouverts",
    "Planet and comet scales are illustrative; comet orbits and tails are schematic.":"Les tailles des planètes et comètes sont illustratives ; leurs orbites et queues sont schématiques.",
    "CHOOSE A VIEW":"CHOISIR UNE VUE","SHOWER THOUGHTS":"PENSÉES À MÉDITER","THOUGHT NAVIGATION":"Navigation entre les pensées",
    "PREVIOUS THOUGHT":"Pensée précédente","NEXT THOUGHT":"Pensée suivante",
    "Gaia DR3 source_id… or object name":"source_id Gaia DR3… ou nom d'objet"
  },
  de: {
    "SESSION COMPLETE":"SITZUNG ABGESCHLOSSEN","TAKE YOUR TIME":"LASS DIR ZEIT","READY TO BREATHE":"BEREIT ZUM ATMEN",
    "5 SECONDS IN · 5 SECONDS OUT":"5 SEKUNDEN EINATMEN · 5 SEKUNDEN AUSATMEN",
    "PAUSED":"PAUSIERT","INHALE":"EINATMEN","EXHALE":"AUSATMEN","RESUME WHEN READY":"WEITER, WENN DU BEREIT BIST",
    "{seconds} SECONDS":"{seconds} SEKUNDEN","READY WHEN YOU ARE":"BEREIT, WENN DU ES BIST",
    "SESSION ACTIVE":"SITZUNG LÄUFT","JOURNEY PAUSED":"REISE PAUSIERT","JOURNEY ENDED":"REISE BEENDET",
    "JOURNEY COMPLETE":"REISE ABGESCHLOSSEN","START ANOTHER JOURNEY":"NEUE REISE BEGINNEN"
  },
    "MILKY WAY EXPLORER":"MILCHSTRASSEN-EXPLORER","SETTINGS":"EINSTELLUNGEN","LANGUAGE":"SPRACHE",
    "A MOMENT TO WONDER":"EIN MOMENT ZUM STAUNEN","SEARCH":"SUCHE","GO":"LOS",
    "VIEW & LAYERS":"ANSICHT & EBENEN","GALAXY":"GALAXIE","SOLAR SYSTEM":"SONNENSYSTEM",
    "OBJECT TO FOCUS":"OBJEKT IM FOKUS","DRIFT MODE":"DRIFT-MODUS",
    "A quiet journey through space, at your own pace.":"Eine ruhige Reise durch den Weltraum, in deinem eigenen Tempo.",
    "GUIDED BREATHING":"GEFÜHRTE ATMUNG","AMBIENT SOUND":"HINTERGRUNDMUSIK","JOURNEY":"REISE",
    "SESSION LENGTH":"SITZUNGSDAUER","BEGIN JOURNEY":"REISE BEGINNEN","PAUSE":"PAUSE",
    "RESUME":"FORTSETZEN","END":"BEENDEN","OBJECT INFORMATION":"OBJEKTINFORMATIONEN",
    "No object selected":"Kein Objekt ausgewählt","Select a star or another object to inspect it.":"Wähle einen Stern oder ein anderes Objekt aus, um es zu untersuchen.",
    "MAP LEGEND":"KARTENLEGENDE","Gaia DR3 catalogue stars":"Sterne aus dem Gaia-DR3-Katalog",
    "Procedural spiral-arm stars":"Prozedurale Sterne der Spiralarme","Famous comets and illustrative tails":"Bekannte Kometen und schematische Schweife",
    "Globular and open star clusters":"Kugelsternhaufen und offene Sternhaufen",
    "Planet and comet scales are illustrative; comet orbits and tails are schematic.":"Die Größen von Planeten und Kometen sind maßstabsgetreu nur zur Veranschaulichung; Kometenbahnen und Schweife sind schematisch.",
    "CHOOSE A VIEW":"ANSICHT WÄHLEN","SHOWER THOUGHTS":"GEDANKENSPLITTER","THOUGHT NAVIGATION":"Gedanken-Navigation",
    "PREVIOUS THOUGHT":"Vorheriger Gedanke","NEXT THOUGHT":"Nächster Gedanke",
    "Gaia DR3 source_id… or object name":"Gaia-DR3-source_id… oder Objektname"
  }
};

/** Create a small, offline-first translation controller for the interface. */
export function createI18n() {
  /** @type {'en' | 'fr' | 'de'} */
  let language = "en";
  try {
    const saved = localStorage.getItem("stardrift.language");
    const preferred = (navigator.languages?.[0] || navigator.language || "en").slice(0, 2).toLowerCase();
    language = saved === "fr" || saved === "de" || saved === "en"
      ? saved
      : (preferred === "fr" || preferred === "de" ? preferred : "en");
  } catch {
    language = "en";
  }

  /** @param {string} value */
  function t(value) {
    return translations[language][value] || value;
  }

  function apply() {
    document.documentElement.lang = language;
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.getAttribute("data-i18n");
      if (key) element.textContent = t(key);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
      const key = element.getAttribute("data-i18n-placeholder");
      if (key) element.setAttribute("placeholder", t(key));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
      const key = element.getAttribute("data-i18n-aria");
      if (key) element.setAttribute("aria-label", t(key));
    });
  }

  /** @param {string} nextLanguage */
  function setLanguage(nextLanguage) {
    if (nextLanguage !== "en" && nextLanguage !== "fr" && nextLanguage !== "de") return;
    language = nextLanguage;
    try { localStorage.setItem("stardrift.language", language); } catch { /* Storage may be unavailable. */ }
    apply();
  }

  apply();
  return { t, setLanguage, getLanguage: () => language };
}
