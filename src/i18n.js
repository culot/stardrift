/** @type {Record<string, Record<string, string>>} */
const translations = {
  en: {
    "EXPLORE":"Explore","DRIFT":"Drift","MOVE BREATHING GUIDE":"Move breathing guide","LEARN":"Learn","SETTINGS_NAV":"Settings","TUTORIAL":"Tutorial"
  },
  fr: {
    "MILKY WAY EXPLORER":"EXPLORATEUR DE LA VOIE LACTÉE","SETTINGS":"PARAMÈTRES","LANGUAGE":"LANGUE",
    "EXPLORE":"Explorer","DRIFT":"Errer","LEARN":"Apprendre","SETTINGS_NAV":"Paramètres","TUTORIAL":"Tutoriel",
    "MOON":"LUNE","MERCURY":"MERCURE","VENUS":"VÉNUS","MARS":"MARS",
    "A MOMENT TO WONDER":"UN INSTANT POUR S'ÉMERVEILLER","SEARCH":"RECHERCHE","GO":"OK",
    "VIEW & LAYERS":"VUE ET CALQUES","EARTH":"TERRE","PLANETS AND SATELLITES":"PLANÈTES ET SATELLITES","GALAXY":"GALAXIE","SOLAR SYSTEM":"SYSTÈME SOLAIRE",
    "OBSERVER LOCATION ON EARTH" :"EMPLACEMENT DE L’OBSERVATEUR SUR TERRE","LATITUDE":"LATITUDE","LONGITUDE":"LONGITUDE","APPLY LOCATION":"APPLIQUER LA POSITION","SHOW CONSTELLATIONS":"AFFICHER LES CONSTELLATIONS","SHOW NEBULA NAMES":"AFFICHER LES NOMS DES NÉBULEUSES","Constellations and nebulae":"Constellations et nébuleuses","CONSTELLATIONS":"CONSTELLATIONS","NEBULAE":"NÉBULEUSES",
    "OBJECT TO FOCUS":"OBJET À OBSERVER",
    "Earth":"Terre",
    "↳ Moon":"↳ Lune",
    "Saturn":"Saturne",
    "Jupiter":"Jupiter",
    "Mercury":"Mercure",
    "Venus":"Vénus",
    "Mars":"Mars",
    "Uranus":"Uranus",
    "Neptune":"Neptune","Planets and major satellites":"PLANÈTES ET SATELLITES PRINCIPAUX","DRIFT MODE":"MODE DÉRIVE",
    "A quiet journey through space, at your own pace.":"Un voyage paisible dans l'espace, à votre rythme.",
    "MOVE BREATHING GUIDE":"Déplacer le guide respiratoire","GUIDED BREATHING":"RESPIRATION GUIDÉE","AMBIENT SOUND":"AMBIANCE SONORE","JOURNEY":"VOYAGE",
    "SESSION LENGTH":"DURÉE DE LA SESSION","BEGIN JOURNEY":"COMMENCER LE VOYAGE","PAUSE":"PAUSE",
    "RESUME":"REPRENDRE","END":"TERMINER","OBJECT INFORMATION":"INFORMATIONS SUR L'OBJET",
    "No object selected":"Aucun objet sélectionné","Select a star or another object to inspect it.":"Sélectionnez une étoile ou un autre objet pour l'observer.",
    "MAP LEGEND":"LÉGENDE","Gaia DR3 catalogue stars":"Étoiles du catalogue Gaia DR3",
    "Procedural spiral-arm stars":"Étoiles procédurales des bras spiraux","Famous comets and illustrative tails":"Comètes célèbres et queues illustratives",
    "Globular and open star clusters":"Amas globulaires et ouverts",
    "Planet and comet scales are illustrative; comet orbits and tails are schematic.":"Les tailles des planètes et comètes sont illustratives ; leurs orbites et queues sont schématiques.",
    "CHOOSE A VIEW":"CHOISIR UNE VUE","SHOWER THOUGHTS":"PENSÉES À MÉDITER","THOUGHT NAVIGATION":"Navigation entre les pensées",
    "PREVIOUS THOUGHT":"Pensée précédente","NEXT THOUGHT":"Pensée suivante",
    "Gaia DR3 source_id… or object name":"source_id Gaia DR3… ou nom d'objet",
    "SESSION COMPLETE":"SESSION TERMINÉE","TAKE YOUR TIME":"PRENEZ VOTRE TEMPS","READY TO BREATHE":"PRÊT À RESPIRER",
    "5 SECONDS IN · 5 SECONDS OUT":"5 SECONDES D'INSPIRATION · 5 SECONDES D'EXPIRATION",
    "PAUSED":"EN PAUSE","INHALE":"INSPIREZ","EXHALE":"EXPIREZ","RESUME WHEN READY":"REPRENEZ QUAND VOUS VOULEZ",
    "{seconds} SECONDS":"{seconds} SECONDES","READY WHEN YOU ARE":"PRÊT QUAND VOUS LE SEREZ",
    "SESSION ACTIVE":"SESSION EN COURS","JOURNEY PAUSED":"VOYAGE EN PAUSE","JOURNEY ENDED":"VOYAGE TERMINÉ",
    "JOURNEY COMPLETE":"VOYAGE ACHEVÉ","START ANOTHER JOURNEY":"COMMENCER UN AUTRE VOYAGE"
  },
  de: {
    "MILKY WAY EXPLORER":"MILCHSTRASSEN-EXPLORER","SETTINGS":"EINSTELLUNGEN","LANGUAGE":"SPRACHE",
    "EXPLORE":"Erkunden","DRIFT":"Driften","LEARN":"Lernen","SETTINGS_NAV":"Einstellungen","TUTORIAL":"Tutorial",
    "MOON":"MOND","MERCURY":"MERKUR","VENUS":"VENUS","MARS":"MARS",
    "A MOMENT TO WONDER":"EIN MOMENT ZUM STAUNEN","SEARCH":"SUCHE","GO":"LOS",
    "VIEW & LAYERS":"ANSICHT & EBENEN","EARTH":"ERDE","PLANETS AND SATELLITES":"PLANETEN UND MONDE","GALAXY":"GALAXIE","SOLAR SYSTEM":"SONNENSYSTEM",
    "OBSERVER LOCATION ON EARTH" :"BEOBACHTUNGSORT AUF DER ERDE","LATITUDE":"BREITENGRAD","LONGITUDE":"LÄNGENGRAD","APPLY LOCATION":"STANDORT ÜBERNEHMEN","SHOW CONSTELLATIONS":"STERNBILDER ANZEIGEN","SHOW NEBULA NAMES":"NEBELNAMEN ANZEIGEN","Constellations and nebulae":"Sternbilder und Nebel","CONSTELLATIONS":"STERNBILDER","NEBULAE":"NEBEL",
    "OBJECT TO FOCUS":"OBJEKT IM FOKUS",
    "Earth":"Erde",
    "↳ Moon":"↳ Mond",
    "Saturn":"Saturn",
    "Jupiter":"Jupiter",
    "Mercury":"Merkur",
    "Venus":"Venus",
    "Mars":"Mars",
    "Uranus":"Uranus",
    "Neptune":"Neptun","Planets and major satellites":"PLANETEN UND WICHTIGE MONDE","DRIFT MODE":"DRIFT-MODUS",
    "A quiet journey through space, at your own pace.":"Eine ruhige Reise durch den Weltraum, in deinem eigenen Tempo.",
    "MOVE BREATHING GUIDE":"Atemhilfe verschieben","GUIDED BREATHING":"GEFÜHRTE ATMUNG","AMBIENT SOUND":"HINTERGRUNDMUSIK","JOURNEY":"REISE",
    "SESSION LENGTH":"SITZUNGSDAUER","BEGIN JOURNEY":"REISE BEGINNEN","PAUSE":"PAUSE",
    "RESUME":"FORTSETZEN","END":"BEENDEN","OBJECT INFORMATION":"OBJEKTINFORMATIONEN",
    "No object selected":"Kein Objekt ausgewählt","Select a star or another object to inspect it.":"Wähle einen Stern oder ein anderes Objekt aus, um es zu untersuchen.",
    "MAP LEGEND":"KARTENLEGENDE","Gaia DR3 catalogue stars":"Sterne aus dem Gaia-DR3-Katalog",
    "Procedural spiral-arm stars":"Prozedurale Sterne der Spiralarme","Famous comets and illustrative tails":"Bekannte Kometen und schematische Schweife",
    "Globular and open star clusters":"Kugelsternhaufen und offene Sternhaufen",
    "Planet and comet scales are illustrative; comet orbits and tails are schematic.":"Die Größen von Planeten und Kometen sind nur zur Veranschaulichung; Kometenbahnen und Schweife sind schematisch.",
    "CHOOSE A VIEW":"ANSICHT WÄHLEN","SHOWER THOUGHTS":"GEDANKENSPLITTER","THOUGHT NAVIGATION":"Gedanken-Navigation",
    "PREVIOUS THOUGHT":"Vorheriger Gedanke","NEXT THOUGHT":"Nächster Gedanke",
    "Gaia DR3 source_id… or object name":"Gaia-DR3-source_id… oder Objektname",
    "SESSION COMPLETE":"SITZUNG ABGESCHLOSSEN","TAKE YOUR TIME":"LASS DIR ZEIT","READY TO BREATHE":"BEREIT ZUM ATMEN",
    "5 SECONDS IN · 5 SECONDS OUT":"5 SEKUNDEN EINATMEN · 5 SEKUNDEN AUSATMEN",
    "PAUSED":"PAUSIERT","INHALE":"EINATMEN","EXHALE":"AUSATMEN","RESUME WHEN READY":"WEITER, WENN DU BEREIT BIST",
    "{seconds} SECONDS":"{seconds} SEKUNDEN","READY WHEN YOU ARE":"BEREIT, WENN DU ES BIST",
    "SESSION ACTIVE":"SITZUNG LÄUFT","JOURNEY PAUSED":"REISE PAUSIERT","JOURNEY ENDED":"REISE BEENDET",
    "JOURNEY COMPLETE":"REISE ABGESCHLOSSEN","START ANOTHER JOURNEY":"NEUE REISE BEGINNEN"
  }
};


// Content translations: Shower Thoughts and astronomical object descriptions.
Object.assign(translations.fr, {"WIDGET":"Widget"});
Object.assign(translations.fr, {
  "Sun":"Soleil","Earth":"Terre","Moon":"Lune","Mercury":"Mercure","Venus":"Vénus","Mars":"Mars","Jupiter":"Jupiter","Saturn":"Saturne","Uranus":"Uranus","Neptune":"Neptune","Pluto":"Pluton","Io":"Io","Europa":"Europe","Ganymede":"Ganymède","Callisto":"Callisto","Enceladus":"Encelade","Titan":"Titan","Deep space":"Espace profond","Interplanetary space":"Espace interplanétaire",
  "If we counted the Sun’s age in galactic years, it would be about 20. Dinosaurs appeared roughly one galactic year ago.": "Si l’on comptait l’âge du Soleil en années galactiques, il en aurait environ 20. Les dinosaures sont apparus il y a à peu près une année galactique.",
  "Sunlight takes about 8 minutes and 20 seconds to reach Earth. When you see the Sun, you see it as it was a little while ago.": "La lumière du Soleil met environ 8 minutes et 20 secondes à atteindre la Terre. Quand vous regardez le Soleil, vous le voyez donc tel qu’il était un peu plus tôt.",
  "The Moon is slowly drifting away from Earth by about 3.8 centimetres every year.": "La Lune s’éloigne lentement de la Terre, d’environ 3,8 centimètres chaque année.",
  "The Sun travels around the Milky Way at roughly 230 kilometres per second, carrying the whole Solar System with it.": "Le Soleil parcourt la Voie lactée à environ 230 kilomètres par seconde, entraînant tout le Système solaire avec lui.",
  "When you look at the Andromeda Galaxy, you see it as it was about 2.5 million years ago.": "Quand vous observez la galaxie d’Andromède, vous la voyez telle qu’elle était il y a environ 2,5 millions d’années.",
  "A year on Pluto lasts 248 Earth years. It has not yet completed one full orbit since its discovery in 1930.": "Une année sur Pluton dure 248 années terrestres. Depuis sa découverte en 1930, la planète naine n’a pas encore achevé une seule orbite complète.",
  "A day on Venus is longer than its year: one rotation takes about 243 Earth days, while one orbit takes about 225.": "Sur Vénus, une journée est plus longue qu’une année : une rotation dure environ 243 jours terrestres, contre 225 jours pour une orbite.",
  "Earth is moving around the Sun at about 30 kilometres per second. You are travelling through space even while sitting still.": "La Terre tourne autour du Soleil à environ 30 kilomètres par seconde. Même immobile, vous voyagez donc à travers l’espace.",
  "A day on Mercury, measured from one sunrise to the next, lasts 176 Earth days. Its year is only 88 days long.": "Sur Mercure, un jour solaire — d’un lever de Soleil au suivant — dure 176 jours terrestres. Son année ne dure que 88 jours.",
  "Mercury has almost no atmosphere to retain heat. Its surface can swing from about 430°C in daylight to −180°C at night.": "Mercure possède une atmosphère presque inexistante pour retenir la chaleur. Sa surface passe d’environ 430 °C le jour à −180 °C la nuit.",
  "Jupiter spins so quickly that a day there lasts just under 10 hours, despite the planet being more than 11 times wider than Earth.": "Jupiter tourne si vite qu’une journée y dure un peu moins de 10 heures, alors que la planète est plus de 11 fois plus large que la Terre.",
  "Jupiter’s Great Red Spot is a gigantic storm that has been observed for almost two centuries. It is wider than Earth.": "La Grande Tache rouge de Jupiter est une gigantesque tempête observée depuis près de deux siècles. Elle est plus large que la Terre.",
  "Ganymede, a moon of Jupiter, is larger than the planet Mercury. It even has its own magnetic field.": "Ganymède, une lune de Jupiter, est plus grande que la planète Mercure. Elle possède même son propre champ magnétique.",
  "Beneath Europa’s icy crust may lie a global ocean containing more water than all of Earth’s oceans combined.": "Sous la croûte glacée d’Europe pourrait se trouver un océan mondial contenant davantage d’eau que tous les océans terrestres réunis.",
  "Saturn’s moon Enceladus sprays plumes of water ice into space. Some of that material feeds one of Saturn’s rings.": "Encelade, une lune de Saturne, projette dans l’espace des panaches de glace d’eau. Une partie de cette matière alimente l’un des anneaux de Saturne.",
  "Titan, Saturn’s largest moon, has rivers, lakes and seas — but they are filled with liquid methane and ethane rather than water.": "Titan, la plus grande lune de Saturne, possède des rivières, des lacs et des mers — mais ils sont remplis de méthane et d’éthane liquides plutôt que d’eau.",
  "Saturn’s rings are made mostly of water ice, from tiny grains to chunks many metres across.": "Les anneaux de Saturne sont principalement composés de glace d’eau, depuis de minuscules grains jusqu’à des blocs de plusieurs mètres.",
  "Saturn’s average density is lower than water’s. That does not mean it could literally float in any real ocean, but it is a remarkable property for a giant planet.": "La densité moyenne de Saturne est inférieure à celle de l’eau. Cela ne signifie pas qu’elle pourrait réellement flotter dans un océan, mais c’est une propriété étonnante pour une planète géante.",
  "Uranus is tilted by about 98 degrees, so it essentially rolls around the Sun on its side.": "L’axe d’Uranus est incliné d’environ 98 degrés : la planète semble donc rouler sur le côté autour du Soleil.",
  "Because Uranus is so tilted and takes 84 Earth years to orbit the Sun, each season lasts about 21 years.": "En raison de sa forte inclinaison et de ses 84 années terrestres de révolution, chaque saison sur Uranus dure environ 21 ans.",
  "Neptune has some of the fastest winds measured in the Solar System, reaching over 2,000 kilometres per hour.": "Neptune connaît certains des vents les plus rapides mesurés dans le Système solaire, avec des pointes dépassant 2 000 kilomètres par heure.",
  "Neptune’s position was predicted mathematically from irregularities in Uranus’s orbit before a telescope confirmed the planet.": "La position de Neptune a été prédite mathématiquement à partir d’irrégularités dans l’orbite d’Uranus, avant que la planète ne soit confirmée au télescope.",
  "Sunsets on Mars can appear blue near the Sun. Its fine dust scatters light differently from the dust in Earth’s atmosphere.": "Sur Mars, les couchers de Soleil peuvent paraître bleus près du Soleil. Sa fine poussière diffuse la lumière différemment de celle de l’atmosphère terrestre.",
  "Olympus Mons on Mars rises about 22 kilometres above the surrounding plains — nearly three times the height of Everest.": "Sur Mars, le mont Olympe s’élève à environ 22 kilomètres au-dessus des plaines environnantes, soit près de trois fois la hauteur de l’Everest.",
  "Valles Marineris, a vast canyon system on Mars, stretches for roughly 4,000 kilometres. It would span much of the United States.": "Valles Marineris, un immense système de canyons martien, s’étend sur environ 4 000 kilomètres. Il couvrirait une grande partie des États-Unis.",
  "Mars has two tiny moons, Phobos and Deimos. Phobos is slowly spiralling inward and may eventually break apart.": "Mars possède deux minuscules lunes, Phobos et Déimos. Phobos se rapproche lentement de la planète et pourrait finir par se désagréger.",
  "Pluto and its large moon Charon orbit a point in space that lies outside Pluto itself. They behave a little like a double world.": "Pluton et sa grande lune Charon tournent autour d’un point situé à l’extérieur de Pluton. Elles forment en quelque sorte un monde double.",
  "Pluto’s thin atmosphere can partly freeze and settle onto its surface as the dwarf planet moves farther from the Sun.": "La fine atmosphère de Pluton peut en partie geler et se déposer à sa surface lorsque la planète naine s’éloigne du Soleil.",
  "Ceres is the largest object in the asteroid belt — and is massive enough for gravity to have pulled it into a nearly round shape.": "Cérès est le plus grand objet de la ceinture d’astéroïdes. Sa masse est suffisante pour que la gravité lui ait donné une forme presque sphérique.",
  "The entire asteroid belt contains less than five per cent of the Moon’s mass. Despite the dramatic images, it is mostly empty space.": "La ceinture d’astéroïdes entière représente moins de 5 % de la masse de la Lune. Malgré les images spectaculaires, elle est essentiellement constituée de vide.",
  "Halley’s Comet returns to the inner Solar System about once every 75 to 76 years. Its next expected visit is in 2061.": "La comète de Halley revient dans le Système solaire interne environ tous les 75 à 76 ans. Son prochain passage est prévu en 2061.",
  "A comet’s tails do not simply trail behind it. They point generally away from the Sun, pushed by sunlight and the solar wind.": "Les queues d’une comète ne traînent pas simplement derrière elle. Elles pointent généralement à l’opposé du Soleil, sous l’effet de la lumière et du vent solaires.",
  "Moonlight takes about 1.3 seconds to reach Earth. Even the nearest world is not quite as close as it feels.": "La lumière de la Lune met environ 1,3 seconde à atteindre la Terre. Même le monde le plus proche est un peu plus loin qu’il n’y paraît.",
  "The Moon keeps nearly the same face turned toward Earth because it rotates once in almost exactly the time it takes to orbit us.": "La Lune nous présente presque toujours la même face, car elle tourne sur elle-même en presque exactement le même temps qu’elle met à orbiter autour de la Terre.",
  "The Moon has moonquakes. Some are caused by Earth’s gravity tugging on the lunar interior.": "La Lune connaît des séismes lunaires. Certains sont provoqués par l’attraction gravitationnelle de la Terre sur son intérieur.",
  "The Sun contains about 99.86 per cent of all the mass in the Solar System. Everything else — planets, moons, asteroids and comets — shares the tiny remainder.": "Le Soleil contient environ 99,86 % de toute la masse du Système solaire. Tout le reste — planètes, lunes, astéroïdes et comètes — se partage la petite fraction restante.",
  "Jupiter is about two and a half times as massive as all the other planets combined.": "Jupiter est environ deux fois et demie plus massive que toutes les autres planètes réunies.",
  "Earth’s seasons are caused mainly by the tilt of its axis, not by changes in its distance from the Sun.": "Les saisons sur Terre sont principalement dues à l’inclinaison de son axe, et non aux variations de sa distance au Soleil.",
  "The Sun blows a constant stream of charged particles into space. This solar wind inflates a vast bubble around the Solar System called the heliosphere.": "Le Soleil émet en permanence un flux de particules chargées dans l’espace. Ce vent solaire gonfle une immense bulle autour du Système solaire, appelée héliosphère.",
  "Voyager 1 and Voyager 2 have both crossed the heliopause, the boundary where the solar wind gives way to the interstellar environment.": "Voyager 1 et Voyager 2 ont toutes deux franchi l’héliopause, la frontière où le vent solaire cède la place au milieu interstellaire.",
  "The supermassive black hole at the centre of the Milky Way.": "Le trou noir supermassif situé au centre de la Voie lactée.",
  "The supermassive black hole at the Galactic Centre.": "Le trou noir supermassif au centre galactique.",
  "Our star, located about 8.1 kpc from the Galactic Centre.": "Notre étoile, située à environ 8,1 kpc du centre galactique.",
  "The star at the centre of our Solar System.": "L’étoile au centre de notre Système solaire.",
  "Earth’s natural satellite. Mean distance from Earth: about 384,400 km (0.00257 AU). The Moon’s size and orbital separation are exaggerated for visibility in this view.": "Le satellite naturel de la Terre. Distance moyenne à la Terre : environ 384 400 km (0,00257 UA). Sa taille et sa distance orbitale sont exagérées pour rester visibles dans cette vue.",
  "Earth’s natural satellite · mean distance from Earth about 384,400 km (0.00257 AU). Its size and orbital separation are exaggerated for visibility.": "Le satellite naturel de la Terre · distance moyenne à la Terre : environ 384 400 km (0,00257 UA). Sa taille et sa distance orbitale sont exagérées pour rester visibles.",
  "Illustrative population of small icy bodies between roughly 30 and 55 AU.": "Représentation d’une population de petits corps glacés situés entre environ 30 et 55 UA.",
  "Approximate outer boundary of the heliosphere. No wireframe is drawn in this view.": "Limite externe approximative de l’héliosphère. Aucun maillage n’est représenté dans cette vue.",
  "Historical heliopause-crossing reference. Position is schematic, not a reconstructed trajectory.": "Repère historique du franchissement de l’héliopause. La position est schématique et ne représente pas une trajectoire reconstituée.",
  "Historical heliopause-crossing reference. Position is schematic.": "Repère historique du franchissement de l’héliopause. La position est schématique.",
  "Reference structure or historical event. Distances and geometry are illustrative.": "Structure de référence ou événement historique. Les distances et la géométrie sont illustratives.",
  "Planet · mean orbital distance {distance} AU. Inner-system spacing is visually expanded.": "Planète · distance orbitale moyenne : {distance} UA. L’espacement des planètes internes est agrandi visuellement.",
  "Solar System object<br>Distance from Sun: {distance} AU": "Objet du Système solaire<br>Distance au Soleil : {distance} UA",
  "Planet and comet scales are illustrative; comet orbits and tails are schematic.": "Les tailles des planètes et des comètes sont illustratives ; les orbites et les queues des comètes sont schématiques.",
  "Galaxy landmarks": "Repères galactiques",
  "Stars": "Étoiles",
  "Star clusters": "Amas d’étoiles",
  "Planets and major satellites": "Planètes et satellites principaux",
  "Dwarf planets & small bodies": "Planètes naines et petits corps",
  "Comets": "Comètes",
  "Spacecraft": "Vaisseaux spatiaux",
  "Heliosphere": "Héliosphère",
  "Select an object…": "Choisir un objet…",
  "Galaxy": "Galaxie",
  "Solar System": "Système solaire",
  "5 minutes": "5 minutes",
  "10 minutes": "10 minutes",
  "15 minutes": "15 minutes",
  "20 minutes": "20 minutes"
});
Object.assign(translations.de, {"WIDGET":"Widget"});
Object.assign(translations.de, {
  "Sun":"Sonne","Earth":"Erde","Moon":"Mond","Mercury":"Merkur","Venus":"Venus","Mars":"Mars","Jupiter":"Jupiter","Saturn":"Saturn","Uranus":"Uranus","Neptune":"Neptun","Pluto":"Pluto","Io":"Io","Europa":"Europa","Ganymede":"Ganymed","Callisto":"Kallisto","Enceladus":"Enceladus","Titan":"Titan","Deep space":"Tiefer Weltraum","Interplanetary space":"Interplanetarer Raum",
  "If we counted the Sun’s age in galactic years, it would be about 20. Dinosaurs appeared roughly one galactic year ago.": "Würden wir das Alter der Sonne in galaktischen Jahren zählen, wäre sie etwa 20. Dinosaurier erschienen vor ungefähr einem galaktischen Jahr.",
  "Sunlight takes about 8 minutes and 20 seconds to reach Earth. When you see the Sun, you see it as it was a little while ago.": "Das Sonnenlicht braucht etwa 8 Minuten und 20 Sekunden bis zur Erde. Wenn du die Sonne siehst, siehst du sie also so, wie sie ein wenig zuvor war.",
  "The Moon is slowly drifting away from Earth by about 3.8 centimetres every year.": "Der Mond entfernt sich jedes Jahr um etwa 3,8 Zentimeter langsam von der Erde.",
  "The Sun travels around the Milky Way at roughly 230 kilometres per second, carrying the whole Solar System with it.": "Die Sonne bewegt sich mit ungefähr 230 Kilometern pro Sekunde um die Milchstraße und nimmt das gesamte Sonnensystem mit sich.",
  "When you look at the Andromeda Galaxy, you see it as it was about 2.5 million years ago.": "Wenn du die Andromedagalaxie betrachtest, siehst du sie so, wie sie vor etwa 2,5 Millionen Jahren war.",
  "A year on Pluto lasts 248 Earth years. It has not yet completed one full orbit since its discovery in 1930.": "Ein Jahr auf Pluto dauert 248 Erdenjahre. Seit seiner Entdeckung im Jahr 1930 hat er noch keinen vollständigen Umlauf beendet.",
  "A day on Venus is longer than its year: one rotation takes about 243 Earth days, while one orbit takes about 225.": "Ein Tag auf der Venus ist länger als ihr Jahr: Eine Rotation dauert etwa 243 Erdentage, ein Umlauf dagegen nur etwa 225.",
  "Earth is moving around the Sun at about 30 kilometres per second. You are travelling through space even while sitting still.": "Die Erde bewegt sich mit etwa 30 Kilometern pro Sekunde um die Sonne. Selbst wenn du still sitzt, reist du also durch den Weltraum.",
  "A day on Mercury, measured from one sunrise to the next, lasts 176 Earth days. Its year is only 88 days long.": "Ein Sonnentag auf Merkur — von einem Sonnenaufgang bis zum nächsten — dauert 176 Erdentage. Sein Jahr dauert nur 88 Tage.",
  "Mercury has almost no atmosphere to retain heat. Its surface can swing from about 430°C in daylight to −180°C at night.": "Merkur hat fast keine Atmosphäre, die Wärme speichern könnte. Seine Oberfläche schwankt zwischen etwa 430 °C am Tag und −180 °C in der Nacht.",
  "Jupiter spins so quickly that a day there lasts just under 10 hours, despite the planet being more than 11 times wider than Earth.": "Jupiter rotiert so schnell, dass ein Tag dort knapp 10 Stunden dauert, obwohl der Planet mehr als elfmal so breit wie die Erde ist.",
  "Jupiter’s Great Red Spot is a gigantic storm that has been observed for almost two centuries. It is wider than Earth.": "Jupiters Großer Roter Fleck ist ein gewaltiger Sturm, der seit fast zwei Jahrhunderten beobachtet wird. Er ist breiter als die Erde.",
  "Ganymede, a moon of Jupiter, is larger than the planet Mercury. It even has its own magnetic field.": "Ganymed, ein Mond des Jupiter, ist größer als der Planet Merkur. Er besitzt sogar ein eigenes Magnetfeld.",
  "Beneath Europa’s icy crust may lie a global ocean containing more water than all of Earth’s oceans combined.": "Unter Europas eisiger Kruste könnte sich ein globaler Ozean befinden, der mehr Wasser enthält als alle Ozeane der Erde zusammen.",
  "Saturn’s moon Enceladus sprays plumes of water ice into space. Some of that material feeds one of Saturn’s rings.": "Saturns Mond Enceladus schleudert Fontänen aus Wassereis ins All. Ein Teil dieses Materials speist einen der Saturnringe.",
  "Titan, Saturn’s largest moon, has rivers, lakes and seas — but they are filled with liquid methane and ethane rather than water.": "Titan, Saturns größter Mond, besitzt Flüsse, Seen und Meere — allerdings aus flüssigem Methan und Ethan statt aus Wasser.",
  "Saturn’s rings are made mostly of water ice, from tiny grains to chunks many metres across.": "Saturns Ringe bestehen hauptsächlich aus Wassereis, von winzigen Körnern bis zu Brocken mit mehreren Metern Durchmesser.",
  "Saturn’s average density is lower than water’s. That does not mean it could literally float in any real ocean, but it is a remarkable property for a giant planet.": "Saturns durchschnittliche Dichte ist geringer als die von Wasser. Das bedeutet nicht, dass er tatsächlich in einem Ozean schwimmen könnte, ist für einen Gasriesen aber bemerkenswert.",
  "Uranus is tilted by about 98 degrees, so it essentially rolls around the Sun on its side.": "Die Achse des Uranus ist um etwa 98 Grad geneigt. Er rollt gewissermaßen auf der Seite um die Sonne.",
  "Because Uranus is so tilted and takes 84 Earth years to orbit the Sun, each season lasts about 21 years.": "Da Uranus so stark geneigt ist und 84 Erdenjahre für einen Umlauf benötigt, dauert jede Jahreszeit etwa 21 Jahre.",
  "Neptune has some of the fastest winds measured in the Solar System, reaching over 2,000 kilometres per hour.": "Auf Neptun gibt es einige der schnellsten gemessenen Winde im Sonnensystem; sie erreichen mehr als 2.000 Kilometer pro Stunde.",
  "Neptune’s position was predicted mathematically from irregularities in Uranus’s orbit before a telescope confirmed the planet.": "Neptuns Position wurde anhand von Unregelmäßigkeiten in Uranus’ Umlaufbahn mathematisch vorhergesagt, bevor ein Teleskop den Planeten bestätigte.",
  "Sunsets on Mars can appear blue near the Sun. Its fine dust scatters light differently from the dust in Earth’s atmosphere.": "Sonnenuntergänge auf dem Mars können in der Nähe der Sonne blau erscheinen. Sein feiner Staub streut Licht anders als Staub in der Erdatmosphäre.",
  "Olympus Mons on Mars rises about 22 kilometres above the surrounding plains — nearly three times the height of Everest.": "Der Olympus Mons auf dem Mars erhebt sich etwa 22 Kilometer über die umliegenden Ebenen — fast dreimal so hoch wie der Mount Everest.",
  "Valles Marineris, a vast canyon system on Mars, stretches for roughly 4,000 kilometres. It would span much of the United States.": "Valles Marineris, ein gewaltiges Canyonsystem auf dem Mars, erstreckt sich über ungefähr 4.000 Kilometer. Es würde einen großen Teil der USA durchqueren.",
  "Mars has two tiny moons, Phobos and Deimos. Phobos is slowly spiralling inward and may eventually break apart.": "Mars hat zwei winzige Monde, Phobos und Deimos. Phobos nähert sich langsam dem Planeten und könnte eines Tages auseinanderbrechen.",
  "Pluto and its large moon Charon orbit a point in space that lies outside Pluto itself. They behave a little like a double world.": "Pluto und sein großer Mond Charon kreisen um einen Punkt außerhalb Plutos. Zusammen bilden sie gewissermaßen eine Doppelwelt.",
  "Pluto’s thin atmosphere can partly freeze and settle onto its surface as the dwarf planet moves farther from the Sun.": "Wenn sich der Zwergplanet Pluto weiter von der Sonne entfernt, kann seine dünne Atmosphäre teilweise gefrieren und sich auf der Oberfläche ablagern.",
  "Ceres is the largest object in the asteroid belt — and is massive enough for gravity to have pulled it into a nearly round shape.": "Ceres ist das größte Objekt im Asteroidengürtel. Seine Masse reicht aus, damit die Schwerkraft es annähernd kugelförmig geformt hat.",
  "The entire asteroid belt contains less than five per cent of the Moon’s mass. Despite the dramatic images, it is mostly empty space.": "Der gesamte Asteroidengürtel enthält weniger als fünf Prozent der Mondmasse. Trotz dramatischer Bilder besteht er größtenteils aus leerem Raum.",
  "Halley’s Comet returns to the inner Solar System about once every 75 to 76 years. Its next expected visit is in 2061.": "Der Halleysche Komet kehrt etwa alle 75 bis 76 Jahre ins innere Sonnensystem zurück. Sein nächster Besuch wird für 2061 erwartet.",
  "A comet’s tails do not simply trail behind it. They point generally away from the Sun, pushed by sunlight and the solar wind.": "Kometenschweife zeigen nicht einfach nach hinten. Sie weisen im Allgemeinen von der Sonne weg und werden durch Sonnenlicht und Sonnenwind verdrängt.",
  "Moonlight takes about 1.3 seconds to reach Earth. Even the nearest world is not quite as close as it feels.": "Das Mondlicht benötigt etwa 1,3 Sekunden bis zur Erde. Selbst die nächste Welt ist also nicht ganz so nah, wie sie scheint.",
  "The Moon keeps nearly the same face turned toward Earth because it rotates once in almost exactly the time it takes to orbit us.": "Der Mond zeigt der Erde fast immer dieselbe Seite, weil seine Eigenrotation nahezu genauso lange dauert wie ein Umlauf um uns.",
  "The Moon has moonquakes. Some are caused by Earth’s gravity tugging on the lunar interior.": "Auf dem Mond gibt es Mondbeben. Einige werden durch die Anziehungskraft der Erde auf das Innere des Mondes verursacht.",
  "The Sun contains about 99.86 per cent of all the mass in the Solar System. Everything else — planets, moons, asteroids and comets — shares the tiny remainder.": "Die Sonne enthält etwa 99,86 Prozent der gesamten Masse des Sonnensystems. Alles andere — Planeten, Monde, Asteroiden und Kometen — teilt sich den winzigen Rest.",
  "Jupiter is about two and a half times as massive as all the other planets combined.": "Jupiter ist etwa zweieinhalbmal so massereich wie alle anderen Planeten zusammen.",
  "Earth’s seasons are caused mainly by the tilt of its axis, not by changes in its distance from the Sun.": "Die Jahreszeiten auf der Erde entstehen hauptsächlich durch die Neigung ihrer Achse und nicht durch Veränderungen des Abstands zur Sonne.",
  "The Sun blows a constant stream of charged particles into space. This solar wind inflates a vast bubble around the Solar System called the heliosphere.": "Die Sonne stößt ständig einen Strom geladener Teilchen ins All aus. Dieser Sonnenwind bläht eine riesige Blase um das Sonnensystem auf, die Heliosphäre genannt wird.",
  "Voyager 1 and Voyager 2 have both crossed the heliopause, the boundary where the solar wind gives way to the interstellar environment.": "Voyager 1 und Voyager 2 haben beide die Heliopause überquert — die Grenze, an der der Sonnenwind in das interstellare Umfeld übergeht.",
  "The supermassive black hole at the centre of the Milky Way.": "Das supermassereiche Schwarze Loch im Zentrum der Milchstraße.",
  "The supermassive black hole at the Galactic Centre.": "Das supermassereiche Schwarze Loch im galaktischen Zentrum.",
  "Our star, located about 8.1 kpc from the Galactic Centre.": "Unser Stern, etwa 8,1 kpc vom galaktischen Zentrum entfernt.",
  "The star at the centre of our Solar System.": "Der Stern im Zentrum unseres Sonnensystems.",
  "Earth’s natural satellite. Mean distance from Earth: about 384,400 km (0.00257 AU). The Moon’s size and orbital separation are exaggerated for visibility in this view.": "Der natürliche Satellit der Erde. Mittlere Entfernung zur Erde: etwa 384.400 km (0,00257 AE). Größe und Umlaufabstand des Mondes sind in dieser Ansicht zur besseren Sichtbarkeit übertrieben dargestellt.",
  "Earth’s natural satellite · mean distance from Earth about 384,400 km (0.00257 AU). Its size and orbital separation are exaggerated for visibility.": "Der natürliche Satellit der Erde · mittlere Entfernung zur Erde etwa 384.400 km (0,00257 AE). Größe und Umlaufabstand sind zur besseren Sichtbarkeit übertrieben dargestellt.",
  "Illustrative population of small icy bodies between roughly 30 and 55 AU.": "Schematische Population kleiner Eiskörper zwischen ungefähr 30 und 55 AE.",
  "Approximate outer boundary of the heliosphere. No wireframe is drawn in this view.": "Ungefähre äußere Grenze der Heliosphäre. In dieser Ansicht wird kein Drahtgitter dargestellt.",
  "Historical heliopause-crossing reference. Position is schematic, not a reconstructed trajectory.": "Historischer Referenzpunkt der Heliopause-Überquerung. Die Position ist schematisch und keine rekonstruierte Flugbahn.",
  "Historical heliopause-crossing reference. Position is schematic.": "Historischer Referenzpunkt der Heliopause-Überquerung. Die Position ist schematisch.",
  "Reference structure or historical event. Distances and geometry are illustrative.": "Referenzstruktur oder historisches Ereignis. Entfernungen und Geometrie dienen der Veranschaulichung.",
  "Planet · mean orbital distance {distance} AU. Inner-system spacing is visually expanded.": "Planet · mittlerer Bahnradius: {distance} AE. Die Abstände im inneren Sonnensystem sind visuell vergrößert.",
  "Solar System object<br>Distance from Sun: {distance} AU": "Objekt des Sonnensystems<br>Entfernung zur Sonne: {distance} AE",
  "Planet and comet scales are illustrative; comet orbits and tails are schematic.": "Die Größen von Planeten und Kometen dienen der Veranschaulichung; Kometenbahnen und Schweife sind schematisch.",
  "Galaxy landmarks": "Markante Orte der Galaxie",
  "Stars": "Sterne",
  "Star clusters": "Sternhaufen",
  "Planets and major satellites": "Planeten und wichtige Monde",
  "Dwarf planets & small bodies": "Zwergplaneten und Kleinkörper",
  "Comets": "Kometen",
  "Spacecraft": "Raumsonden",
  "Heliosphere": "Heliosphäre",
  "Select an object…": "Objekt auswählen…",
  "Galaxy": "Galaxie",
  "Solar System": "Sonnensystem",
  "5 minutes": "5 Minuten",
  "10 minutes": "10 Minuten",
  "15 minutes": "15 Minuten",
  "20 minutes": "20 Minuten"
});

// Additional descriptions for comets, star clusters and deep-space objects.
Object.assign(translations.fr, {
  "Halley’s Comet · short-period comet with an orbital period of about 75–76 years. Its orbit is strongly retrograde (inclination about 162°). The displayed position and orbital phase are illustrative.": "Comète de Halley · comète à courte période dont l’orbite dure environ 75 à 76 ans. Son orbite est fortement rétrograde (inclinaison d’environ 162°). La position et la phase orbitales affichées sont illustratives.",
  "Comet Encke · short-period comet with an orbital period of about 3.3 years. Its relatively compact orbit brings it close to the Sun. The displayed position and orbital phase are illustrative.": "Comète Encke · comète à courte période dont l’orbite dure environ 3,3 ans. Son orbite relativement compacte l’amène près du Soleil. La position et la phase orbitales affichées sont illustratives.",
  "67P/Churyumov–Gerasimenko · Jupiter-family comet visited by ESA’s Rosetta spacecraft. Its orbital period is about 6.45 years. The displayed position and orbital phase are illustrative.": "67P/Churyumov–Gerasimenko · comète de la famille de Jupiter visitée par la sonde Rosetta de l’ESA. Sa période orbitale est d’environ 6,45 ans. La position et la phase orbitales affichées sont illustratives.",
  "Comet Hale–Bopp · spectacular long-period comet visible to the naked eye in 1997. Its orbit is extremely elongated; the displayed aphelion is compressed and perihelion expanded to fit the Solar System view. Position and phase are illustrative.": "Comète Hale–Bopp · spectaculaire comète à longue période visible à l’œil nu en 1997. Son orbite est extrêmement allongée ; l’aphélie affiché est comprimé et le périhélie agrandi pour tenir dans la vue du Système solaire. La position et la phase sont illustratives.",
  "Comet NEOWISE · bright naked-eye comet of 2020. Its long-period orbit is highly elongated; the displayed aphelion is compressed and perihelion expanded in this view. Position and phase are illustrative.": "Comète NEOWISE · brillante comète visible à l’œil nu en 2020. Son orbite à longue période est très allongée ; l’aphélie affiché est comprimé et le périhélie agrandi dans cette vue. La position et la phase sont illustratives.",
  "Omega Centauri (NGC 5139) is the most massive known globular cluster associated with the Milky Way. Its dense, ancient stellar population is represented here by a deterministic illustrative star sample.": "Oméga du Centaure (NGC 5139) est l’amas globulaire le plus massif connu associé à la Voie lactée. Sa population stellaire dense et ancienne est représentée ici par un échantillon illustratif déterministe.",
  "47 Tucanae (NGC 104) is a massive, bright globular cluster in Tucana, notable for its compact and richly populated core. The rendered members are illustrative samples.": "47 Tucanae (NGC 104) est un amas globulaire massif et brillant situé dans le Toucan, remarquable par son cœur compact et très peuplé. Les étoiles représentées sont des échantillons illustratifs.",
  "The Pleiades (M45) is a young, nearby open cluster in Taurus, famous for its bright blue-white stars and reflection nebulosity.": "Les Pléiades (M45) sont un jeune amas ouvert proche, situé dans le Taureau, célèbre pour ses étoiles bleu-blanc brillantes et sa nébulosité par réflexion.",
  "The Hyades is the nearest major open cluster to the Solar System. Its members form a broad, relatively loose stellar association in Taurus.": "Les Hyades sont le grand amas ouvert le plus proche du Système solaire. Ses étoiles forment une association stellaire étendue et relativement peu dense dans le Taureau.",
  "The Beehive Cluster (M44 / NGC 2632), in Cancer, is a prominent nearby open cluster containing hundreds of stars.": "L’amas de la Crèche (M44 / NGC 2632), dans le Cancer, est un amas ouvert proche et remarquable qui compte des centaines d’étoiles.",
  "The Double Cluster in Perseus consists of two neighbouring rich open clusters, NGC 869 and NGC 884. They are shown here as two adjacent stellar concentrations.": "Le Double Amas de Persée est constitué de deux amas ouverts riches et voisins, NGC 869 et NGC 884. Ils sont représentés ici par deux concentrations stellaires adjacentes.",
  "The Wild Duck Cluster (M11 / NGC 6705) is a rich, compact open cluster in Scutum.": "L’amas du Canard sauvage (M11 / NGC 6705) est un amas ouvert riche et compact situé dans l’Écu.",
  "The Jewel Box (NGC 4755) is a young, colourful open cluster in Crux, containing conspicuous blue stars and a contrasting red supergiant.": "L’amas de la Boîte à bijoux (NGC 4755) est un jeune amas ouvert coloré situé dans la Croix du Sud. Il contient des étoiles bleues remarquables et une supergéante rouge contrastante.",
  "Dwarf planet in the Kuiper Belt. Mean heliocentric distance is about 39.5 AU; displayed position is illustrative.": "Planète naine de la ceinture de Kuiper. Sa distance héliocentrique moyenne est d’environ 39,5 UA ; la position affichée est illustrative.",
  "Pluto’s largest moon. Its displayed separation from Pluto is exaggerated for visibility.": "La plus grande lune de Pluton. Sa séparation affichée par rapport à Pluton est exagérée pour rester visible.",
  "NASA interstellar probe. Approximate heliocentric distance: 172.7 AU (21 Dec 2026). Direction and 3D placement are schematic.": "Sonde interstellaire de la NASA. Distance héliocentrique approximative : 172,7 UA (21 décembre 2026). La direction et la position 3D sont schématiques.",
  "NASA interstellar probe. Approximate heliocentric distance: 144.8 AU (21 Dec 2026). Direction and 3D placement are schematic.": "Sonde interstellaire de la NASA. Distance héliocentrique approximative : 144,8 UA (21 décembre 2026). La direction et la position 3D sont schématiques.",
  "NASA spacecraft exploring the Kuiper Belt. Approximate heliocentric distance: 66.35 AU (21 Dec 2026). Direction and 3D placement are schematic.": "Sonde de la NASA qui explore la ceinture de Kuiper. Distance héliocentrique approximative : 66,35 UA (21 décembre 2026). La direction et la position 3D sont schématiques."
});
Object.assign(translations.de, {
  "Halley’s Comet · short-period comet with an orbital period of about 75–76 years. Its orbit is strongly retrograde (inclination about 162°). The displayed position and orbital phase are illustrative.": "Halleyscher Komet · kurzperiodischer Komet mit einer Umlaufzeit von etwa 75 bis 76 Jahren. Seine Bahn verläuft stark retrograd (Bahnneigung etwa 162°). Die angezeigte Position und Umlaufphase dienen der Veranschaulichung.",
  "Comet Encke · short-period comet with an orbital period of about 3.3 years. Its relatively compact orbit brings it close to the Sun. The displayed position and orbital phase are illustrative.": "Komet Encke · kurzperiodischer Komet mit einer Umlaufzeit von etwa 3,3 Jahren. Seine relativ kompakte Bahn führt ihn nahe an die Sonne heran. Die angezeigte Position und Umlaufphase dienen der Veranschaulichung.",
  "67P/Churyumov–Gerasimenko · Jupiter-family comet visited by ESA’s Rosetta spacecraft. Its orbital period is about 6.45 years. The displayed position and orbital phase are illustrative.": "67P/Churyumov–Gerasimenko · Komet der Jupiterfamilie, der von der ESA-Raumsonde Rosetta besucht wurde. Seine Umlaufzeit beträgt etwa 6,45 Jahre. Die angezeigte Position und Umlaufphase dienen der Veranschaulichung.",
  "Comet Hale–Bopp · spectacular long-period comet visible to the naked eye in 1997. Its orbit is extremely elongated; the displayed aphelion is compressed and perihelion expanded to fit the Solar System view. Position and phase are illustrative.": "Komet Hale–Bopp · spektakulärer langperiodischer Komet, der 1997 mit bloßem Auge sichtbar war. Seine Bahn ist extrem langgestreckt; das dargestellte Aphel wird verkürzt und das Perihel vergrößert, damit er in die Sonnensystemansicht passt. Position und Phase dienen der Veranschaulichung.",
  "Comet NEOWISE · bright naked-eye comet of 2020. Its long-period orbit is highly elongated; the displayed aphelion is compressed and perihelion expanded in this view. Position and phase are illustrative.": "Komet NEOWISE · heller, 2020 mit bloßem Auge sichtbarer Komet. Seine langperiodische Bahn ist stark gestreckt; das dargestellte Aphel wird verkürzt und das Perihel in dieser Ansicht vergrößert. Position und Phase dienen der Veranschaulichung.",
  "Omega Centauri (NGC 5139) is the most massive known globular cluster associated with the Milky Way. Its dense, ancient stellar population is represented here by a deterministic illustrative star sample.": "Omega Centauri (NGC 5139) ist der massereichste bekannte Kugelsternhaufen der Milchstraße. Seine dichte, alte Sternpopulation wird hier durch eine deterministische illustrative Sternstichprobe dargestellt.",
  "47 Tucanae (NGC 104) is a massive, bright globular cluster in Tucana, notable for its compact and richly populated core. The rendered members are illustrative samples.": "47 Tucanae (NGC 104) ist ein massereicher, heller Kugelsternhaufen im Sternbild Tukan, bekannt für seinen kompakten und sternreichen Kern. Die dargestellten Sterne sind illustrative Stichproben.",
  "The Pleiades (M45) is a young, nearby open cluster in Taurus, famous for its bright blue-white stars and reflection nebulosity.": "Die Plejaden (M45) sind ein junger, nahe gelegener offener Sternhaufen im Stier, berühmt für seine hellen blauweißen Sterne und den Reflexionsnebel.",
  "The Hyades is the nearest major open cluster to the Solar System. Its members form a broad, relatively loose stellar association in Taurus.": "Die Hyaden sind der nächste große offene Sternhaufen zum Sonnensystem. Seine Sterne bilden eine weitläufige, relativ lockere Sternassoziation im Stier.",
  "The Beehive Cluster (M44 / NGC 2632), in Cancer, is a prominent nearby open cluster containing hundreds of stars.": "Der Praesepe- oder Krippenhaufen (M44 / NGC 2632) im Krebs ist ein auffälliger, nahe gelegener offener Sternhaufen mit Hunderten von Sternen.",
  "The Double Cluster in Perseus consists of two neighbouring rich open clusters, NGC 869 and NGC 884. They are shown here as two adjacent stellar concentrations.": "Der Doppelsternhaufen im Perseus besteht aus zwei benachbarten, sternreichen offenen Haufen, NGC 869 und NGC 884. Sie werden hier als zwei benachbarte Sternkonzentrationen dargestellt.",
  "The Wild Duck Cluster (M11 / NGC 6705) is a rich, compact open cluster in Scutum.": "Der Wildentenhaufen (M11 / NGC 6705) ist ein sternreicher, kompakter offener Sternhaufen im Schild.",
  "The Jewel Box (NGC 4755) is a young, colourful open cluster in Crux, containing conspicuous blue stars and a contrasting red supergiant.": "Der Schmuckkästchenhaufen (NGC 4755) ist ein junger, farbenprächtiger offener Sternhaufen im Kreuz des Südens mit auffälligen blauen Sternen und einem kontrastierenden roten Überriesen.",
  "Dwarf planet in the Kuiper Belt. Mean heliocentric distance is about 39.5 AU; displayed position is illustrative.": "Zwergplanet im Kuipergürtel. Seine mittlere Entfernung von der Sonne beträgt etwa 39,5 AE; die angezeigte Position dient der Veranschaulichung.",
  "Pluto’s largest moon. Its displayed separation from Pluto is exaggerated for visibility.": "Plutos größter Mond. Der dargestellte Abstand zu Pluto ist zur besseren Sichtbarkeit übertrieben.",
  "NASA interstellar probe. Approximate heliocentric distance: 172.7 AU (21 Dec 2026). Direction and 3D placement are schematic.": "Interstellare Sonde der NASA. Ungefähre Entfernung von der Sonne: 172,7 AE (21. Dezember 2026). Richtung und 3D-Position sind schematisch.",
  "NASA interstellar probe. Approximate heliocentric distance: 144.8 AU (21 Dec 2026). Direction and 3D placement are schematic.": "Interstellare Sonde der NASA. Ungefähre Entfernung von der Sonne: 144,8 AE (21. Dezember 2026). Richtung und 3D-Position sind schematisch.",
  "NASA spacecraft exploring the Kuiper Belt. Approximate heliocentric distance: 66.35 AU (21 Dec 2026). Direction and 3D placement are schematic.": "NASA-Raumsonde zur Erforschung des Kuipergürtels. Ungefähre Entfernung von der Sonne: 66,35 AE (21. Dezember 2026). Richtung und 3D-Position sind schematisch."
});


translations.nl = {};
translations.pt = {};
Object.assign(translations.nl, {"WIDGET":"Widget"});
Object.assign(translations.nl, {
  "Sun":"Zon","Earth":"Aarde","Moon":"Maan","Mercury":"Mercurius","Venus":"Venus","Mars":"Mars","Jupiter":"Jupiter","Saturn":"Saturnus","Uranus":"Uranus","Neptune":"Neptunus","Pluto":"Pluto","Io":"Io","Europa":"Europa","Ganymede":"Ganymedes","Callisto":"Callisto","Enceladus":"Enceladus","Titan":"Titan","Deep space":"Diepe ruimte","Interplanetary space":"Interplanetaire ruimte",
  "MILKY WAY EXPLORER":"MELKWEGVERKENNER","SETTINGS":"INSTELLINGEN","LANGUAGE":"TAAL",
  "EXPLORE":"Verkennen","DRIFT":"Drijven","LEARN":"Leren","SETTINGS_NAV":"Instellingen","TUTORIAL":"Handleiding",
  "MOON":"MAAN","MERCURY":"MERCURIUS","VENUS":"VENUS","MARS":"MARS",
  "A MOMENT TO WONDER":"EEN MOMENT OM JE TE VERWONDEREN","SEARCH":"ZOEKEN","GO":"GA",
  "VIEW & LAYERS":"WEERGAVE EN LAGEN","EARTH":"AARDE","PLANETS AND SATELLITES":"PLANETEN EN MANEN","GALAXY":"MELKWEG","SOLAR SYSTEM":"ZONNESTELSEL",
  "OBSERVER LOCATION ON EARTH":"WAARNEMINGSLOCATIE OP AARDE","LATITUDE":"BREEDTEGRAAD","LONGITUDE":"LENGTEGRAAD","APPLY LOCATION":"LOCATIE TOEPASSEN","SHOW CONSTELLATIONS":"STERRENBEELDEN TONEN","SHOW NEBULA NAMES":"NEVELNAMEN TONEN","Constellations and nebulae":"Sterrenbeelden en nevels","CONSTELLATIONS":"STERRENBEELDEN","NEBULAE":"NEVELS",
  "OBJECT TO FOCUS":"OBJECT OM OP TE RICHTEN","Planets and major satellites":"PLANETEN EN BELANGRIJKE MANEN",
  "DRIFT MODE":"DRIFTMODUS","A quiet journey through space, at your own pace.":"Een rustige reis door de ruimte, in je eigen tempo.","MOVE BREATHING GUIDE":"Ademhalingshulp verplaatsen","GUIDED BREATHING":"BEGELEIDE ADEMHALING","AMBIENT SOUND":"ACHTERGRONDGELUID","JOURNEY":"REIS",
  "SESSION LENGTH":"SESSIEDUUR","BEGIN JOURNEY":"BEGIN DE REIS","PAUSE":"PAUZEREN","RESUME":"HERVATTEN","END":"BEËINDIGEN","OBJECT INFORMATION":"OBJECTINFORMATIE",
  "No object selected":"Geen object geselecteerd","Select a star or another object to inspect it.":"Selecteer een ster of een ander object om het te bekijken.",
  "MAP LEGEND":"LEGENDA","Gaia DR3 catalogue stars":"Sterren uit de Gaia DR3-catalogus","Procedural spiral-arm stars":"Procedureel gegenereerde sterren in de spiraalarmen","Famous comets and illustrative tails":"Bekende kometen en schematische staarten","Globular and open star clusters":"Bolvormige en open sterrenhopen","Planet and comet scales are illustrative; comet orbits and tails are schematic.":"De afmetingen van planeten en kometen zijn illustratief; komeetbanen en staarten zijn schematisch.",
  "CHOOSE A VIEW":"KIES EEN WEERGAVE","SHOWER THOUGHTS":"GEDACHTEN OM BIJ STIL TE STAAN","THOUGHT NAVIGATION":"Gedachten navigeren","PREVIOUS THOUGHT":"Vorige gedachte","NEXT THOUGHT":"Volgende gedachte","Gaia DR3 source_id… or object name":"Gaia DR3 source_id… of objectnaam",
  "SESSION COMPLETE":"SESSIE VOLTOOID","TAKE YOUR TIME":"NEEM DE TIJD","READY TO BREATHE":"KLAAR OM TE ADEMEN","5 SECONDS IN · 5 SECONDS OUT":"5 SECONDEN INADEMEN · 5 SECONDEN UITADEMEN","PAUSED":"GEPAUZEERD","INHALE":"INademen","EXHALE":"UITademen","RESUME WHEN READY":"HERVAT WANNEER JE KLAAR BENT",
  "{seconds} SECONDS":"{seconds} SECONDEN","READY WHEN YOU ARE":"KLAAR WANNEER JIJ DAT BENT","SESSION ACTIVE":"SESSIE ACTIEF","JOURNEY PAUSED":"REIS GEPAUZEERD","JOURNEY ENDED":"REIS BEËINDIGD","JOURNEY COMPLETE":"REIS VOLTOOID","START ANOTHER JOURNEY":"BEGIN EEN NIEUWE REIS",
  "Solar System object<br>Distance from Sun: {distance} AU":"Object in het zonnestelsel<br>Afstand tot de zon: {distance} AE"
});
Object.assign(translations.pt, {"WIDGET":"Widget"});
Object.assign(translations.pt, {
  "Sun":"Sol","Earth":"Terra","Moon":"Lua","Mercury":"Mercúrio","Venus":"Vénus","Mars":"Marte","Jupiter":"Júpiter","Saturn":"Saturno","Uranus":"Úrano","Neptune":"Neptuno","Pluto":"Plutão","Io":"Io","Europa":"Europa","Ganymede":"Ganimedes","Callisto":"Calisto","Enceladus":"Encélado","Titan":"Titã","Deep space":"Espaço profundo","Interplanetary space":"Espaço interplanetário",
  "MILKY WAY EXPLORER":"EXPLORADOR DA VIA LÁCTEA","SETTINGS":"DEFINIÇÕES","LANGUAGE":"IDIOMA",
  "EXPLORE":"Explorar","DRIFT":"Deriva","LEARN":"Aprender","SETTINGS_NAV":"Definições","TUTORIAL":"Tutorial",
  "MOON":"LUA","MERCURY":"MERCÚRIO","VENUS":"VÉNUS","MARS":"MARTE",
  "A MOMENT TO WONDER":"UM MOMENTO PARA CONTEMPLAR","SEARCH":"PESQUISAR","GO":"IR",
  "VIEW & LAYERS":"VISTA E CAMADAS","EARTH":"TERRA","PLANETS AND SATELLITES":"PLANETAS E SATÉLITES","GALAXY":"GALÁXIA","SOLAR SYSTEM":"SISTEMA SOLAR",
  "OBSERVER LOCATION ON EARTH":"LOCALIZAÇÃO DO OBSERVADOR NA TERRA","LATITUDE":"LATITUDE","LONGITUDE":"LONGITUDE","APPLY LOCATION":"APLICAR LOCALIZAÇÃO","SHOW CONSTELLATIONS":"MOSTRAR CONSTELAÇÕES","SHOW NEBULA NAMES":"MOSTRAR NOMES DAS NEBULOSAS","Constellations and nebulae":"Constelações e nebulosas","CONSTELLATIONS":"CONSTELAÇÕES","NEBULAE":"NEBULOSAS",
  "OBJECT TO FOCUS":"OBJETO EM DESTAQUE","Planets and major satellites":"PLANETAS E SATÉLITES PRINCIPAIS",
  "DRIFT MODE":"MODO DE DERIVA","A quiet journey through space, at your own pace.":"Uma viagem tranquila pelo espaço, ao teu ritmo.","MOVE BREATHING GUIDE":"Mover guia de respiração","GUIDED BREATHING":"RESPIRAÇÃO GUIADA","AMBIENT SOUND":"SOM AMBIENTE","JOURNEY":"VIAGEM",
  "SESSION LENGTH":"DURAÇÃO DA SESSÃO","BEGIN JOURNEY":"INICIAR VIAGEM","PAUSE":"PAUSAR","RESUME":"RETOMAR","END":"TERMINAR","OBJECT INFORMATION":"INFORMAÇÃO DO OBJETO",
  "No object selected":"Nenhum objeto selecionado","Select a star or another object to inspect it.":"Seleciona uma estrela ou outro objeto para o observar.",
  "MAP LEGEND":"LEGENDA","Gaia DR3 catalogue stars":"Estrelas do catálogo Gaia DR3","Procedural spiral-arm stars":"Estrelas procedurais dos braços espirais","Famous comets and illustrative tails":"Cometas famosos e caudas ilustrativas","Globular and open star clusters":"Enxames globulares e abertos","Planet and comet scales are illustrative; comet orbits and tails are schematic.":"As dimensões dos planetas e cometas são ilustrativas; as órbitas e caudas dos cometas são esquemáticas.",
  "CHOOSE A VIEW":"ESCOLHER UMA VISTA","SHOWER THOUGHTS":"PENSAMENTOS PARA REFLETIR","THOUGHT NAVIGATION":"Navegação pelos pensamentos","PREVIOUS THOUGHT":"Pensamento anterior","NEXT THOUGHT":"Pensamento seguinte","Gaia DR3 source_id… or object name":"source_id Gaia DR3… ou nome do objeto",
  "SESSION COMPLETE":"SESSÃO CONCLUÍDA","TAKE YOUR TIME":"SEM PRESSA","READY TO BREATHE":"PRONTO PARA RESPIRAR","5 SECONDS IN · 5 SECONDS OUT":"5 SEGUNDOS A INSPIRAR · 5 SEGUNDOS A EXPIRAR","PAUSED":"EM PAUSA","INHALE":"INSPIRAR","EXHALE":"EXPIRAR","RESUME WHEN READY":"RETOMA QUANDO ESTIVERES PRONTO",
  "{seconds} SECONDS":"{seconds} SEGUNDOS","READY WHEN YOU ARE":"QUANDO ESTIVERES PRONTO","SESSION ACTIVE":"SESSÃO ATIVA","JOURNEY PAUSED":"VIAGEM EM PAUSA","JOURNEY ENDED":"VIAGEM TERMINADA","JOURNEY COMPLETE":"VIAGEM CONCLUÍDA","START ANOTHER JOURNEY":"INICIAR OUTRA VIAGEM",
  "Solar System object<br>Distance from Sun: {distance} AU":"Objeto do Sistema Solar<br>Distância ao Sol: {distance} UA"
});


Object.assign(translations.nl, {
  "If we counted the Sun’s age in galactic years, it would be about 20. Dinosaurs appeared roughly one galactic year ago.":"Als we de leeftijd van de zon in galactische jaren uitdrukten, zou die ongeveer 20 jaar zijn. Dinosauriërs verschenen ongeveer één galactisch jaar geleden.",
  "Sunlight takes about 8 minutes and 20 seconds to reach Earth. When you see the Sun, you see it as it was a little while ago.":"Zonlicht doet er ongeveer 8 minuten en 20 seconden over om de aarde te bereiken. Wanneer je de zon ziet, zie je haar dus zoals ze iets eerder was.",
  "The Moon is slowly drifting away from Earth by about 3.8 centimetres every year.":"De maan verwijdert zich elk jaar ongeveer 3,8 centimeter van de aarde.",
  "The Sun travels around the Milky Way at roughly 230 kilometres per second, carrying the whole Solar System with it.":"De zon beweegt met ongeveer 230 kilometer per seconde rond de Melkweg en neemt het hele zonnestelsel met zich mee.",
  "When you look at the Andromeda Galaxy, you see it as it was about 2.5 million years ago.":"Wanneer je naar het Andromedastelsel kijkt, zie je het zoals het er ongeveer 2,5 miljoen jaar geleden uitzag.",
  "A year on Pluto lasts 248 Earth years. It has not yet completed one full orbit since its discovery in 1930.":"Een jaar op Pluto duurt 248 aardse jaren. Sinds de ontdekking in 1930 heeft Pluto nog geen volledige omloop voltooid.",
  "A day on Venus is longer than its year: one rotation takes about 243 Earth days, while one orbit takes about 225.":"Een dag op Venus duurt langer dan een jaar: één draaiing duurt ongeveer 243 aardse dagen, terwijl één omloop ongeveer 225 dagen duurt.",
  "Earth is moving around the Sun at about 30 kilometres per second. You are travelling through space even while sitting still.":"De aarde beweegt met ongeveer 30 kilometer per seconde rond de zon. Zelfs wanneer je stilzit, reis je dus door de ruimte.",
  "A day on Mercury, measured from one sunrise to the next, lasts 176 Earth days. Its year is only 88 days long.":"Een zonnedag op Mercurius, van zonsopkomst tot de volgende zonsopkomst, duurt 176 aardse dagen. Een jaar duurt er slechts 88 dagen.",
  "Mercury has almost no atmosphere to retain heat. Its surface can swing from about 430°C in daylight to −180°C at night.":"Mercurius heeft bijna geen atmosfeer om warmte vast te houden. De temperatuur aan het oppervlak kan overdag oplopen tot ongeveer 430 °C en 's nachts dalen tot −180 °C.",
  "Jupiter spins so quickly that a day there lasts just under 10 hours, despite the planet being more than 11 times wider than Earth.":"Jupiter draait zo snel dat een dag er net geen 10 uur duurt, hoewel de planeet meer dan 11 keer zo breed is als de aarde.",
  "Jupiter’s Great Red Spot is a gigantic storm that has been observed for almost two centuries. It is wider than Earth.":"De Grote Rode Vlek van Jupiter is een reusachtige storm die al bijna twee eeuwen wordt waargenomen. Hij is breder dan de aarde.",
  "Ganymede, a moon of Jupiter, is larger than the planet Mercury. It even has its own magnetic field.":"Ganymedes, een maan van Jupiter, is groter dan de planeet Mercurius. Hij heeft zelfs een eigen magnetisch veld.",
  "Beneath Europa’s icy crust may lie a global ocean containing more water than all of Earth’s oceans combined.":"Onder de ijskorst van Europa bevindt zich mogelijk een wereldwijde oceaan met meer water dan alle oceanen op aarde samen.",
  "Saturn’s moon Enceladus sprays plumes of water ice into space. Some of that material feeds one of Saturn’s rings.":"Enceladus, een maan van Saturnus, spuit pluimen van waterijs de ruimte in. Een deel van dat materiaal voedt een van de ringen van Saturnus.",
  "Titan, Saturn’s largest moon, has rivers, lakes and seas — but they are filled with liquid methane and ethane rather than water.":"Titan, de grootste maan van Saturnus, heeft rivieren, meren en zeeën — maar die zijn gevuld met vloeibaar methaan en ethaan in plaats van water.",
  "Saturn’s rings are made mostly of water ice, from tiny grains to chunks many metres across.":"De ringen van Saturnus bestaan grotendeels uit waterijs, van piepkleine korrels tot brokken van vele meters breed.",
  "Saturn’s average density is lower than water’s. That does not mean it could literally float in any real ocean, but it is a remarkable property for a giant planet.":"De gemiddelde dichtheid van Saturnus is lager dan die van water. Dat betekent niet dat de planeet echt in een oceaan zou kunnen drijven, maar voor een reuzenplaneet is het een opmerkelijke eigenschap.",
  "Uranus is tilted by about 98 degrees, so it essentially rolls around the Sun on its side.":"Uranus helt ongeveer 98 graden, waardoor hij als het ware op zijn zij rond de zon rolt.",
  "Because Uranus is so tilted and takes 84 Earth years to orbit the Sun, each season lasts about 21 years.":"Omdat Uranus zo sterk helt en 84 aardse jaren nodig heeft om rond de zon te draaien, duurt elk seizoen ongeveer 21 jaar.",
  "Neptune has some of the fastest winds measured in the Solar System, reaching over 2,000 kilometres per hour.":"Neptunus heeft enkele van de snelste winden in het zonnestelsel, met snelheden van meer dan 2.000 kilometer per uur.",
  "Neptune’s position was predicted mathematically from irregularities in Uranus’s orbit before a telescope confirmed the planet.":"De positie van Neptunus werd wiskundig voorspeld op basis van afwijkingen in de baan van Uranus, nog voordat een telescoop de planeet bevestigde.",
  "Sunsets on Mars can appear blue near the Sun. Its fine dust scatters light differently from the dust in Earth’s atmosphere.":"Zonsondergangen op Mars kunnen vlak bij de zon blauw lijken. Het fijne stof verstrooit licht anders dan het stof in de atmosfeer van de aarde.",
  "Olympus Mons on Mars rises about 22 kilometres above the surrounding plains — nearly three times the height of Everest.":"Olympus Mons op Mars steekt ongeveer 22 kilometer boven de omliggende vlakten uit — bijna drie keer zo hoog als de Mount Everest.",
  "Valles Marineris, a vast canyon system on Mars, stretches for roughly 4,000 kilometres. It would span much of the United States.":"Valles Marineris, een enorm ravijnstelsel op Mars, is ongeveer 4.000 kilometer lang. Het zou een groot deel van de Verenigde Staten doorkruisen.",
  "Mars has two tiny moons, Phobos and Deimos. Phobos is slowly spiralling inward and may eventually break apart.":"Mars heeft twee piepkleine manen, Phobos en Deimos. Phobos beweegt langzaam naar binnen en kan uiteindelijk uiteenvallen.",
  "Pluto and its large moon Charon orbit a point in space that lies outside Pluto itself. They behave a little like a double world.":"Pluto en zijn grote maan Charon draaien om een punt in de ruimte dat buiten Pluto zelf ligt. Samen lijken ze een beetje op een dubbelwereld.",
  "Pluto’s thin atmosphere can partly freeze and settle onto its surface as the dwarf planet moves farther from the Sun.":"Wanneer de dwergplaneet Pluto verder van de zon beweegt, kan een deel van zijn ijle atmosfeer bevriezen en op het oppervlak neerslaan.",
  "Ceres is the largest object in the asteroid belt — and is massive enough for gravity to have pulled it into a nearly round shape.":"Ceres is het grootste object in de planetoïdengordel en heeft genoeg massa om door zijn zwaartekracht bijna bolvormig te zijn geworden.",
  "The entire asteroid belt contains less than five per cent of the Moon’s mass. Despite the dramatic images, it is mostly empty space.":"De hele planetoïdengordel bevat minder dan vijf procent van de massa van de maan. Ondanks spectaculaire beelden bestaat hij grotendeels uit lege ruimte.",
  "Halley’s Comet returns to the inner Solar System about once every 75 to 76 years. Its next expected visit is in 2061.":"De komeet van Halley keert ongeveer elke 75 à 76 jaar terug naar het binnenste zonnestelsel. Het volgende bezoek wordt in 2061 verwacht.",
  "A comet’s tails do not simply trail behind it. They point generally away from the Sun, pushed by sunlight and the solar wind.":"De staarten van een komeet slepen niet zomaar achter hem aan. Ze wijzen meestal van de zon af, weggeduwd door zonlicht en de zonnewind.",
  "Moonlight takes about 1.3 seconds to reach Earth. Even the nearest world is not quite as close as it feels.":"Maanlicht doet er ongeveer 1,3 seconde over om de aarde te bereiken. Zelfs de dichtstbijzijnde wereld is dus iets verder weg dan ze aanvoelt.",
  "The Moon keeps nearly the same face turned toward Earth because it rotates once in almost exactly the time it takes to orbit us.":"De maan houdt bijna altijd dezelfde kant naar de aarde gericht, omdat ze in vrijwel precies dezelfde tijd om haar as draait als ze nodig heeft om rond ons te bewegen.",
  "The Moon has moonquakes. Some are caused by Earth’s gravity tugging on the lunar interior.":"Op de maan komen maanbevingen voor. Sommige worden veroorzaakt doordat de zwaartekracht van de aarde aan het binnenste van de maan trekt.",
  "The Sun contains about 99.86 per cent of all the mass in the Solar System. Everything else — planets, moons, asteroids and comets — shares the tiny remainder.":"De zon bevat ongeveer 99,86 procent van alle massa in het zonnestelsel. Al het andere — planeten, manen, planetoïden en kometen — deelt het kleine restant.",
  "Jupiter is about two and a half times as massive as all the other planets combined.":"Jupiter heeft ongeveer tweeënhalf keer zoveel massa als alle andere planeten samen.",
  "Earth’s seasons are caused mainly by the tilt of its axis, not by changes in its distance from the Sun.":"De seizoenen op aarde worden vooral veroorzaakt door de schuine stand van haar as, niet door veranderingen in de afstand tot de zon.",
  "The Sun blows a constant stream of charged particles into space. This solar wind inflates a vast bubble around the Solar System called the heliosphere.":"De zon blaast voortdurend een stroom geladen deeltjes de ruimte in. Deze zonnewind vormt een enorme bel rond het zonnestelsel die de heliosfeer wordt genoemd.",
  "Voyager 1 and Voyager 2 have both crossed the heliopause, the boundary where the solar wind gives way to the interstellar environment.":"Voyager 1 en Voyager 2 zijn allebei voorbij de heliopauze gevlogen: de grens waar de zonnewind plaatsmaakt voor de interstellaire omgeving."
});
Object.assign(translations.pt, {
  "If we counted the Sun’s age in galactic years, it would be about 20. Dinosaurs appeared roughly one galactic year ago.":"Se contássemos a idade do Sol em anos galácticos, teria cerca de 20 anos. Os dinossauros surgiram há aproximadamente um ano galáctico.",
  "Sunlight takes about 8 minutes and 20 seconds to reach Earth. When you see the Sun, you see it as it was a little while ago.":"A luz do Sol demora cerca de 8 minutos e 20 segundos a chegar à Terra. Quando olhas para o Sol, vês como ele era alguns minutos antes.",
  "The Moon is slowly drifting away from Earth by about 3.8 centimetres every year.":"A Lua está a afastar-se lentamente da Terra cerca de 3,8 centímetros por ano.",
  "The Sun travels around the Milky Way at roughly 230 kilometres per second, carrying the whole Solar System with it.":"O Sol percorre a Via Láctea a cerca de 230 quilómetros por segundo, levando consigo todo o Sistema Solar.",
  "When you look at the Andromeda Galaxy, you see it as it was about 2.5 million years ago.":"Quando observas a galáxia de Andrómeda, vês como era há cerca de 2,5 milhões de anos.",
  "A year on Pluto lasts 248 Earth years. It has not yet completed one full orbit since its discovery in 1930.":"Um ano em Plutão dura 248 anos terrestres. Desde a sua descoberta, em 1930, ainda não completou uma órbita inteira.",
  "A day on Venus is longer than its year: one rotation takes about 243 Earth days, while one orbit takes about 225.":"Um dia em Vénus é mais longo do que o seu ano: uma rotação demora cerca de 243 dias terrestres, enquanto uma órbita demora cerca de 225.",
  "Earth is moving around the Sun at about 30 kilometres per second. You are travelling through space even while sitting still.":"A Terra move-se à volta do Sol a cerca de 30 quilómetros por segundo. Mesmo sentado, estás a viajar pelo espaço.",
  "A day on Mercury, measured from one sunrise to the next, lasts 176 Earth days. Its year is only 88 days long.":"Um dia solar em Mercúrio, de um nascer do Sol ao seguinte, dura 176 dias terrestres. O seu ano tem apenas 88 dias.",
  "Mercury has almost no atmosphere to retain heat. Its surface can swing from about 430°C in daylight to −180°C at night.":"Mercúrio quase não tem atmosfera para reter o calor. A temperatura à superfície pode variar entre cerca de 430 °C durante o dia e −180 °C à noite.",
  "Jupiter spins so quickly that a day there lasts just under 10 hours, despite the planet being more than 11 times wider than Earth.":"Júpiter roda tão depressa que um dia dura pouco menos de 10 horas, apesar de o planeta ser mais de 11 vezes mais largo do que a Terra.",
  "Jupiter’s Great Red Spot is a gigantic storm that has been observed for almost two centuries. It is wider than Earth.":"A Grande Mancha Vermelha de Júpiter é uma tempestade gigantesca observada há quase dois séculos. É mais larga do que a Terra.",
  "Ganymede, a moon of Jupiter, is larger than the planet Mercury. It even has its own magnetic field.":"Ganimedes, uma lua de Júpiter, é maior do que o planeta Mercúrio. Tem até o seu próprio campo magnético.",
  "Beneath Europa’s icy crust may lie a global ocean containing more water than all of Earth’s oceans combined.":"Sob a crosta gelada de Europa poderá existir um oceano global com mais água do que todos os oceanos da Terra juntos.",
  "Saturn’s moon Enceladus sprays plumes of water ice into space. Some of that material feeds one of Saturn’s rings.":"Encélado, uma lua de Saturno, lança plumas de gelo de água para o espaço. Parte desse material alimenta um dos anéis de Saturno.",
  "Titan, Saturn’s largest moon, has rivers, lakes and seas — but they are filled with liquid methane and ethane rather than water.":"Titã, a maior lua de Saturno, tem rios, lagos e mares — mas estão cheios de metano e etano líquidos, em vez de água.",
  "Saturn’s rings are made mostly of water ice, from tiny grains to chunks many metres across.":"Os anéis de Saturno são constituídos sobretudo por gelo de água, desde grãos minúsculos a blocos com vários metros.",
  "Saturn’s average density is lower than water’s. That does not mean it could literally float in any real ocean, but it is a remarkable property for a giant planet.":"A densidade média de Saturno é inferior à da água. Isso não significa que pudesse flutuar literalmente num oceano, mas é uma característica notável para um planeta gigante.",
  "Uranus is tilted by about 98 degrees, so it essentially rolls around the Sun on its side.":"Úrano tem uma inclinação de cerca de 98 graus e, por isso, parece rolar de lado à volta do Sol.",
  "Because Uranus is so tilted and takes 84 Earth years to orbit the Sun, each season lasts about 21 years.":"Como Úrano tem uma inclinação tão acentuada e demora 84 anos terrestres a orbitar o Sol, cada estação dura cerca de 21 anos.",
  "Neptune has some of the fastest winds measured in the Solar System, reaching over 2,000 kilometres per hour.":"Neptuno tem alguns dos ventos mais rápidos medidos no Sistema Solar, que ultrapassam os 2.000 quilómetros por hora.",
  "Neptune’s position was predicted mathematically from irregularities in Uranus’s orbit before a telescope confirmed the planet.":"A posição de Neptuno foi prevista matematicamente a partir de irregularidades na órbita de Úrano, antes de um telescópio confirmar o planeta.",
  "Sunsets on Mars can appear blue near the Sun. Its fine dust scatters light differently from the dust in Earth’s atmosphere.":"Em Marte, os pores do Sol podem parecer azuis junto ao Sol. O pó fino dispersa a luz de forma diferente do pó na atmosfera terrestre.",
  "Olympus Mons on Mars rises about 22 kilometres above the surrounding plains — nearly three times the height of Everest.":"O Monte Olimpo, em Marte, eleva-se cerca de 22 quilómetros acima das planícies circundantes — quase três vezes a altura do Evereste.",
  "Valles Marineris, a vast canyon system on Mars, stretches for roughly 4,000 kilometres. It would span much of the United States.":"Valles Marineris, um vasto sistema de desfiladeiros em Marte, estende-se por cerca de 4.000 quilómetros. Atravessaria grande parte dos Estados Unidos.",
  "Mars has two tiny moons, Phobos and Deimos. Phobos is slowly spiralling inward and may eventually break apart.":"Marte tem duas luas minúsculas, Fobos e Deimos. Fobos está lentamente a aproximar-se e poderá acabar por se desintegrar.",
  "Pluto and its large moon Charon orbit a point in space that lies outside Pluto itself. They behave a little like a double world.":"Plutão e a sua grande lua Caronte orbitam um ponto no espaço situado fora do próprio Plutão. Comportam-se um pouco como um mundo duplo.",
  "Pluto’s thin atmosphere can partly freeze and settle onto its surface as the dwarf planet moves farther from the Sun.":"À medida que o planeta anão Plutão se afasta do Sol, parte da sua ténue atmosfera pode congelar e depositar-se à superfície.",
  "Ceres is the largest object in the asteroid belt — and is massive enough for gravity to have pulled it into a nearly round shape.":"Ceres é o maior objeto da cintura de asteroides e tem massa suficiente para que a gravidade lhe tenha dado uma forma quase esférica.",
  "The entire asteroid belt contains less than five per cent of the Moon’s mass. Despite the dramatic images, it is mostly empty space.":"Toda a cintura de asteroides contém menos de cinco por cento da massa da Lua. Apesar das imagens impressionantes, é sobretudo espaço vazio.",
  "Halley’s Comet returns to the inner Solar System about once every 75 to 76 years. Its next expected visit is in 2061.":"O cometa Halley regressa ao Sistema Solar interior aproximadamente a cada 75 ou 76 anos. A próxima passagem está prevista para 2061.",
  "A comet’s tails do not simply trail behind it. They point generally away from the Sun, pushed by sunlight and the solar wind.":"As caudas de um cometa não ficam simplesmente atrás dele. Apontam geralmente para longe do Sol, empurradas pela luz solar e pelo vento solar.",
  "Moonlight takes about 1.3 seconds to reach Earth. Even the nearest world is not quite as close as it feels.":"A luz da Lua demora cerca de 1,3 segundos a chegar à Terra. Até o mundo mais próximo está um pouco mais longe do que parece.",
  "The Moon keeps nearly the same face turned toward Earth because it rotates once in almost exactly the time it takes to orbit us.":"A Lua mantém quase sempre a mesma face voltada para a Terra porque demora praticamente o mesmo tempo a rodar sobre si própria e a orbitar à nossa volta.",
  "The Moon has moonquakes. Some are caused by Earth’s gravity tugging on the lunar interior.":"A Lua tem sismos lunares. Alguns são causados pela gravidade da Terra, que exerce força sobre o seu interior.",
  "The Sun contains about 99.86 per cent of all the mass in the Solar System. Everything else — planets, moons, asteroids and comets — shares the tiny remainder.":"O Sol contém cerca de 99,86 por cento de toda a massa do Sistema Solar. Tudo o resto — planetas, luas, asteroides e cometas — partilha a pequena fração restante.",
  "Jupiter is about two and a half times as massive as all the other planets combined.":"Júpiter tem cerca de duas vezes e meia a massa de todos os outros planetas juntos.",
  "Earth’s seasons are caused mainly by the tilt of its axis, not by changes in its distance from the Sun.":"As estações na Terra são causadas sobretudo pela inclinação do seu eixo, e não por alterações da distância ao Sol.",
  "The Sun blows a constant stream of charged particles into space. This solar wind inflates a vast bubble around the Solar System called the heliosphere.":"O Sol lança continuamente um fluxo de partículas carregadas para o espaço. Este vento solar cria uma enorme bolha à volta do Sistema Solar, chamada heliosfera.",
  "Voyager 1 and Voyager 2 have both crossed the heliopause, the boundary where the solar wind gives way to the interstellar environment.":"A Voyager 1 e a Voyager 2 já atravessaram a heliopausa, a fronteira onde o vento solar dá lugar ao ambiente interestelar."
});


Object.assign(translations.nl, {
  "Galaxy":"Melkweg","Solar System":"Zonnestelsel","Galaxy landmarks":"Oriëntatiepunten in de Melkweg","Stars":"Sterren","Star clusters":"Sterrenhopen",
  "Planets and major satellites":"Planeten en grote manen","Dwarf planets & small bodies":"Dwergplaneten en kleine hemellichamen",
  "Comets":"Kometen","Spacecraft":"Ruimtevaartuigen","Heliosphere":"Heliosfeer","Select an object…":"Selecteer een object…",
  "↳ Phobos":"↳ Phobos","↳ Deimos":"↳ Deimos","↳ Io":"↳ Io","↳ Europa":"↳ Europa","↳ Ganymede":"↳ Ganymedes","↳ Callisto":"↳ Callisto",
  "↳ Mimas":"↳ Mimas","↳ Enceladus":"↳ Enceladus","↳ Tethys":"↳ Tethys","↳ Dione":"↳ Dione","↳ Rhea":"↳ Rhea","↳ Titan":"↳ Titan","↳ Iapetus":"↳ Japetus",
  "↳ Miranda":"↳ Miranda","↳ Ariel":"↳ Ariël","↳ Umbriel":"↳ Umbriël","↳ Titania":"↳ Titania","↳ Oberon":"↳ Oberon","↳ Triton":"↳ Triton","↳ Nereid":"↳ Nereïde",
  "5 minutes":"5 minuten","10 minutes":"10 minuten","15 minutes":"15 minuten","20 minutes":"20 minuten",
  "INHALE":"INADEMEN","EXHALE":"UITADEMEN"
});
Object.assign(translations.pt, {
  "Galaxy":"Galáxia","Solar System":"Sistema Solar","Galaxy landmarks":"Referências da galáxia","Stars":"Estrelas","Star clusters":"Enxames estelares",
  "Planets and major satellites":"Planetas e satélites principais","Dwarf planets & small bodies":"Planetas anões e pequenos corpos",
  "Comets":"Cometas","Spacecraft":"Sondas espaciais","Heliosphere":"Heliosfera","Select an object…":"Seleciona um objeto…",
  "↳ Phobos":"↳ Fobos","↳ Deimos":"↳ Deimos","↳ Io":"↳ Io","↳ Europa":"↳ Europa","↳ Ganymede":"↳ Ganimedes","↳ Callisto":"↳ Calisto",
  "↳ Mimas":"↳ Mimas","↳ Enceladus":"↳ Encélado","↳ Tethys":"↳ Tétis","↳ Dione":"↳ Dione","↳ Rhea":"↳ Reia","↳ Titan":"↳ Titã","↳ Iapetus":"↳ Jápeto",
  "↳ Miranda":"↳ Miranda","↳ Ariel":"↳ Ariel","↳ Umbriel":"↳ Umbriel","↳ Titania":"↳ Titânia","↳ Oberon":"↳ Oberon","↳ Triton":"↳ Tritão","↳ Nereid":"↳ Nereida",
  "5 minutes":"5 minutos","10 minutes":"10 minutos","15 minutes":"15 minutos","20 minutes":"20 minutos"
});


Object.assign(translations.nl, {
  "The supermassive black hole at the centre of the Milky Way.":"Het superzware zwarte gat in het centrum van de Melkweg.",
  "The supermassive black hole at the Galactic Centre.":"Het superzware zwarte gat in het galactische centrum.",
  "Our star, located about 8.1 kpc from the Galactic Centre.":"Onze ster, op ongeveer 8,1 kpc van het galactische centrum.",
  "The star at the centre of our Solar System.":"De ster in het centrum van ons zonnestelsel.",
  "Earth’s natural satellite. Mean distance from Earth: about 384,400 km (0.00257 AU). The Moon’s size and orbital separation are exaggerated for visibility in this view.":"De natuurlijke satelliet van de aarde. Gemiddelde afstand tot de aarde: ongeveer 384.400 km (0,00257 AE). De grootte en baanafstand van de maan zijn in deze weergave overdreven om ze zichtbaar te maken.",
  "Earth’s natural satellite · mean distance from Earth about 384,400 km (0.00257 AU). Its size and orbital separation are exaggerated for visibility.":"De natuurlijke satelliet van de aarde · gemiddelde afstand tot de aarde ongeveer 384.400 km (0,00257 AE). De grootte en baanafstand zijn overdreven om ze zichtbaar te maken.",
  "Illustrative population of small icy bodies between roughly 30 and 55 AU.":"Illustratieve populatie van kleine ijsachtige objecten op ongeveer 30 tot 55 AE van de zon.",
  "Approximate outer boundary of the heliosphere. No wireframe is drawn in this view.":"De geschatte buitengrens van de heliosfeer. In deze weergave wordt geen draadmodel getoond.",
  "Historical heliopause-crossing reference. Position is schematic, not a reconstructed trajectory.":"Historisch referentiepunt voor de passage van de heliopauze. De positie is schematisch en geen gereconstrueerd traject.",
  "Historical heliopause-crossing reference. Position is schematic.":"Historisch referentiepunt voor de passage van de heliopauze. De positie is schematisch.",
  "Reference structure or historical event. Distances and geometry are illustrative.":"Referentiestructuur of historische gebeurtenis. Afstanden en geometrie zijn illustratief.",
  "Planet · mean orbital distance {distance} AU. Inner-system spacing is visually expanded.":"Planeet · gemiddelde baanafstand {distance} AE. De afstanden in het binnenste zonnestelsel zijn visueel vergroot."
});
Object.assign(translations.pt, {
  "The supermassive black hole at the centre of the Milky Way.":"O buraco negro supermassivo no centro da Via Láctea.",
  "The supermassive black hole at the Galactic Centre.":"O buraco negro supermassivo no centro galáctico.",
  "Our star, located about 8.1 kpc from the Galactic Centre.":"A nossa estrela, situada a cerca de 8,1 kpc do centro galáctico.",
  "The star at the centre of our Solar System.":"A estrela no centro do nosso Sistema Solar.",
  "Earth’s natural satellite. Mean distance from Earth: about 384,400 km (0.00257 AU). The Moon’s size and orbital separation are exaggerated for visibility in this view.":"O satélite natural da Terra. Distância média à Terra: cerca de 384.400 km (0,00257 UA). O tamanho e a separação orbital da Lua estão exagerados nesta vista para serem visíveis.",
  "Earth’s natural satellite · mean distance from Earth about 384,400 km (0.00257 AU). Its size and orbital separation are exaggerated for visibility.":"O satélite natural da Terra · distância média à Terra de cerca de 384.400 km (0,00257 UA). O tamanho e a separação orbital estão exagerados para serem visíveis.",
  "Illustrative population of small icy bodies between roughly 30 and 55 AU.":"População ilustrativa de pequenos corpos gelados entre cerca de 30 e 55 UA.",
  "Approximate outer boundary of the heliosphere. No wireframe is drawn in this view.":"Limite exterior aproximado da heliosfera. Não é apresentada qualquer estrutura em arame nesta vista.",
  "Historical heliopause-crossing reference. Position is schematic, not a reconstructed trajectory.":"Referência histórica da travessia da heliopausa. A posição é esquemática e não representa uma trajetória reconstruída.",
  "Historical heliopause-crossing reference. Position is schematic.":"Referência histórica da travessia da heliopausa. A posição é esquemática.",
  "Reference structure or historical event. Distances and geometry are illustrative.":"Estrutura de referência ou acontecimento histórico. As distâncias e a geometria são ilustrativas.",
  "Planet · mean orbital distance {distance} AU. Inner-system spacing is visually expanded.":"Planeta · distância orbital média de {distance} UA. O espaçamento no sistema interior está visualmente ampliado."
});


Object.assign(translations.fr, {
  "WHERE ARE WE?":"OÙ SOMMES-NOUS ?","Approximate conditions; gravity is relative to Earth (1 g); local values can vary.":"Conditions approximatives ; la gravité est exprimée par rapport à celle de la Terre (1 g) ; les valeurs locales peuvent varier.",
  "Temperature":"Température","Atmosphere":"Atmosphère","Surface pressure":"Pression au sol","Gravity":"Gravité",
  "Rocky planet":"Planète rocheuse","Rocky planet · our home":"Planète rocheuse · notre maison","Natural satellite":"Satellite naturel",
  "Gas giant · cloud tops":"Géante gazeuse · sommet des nuages","Ice giant · cloud tops":"Géante glacée · sommet des nuages","Dwarf planet":"Planète naine",
  "Moon of Jupiter":"Lune de Jupiter","Moon of Saturn":"Lune de Saturne","Star · photosphere":"Étoile · photosphère",
  "Hydrogen and helium":"Hydrogène et hélium","Extremely thin exosphere":"Exosphère extrêmement ténue","Trace oxygen exosphere":"Exosphère avec traces d’oxygène",
  "Very thin · mostly SO₂":"Très ténue · principalement SO₂","Very thin · water vapour":"Très ténue · vapeur d’eau","Extremely thin CO₂/O₂":"CO₂/O₂ extrêmement ténus",
  "Near vacuum":"Quasi-vide","Interstellar space":"Espace interstellaire","Space between the planets":"Espace interplanétaire","Diffuse gas and dust":"Gaz et poussières diffuses","Solar wind and sparse particles":"Vent solaire et particules dispersées","Varies by location":"Varie selon l’emplacement","Cosmic microwave background: ~−270.4 °C":"Rayonnement de fond cosmologique : ~−270,4 °C","No single ambient temperature":"Pas de température ambiante unique","Not applicable":"Sans objet","1-bar reference level":"Niveau de référence à 1 bar","A few microbars":"Quelques microbars"
});
Object.assign(translations.de, {
  "WHERE ARE WE?":"WO SIND WIR?","Approximate conditions; gravity is relative to Earth (1 g); local values can vary.":"Ungefähre Bedingungen; die Schwerkraft wird relativ zur Erde angegeben (1 g); lokale Werte können abweichen.",
  "Temperature":"Temperatur","Atmosphere":"Atmosphäre","Surface pressure":"Oberflächendruck","Gravity":"Schwerkraft",
  "Rocky planet":"Gesteinsplanet","Rocky planet · our home":"Gesteinsplanet · unsere Heimat","Natural satellite":"Natürlicher Satellit",
  "Gas giant · cloud tops":"Gasriese · Wolkenobergrenze","Ice giant · cloud tops":"Eisriese · Wolkenobergrenze","Dwarf planet":"Zwergplanet",
  "Moon of Jupiter":"Jupitermond","Moon of Saturn":"Saturnmond","Star · photosphere":"Stern · Photosphäre",
  "Hydrogen and helium":"Wasserstoff und Helium","Extremely thin exosphere":"Äußerst dünne Exosphäre","Trace oxygen exosphere":"Exosphäre mit Spuren von Sauerstoff",
  "Very thin · mostly SO₂":"Sehr dünn · überwiegend SO₂","Very thin · water vapour":"Sehr dünn · Wasserdampf","Extremely thin CO₂/O₂":"Äußerst dünnes CO₂/O₂",
  "Near vacuum":"Nahezu Vakuum","Interstellar space":"Interstellarer Raum","Space between the planets":"Raum zwischen den Planeten","Diffuse gas and dust":"Verdünntes Gas und Staub","Solar wind and sparse particles":"Sonnenwind und vereinzelte Teilchen","Varies by location":"Ortsabhängig","Cosmic microwave background: ~−270.4 °C":"Kosmische Hintergrundstrahlung: ~−270,4 °C","No single ambient temperature":"Keine einheitliche Umgebungstemperatur","Not applicable":"Nicht zutreffend","1-bar reference level":"1-bar-Referenzniveau","A few microbars":"Einige Mikrobar"
});
Object.assign(translations.nl, {
  "WHERE ARE WE?":"WAAR ZIJN WE?","Approximate conditions; gravity is relative to Earth (1 g); local values can vary.":"Benaderende omstandigheden; zwaartekracht wordt uitgedrukt ten opzichte van de aarde (1 g); lokale waarden kunnen variëren.",
  "Temperature":"Temperatuur","Atmosphere":"Atmosfeer","Surface pressure":"Oppervlaktedruk","Gravity":"Zwaartekracht",
  "Rocky planet":"Rotsplaneet","Rocky planet · our home":"Rotsplaneet · ons thuis","Natural satellite":"Natuurlijke satelliet",
  "Gas giant · cloud tops":"Gasreus · wolkentoppen","Ice giant · cloud tops":"IJsreus · wolkentoppen","Dwarf planet":"Dwergplaneet",
  "Moon of Jupiter":"Maan van Jupiter","Moon of Saturn":"Maan van Saturnus","Star · photosphere":"Ster · fotosfeer",
  "Hydrogen and helium":"Waterstof en helium","Extremely thin exosphere":"Uiterst ijle exosfeer","Trace oxygen exosphere":"Exosfeer met sporen zuurstof",
  "Very thin · mostly SO₂":"Zeer ijl · voornamelijk SO₂","Very thin · water vapour":"Zeer ijl · waterdamp","Extremely thin CO₂/O₂":"Uiterst ijl CO₂/O₂",
  "Near vacuum":"Bijna vacuüm","Interstellar space":"Interstellaire ruimte","Space between the planets":"Ruimte tussen de planeten","Diffuse gas and dust":"Verspreid gas en stof","Solar wind and sparse particles":"Zonnewind en ijle deeltjes","Varies by location":"Afhankelijk van de locatie","Cosmic microwave background: ~−270.4 °C":"Kosmische achtergrondstraling: ~−270,4 °C","No single ambient temperature":"Geen eenduidige omgevingstemperatuur","Not applicable":"Niet van toepassing","1-bar reference level":"Referentieniveau van 1 bar","A few microbars":"Enkele microbar"
});
Object.assign(translations.pt, {
  "WHERE ARE WE?":"ONDE ESTAMOS?","Approximate conditions; gravity is relative to Earth (1 g); local values can vary.":"Condições aproximadas; a gravidade é expressa em relação à da Terra (1 g); os valores locais podem variar.",
  "Temperature":"Temperatura","Atmosphere":"Atmosfera","Surface pressure":"Pressão à superfície","Gravity":"Gravidade",
  "Rocky planet":"Planeta rochoso","Rocky planet · our home":"Planeta rochoso · a nossa casa","Natural satellite":"Satélite natural",
  "Gas giant · cloud tops":"Gigante gasoso · topo das nuvens","Ice giant · cloud tops":"Gigante gelado · topo das nuvens","Dwarf planet":"Planeta anão",
  "Moon of Jupiter":"Lua de Júpiter","Moon of Saturn":"Lua de Saturno","Star · photosphere":"Estrela · fotosfera",
  "Hydrogen and helium":"Hidrogénio e hélio","Extremely thin exosphere":"Exosfera extremamente ténue","Trace oxygen exosphere":"Exosfera com vestígios de oxigénio",
  "Very thin · mostly SO₂":"Muito ténue · sobretudo SO₂","Very thin · water vapour":"Muito ténue · vapor de água","Extremely thin CO₂/O₂":"CO₂/O₂ extremamente ténues",
  "Near vacuum":"Quase vácuo","Interstellar space":"Espaço interestelar","Space between the planets":"Espaço entre os planetas","Diffuse gas and dust":"Gás e poeira difusos","Solar wind and sparse particles":"Vento solar e partículas dispersas","Varies by location":"Varia consoante a localização","Cosmic microwave background: ~−270.4 °C":"Radiação cósmica de fundo: ~−270,4 °C","No single ambient temperature":"Não existe uma temperatura ambiente única","Not applicable":"Não aplicável","1-bar reference level":"Nível de referência de 1 bar","A few microbars":"Alguns microbares"
});


translations.es = {};
translations.it = {};
Object.assign(translations.es, {"WIDGET":"Widget"});
Object.assign(translations.es, {
  "MILKY WAY EXPLORER":"EXPLORADOR DE LA VÍA LÁCTEA","SETTINGS":"AJUSTES","LANGUAGE":"IDIOMA",
  "EXPLORE":"Explorar","DRIFT":"Deriva","LEARN":"Aprender","SETTINGS_NAV":"Ajustes","TUTORIAL":"Tutorial",
  "MOON":"LUNA","MERCURY":"MERCURIO","VENUS":"VENUS","MARS":"MARTE","A MOMENT TO WONDER":"UN MOMENTO PARA MARAVILLARSE",
  "SEARCH":"BUSCAR","GO":"IR","VIEW & LAYERS":"VISTA Y CAPAS","EARTH":"TIERRA","PLANETS AND SATELLITES":"PLANETAS Y SATÉLITES","GALAXY":"GALAXIA","SOLAR SYSTEM":"SISTEMA SOLAR",
  "OBSERVER LOCATION ON EARTH":"UBICACIÓN DEL OBSERVADOR EN LA TIERRA","LATITUDE":"LATITUD","LONGITUDE":"LONGITUD","APPLY LOCATION":"APLICAR UBICACIÓN",
  "SHOW CONSTELLATIONS":"MOSTRAR CONSTELACIONES","SHOW NEBULA NAMES":"MOSTRAR NOMBRES DE NEBULOSAS","Constellations and nebulae":"Constelaciones y nebulosas","CONSTELLATIONS":"CONSTELACIONES","NEBULAE":"NEBULOSAS",
  "OBJECT TO FOCUS":"OBJETO EN EL QUE CENTRARSE","Earth":"Tierra","↳ Moon":"↳ Luna","Saturn":"Saturno","Jupiter":"Júpiter","Mercury":"Mercurio","Venus":"Venus","Mars":"Marte","Uranus":"Urano","Neptune":"Neptuno",
  "Planets and major satellites":"PLANETAS Y SATÉLITES PRINCIPALES","DRIFT MODE":"MODO DERIVA","A quiet journey through space, at your own pace.":"Un viaje tranquilo por el espacio, a tu propio ritmo.",
  "MOVE BREATHING GUIDE":"Mover guía de respiración","GUIDED BREATHING":"RESPIRACIÓN GUIADA","AMBIENT SOUND":"SONIDO AMBIENTE","JOURNEY":"VIAJE","SESSION LENGTH":"DURACIÓN DE LA SESIÓN","BEGIN JOURNEY":"COMENZAR EL VIAJE",
  "PAUSE":"PAUSAR","RESUME":"REANUDAR","END":"TERMINAR","OBJECT INFORMATION":"INFORMACIÓN DEL OBJETO","No object selected":"Ningún objeto seleccionado","Select a star or another object to inspect it.":"Selecciona una estrella u otro objeto para explorarlo.",
  "MAP LEGEND":"LEYENDA DEL MAPA","Gaia DR3 catalogue stars":"Estrellas del catálogo Gaia DR3","Procedural spiral-arm stars":"Estrellas procedimentales de los brazos espirales",
  "Famous comets and illustrative tails":"Cometas famosos y colas ilustrativas","Globular and open star clusters":"Cúmulos estelares globulares y abiertos",
  "Planet and comet scales are illustrative; comet orbits and tails are schematic.":"Las escalas de planetas y cometas son ilustrativas; las órbitas y colas de los cometas son esquemáticas.",
  "CHOOSE A VIEW":"ELEGIR UNA VISTA","SHOWER THOUGHTS":"PENSAMIENTOS PARA REFLEXIONAR","THOUGHT NAVIGATION":"Navegación por los pensamientos","PREVIOUS THOUGHT":"Pensamiento anterior","NEXT THOUGHT":"Pensamiento siguiente",
  "SESSION COMPLETE":"SESIÓN COMPLETADA","TAKE YOUR TIME":"TÓMATE TU TIEMPO","READY TO BREATHE":"PREPARADO PARA RESPIRAR",
  "5 SECONDS IN · 5 SECONDS OUT":"5 SEGUNDOS DE INSPIRACIÓN · 5 SEGUNDOS DE ESPIRACIÓN","PAUSED":"EN PAUSA","INHALE":"INSPIRA","EXHALE":"ESPIRA",
  "RESUME WHEN READY":"REANUDA CUANDO QUIERAS","{seconds} SECONDS":"{seconds} SEGUNDOS","READY WHEN YOU ARE":"CUANDO QUIERAS",
  "SESSION ACTIVE":"SESIÓN ACTIVA","JOURNEY PAUSED":"VIAJE EN PAUSA","JOURNEY ENDED":"VIAJE FINALIZADO","JOURNEY COMPLETE":"VIAJE COMPLETADO","START ANOTHER JOURNEY":"EMPEZAR OTRO VIAJE",
  "WHERE ARE WE?":"¿DÓNDE ESTAMOS?","Approximate conditions; gravity is relative to Earth (1 g); local values can vary.":"Condiciones aproximadas; la gravedad se expresa en relación con la Tierra (1 g); los valores locales pueden variar.",
  "Temperature":"Temperatura","Atmosphere":"Atmósfera","Surface pressure":"Presión en superficie","Gravity":"Gravedad",
  "Rocky planet":"Planeta rocoso","Rocky planet · our home":"Planeta rocoso · nuestro hogar","Natural satellite":"Satélite natural",
  "Gas giant · cloud tops":"Gigante gaseoso · parte superior de las nubes","Ice giant · cloud tops":"Gigante helado · parte superior de las nubes","Dwarf planet":"Planeta enano",
  "Moon of Jupiter":"Luna de Júpiter","Moon of Saturn":"Luna de Saturno","Star · photosphere":"Estrella · fotosfera",
  "Hydrogen and helium":"Hidrógeno y helio","Extremely thin exosphere":"Exosfera extremadamente tenue","Trace oxygen exosphere":"Exosfera con trazas de oxígeno",
  "Very thin · mostly SO₂":"Muy tenue · principalmente SO₂","Very thin · water vapour":"Muy tenue · vapor de agua","Extremely thin CO₂/O₂":"CO₂/O₂ extremadamente tenues",
  "Near vacuum":"Vacío casi total","Interstellar space":"Espacio interestelar","Space between the planets":"Espacio entre los planetas","Diffuse gas and dust":"Gas y polvo difusos",
  "Solar wind and sparse particles":"Viento solar y partículas dispersas","Varies by location":"Varía según la ubicación","Cosmic microwave background: ~−270.4 °C":"Radiación cósmica de fondo: ~−270,4 °C",
  "No single ambient temperature":"No existe una temperatura ambiente única","Not applicable":"No aplicable","1-bar reference level":"Nivel de referencia de 1 bar","A few microbars":"Unos pocos microbares",
  "Sun":"Sol","Pluto":"Plutón","Io":"Ío","Europa":"Europa","Ganymede":"Ganímedes","Callisto":"Calisto","Enceladus":"Encélado","Titan":"Titán",
  "Deep space":"Espacio profundo","Interplanetary space":"Espacio interplanetario"
});
Object.assign(translations.it, {"WIDGET":"Widget"});
Object.assign(translations.it, {
  "MILKY WAY EXPLORER":"ESPLORATORE DELLA VIA LATTEA","SETTINGS":"IMPOSTAZIONI","LANGUAGE":"LINGUA",
  "EXPLORE":"Esplora","DRIFT":"Deriva","LEARN":"Impara","SETTINGS_NAV":"Impostazioni","TUTORIAL":"Tutorial",
  "MOON":"LUNA","MERCURY":"MERCURIO","VENUS":"VENERE","MARS":"MARTE","A MOMENT TO WONDER":"UN MOMENTO PER MERAVIGLIARSI",
  "SEARCH":"CERCA","GO":"VAI","VIEW & LAYERS":"VISTA E LIVELLI","EARTH":"TERRA","PLANETS AND SATELLITES":"PIANETI E SATELLITI","GALAXY":"GALASSIA","SOLAR SYSTEM":"SISTEMA SOLARE",
  "OBSERVER LOCATION ON EARTH":"POSIZIONE DELL'OSSERVATORE SULLA TERRA","LATITUDE":"LATITUDINE","LONGITUDE":"LONGITUDINE","APPLY LOCATION":"APPLICA POSIZIONE",
  "SHOW CONSTELLATIONS":"MOSTRA LE COSTELLAZIONI","SHOW NEBULA NAMES":"MOSTRA I NOMI DELLE NEBULOSE","Constellations and nebulae":"Costellazioni e nebulose","CONSTELLATIONS":"COSTELLAZIONI","NEBULAE":"NEBULOSE",
  "OBJECT TO FOCUS":"OGGETTO DA OSSERVARE","Earth":"Terra","↳ Moon":"↳ Luna","Saturn":"Saturno","Jupiter":"Giove","Mercury":"Mercurio","Venus":"Venere","Mars":"Marte","Uranus":"Urano","Neptune":"Nettuno",
  "Planets and major satellites":"PIANETI E SATELLITI PRINCIPALI","DRIFT MODE":"MODALITÀ DERIVA","A quiet journey through space, at your own pace.":"Un viaggio tranquillo nello spazio, al tuo ritmo.",
  "MOVE BREATHING GUIDE":"Sposta guida alla respirazione","GUIDED BREATHING":"RESPIRAZIONE GUIDATA","AMBIENT SOUND":"SUONI D'AMBIENTE","JOURNEY":"VIAGGIO","SESSION LENGTH":"DURATA DELLA SESSIONE","BEGIN JOURNEY":"INIZIA IL VIAGGIO",
  "PAUSE":"PAUSA","RESUME":"RIPRENDI","END":"TERMINA","OBJECT INFORMATION":"INFORMAZIONI SULL'OGGETTO","No object selected":"Nessun oggetto selezionato","Select a star or another object to inspect it.":"Seleziona una stella o un altro oggetto per osservarlo.",
  "MAP LEGEND":"LEGENDA DELLA MAPPA","Gaia DR3 catalogue stars":"Stelle del catalogo Gaia DR3","Procedural spiral-arm stars":"Stelle procedurali dei bracci a spirale",
  "Famous comets and illustrative tails":"Comete famose e code illustrative","Globular and open star clusters":"Ammassi stellari globulari e aperti",
  "Planet and comet scales are illustrative; comet orbits and tails are schematic.":"Le dimensioni di pianeti e comete sono illustrative; le orbite e le code delle comete sono schematiche.",
  "CHOOSE A VIEW":"SCEGLI UNA VISTA","SHOWER THOUGHTS":"PENSIERI SU CUI RIFLETTERE","THOUGHT NAVIGATION":"Navigazione tra i pensieri","PREVIOUS THOUGHT":"Pensiero precedente","NEXT THOUGHT":"Pensiero successivo",
  "SESSION COMPLETE":"SESSIONE COMPLETATA","TAKE YOUR TIME":"PRENDITI IL TUO TEMPO","READY TO BREATHE":"PRONTO A RESPIRARE",
  "5 SECONDS IN · 5 SECONDS OUT":"5 SECONDI DI INSPIRAZIONE · 5 SECONDI DI ESPIRAZIONE","PAUSED":"IN PAUSA","INHALE":"INSPIRA","EXHALE":"ESPIRA",
  "RESUME WHEN READY":"RIPRENDI QUANDO VUOI","{seconds} SECONDS":"{seconds} SECONDI","READY WHEN YOU ARE":"QUANDO VUOI",
  "SESSION ACTIVE":"SESSIONE ATTIVA","JOURNEY PAUSED":"VIAGGIO IN PAUSA","JOURNEY ENDED":"VIAGGIO TERMINATO","JOURNEY COMPLETE":"VIAGGIO COMPLETATO","START ANOTHER JOURNEY":"INIZIA UN ALTRO VIAGGIO",
  "WHERE ARE WE?":"DOVE CI TROVIAMO?","Approximate conditions; gravity is relative to Earth (1 g); local values can vary.":"Condizioni approssimative; la gravità è espressa rispetto alla Terra (1 g); i valori locali possono variare.",
  "Temperature":"Temperatura","Atmosphere":"Atmosfera","Surface pressure":"Pressione al suolo","Gravity":"Gravità",
  "Rocky planet":"Pianeta roccioso","Rocky planet · our home":"Pianeta roccioso · la nostra casa","Natural satellite":"Satellite naturale",
  "Gas giant · cloud tops":"Gigante gassoso · sommità delle nubi","Ice giant · cloud tops":"Gigante ghiacciato · sommità delle nubi","Dwarf planet":"Pianeta nano",
  "Moon of Jupiter":"Luna di Giove","Moon of Saturn":"Luna di Saturno","Star · photosphere":"Stella · fotosfera",
  "Hydrogen and helium":"Idrogeno ed elio","Extremely thin exosphere":"Esosfera estremamente tenue","Trace oxygen exosphere":"Esosfera con tracce di ossigeno",
  "Very thin · mostly SO₂":"Molto tenue · soprattutto SO₂","Very thin · water vapour":"Molto tenue · vapore acqueo","Extremely thin CO₂/O₂":"CO₂/O₂ estremamente tenui",
  "Near vacuum":"Quasi vuoto","Interstellar space":"Spazio interstellare","Space between the planets":"Spazio tra i pianeti","Diffuse gas and dust":"Gas e polveri diffuse",
  "Solar wind and sparse particles":"Vento solare e particelle sparse","Varies by location":"Varia in base alla posizione","Cosmic microwave background: ~−270.4 °C":"Radiazione cosmica di fondo: ~−270,4 °C",
  "No single ambient temperature":"Non esiste una temperatura ambiente unica","Not applicable":"Non applicabile","1-bar reference level":"Livello di riferimento di 1 bar","A few microbars":"Pochi microbar",
  "Sun":"Sole","Pluto":"Plutone","Io":"Io","Europa":"Europa","Ganymede":"Ganimede","Callisto":"Callisto","Enceladus":"Encelado","Titan":"Titano",
  "Deep space":"Spazio profondo","Interplanetary space":"Spazio interplanetario"
});


Object.assign(translations.es, {
  "Galaxy":"Galaxia","Solar System":"Sistema Solar","Gaia DR3 source_id… or object name":"Gaia DR3 source_id… o nombre del objeto","Galaxy landmarks":"Lugares destacados de la galaxia","Star clusters":"Cúmulos estelares","Planets and major satellites":"Planetas y satélites principales",
  "Select an object…":"Selecciona un objeto…","↳ Phobos":"↳ Fobos","↳ Io":"↳ Ío","↳ Ganymede":"↳ Ganímedes","↳ Callisto":"↳ Calisto","↳ Enceladus":"↳ Encélado","↳ Tethys":"↳ Tetis","↳ Rhea":"↳ Rea","↳ Iapetus":"↳ Jápeto","↳ Oberon":"↳ Oberón","↳ Triton":"↳ Tritón","↳ Nereid":"↳ Nereida","Dwarf planets & small bodies":"Planetas enanos y cuerpos pequeños","Comets":"Cometas","Spacecraft":"Naves espaciales","Heliosphere":"Heliosfera",
  "5 minutes":"5 minutos","10 minutes":"10 minutos","15 minutes":"15 minutos","20 minutes":"20 minutos","Gaia DR3 catalogue stars":"Estrellas del catálogo Gaia DR3","Procedural spiral-arm stars":"Estrellas procedimentales de los brazos espirales","Famous comets and illustrative tails":"Cometas famosos y colas ilustrativas","Globular and open star clusters":"Cúmulos estelares globulares y abiertos",
  "SETTINGS":"AJUSTES","OBSERVER LOCATION ON EARTH":"UBICACIÓN DEL OBSERVADOR EN LA TIERRA","LATITUDE":"LATITUD","LONGITUDE":"LONGITUD","APPLY LOCATION":"APLICAR UBICACIÓN","SHOW CONSTELLATIONS":"MOSTRAR CONSTELACIONES","SHOW NEBULA NAMES":"MOSTRAR NOMBRES DE NEBULOSAS"
});
Object.assign(translations.it, {
  "Galaxy":"Galassia","Solar System":"Sistema solare","Gaia DR3 source_id… or object name":"Gaia DR3 source_id… o nome dell’oggetto","Galaxy landmarks":"Luoghi notevoli della galassia","Star clusters":"Ammassi stellari","Planets and major satellites":"Pianeti e satelliti principali",
  "Select an object…":"Seleziona un oggetto…","↳ Phobos":"↳ Fobos","↳ Ganymede":"↳ Ganimede","↳ Callisto":"↳ Callisto","↳ Enceladus":"↳ Encelado","↳ Tethys":"↳ Teti","↳ Rhea":"↳ Rea","↳ Iapetus":"↳ Giapeto","↳ Oberon":"↳ Oberon","↳ Triton":"↳ Tritone","↳ Nereid":"↳ Nereide","Dwarf planets & small bodies":"Pianeti nani e piccoli corpi","Comets":"Comete","Spacecraft":"Sonde spaziali","Heliosphere":"Eliosfera",
  "5 minutes":"5 minuti","10 minutes":"10 minuti","15 minutes":"15 minuti","20 minutes":"20 minuti","Gaia DR3 catalogue stars":"Stelle del catalogo Gaia DR3","Procedural spiral-arm stars":"Stelle procedurali dei bracci a spirale","Famous comets and illustrative tails":"Comete famose e code illustrative","Globular and open star clusters":"Ammassi stellari globulari e aperti",
  "SETTINGS":"IMPOSTAZIONI","OBSERVER LOCATION ON EARTH":"POSIZIONE DELL’OSSERVATORE SULLA TERRA","LATITUDE":"LATITUDINE","LONGITUDE":"LONGITUDINE","APPLY LOCATION":"APPLICA POSIZIONE","SHOW CONSTELLATIONS":"MOSTRA LE COSTELLAZIONI","SHOW NEBULA NAMES":"MOSTRA I NOMI DELLE NEBULOSE"
});


Object.assign(translations.es, {
  "Phobos":"Fobos","Deimos":"Deimos","Mimas":"Mimas","Tethys":"Tetis","Dione":"Dione","Rhea":"Rea","Iapetus":"Jápeto",
  "Miranda":"Miranda","Ariel":"Ariel","Umbriel":"Umbriel","Titania":"Titania","Oberon":"Oberón","Triton":"Tritón","Nereid":"Nereida",
  "Sun":"Sol","Sagittarius A*":"Sagitario A*","Interplanetary space":"Espacio interplanetario","Deep space":"Espacio profundo"
});
Object.assign(translations.it, {
  "Phobos":"Fobos","Deimos":"Deimos","Mimas":"Mimas","Tethys":"Teti","Dione":"Dione","Rhea":"Rea","Iapetus":"Giapeto",
  "Miranda":"Miranda","Ariel":"Ariel","Umbriel":"Umbriel","Titania":"Titania","Oberon":"Oberon","Triton":"Tritone","Nereid":"Nereide",
  "Sun":"Sole","Sagittarius A*":"Sagittarius A*","Interplanetary space":"Spazio interplanetario","Deep space":"Spazio profondo"
});

Object.assign(translations.fr, { "HIDE THE TUTORIAL BUTTON": "MASQUER LE BOUTON DU TUTORIEL" });
Object.assign(translations.de, { "HIDE THE TUTORIAL BUTTON": "TUTORIAL-SCHALTFLÄCHE AUSBLENDEN" });
Object.assign(translations.nl, { "HIDE THE TUTORIAL BUTTON": "TUTORIALKNOP VERBERGEN" });
Object.assign(translations.pt, { "HIDE THE TUTORIAL BUTTON": "OCULTAR O BOTÃO DO TUTORIAL" });
Object.assign(translations.es, { "HIDE THE TUTORIAL BUTTON": "OCULTAR EL BOTÓN DEL TUTORIAL" });
Object.assign(translations.it, { "HIDE THE TUTORIAL BUTTON": "NASCONDI IL PULSANTE DEL TUTORIAL" });

/** Create a small, offline-first translation controller for the interface. */
Object.assign(translations.en, {"WIDGET":"Widget"});
Object.assign(translations.en, { "SHOW CELESTIAL BODY LABELS": "SHOW CELESTIAL BODY LABELS" })
Object.assign(translations.fr, { "SHOW CELESTIAL BODY LABELS": "AFFICHER LES NOMS DES CORPS CÉLESTES" })
Object.assign(translations.de, { "SHOW CELESTIAL BODY LABELS": "HIMMELSKÖRPER BESCHRIFTEN" })
Object.assign(translations.nl, { "SHOW CELESTIAL BODY LABELS": "NAMEN VAN HEMELLICHAMEN TONEN" })
Object.assign(translations.pt, { "SHOW CELESTIAL BODY LABELS": "MOSTRAR NOMES DOS CORPOS CELESTES" })
Object.assign(translations.es, { "SHOW CELESTIAL BODY LABELS": "MOSTRAR NOMBRES DE LOS CUERPOS CELESTES" })
Object.assign(translations.it, { "SHOW CELESTIAL BODY LABELS": "MOSTRA I NOMI DEI CORPI CELESTI" })


Object.assign(translations.en, {"CREATE DRIFT WIDGET":"Create Drift widget","MOVE DRIFT WIDGET":"Move Drift widget","REMOVE WIDGET":"Remove widget","PLAY JOURNEY":"Play journey","PAUSE JOURNEY":"Pause journey","STOP JOURNEY":"Stop journey"});
Object.assign(translations.en, {"CREATE WONDER WIDGET":"Create wonder widget","MOVE WONDER WIDGET":"Move wonder widget"});
Object.assign(translations.fr, {"CREATE DRIFT WIDGET":"Créer le widget Drift","MOVE DRIFT WIDGET":"Déplacer le widget Drift","REMOVE WIDGET":"Supprimer le widget","PLAY JOURNEY":"Lancer le voyage","PAUSE JOURNEY":"Mettre le voyage en pause","STOP JOURNEY":"Arrêter le voyage"});
Object.assign(translations.fr, {"CREATE WONDER WIDGET":"Créer le widget émerveillement","MOVE WONDER WIDGET":"Déplacer le widget émerveillement"});
Object.assign(translations.de, {"CREATE DRIFT WIDGET":"Drift-Widget erstellen","MOVE DRIFT WIDGET":"Drift-Widget verschieben","REMOVE WIDGET":"Widget entfernen","PLAY JOURNEY":"Reise starten","PAUSE JOURNEY":"Reise pausieren","STOP JOURNEY":"Reise beenden"});
Object.assign(translations.de, {"CREATE WONDER WIDGET":"Staunen-Widget erstellen","MOVE WONDER WIDGET":"Staunen-Widget verschieben"});
Object.assign(translations.nl, {"CREATE DRIFT WIDGET":"Drift-widget maken","MOVE DRIFT WIDGET":"Drift-widget verplaatsen","REMOVE WIDGET":"Widget verwijderen","PLAY JOURNEY":"Reis starten","PAUSE JOURNEY":"Reis pauzeren","STOP JOURNEY":"Reis stoppen"});
Object.assign(translations.nl, {"CREATE WONDER WIDGET":"Verwonderingswidget maken","MOVE WONDER WIDGET":"Verwonderingswidget verplaatsen"});
Object.assign(translations.pt, {"CREATE DRIFT WIDGET":"Criar widget Drift","MOVE DRIFT WIDGET":"Mover widget Drift","REMOVE WIDGET":"Remover widget","PLAY JOURNEY":"Iniciar viagem","PAUSE JOURNEY":"Pausar viagem","STOP JOURNEY":"Parar viagem"});
Object.assign(translations.pt, {"CREATE WONDER WIDGET":"Criar widget de contemplação","MOVE WONDER WIDGET":"Mover widget de contemplação"});
Object.assign(translations.es, {"CREATE DRIFT WIDGET":"Crear widget Drift","MOVE DRIFT WIDGET":"Mover widget Drift","REMOVE WIDGET":"Eliminar widget","PLAY JOURNEY":"Iniciar viaje","PAUSE JOURNEY":"Pausar viaje","STOP JOURNEY":"Detener viaje"});
Object.assign(translations.es, {"CREATE WONDER WIDGET":"Crear widget de asombro","MOVE WONDER WIDGET":"Mover widget de asombro"});
Object.assign(translations.it, {"CREATE DRIFT WIDGET":"Crea widget Drift","MOVE DRIFT WIDGET":"Sposta widget Drift","REMOVE WIDGET":"Rimuovi widget","PLAY JOURNEY":"Avvia viaggio","PAUSE JOURNEY":"Metti in pausa il viaggio","STOP JOURNEY":"Ferma il viaggio"});
Object.assign(translations.it, {"CREATE WONDER WIDGET":"Crea widget della meraviglia","MOVE WONDER WIDGET":"Sposta widget della meraviglia"});

export function createI18n() {
  /** @type {'en' | 'fr' | 'de' | 'nl' | 'pt' | 'es' | 'it'} */
  let language = "en";
  try {
    const saved = localStorage.getItem("stardrift.language");
    const preferred = (navigator.languages?.[0] || navigator.language || "en").slice(0, 2).toLowerCase();
    language = ["en", "fr", "de", "nl", "pt", "es", "it"].includes(saved || "")
      ? /** @type {"en" | "fr" | "de" | "nl" | "pt" | "es" | "it"} */ (saved)
      : (["fr", "de", "nl", "pt", "es", "it"].includes(preferred) ? /** @type {"fr" | "de" | "nl" | "pt" | "es" | "it"} */ (preferred) : "en");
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
    document.querySelectorAll("[data-i18n-label]").forEach((element) => {
      const key = element.getAttribute("data-i18n-label");
      if (key) element.setAttribute("label", t(key));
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
    if (nextLanguage !== "en" && nextLanguage !== "fr" && nextLanguage !== "de" && nextLanguage !== "nl" && nextLanguage !== "pt" && nextLanguage !== "es" && nextLanguage !== "it") return;
    language = nextLanguage;
    try { localStorage.setItem("stardrift.language", language); } catch { /* Storage may be unavailable. */ }
    apply();
  }

  apply();
  return { t, setLanguage, getLanguage: () => language };
}


Object.assign(translations.en, {"CREATE ENVIRONMENT WIDGET":"Create Where are we? widget","MOVE ENVIRONMENT WIDGET":"Move Where are we? widget"});
Object.assign(translations.fr, {"CREATE ENVIRONMENT WIDGET":"Créer le widget Où sommes-nous ?","MOVE ENVIRONMENT WIDGET":"Déplacer le widget Où sommes-nous ?"});
Object.assign(translations.de, {"CREATE ENVIRONMENT WIDGET":"Widget „Wo sind wir?“ erstellen","MOVE ENVIRONMENT WIDGET":"Widget „Wo sind wir?“ verschieben"});
Object.assign(translations.nl, {"CREATE ENVIRONMENT WIDGET":"Waar zijn we?-widget maken","MOVE ENVIRONMENT WIDGET":"Waar zijn we?-widget verplaatsen"});
Object.assign(translations.pt, {"CREATE ENVIRONMENT WIDGET":"Criar widget Onde estamos?","MOVE ENVIRONMENT WIDGET":"Mover widget Onde estamos?"});
Object.assign(translations.es, {"CREATE ENVIRONMENT WIDGET":"Crear widget ¿Dónde estamos?","MOVE ENVIRONMENT WIDGET":"Mover widget ¿Dónde estamos?"});
Object.assign(translations.it, {"CREATE ENVIRONMENT WIDGET":"Crea widget Dove siamo?","MOVE ENVIRONMENT WIDGET":"Sposta widget Dove siamo?"});

Object.assign(translations.en, {"CREATE VIEWS WIDGET":"Create Views & Layers widget"});
Object.assign(translations.fr, {"CREATE VIEWS WIDGET":"Créer le widget Vue et calques"});
Object.assign(translations.de, {"CREATE VIEWS WIDGET":"Widget „Ansichten & Ebenen“ erstellen"});
Object.assign(translations.nl, {"CREATE VIEWS WIDGET":"Widget Weergaven en lagen maken"});
Object.assign(translations.pt, {"CREATE VIEWS WIDGET":"Criar widget Vistas e camadas"});
Object.assign(translations.es, {"CREATE VIEWS WIDGET":"Crear widget Vistas y capas"});
Object.assign(translations.it, {"CREATE VIEWS WIDGET":"Crea widget Viste e livelli"});
