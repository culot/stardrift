/**
 * Story content and reusable dialogue navigator.
 * Narrative text and optional teaching moments live with each page.
 */

/**
 * @typedef {{
 *   id: string,
 *   chapter: number,
 *   chapterTitle: string,
 *   title: string,
 *   luma: string,
 *   child: string,
 *   scene: 'earth' | 'moon' | 'mars' | 'solar' | 'galaxy',
 *   thought?: string,
 *   tutorial?: { id: string, text: string, prompt: string },
 *   tutorials?: { id: string, text: string, prompt: string }[],
 *   action?: { id: string, label: string, hint: string }
 *   actionTiming?: 'on-entry'
 * }} StoryPage
 */

const lumaImageUrl = new URL('../assets/storybook/luma.webp', import.meta.url).href
const noviImageUrl = new URL('../assets/storybook/novi.webp', import.meta.url).href

/** @type {StoryPage[]} */
export const storyPages = [
  {
    id: 'earth-home',
    chapter: 1,
    chapterTitle: 'Home among the stars',
    title: 'Home beneath the stars',
    scene: 'earth',
    luma: 'Look, little one. We are standing on Earth — the place where you were born. It is night here now, and above us stretches a sky full of stars. Would you like to look around?',
    child: 'Yes! I want to see the stars above our home!',
  },
  {
    id: 'earth-stars',
    chapter: 1,
    chapterTitle: 'Home among the stars',
    title: 'The stories in the stars',
    scene: 'earth',
    luma: 'Look up. Those little lights are stars, just like our own Sun. For thousands of years, people have joined them into pictures called constellations. The patterns helped travellers find their way, helped communities follow the seasons, and gave people stories to share beneath the night sky. Would you like me to show you?',
    child: 'Oh, yes! I would love to see those patterns!',
    tutorial: {
      id: 'constellations',
      text: 'Look, Novi! See the little gear on the bottom bar? That is Settings. It holds the switches that change what appears in our sky. Let’s use it to reveal the constellations together.',
      prompt: 'Oh, great! Let me try those glowing tools!',
    },
    thought: 'The stars in a constellation can be hundreds of light-years apart. They only look like neighbours because we see them in nearly the same direction from Earth.',
    action: {
      id: 'show-constellations',
      label: 'Reveal the constellations',
      hint: 'We can ask the sky to draw the patterns people imagined among the stars.',
    },
  },
  {
    id: 'moon-invitation',
    chapter: 2,
    chapterTitle: 'Our quiet neighbour',
    title: 'A silver world nearby',
    scene: 'earth',
    luma: 'Look over there, Novi. Do you see that bright world beside the stars? It is our Moon. Would you like us to travel there and look back at Earth?',
    child: 'Oh yes! Let’s visit the Moon and look back at our home!',
    tutorial: {
      id: 'choose-moon',
      text: 'Before we travel, let me show you how to explore. Open it from the bottom bar. There you can choose the world you would like to visit — let’s select the Moon together!',
      prompt: 'I found the world selector! Let’s go to the Moon!',
    },
    action: {
      id: 'travel-to-moon',
      label: 'Travel to the Moon',
      hint: 'Let us leave Earth and visit our quiet neighbour.',
    },
  },
  {
    id: 'moon-surface',
    chapter: 2,
    chapterTitle: 'Our quiet neighbour',
    title: 'A world without a sky',
    scene: 'moon',
    luma: 'Here we are. The Moon has no thick blanket of air like Earth, so its sky stays black even when the Sun shines. Its surface keeps the marks of ancient impacts. Can you spot our blue home?',
    child: 'I can see our blue home! It looks so beautiful from here.',
    tutorial: {
      id: 'surface-compass',
      text: 'And look at that little compass on the screen. It helps us keep our bearings while we explore a world’s surface. The red end points north.',
      prompt: 'Oh, now I know which way is north!',
    },
    thought: 'The Moon is slowly drifting away from Earth by about 3.8 centimetres every year.',
  },
  {
    id: 'moon-farewell',
    chapter: 2,
    chapterTitle: 'Our quiet neighbour',
    title: 'The journey is only beginning',
    scene: 'moon',
    luma: 'From this quiet world, our home looks both distant and precious. There are many more places waiting for us — red deserts, giant planets, wandering comets, and whole galaxies. Shall we keep exploring?',
    child: 'Oh yes! Let’s go and meet the red planet!',
  },

  // Chapter 3 — Mars
  {
    id: 'mars-invitation',
    chapter: 3,
    chapterTitle: 'The red world',
    title: 'A rusty little neighbour',
    scene: 'mars',
    luma: 'Here we are, Novi — the red planet! Its rusty colour comes from iron-rich dust. Let’s look around and discover what makes this world so special.',
    child: 'We made it! Mars looks so different from home!',
  },
  {
    id: 'mars-surface',
    chapter: 3,
    chapterTitle: 'The red world',
    title: 'A landscape of giants',
    scene: 'mars',
    luma: 'Mars’ rusty plains reach toward enormous mountains and deep valleys. The air is thin, cold, and mostly carbon dioxide. And look up: two tiny moons, Phobos and Deimos, cross the dusty sky. Phobos is closer and appears larger; Deimos is a much smaller speck.',
    child: 'I can see them! They are so tiny compared with our Moon!',
    thought: 'Olympus Mons rises about 22 kilometres above the surrounding plains — nearly three times the height of Mount Everest.',
  },
  {
    id: 'mars-moons',
    chapter: 3,
    chapterTitle: 'The red world',
    title: 'Two tiny moons',
    scene: 'solar',
    luma: 'Mars has two small companions: Phobos and Deimos. They are much smaller than our Moon. Phobos is slowly spiralling inward, while Deimos follows a wider path.',
    child: 'They look so different from the ground! I wonder how they travel around Mars!',
    thought: 'Phobos may eventually break apart or collide with Mars, while Deimos is slowly drifting farther away.',
    actionTiming: 'on-entry',
    action: {
      id: 'focus:Mars',
      label: 'Meet Phobos',
      hint: 'Let us find one of Mars’s tiny moons in the Solar System.',
    },
  },

  // Chapter 4 — Jupiter and Saturn
  {
    id: 'jupiter-arrival',
    chapter: 4,
    chapterTitle: 'The giant worlds',
    title: 'King of the planets',
    scene: 'solar',
    luma: 'Now I could travel to Jupiter, the largest planet in our Solar System. It is a world of clouds, immense storms, and powerful gravity. Let us take a closer look.',
    child: 'Oh yes! Let’s go and see the giant planet!',
    action: {
      id: 'focus:Jupiter',
      label: 'Visit Jupiter',
      hint: 'The camera will travel to the giant planet.',
    },
  },
  {
    id: 'jupiter-reaction',
    chapter: 4,
    chapterTitle: 'The giant worlds',
    title: 'A giant among planets',
    scene: 'solar',
    luma: 'Here we are, Novi. Jupiter is so large that more than a thousand Earths could fit inside it. Its colourful cloud bands are swept along by powerful winds.',
    child: 'Wow! Jupiter really is enormous!',
  },
  {
    id: 'jupiter-moons',
    chapter: 4,
    chapterTitle: 'The giant worlds',
    title: 'Worlds around a world',
    scene: 'solar',
    luma: 'Jupiter has a whole family of moons. Io is volcanic, Europa hides a possible ocean beneath its ice, Ganymede is larger than Mercury, and Callisto is covered in ancient craters.',
    child: 'Four little worlds to explore!',
    thought: 'Europa may contain more liquid water beneath its icy crust than all the oceans on Earth.',
    action: {
      id: 'focus:Europa',
      label: 'Find Europa',
      hint: 'Let us visit one of Jupiter’s most intriguing moons.',
    },
  },
  {
    id: 'saturn-arrival',
    chapter: 4,
    chapterTitle: 'The giant worlds',
    title: 'A planet wearing rings',
    scene: 'solar',
    luma: 'And here is Saturn. Its magnificent rings are made mostly of countless pieces of water ice, from tiny grains to great blocks. They are broad, but astonishingly thin.',
    child: 'Yes! I want to see Saturn’s rings!',
    thought: 'Saturn’s rings span hundreds of thousands of kilometres, yet their main visible layers are remarkably thin.',
    actionTiming: 'on-entry',
    action: {
      id: 'focus:Saturn',
      label: 'Visit Saturn',
      hint: 'Let us admire the ringed planet.',
    },
  },
  {
    id: 'saturn-reaction',
    chapter: 4,
    chapterTitle: 'The giant worlds',
    title: 'A world of rings',
    scene: 'solar',
    luma: 'There it is! Saturn’s rings are made of countless pieces of ice and rock, all orbiting together around the planet.',
    child: 'Oh, look at those beautiful rings!',
  },
  {
    id: 'saturn-moons',
    chapter: 4,
    chapterTitle: 'The giant worlds',
    title: 'A moon with lakes',
    scene: 'solar',
    luma: 'Saturn has many moons. Titan has rivers, lakes, and seas — but they are filled with liquid methane and ethane. Enceladus, another moon, sends icy plumes out into space.',
    child: 'Oh, I don’t think I could live there!',
    thought: 'Titan is the only world besides Earth known to have stable lakes and seas on its surface, though its liquids are hydrocarbons.',
    action: {
      id: 'focus:Titan',
      label: 'Discover Titan',
      hint: 'Let us find Saturn’s largest moon.',
    },
  },

  // Chapter 5 — Comets and spacecraft
  {
    id: 'comets',
    chapter: 5,
    chapterTitle: 'Wanderers and travellers',
    title: 'Visitors from the deep',
    scene: 'solar',
    luma: 'Not every traveller follows a nearly circular path. Comets come from the colder outer Solar System. When sunlight warms them, ice escapes as gas and dust, creating a glowing coma and long tails.',
    child: 'Let’s follow one! I want to see its glowing tail!',
    tutorial: {
      id: 'search-object',
      text: 'Explore also has a Search section. It is useful when we already know the name of a comet or spacecraft. Let’s search for a famous comet together.',
      prompt: 'I can type its name here. Let’s find Halley!',
    },
    thought: 'A comet’s tails are pushed away from the Sun by sunlight and the solar wind, so they do not simply trail behind the comet.',
    action: {
      id: 'focus:1P/Halley',
      label: 'Find Halley’s Comet',
      hint: 'Let us follow one of the best-known returning comets.',
    },
  },
  {
    id: 'comet-reaction',
    chapter: 5,
    chapterTitle: 'Wanderers and travellers',
    title: 'A comet in the sunlight',
    scene: 'solar',
    luma: 'There it is, Novi. As sunlight warms the comet, gas and dust stream away and form its glowing coma and tails.',
    child: 'Oh, it looks like a little star with glowing hair!',
  },
  {
    id: 'rosetta',
    chapter: 5,
    chapterTitle: 'Wanderers and travellers',
    title: 'A visitor to a comet',
    scene: 'solar',
    luma: 'People have sent spacecraft to meet these wanderers. The European Rosetta mission travelled alongside comet 67P, and its small lander Philae reached the comet’s surface.',
    child: 'A spacecraft that visits a comet? Let’s find it!',
    thought: 'Rosetta spent more than two years studying comet 67P at close range.',
    action: {
      id: 'focus:67P/Churyumov–Gerasimenko',
      label: 'Find comet 67P',
      hint: 'Let us visit the comet explored by Rosetta.',
    },
  },
  {
    id: 'rosetta-reaction',
    chapter: 5,
    chapterTitle: 'Wanderers and travellers',
    title: 'A spacecraft beside a comet',
    scene: 'solar',
    luma: 'Rosetta travelled alongside comet 67P and watched it change as it approached the Sun. Its lander Philae even touched down on the comet.',
    child: 'We really sent a little traveller to a comet!',
  },
  {
    id: 'voyagers',
    chapter: 5,
    chapterTitle: 'Wanderers and travellers',
    title: 'Messages into interstellar space',
    scene: 'solar',
    luma: 'And these are Voyager 1 and Voyager 2. Launched in 1977, they travelled past the giant planets and continued outward. Both have crossed the heliopause and are exploring interstellar space.',
    child: 'Let’s follow Voyager on its amazing journey!',
    thought: 'Voyager 1 carries the Golden Record: sounds and images chosen to represent life and culture on Earth.',
    actionTiming: 'on-entry',
    action: {
      id: 'focus:Voyager 1',
      label: 'Follow Voyager 1',
      hint: 'Let us find the distant spacecraft on its outward journey.',
    },
  },
  {
    id: 'voyager-reaction',
    chapter: 5,
    chapterTitle: 'Wanderers and travellers',
    title: 'Still travelling',
    scene: 'solar',
    luma: 'Voyager 1 and Voyager 2 have travelled farther from the Sun than any other spacecraft. Their signals still reach the antennas on Earth.',
    child: 'They are still travelling out there? How amazing!',
  },
  {
    id: 'new-horizons',
    chapter: 5,
    chapterTitle: 'Wanderers and travellers',
    title: 'Beyond the familiar planets',
    scene: 'solar',
    luma: 'New Horizons carried our curiosity to Pluto and beyond. It revealed a surprisingly varied icy world, then continued into the Kuiper Belt, where many small frozen bodies orbit the Sun.',
    child: 'There is so much waiting beyond Neptune!',
    thought: 'The New Horizons flyby transformed Pluto from a distant point of light into a world with mountains, plains, and complex geology.',
    action: {
      id: 'focus:New Horizons',
      label: 'Follow New Horizons',
      hint: 'Let us find the spacecraft that visited Pluto.',
    },
  },

  {
    id: 'new-horizons-reaction',
    chapter: 5,
    chapterTitle: 'Wanderers and travellers',
    title: 'A new world revealed',
    scene: 'solar',
    luma: 'Here is New Horizons, the spacecraft that brought Pluto into focus. It showed us that even a small, distant world can be full of surprises.',
    child: 'There is so much waiting beyond Neptune!',
  },

  // Chapter 6 — The Milky Way
  {
    id: 'milky-way-home',
    chapter: 6,
    chapterTitle: 'Our island of stars',
    title: 'Our place in the Milky Way',
    scene: 'galaxy',
    luma: 'Let us leave the planets behind and look at our much larger home. The Sun is only one star among hundreds of billions in the Milky Way, a vast galaxy shaped by gravity.',
    child: 'Our Sun is just one of so many?',
    tutorials: [
      {
        id: 'galaxy-legend',
        text: 'In Explore, the map legend helps us read this view. The warm-coloured stars are real stars measured by the Gaia space telescope. The blue stars are carefully generated to show the many distant stars we cannot yet map one by one. Both help us picture our galaxy.',
        prompt: 'So some stars are measured, and others help us complete the picture!',
      },
      {
        id: 'galaxy-shortcut',
        text: 'Whenever we want to return to this wide view, we can open Explore and choose Galaxy in its Views & Layers section.',
        prompt: 'I found the Galaxy shortcut. What a wonderful view!',
      },
    ],
    thought: 'The Sun takes roughly 225 to 250 million years to complete one orbit around the centre of the Milky Way.',
    action: {
      id: 'focus:Sun',
      label: 'Find our Sun',
      hint: 'Let us locate our small star within the great spiral.',
    },
  },
  {
    id: 'galactic-centre',
    chapter: 6,
    chapterTitle: 'Our island of stars',
    title: 'The heart of the galaxy',
    scene: 'galaxy',
    luma: 'Far across the stars lies the Galactic Centre. There, hidden behind clouds of gas and dust, is Sagittarius A* — a supermassive black hole around which stars race.',
    child: 'A black hole at the heart of our home!',
    thought: 'Sagittarius A* has a mass about four million times that of our Sun.',
    action: {
      id: 'focus:Sagittarius A*',
      label: 'Look toward the Galactic Centre',
      hint: 'Let us approach the heart of the Milky Way.',
    },
  },

  // Chapter 7 — Beyond the Milky Way
  {
    id: 'beyond-the-milky-way',
    chapter: 7,
    chapterTitle: 'Beyond the Milky Way',
    title: 'A universe of galaxies',
    scene: 'galaxy',
    luma: 'Our Milky Way is not alone. Beyond its stars lie other galaxies: great islands of stars, gas, and dust, each with its own story. Across the observable universe, there are so many galaxies that astronomers study them in vast surveys rather than counting them one by one.',
    child: 'So our galaxy is only one among many?',
    thought: 'The Andromeda Galaxy is our large spiral neighbour, about 2.5 million light-years away. Its light began travelling toward us long before humans existed.',
  },
  {
    id: 'story-continues',
    chapter: 7,
    chapterTitle: 'Beyond the Milky Way',
    title: 'The journey never ends',
    scene: 'galaxy',
    luma: 'We have travelled from our own little world to the edge of a much larger story. There will always be another star, another world, another question waiting beyond the page. And now, Novi, the universe is yours to explore.',
    child: 'I want to discover it all!',
    tutorials: [
      {
        id: 'drift-mode',
        text: 'There is one more lovely way to explore: Drift. Open it from the bottom bar and Stardrift can carry us slowly through the Galaxy or Solar System. You can enjoy the journey in silence, switch on the gentle ambient sound, and keep the breathing guide on or turn it off.',
        prompt: 'A quiet journey through space, with or without music? I love that idea!',
      },
    ],
    thought: 'Every time we look farther into space, we also look farther back in time.',
  },
]


// The story has its own language, independent from the application's interface.
/** @type {Record<string, { chapters: Record<number, string>, pages: Record<string, string[]>, thoughts: Record<string, string>, tutorials: Record<string, string[]>, actions: Record<string, string[]>, reactions: string[], cover: string[], ui: Record<string, string> }>} */
const storyTranslations = {
  fr: {
    chapters: {
      1: 'Notre maison parmi les étoiles', 2: 'Notre paisible voisine', 3: 'La planète rouge',
      4: 'Les mondes géants', 5: 'Voyageurs et explorateurs', 6: 'Notre île d’étoiles', 7: 'Au-delà de la Voie lactée',
    },
    pages: {
      'earth-home': ['Notre maison sous les étoiles', 'Regarde, petit être. Nous sommes sur Terre, la planète où tu es né. Il fait nuit ici, et au-dessus de nous s’étend un ciel rempli d’étoiles. Veux-tu regarder autour de toi ?', 'Oui ! Je veux voir les étoiles au-dessus de notre maison !'],
      'earth-stars': ['Les histoires des étoiles', 'Lève les yeux. Ces petites lumières sont des étoiles, comme notre Soleil. Depuis des milliers d’années, les humains les relient pour former des dessins appelés constellations. Ces figures aidaient les voyageurs à s’orienter, les communautés à suivre les saisons et chacun à partager des histoires sous le ciel nocturne. Veux-tu que je te montre ?', 'Oh oui ! J’aimerais beaucoup voir ces dessins !'],
      'moon-invitation': ['Un monde argenté tout proche', 'Regarde là-bas, Novi. Tu vois ce monde lumineux près des étoiles ? C’est notre Lune. Veux-tu que nous allions la visiter et que nous regardions la Terre de là-haut ?', 'Oh oui ! Allons sur la Lune pour regarder notre maison !'],
      'moon-surface': ['Un monde sans ciel bleu', 'Nous y voilà. La Lune n’a pas d’épaisse couche d’air comme la Terre : son ciel reste donc noir, même lorsque le Soleil brille. Sa surface garde les traces d’impacts très anciens. Aperçois-tu notre maison bleue ?', 'Je vois notre maison bleue ! Elle est si belle vue d’ici.'],
      'moon-farewell': ['Le voyage ne fait que commencer', 'Depuis ce monde silencieux, notre maison paraît à la fois lointaine et précieuse. Tant d’autres lieux nous attendent : des déserts rouges, des planètes géantes, des comètes vagabondes et des galaxies entières. Continuerons-nous notre exploration ?', 'Oh oui ! Allons rencontrer la planète rouge !'],
      'mars-invitation': ['Une voisine couleur de rouille', 'Nous voici, Novi : sur la planète rouge ! Sa couleur rouillée vient des poussières riches en fer. Regardons autour de nous pour découvrir ce qui rend ce monde si particulier.', 'Nous y sommes ! Mars est si différente de chez nous !'],
      'mars-surface': ['Un paysage de géants', 'Les plaines rouillées de Mars s’étendent au pied d’immenses montagnes et de vallées profondes. Son atmosphère est ténue, froide et composée surtout de dioxyde de carbone. Et regarde là-haut : deux minuscules lunes, Phobos et Déimos, traversent le ciel poussiéreux. Phobos est plus proche et paraît plus grand ; Déimos n’est qu’un tout petit point.', 'Je les vois ! Elles sont si petites à côté de notre Lune !'],
      'mars-moons': ['Deux minuscules lunes', 'Mars a deux petits compagnons : Phobos et Déimos. Ils sont bien plus petits que notre Lune. Phobos se rapproche lentement de Mars, tandis que Déimos suit une orbite plus lointaine.', 'Vus du sol, ils semblent si différents ! Je me demande comment ils tournent autour de Mars !'],
      'jupiter-arrival': ['Le roi des planètes', 'Je pourrais maintenant voyager jusqu’à Jupiter, la plus grande planète de notre système solaire. C’est un monde de nuages, de tempêtes gigantesques et d’une gravité puissante. Approchons-nous pour mieux le regarder.', 'Oh oui ! Allons voir cette planète géante !'],
      'jupiter-reaction': ['Une géante parmi les planètes', 'Nous y voilà, Novi. Jupiter est si grande que plus de mille Terres pourraient tenir à l’intérieur. Ses bandes nuageuses colorées sont entraînées par des vents très puissants.', 'Waouh ! Jupiter est vraiment immense !'],
      'jupiter-moons': ['Des mondes autour d’un monde', 'Jupiter possède toute une famille de lunes. Io est volcanique, Europe cache peut-être un océan sous sa glace, Ganymède est plus grande que Mercure et Callisto est couverte de cratères anciens.', 'Quatre petits mondes à explorer !'],
      'saturn-arrival': ['Une planète aux anneaux', 'Et voici Saturne. Ses magnifiques anneaux sont constitués surtout d’innombrables morceaux de glace d’eau, des grains minuscules jusqu’à de gros blocs. Ils sont très étendus, mais étonnamment fins.', 'Oui ! Je veux voir les anneaux de Saturne !'],
      'saturn-reaction': ['Un monde entouré d’anneaux', 'Les voilà ! Les anneaux de Saturne sont faits d’innombrables morceaux de glace et de roche qui tournent ensemble autour de la planète.', 'Oh, regarde comme ces anneaux sont beaux !'],
      'saturn-moons': ['Une lune avec des lacs', 'Saturne possède de nombreuses lunes. Titan a des rivières, des lacs et des mers, mais ils sont remplis de méthane et d’éthane liquides. Encelade, une autre lune, projette des panaches de glace dans l’espace.', 'Oh, je ne crois pas que je pourrais vivre là-bas !'],
      'comets': ['Des visiteuses venues de loin', 'Tous les voyageurs ne suivent pas une orbite presque circulaire. Les comètes viennent des régions froides et lointaines du système solaire. Réchauffées par le Soleil, elles libèrent du gaz et de la poussière, formant une chevelure lumineuse et de longues queues.', 'Suivons-en une ! Je veux voir sa queue lumineuse !'],
      'comet-reaction': ['Une comète dans la lumière du Soleil', 'La voilà, Novi. Lorsque le Soleil réchauffe la comète, du gaz et de la poussière s’échappent et forment sa chevelure lumineuse et ses queues.', 'Oh, on dirait une petite étoile avec des cheveux lumineux !'],
      'rosetta': ['Une visiteuse auprès d’une comète', 'Les humains ont envoyé des sondes à la rencontre de ces voyageuses. La mission européenne Rosetta a accompagné la comète 67P, et son petit atterrisseur Philae s’est posé à sa surface.', 'Une sonde qui visite une comète ? Allons la voir !'],
      'rosetta-reaction': ['Une sonde près d’une comète', 'Rosetta a voyagé aux côtés de la comète 67P et l’a observée changer à mesure qu’elle se rapprochait du Soleil. Son atterrisseur Philae a même touché le sol de la comète.', 'Nous avons vraiment envoyé un petit explorateur sur une comète !'],
      'voyagers': ['Des messages vers l’espace interstellaire', 'Voici Voyager 1 et Voyager 2. Lancées en 1977, elles sont passées près des planètes géantes avant de poursuivre leur route vers l’extérieur. Toutes deux ont franchi l’héliopause et explorent maintenant l’espace interstellaire.', 'Suivons Voyager dans son incroyable voyage !'],
      'voyager-reaction': ['Toujours en voyage', 'Voyager 1 et Voyager 2 sont allées plus loin du Soleil que toutes les autres sondes. Leurs signaux parviennent encore aux grandes antennes sur Terre.', 'Elles voyagent encore là-bas ? C’est incroyable !'],
      'new-horizons': ['Au-delà des planètes familières', 'New Horizons a emporté notre curiosité jusqu’à Pluton et au-delà. La sonde a révélé un monde glacé étonnamment varié, puis a poursuivi sa route dans la ceinture de Kuiper, où orbitent de nombreux petits corps gelés.', 'Tant de choses nous attendent au-delà de Neptune !'],
      'new-horizons-reaction': ['Un nouveau monde dévoilé', 'Voici New Horizons, la sonde qui nous a permis de découvrir Pluton de près. Elle nous a montré qu’un petit monde lointain peut être plein de surprises.', 'Tant de choses nous attendent au-delà de Neptune !'],
      'milky-way-home': ['Notre place dans la Voie lactée', 'Quittons les planètes pour contempler notre immense demeure. Le Soleil n’est qu’une étoile parmi les centaines de milliards que compte la Voie lactée, une vaste galaxie façonnée par la gravité.', 'Notre Soleil n’est qu’une étoile parmi tant d’autres ?'],
      'galactic-centre': ['Le cœur de la galaxie', 'Très loin parmi les étoiles se trouve le centre galactique. Caché derrière des nuages de gaz et de poussière, Sagittarius A* est un trou noir supermassif autour duquel des étoiles filent à toute vitesse.', 'Un trou noir au cœur de notre maison !'],
      'beyond-the-milky-way': ['Un univers de galaxies', 'Notre Voie lactée n’est pas seule. Au-delà de ses étoiles se trouvent d’autres galaxies : de vastes îles d’étoiles, de gaz et de poussière, chacune avec sa propre histoire. Dans l’Univers observable, elles sont si nombreuses que les astronomes les étudient au moyen de grands relevés plutôt que de les compter une à une.', 'Notre galaxie n’est donc qu’une galaxie parmi tant d’autres ?'],
      'story-continues': ['Le voyage ne s’arrête jamais', 'Nous avons quitté notre petit monde pour découvrir une histoire bien plus vaste. Il y aura toujours une autre étoile, un autre monde, une nouvelle question à explorer au-delà de la page. Et maintenant, Novi, l’Univers t’appartient.', 'Je veux tout découvrir !'],
    },
    thoughts: {
      'earth-stars': 'Les étoiles d’une constellation peuvent être séparées par des centaines d’années-lumière. Elles semblent voisines uniquement parce que, depuis la Terre, nous les voyons presque dans la même direction.',
      'moon-surface': 'La Lune s’éloigne lentement de la Terre, d’environ 3,8 centimètres par an.',
      'mars-surface': 'Olympus Mons s’élève à environ 22 kilomètres au-dessus des plaines voisines, soit près de trois fois la hauteur de l’Everest.',
      'mars-moons': 'Phobos pourrait un jour se désagréger ou entrer en collision avec Mars, tandis que Déimos s’en éloigne lentement.',
      'jupiter-moons': 'Europe pourrait abriter sous sa croûte glacée davantage d’eau liquide que tous les océans de la Terre réunis.',
      'saturn-arrival': 'Les anneaux de Saturne s’étendent sur des centaines de milliers de kilomètres, mais leurs couches visibles sont remarquablement fines.',
      'saturn-moons': 'Titan est le seul monde connu, avec la Terre, à posséder des lacs et des mers stables à sa surface. Mais ses liquides sont des hydrocarbures.',
      'comets': 'Les queues des comètes sont repoussées par la lumière du Soleil et le vent solaire : elles ne traînent donc pas simplement derrière la comète.',
      'rosetta': 'Rosetta a étudié la comète 67P de près pendant plus de deux ans.',
      'voyagers': 'Voyager 1 transporte le Disque d’or : des sons et des images choisis pour représenter la vie et la culture sur Terre.',
      'new-horizons': 'Le survol de Pluton par New Horizons a transformé un point lumineux lointain en un monde doté de montagnes, de plaines et d’une géologie complexe.',
      'milky-way-home': 'Le Soleil met environ 225 à 250 millions d’années pour faire le tour du centre de la Voie lactée.',
      'galactic-centre': 'Sagittarius A* possède une masse environ quatre millions de fois supérieure à celle de notre Soleil.',
      'beyond-the-milky-way': 'La galaxie d’Andromède est notre grande voisine spirale, à environ 2,5 millions d’années-lumière. Sa lumière a commencé son voyage bien avant l’apparition des humains.',
      'story-continues': 'Chaque fois que nous regardons plus loin dans l’espace, nous regardons aussi plus loin dans le passé.',
    },
    tutorials: {
      constellations: ['Regarde, Novi ! Tu vois le petit engrenage dans la barre du bas ? C’est les Paramètres. Ils contiennent les interrupteurs qui modifient ce qui apparaît dans notre ciel. Utilisons-les pour faire apparaître les constellations ensemble.', 'Oh, super ! Laisse-moi essayer ces outils lumineux !'],
      'choose-moon': ['Avant de partir, laisse-moi te montrer comment explorer. Ouvre Explore depuis la barre du bas. Tu pourras choisir le monde que tu souhaites visiter. Sélectionnons la Lune ensemble !', 'J’ai trouvé le sélecteur de mondes ! En route pour la Lune !'],
      'surface-compass': ['Et regarde cette petite boussole à l’écran. Elle nous aide à nous orienter lorsque nous explorons la surface d’un monde. Son extrémité rouge indique le nord.', 'Oh, maintenant je sais où se trouve le nord !'],
      'search-object': ['Dans Explore, il y a aussi une section Recherche. Elle est pratique lorsque nous connaissons déjà le nom d’une comète ou d’une sonde. Cherchons ensemble une comète célèbre.', 'Je peux écrire son nom ici. Trouvons Halley !'],
      'galaxy-legend': ['Dans Explore, la légende nous aide à comprendre cette vue. Les étoiles aux couleurs chaudes sont de vraies étoiles mesurées par le télescope spatial Gaia. Les étoiles bleues sont générées avec soin pour représenter les nombreuses étoiles lointaines que nous ne pouvons pas encore cartographier individuellement. Ensemble, elles nous aident à imaginer notre galaxie.', 'Certaines étoiles sont donc mesurées, et d’autres complètent le tableau !'],
      'galaxy-shortcut': ['Pour revenir à cette vue d’ensemble, ouvrons Explore et choisissons Galaxie dans la section Vues et couches.', 'J’ai trouvé le raccourci vers la Galaxie. Quelle vue merveilleuse !'],
      'drift-mode': ['Il existe une autre belle façon d’explorer : Drift. Ouvre-le depuis la barre du bas et Stardrift nous emmènera doucement à travers la Galaxie ou le système solaire. Tu peux profiter du voyage en silence, activer une douce ambiance sonore et garder le guide respiratoire activé ou le désactiver.', 'Un voyage paisible dans l’espace, avec ou sans musique ? J’adore cette idée !'],
    },
    actions: {
      'show-constellations': ['Révéler les constellations', 'Nous pouvons demander au ciel de dessiner les figures imaginées par les humains parmi les étoiles.'],
      'choose-moon': ['Voyager vers la Lune', 'Quittons la Terre pour rendre visite à notre paisible voisine.'],
      'travel-to-moon': ['Voyager vers la Lune', 'Quittons la Terre pour rendre visite à notre paisible voisine.'],
      'focus:Mars': ['Rencontrer Phobos', 'Partons à la recherche de l’une des petites lunes de Mars.'],
      'focus:Jupiter': ['Visiter Jupiter', 'La caméra va nous emmener vers la planète géante.'],
      'focus:Europa': ['Trouver Europe', 'Visitons l’une des lunes les plus intrigantes de Jupiter.'],
      'focus:Saturn': ['Visiter Saturne', 'Admirons la planète aux anneaux.'],
      'focus:Titan': ['Découvrir Titan', 'Partons à la découverte de la plus grande lune de Saturne.'],
      'focus:1P/Halley': ['Trouver la comète de Halley', 'Suivons l’une des comètes périodiques les plus célèbres.'],
      'focus:67P/Churyumov–Gerasimenko': ['Trouver la comète 67P', 'Visitons la comète explorée par Rosetta.'],
      'focus:Voyager 1': ['Suivre Voyager 1', 'Retrouvons la sonde lointaine sur sa route vers les étoiles.'],
      'focus:New Horizons': ['Suivre New Horizons', 'Retrouvons la sonde qui a visité Pluton.'],
      'focus:Sun': ['Trouver notre Soleil', 'Localisons notre petite étoile dans cette immense spirale.'],
      'focus:Sagittarius A*': ['Regarder vers le centre galactique', 'Approchons-nous du cœur de la Voie lactée.'],
    },
    reactions: ['Ahah, c’est intéressant !', 'Incroyable ! Je ne savais pas !', 'Quelle merveilleuse découverte !', 'J’adore apprendre ces petits secrets !', 'Cela me rend encore plus curieux !'],
    cover: ['UN PETIT LIVRE DE MERVEILLES', 'Une histoire sur l’Univers', 'Viens avec moi.', 'Partons à la découverte !', 'Ou explore librement.', 'Je ne serai pas loin !', 'Une aventure avec Luma et Novi', 'Deux petites lumières. Un Univers sans fin.', 'Choisis le chemin qui t’attire.'],
    ui: { continue: 'Continuer l’histoire', tap: 'TOUCHE POUR CONTINUER', wonder: 'Veux-tu poursuivre notre voyage ?', continuePart: 'Continuer la suite de l’histoire', continueHighlight: 'Continuer après avoir essayé le contrôle indiqué', learn: 'Si tu aimes ces petits secrets, appuie sur Apprendre pour en découvrir plein d’autres ! Si tu es patient, un nouveau secret apparaîtra automatiquement de temps en temps. Tu peux aussi les découvrir toi-même en utilisant les petites flèches pour voir la pensée suivante ou précédente.' },
  },
  de: {
    chapters: {
      1: 'Unser Zuhause zwischen den Sternen', 2: 'Unser stiller Nachbar', 3: 'Der rote Planet',
      4: 'Die Riesenwelten', 5: 'Wanderer und Reisende', 6: 'Unsere Insel aus Sternen', 7: 'Jenseits der Milchstraße',
    },
    pages: {
      'earth-home': ['Unser Zuhause unter den Sternen', 'Schau, Kleines. Wir stehen auf der Erde – dem Ort, an dem du geboren wurdest. Hier ist es gerade Nacht, und über uns erstreckt sich ein Himmel voller Sterne. Möchtest du dich umsehen?', 'Ja! Ich möchte die Sterne über unserem Zuhause sehen!'],
      'earth-stars': ['Die Geschichten der Sterne', 'Schau nach oben. Diese kleinen Lichter sind Sterne, genau wie unsere Sonne. Seit Tausenden von Jahren verbinden Menschen sie zu Bildern, die Sternbilder heißen. Sie halfen Reisenden bei der Orientierung, Gemeinschaften beim Erkennen der Jahreszeiten und Menschen dabei, Geschichten unter dem Nachthimmel zu teilen. Soll ich sie dir zeigen?', 'Oh ja! Ich möchte diese Muster unbedingt sehen!'],
      'moon-invitation': ['Eine silberne Welt ganz in der Nähe', 'Schau dort hin, Novi. Siehst du die helle Welt neben den Sternen? Das ist unser Mond. Möchtest du mit mir dorthin reisen und von dort auf die Erde zurückblicken?', 'Oh ja! Lass uns zum Mond fliegen und unser Zuhause ansehen!'],
      'moon-surface': ['Eine Welt ohne Himmelblau', 'Da sind wir. Der Mond hat keine dicke Lufthülle wie die Erde. Deshalb bleibt sein Himmel schwarz, selbst wenn die Sonne scheint. Auf seiner Oberfläche sind Spuren uralter Einschläge erhalten. Kannst du unser blaues Zuhause entdecken?', 'Ich sehe unser blaues Zuhause! Von hier sieht es wunderschön aus.'],
      'moon-farewell': ['Unsere Reise hat gerade erst begonnen', 'Von dieser stillen Welt aus wirkt unser Zuhause fern und zugleich kostbar. Noch so viele Orte warten auf uns: rote Wüsten, riesige Planeten, wandernde Kometen und ganze Galaxien. Wollen wir weiterforschen?', 'Oh ja! Lass uns den roten Planeten kennenlernen!'],
      'mars-invitation': ['Ein rostiger Nachbar', 'Da sind wir, Novi – auf dem roten Planeten! Seine rostige Farbe stammt von eisenreichem Staub. Lass uns umsehen und entdecken, was diese Welt so besonders macht.', 'Wir haben es geschafft! Mars sieht ganz anders aus als unsere Heimat!'],
      'mars-surface': ['Eine Landschaft der Giganten', 'Die rostfarbenen Ebenen des Mars reichen bis zu gewaltigen Bergen und tiefen Tälern. Seine Atmosphäre ist dünn, kalt und besteht hauptsächlich aus Kohlendioxid. Und schau nach oben: Zwei winzige Monde, Phobos und Deimos, ziehen über den staubigen Himmel. Phobos ist näher und erscheint größer; Deimos ist nur ein winziger Punkt.', 'Ich sehe sie! Sie sind so winzig im Vergleich zu unserem Mond!'],
      'mars-moons': ['Zwei winzige Monde', 'Mars hat zwei kleine Begleiter: Phobos und Deimos. Sie sind viel kleiner als unser Mond. Phobos spiralt langsam nach innen, während Deimos eine weiter außen liegende Bahn zieht.', 'Vom Boden aus sehen sie so unterschiedlich aus! Wie sie wohl um Mars kreisen?'],
      'jupiter-arrival': ['König der Planeten', 'Jetzt könnte ich zum Jupiter reisen, dem größten Planeten unseres Sonnensystems. Er ist eine Welt voller Wolken, gewaltiger Stürme und starker Schwerkraft. Schauen wir ihn uns genauer an.', 'Oh ja! Lass uns den Riesenplaneten ansehen!'],
      'jupiter-reaction': ['Ein Riese unter den Planeten', 'Da sind wir, Novi. Jupiter ist so groß, dass mehr als tausend Erden hineinpassen würden. Seine farbigen Wolkenbänder werden von mächtigen Winden bewegt.', 'Wow! Jupiter ist wirklich riesig!'],
      'jupiter-moons': ['Welten um eine Welt', 'Jupiter hat eine ganze Familie von Monden. Io ist vulkanisch, Europa verbirgt vielleicht einen Ozean unter seinem Eis, Ganymed ist größer als Merkur und Callisto ist von uralten Kratern bedeckt.', 'Vier kleine Welten zum Erkunden!'],
      'saturn-arrival': ['Ein Planet mit Ringen', 'Und hier ist Saturn. Seine prächtigen Ringe bestehen hauptsächlich aus unzähligen Stücken Wassereis – von winzigen Körnchen bis zu großen Brocken. Sie sind sehr breit, aber erstaunlich dünn.', 'Ja! Ich möchte Saturns Ringe sehen!'],
      'saturn-reaction': ['Eine Welt mit Ringen', 'Da sind sie! Saturns Ringe bestehen aus unzähligen Eis- und Gesteinsstücken, die gemeinsam den Planeten umkreisen.', 'Oh, sieh nur, wie wunderschön diese Ringe sind!'],
      'saturn-moons': ['Ein Mond mit Seen', 'Saturn hat viele Monde. Auf Titan gibt es Flüsse, Seen und Meere – allerdings aus flüssigem Methan und Ethan. Enceladus, ein anderer Mond, schleudert eisige Fontänen ins All.', 'Oh, ich glaube nicht, dass ich dort leben könnte!'],
      'comets': ['Besucher aus der Ferne', 'Nicht alle Reisenden bewegen sich auf fast kreisförmigen Bahnen. Kometen stammen aus den kalten äußeren Regionen des Sonnensystems. Wenn Sonnenlicht sie erwärmt, entweichen Gas und Staub und bilden eine leuchtende Koma und lange Schweife.', 'Folgen wir einem! Ich möchte seinen leuchtenden Schweif sehen!'],
      'comet-reaction': ['Ein Komet im Sonnenlicht', 'Da ist er, Novi. Wenn das Sonnenlicht den Kometen erwärmt, strömen Gas und Staub hinaus und bilden seine leuchtende Koma und seine Schweife.', 'Oh, er sieht aus wie ein kleiner Stern mit leuchtenden Haaren!'],
      'rosetta': ['Ein Besuch bei einem Kometen', 'Menschen haben Raumsonden zu diesen Wanderern geschickt. Die europäische Rosetta-Mission begleitete den Kometen 67P, und ihr kleiner Lander Philae erreichte dessen Oberfläche.', 'Eine Raumsonde besucht einen Kometen? Lass uns das ansehen!'],
      'rosetta-reaction': ['Eine Raumsonde neben einem Kometen', 'Rosetta flog neben dem Kometen 67P her und beobachtete, wie er sich auf dem Weg zur Sonne veränderte. Ihr Lander Philae setzte sogar auf dem Kometen auf.', 'Wir haben tatsächlich einen kleinen Reisenden zu einem Kometen geschickt!'],
      'voyagers': ['Botschaften in den interstellaren Raum', 'Das sind Voyager 1 und Voyager 2. Sie starteten 1977, flogen an den Riesenplaneten vorbei und setzten ihre Reise nach außen fort. Beide haben die Heliopause überschritten und erforschen nun den interstellaren Raum.', 'Folgen wir Voyager auf ihrer erstaunlichen Reise!'],
      'voyager-reaction': ['Immer noch unterwegs', 'Voyager 1 und Voyager 2 sind weiter von der Sonne entfernt als jede andere Raumsonde. Ihre Signale erreichen noch immer die großen Antennen auf der Erde.', 'Sie reisen immer noch dort draußen? Wie unglaublich!'],
      'new-horizons': ['Jenseits der vertrauten Planeten', 'New Horizons brachte unsere Neugier bis zu Pluto und darüber hinaus. Die Sonde enthüllte eine überraschend vielfältige Eiswelt und flog anschließend weiter in den Kuipergürtel, in dem viele kleine gefrorene Körper die Sonne umkreisen.', 'Jenseits von Neptun wartet noch so viel auf uns!'],
      'new-horizons-reaction': ['Eine neue Welt enthüllt', 'Hier ist New Horizons, die Raumsonde, die uns Pluto aus der Nähe gezeigt hat. Sie bewies, dass selbst eine kleine, weit entfernte Welt voller Überraschungen sein kann.', 'Jenseits von Neptun wartet noch so viel auf uns!'],
      'milky-way-home': ['Unser Platz in der Milchstraße', 'Lassen wir die Planeten hinter uns und betrachten unser viel größeres Zuhause. Die Sonne ist nur einer von Hunderten Milliarden Sternen in der Milchstraße, einer gewaltigen Galaxie, die von der Schwerkraft geformt wird.', 'Unsere Sonne ist nur einer von so vielen Sternen?'],
      'galactic-centre': ['Das Herz der Galaxie', 'Weit draußen zwischen den Sternen liegt das galaktische Zentrum. Versteckt hinter Gas- und Staubwolken befindet sich Sagittarius A* – ein supermassereiches Schwarzes Loch, um das Sterne rasend schnell kreisen.', 'Ein Schwarzes Loch im Herzen unseres Zuhauses!'],
      'beyond-the-milky-way': ['Ein Universum voller Galaxien', 'Unsere Milchstraße ist nicht allein. Jenseits ihrer Sterne liegen andere Galaxien: gewaltige Inseln aus Sternen, Gas und Staub, jede mit ihrer eigenen Geschichte. Im beobachtbaren Universum gibt es so viele davon, dass Astronomen sie mit großen Himmelsdurchmusterungen erforschen, statt sie einzeln zu zählen.', 'Unsere Galaxie ist also nur eine unter vielen?'],
      'story-continues': ['Die Reise endet nie', 'Wir sind von unserer kleinen Welt aufgebrochen und haben eine viel größere Geschichte entdeckt. Es wird immer einen weiteren Stern, eine andere Welt und eine neue Frage geben, die hinter der nächsten Seite wartet. Und jetzt, Novi, gehört das Universum dir zum Entdecken.', 'Ich möchte alles entdecken!'],
    },
    thoughts: {
      'earth-stars': 'Die Sterne eines Sternbilds können Hunderte Lichtjahre voneinander entfernt sein. Sie wirken nur deshalb wie Nachbarn, weil wir sie von der Erde aus fast in derselben Richtung sehen.',
      'moon-surface': 'Der Mond entfernt sich jedes Jahr um etwa 3,8 Zentimeter langsam von der Erde.',
      'mars-surface': 'Der Olympus Mons erhebt sich etwa 22 Kilometer über die umliegenden Ebenen – fast dreimal so hoch wie der Mount Everest.',
      'mars-moons': 'Phobos könnte eines Tages auseinanderbrechen oder mit Mars kollidieren, während Deimos sich langsam weiter entfernt.',
      'jupiter-moons': 'Unter Europas Eiskruste könnte sich mehr flüssiges Wasser befinden als in allen Ozeanen der Erde zusammen.',
      'saturn-arrival': 'Saturns Ringe erstrecken sich über Hunderttausende Kilometer, doch ihre sichtbaren Schichten sind erstaunlich dünn.',
      'saturn-moons': 'Titan ist neben der Erde die einzige bekannte Welt mit stabilen Seen und Meeren an der Oberfläche. Ihre Flüssigkeiten sind jedoch Kohlenwasserstoffe.',
      'comets': 'Die Schweife von Kometen werden durch Sonnenlicht und den Sonnenwind vom Stern weggetrieben. Sie hängen also nicht einfach hinter dem Kometen her.',
      'rosetta': 'Rosetta untersuchte den Kometen 67P mehr als zwei Jahre lang aus nächster Nähe.',
      'voyagers': 'Voyager 1 trägt die Golden Record: Klänge und Bilder, die das Leben und die Kultur auf der Erde darstellen sollen.',
      'new-horizons': 'Der Vorbeiflug von New Horizons verwandelte Pluto von einem fernen Lichtpunkt in eine Welt mit Bergen, Ebenen und komplexer Geologie.',
      'milky-way-home': 'Die Sonne benötigt ungefähr 225 bis 250 Millionen Jahre für einen Umlauf um das Zentrum der Milchstraße.',
      'galactic-centre': 'Sagittarius A* besitzt etwa die viermillionenfache Masse unserer Sonne.',
      'beyond-the-milky-way': 'Die Andromedagalaxie ist unsere große Spiralnachbarin, etwa 2,5 Millionen Lichtjahre entfernt. Ihr Licht machte sich auf den Weg zu uns, lange bevor es Menschen gab.',
      'story-continues': 'Wenn wir weiter ins All hinausblicken, schauen wir zugleich weiter in die Vergangenheit.',
    },
    tutorials: {
      constellations: ['Schau, Novi! Siehst du das kleine Zahnrad in der unteren Leiste? Das sind die Einstellungen. Dort gibt es Schalter, mit denen wir verändern können, was am Himmel erscheint. Lass uns gemeinsam die Sternbilder einblenden.', 'Oh, toll! Ich möchte diese leuchtenden Werkzeuge ausprobieren!'],
      'choose-moon': ['Bevor wir losfliegen, zeige ich dir, wie du die Welt erkunden kannst. Öffne Explore in der unteren Leiste. Dort kannst du auswählen, welchen Himmelskörper du besuchen möchtest. Wählen wir gemeinsam den Mond aus!', 'Ich habe die Weltenauswahl gefunden! Auf zum Mond!'],
      'surface-compass': ['Und schau auf den kleinen Kompass auf dem Bildschirm. Er hilft uns bei der Orientierung, wenn wir die Oberfläche einer Welt erkunden. Das rote Ende zeigt nach Norden.', 'Jetzt weiß ich, wo Norden ist!'],
      'search-object': ['In Explore gibt es auch einen Suchbereich. Er ist praktisch, wenn wir den Namen eines Kometen oder einer Raumsonde bereits kennen. Suchen wir gemeinsam nach einem berühmten Kometen.', 'Ich kann seinen Namen hier eingeben. Lass uns Halley suchen!'],
      'galaxy-legend': ['In Explore hilft uns die Kartenlegende, diese Ansicht zu verstehen. Die warm gefärbten Sterne sind echte Sterne, die vom Weltraumteleskop Gaia vermessen wurden. Die blauen Sterne wurden sorgfältig erzeugt, um die vielen weit entfernten Sterne darzustellen, die wir noch nicht einzeln kartieren können. Zusammen helfen sie uns, unsere Galaxie vorzustellen.', 'Einige Sterne wurden also vermessen, und andere vervollständigen das Bild!'],
      'galaxy-shortcut': ['Wenn wir zu dieser Gesamtansicht zurückkehren möchten, öffnen wir Explore und wählen im Bereich Ansichten und Ebenen die Galaxie aus.', 'Ich habe den Galaxie-Kurzbefehl gefunden. Was für eine wunderbare Aussicht!'],
      'drift-mode': ['Es gibt noch eine schöne Art zu erkunden: Drift. Öffne es in der unteren Leiste, und Stardrift trägt uns langsam durch die Galaxie oder das Sonnensystem. Du kannst die Reise in Stille genießen, sanfte Hintergrundklänge einschalten und die Atemhilfe aktiviert lassen oder ausschalten.', 'Eine ruhige Reise durchs All, mit oder ohne Musik? Das gefällt mir!'],
    },
    actions: {
      'show-constellations': ['Sternbilder einblenden', 'Wir können den Himmel bitten, die Muster zu zeichnen, die Menschen zwischen den Sternen erkannt haben.'],
      'choose-moon': ['Zum Mond reisen', 'Verlassen wir die Erde und besuchen unseren stillen Nachbarn.'],
      'travel-to-moon': ['Zum Mond reisen', 'Verlassen wir die Erde und besuchen unseren stillen Nachbarn.'],
      'focus:Mars': ['Phobos kennenlernen', 'Suchen wir einen der kleinen Monde des Mars.'],
      'focus:Jupiter': ['Jupiter besuchen', 'Die Kamera reist zum Riesenplaneten.'],
      'focus:Europa': ['Europa finden', 'Besuchen wir einen der faszinierendsten Monde des Jupiter.'],
      'focus:Saturn': ['Saturn besuchen', 'Bewundern wir den Ringplaneten.'],
      'focus:Titan': ['Titan entdecken', 'Suchen wir Saturns größten Mond.'],
      'focus:1P/Halley': ['Halleys Komet finden', 'Folgen wir einem der berühmtesten wiederkehrenden Kometen.'],
      'focus:67P/Churyumov–Gerasimenko': ['Komet 67P finden', 'Besuchen wir den Kometen, den Rosetta erforscht hat.'],
      'focus:Voyager 1': ['Voyager 1 folgen', 'Suchen wir die ferne Raumsonde auf ihrer Reise nach draußen.'],
      'focus:New Horizons': ['New Horizons folgen', 'Suchen wir die Raumsonde, die Pluto besucht hat.'],
      'focus:Sun': ['Unsere Sonne finden', 'Suchen wir unseren kleinen Stern in der großen Spirale.'],
      'focus:Sagittarius A*': ['Zum galaktischen Zentrum blicken', 'Nähern wir uns dem Herzen der Milchstraße.'],
    },
    reactions: ['Ah, das ist interessant!', 'Unglaublich! Das wusste ich nicht!', 'Was für eine wunderbare Entdeckung!', 'Ich liebe es, solche kleinen Geheimnisse zu lernen!', 'Jetzt bin ich noch neugieriger!'],
    cover: ['EIN KLEINES BUCH VOLLER WUNDER', 'Eine Geschichte über das Universum', 'Komm mit mir.', 'Lass uns gemeinsam entdecken!', 'Oder erkunde alles auf eigene Faust.', 'Ich bin ganz in der Nähe!', 'Eine Reise mit Luma und Novi', 'Zwei kleine Lichter. Ein endloses Universum.', 'Wähle den Weg, der dich ruft.'],
    ui: { continue: 'Die Geschichte fortsetzen', tap: 'ZUM FORTFAHREN TIPPEN', wonder: 'Möchtest du unsere Reise fortsetzen?', continuePart: 'Mit dem nächsten Teil der Geschichte fortfahren', continueHighlight: 'Nach dem Ausprobieren des hervorgehobenen Elements fortfahren', learn: 'Wenn dir diese kleinen Geheimnisse gefallen, tippe auf Lernen, um noch viele weitere zu entdecken! Wenn du etwas Geduld hast, erscheint von Zeit zu Zeit automatisch ein neues Geheimnis. Du kannst sie auch selbst entdecken, indem du auf die kleinen Pfeile tippst und den nächsten oder vorherigen Gedanken ansiehst.' },
  },
}

/**
 * Create a reusable dialogue navigator. Novi's speech bubble is the only
 * page-advance control; on discovery pages it performs the scene action too.
 * @param {{
 *   root: HTMLElement,
 *   pages: StoryPage[],
 *   onPageChange: (page: StoryPage, index: number) => void | Promise<void>,
 *   onAction?: (actionId: string, page: StoryPage) => void | Promise<void>,
 *   onTutorial?: (tutorialId: string, page: StoryPage) => void,
 *   onClose: () => void
 * }} options
 */
export function createStorybook({ root, pages, onPageChange, onAction, onTutorial, onClose }) {
  root.innerHTML = `
    <section class="storybook-cover" aria-labelledby="storybookCoverTitle">
      <div class="storybook-cover-stars" aria-hidden="true"></div>
      <div class="storybook-book">
        <div class="storybook-cover-ornament" aria-hidden="true">✦ &nbsp; ✧ &nbsp; ✦</div>
        <div class="storybook-cover-eyebrow">A LITTLE BOOK OF WONDERS</div>
        <h2 id="storybookCoverTitle">STARDRIFT</h2>
        <p class="storybook-cover-subtitle">A story about the universe</p>
        <div class="storybook-cover-illustration">
          <div class="storybook-orbit orbit-one"></div>
          <div class="storybook-orbit orbit-two"></div>
          <div class="storybook-earth"></div>
          <span class="storybook-spark spark-one" aria-hidden="true">✧</span>
          <span class="storybook-spark spark-two" aria-hidden="true">✦</span>
          <span class="storybook-spark spark-three" aria-hidden="true">·</span>
          <button class="storybook-firefly-choice firefly-luma" type="button" data-story-choice="begin" aria-label="Choose Luma and discover the story">
            <img class="storybook-character-art cover-luma-art" src="${lumaImageUrl}" alt="" />
            <span class="storybook-cover-bubble bubble-luma">Come with me.<br>Let's discover!</span>
            <span class="storybook-choice-name">Luma</span>
          </button>
          <button class="storybook-firefly-choice firefly-young" type="button" data-story-choice="skip" aria-label="Choose Novi and explore on your own">
            <img class="storybook-character-art cover-novi-art" src="${noviImageUrl}" alt="" />
            <span class="storybook-cover-bubble bubble-novi">Or explore freely.<br>I'll be right here!</span>
            <span class="storybook-choice-name">Novi</span>
          </button>
        </div>
        <div class="storybook-cover-byline">A journey with Luma and Novi</div>
        <div class="storybook-cover-ornament bottom" aria-hidden="true">❧ &nbsp; ✧ &nbsp; ❧</div>
      </div>
      <div class="storybook-cover-intro">
        <p>Two little lights. An endless universe.<br>Choose the path that calls to you.</p>
      </div>
    </section>

    <section class="storybook-page" aria-label="Story dialogue" hidden>
      <div class="storybook-book-spread">
        <aside class="storybook-character-panel luma-panel">
          <div class="storybook-page-firefly luma-page-firefly" aria-hidden="true">
            <img class="storybook-character-art page-luma-art" src="${lumaImageUrl}" alt="" />
          </div>
          <div class="storybook-speech luma-speech">
            <div class="storybook-speech-name">Luma</div>
            <p class="storybook-luma"></p>
            <p class="storybook-thought" hidden></p>
            <p class="storybook-learn-intro" hidden></p>
            <p class="storybook-wonder-question" hidden>Shall we continue our journey?</p>
          </div>
        </aside>
        <aside class="storybook-character-panel novi-panel">
          <div class="storybook-page-firefly novi-page-firefly" aria-hidden="true">
            <img class="storybook-character-art page-novi-art" src="${noviImageUrl}" alt="" />
          </div>
          <button class="storybook-speech novi-speech" type="button" aria-label="Continue the story">
            <span class="storybook-speech-name">Novi</span>
            <span class="storybook-child"></span>
            <span class="storybook-click-hint">TAP TO CONTINUE</span>
          </button>
        </aside>
      </div>
    </section>
  `

  const cover = /** @type {HTMLElement} */ (root.querySelector('.storybook-cover'))
  const pagePanel = /** @type {HTMLElement} */ (root.querySelector('.storybook-page'))
  const luma = /** @type {HTMLElement} */ (root.querySelector('.storybook-luma'))
  const child = /** @type {HTMLElement} */ (root.querySelector('.storybook-child'))
  const thought = /** @type {HTMLElement} */ (root.querySelector('.storybook-thought'))
  const learnIntro = /** @type {HTMLElement} */ (root.querySelector('.storybook-learn-intro'))
  const wonderQuestion = /** @type {HTMLElement} */ (root.querySelector('.storybook-wonder-question'))
  const next = /** @type {HTMLButtonElement} */ (root.querySelector('.novi-speech'))
  let currentIndex = 0
  /** @type {StoryPage[]} */
  let activePages = pages
  let storyLanguage = 'en'
  /** A page's teaching moment is a distinct dialogue beat after its discovery. */
  let showingWonder = false
  let tutorialIndex = 0
  let actionExecuted = false
  let actionPending = false
  let typingTimer = 0
  /** @type {{ element: HTMLElement, text: string }[]} */
  let typingEntries = []
  let typingEntryIndex = 0
  let typingCharacterIndex = 0
  let isTyping = false
  /** @type {(() => void) | undefined} */
  let typingCompletion

  /**
   * @param {{ element: HTMLElement, text: string }[]} entries
   * @param {(() => void) | undefined} [onComplete]
   */
  function typeDialogue(entries, onComplete) {
    if (typingTimer) window.clearTimeout(typingTimer)
    typingEntries = entries
    typingEntryIndex = 0
    typingCharacterIndex = 0
    isTyping = entries.length > 0
    typingCompletion = onComplete
    for (const entry of entries) entry.element.textContent = ''
    typeNextCharacter()
  }

  function typeNextCharacter() {
    const entry = typingEntries[typingEntryIndex]
    if (!entry) {
      isTyping = false
      typingTimer = 0
      const complete = typingCompletion
      typingCompletion = undefined
      complete?.()
      return
    }

    // Reveal the Learn follow-up only when its turn in the dialogue arrives.
    if (entry.element === learnIntro) learnIntro.hidden = false

    // Do not reveal dialogue until the camera has reached this story page.
    if (!pagePanel.classList.contains('storybook-arrived')) {
      typingTimer = window.setTimeout(typeNextCharacter, 50)
      return
    }

    const characters = Array.from(entry.text)
    if (typingCharacterIndex < characters.length) {
      entry.element.textContent += characters[typingCharacterIndex++]
      typingTimer = window.setTimeout(typeNextCharacter, 18)
      return
    }

    typingEntryIndex++
    typingCharacterIndex = 0
    typeNextCharacter()
  }

  /** Complete the current exchange when the reader taps while text is appearing. */
  function finishTyping() {
    if (!isTyping) return false
    if (typingTimer) window.clearTimeout(typingTimer)
    for (const entry of typingEntries) entry.element.textContent = entry.text
    typingEntries = []
    typingEntryIndex = 0
    typingCharacterIndex = 0
    typingTimer = 0
    isTyping = false
    typingCompletion = undefined
    return true
  }

  function renderPage() {
    const page = activePages[currentIndex]
    if (!page) return
    showingWonder = false
    tutorialIndex = 0
    actionExecuted = false
    pagePanel.classList.remove('storybook-arrived')
    thought.textContent = page.thought || ''
    typeDialogue([
      { element: luma, text: page.luma },
      { element: child, text: page.child || 'Yes!' },
    ])
    thought.hidden = true
    learnIntro.hidden = true
    wonderQuestion.hidden = true
    next.setAttribute('aria-label', page.action ? page.action.label : (storyTranslations[storyLanguage]?.ui.continue || 'Continue the story'))
    const arrival = onPageChange(page, currentIndex)
    if (page.actionTiming === 'on-entry' && page.action) {
      const action = page.action
      actionPending = true
      Promise.resolve(arrival)
        .then(() => {
          // Start the dialogue and the camera move together: the scene is
          // settled, and the characters can speak while the focus transition runs.
          pagePanel.classList.add('storybook-arrived')
          return onAction?.(action.id, page)
        })
        .then(() => {
          actionExecuted = true
        })
        .finally(() => {
          actionPending = false
        })
    }
  }

  /** @param {StoryPage} page */
  function showWonder(page) {
    showingWonder = true
    thought.textContent = page.thought || ''
    thought.hidden = !page.thought || page.id === 'moon-surface'
    learnIntro.hidden = true
    wonderQuestion.hidden = true
    const wonderReactions = storyTranslations[storyLanguage]?.reactions || [
      'Ahah, that is interesting!', 'Amazing! I never knew that!', 'What a wonderful discovery!',
      'I love learning those little secrets!', 'That makes me even more curious!',
    ]
    const isMoonLearningMoment = page.id === 'moon-surface'
    if (isMoonLearningMoment) {
      typeDialogue([
        { element: luma, text: storyLanguage === 'fr' ? `Savais-tu que ${page.thought || ''}` : storyLanguage === 'de' ? `Wusstest du, dass ${page.thought || ''}` : `Did you know that ${page.thought || ''}` },
        { element: child, text: wonderReactions[currentIndex % wonderReactions.length] },
        {
          element: learnIntro,
          text: storyTranslations[storyLanguage]?.ui.learn || 'If you like those little secrets, tap Learn to find plenty more! If you are patient, a new secret will appear automatically from time to time. You can also discover them yourself by clicking the little arrows to see the next or previous thought.',
        },
      ], () => onTutorial?.('learn-intro', page))
      learnIntro.hidden = true
    } else {
      typeDialogue([
        { element: luma, text: storyLanguage === 'fr' ? 'Au fait, Novi, savais-tu que...' : storyLanguage === 'de' ? 'Übrigens, Novi, wusstest du, dass...' : 'Oh, and by the way, Novi, did you know that...' },
        ...(page.thought ? [{ element: thought, text: page.thought }] : []),
        { element: child, text: wonderReactions[currentIndex % wonderReactions.length] },
      ])
    }
    next.setAttribute('aria-label', storyTranslations[storyLanguage]?.ui.continuePart || 'Continue to the next part of the story')
  }
  /** @param {'en'|'fr'|'de'} [language='en'] */
  function begin(language = 'en') {
    storyLanguage = storyTranslations[language] ? language : 'en'
    const locale = storyTranslations[storyLanguage]
    activePages = pages.map((page) => {
      const translated = locale?.pages[page.id]
      const tutorials = page.tutorials || (page.tutorial ? [page.tutorial] : [])
      const translatedTutorials = tutorials.map((tutorial) => {
        const copy = locale?.tutorials[tutorial.id]
        return copy ? { ...tutorial, text: copy[0], prompt: copy[1] } : tutorial
      })
      const actionCopy = page.action ? locale?.actions[page.action.id] : undefined
      return {
        ...page,
        chapterTitle: locale?.chapters[page.chapter] || page.chapterTitle,
        title: translated?.[0] || page.title,
        luma: translated?.[1] || page.luma,
        child: translated?.[2] || page.child,
        thought: locale?.thoughts[page.id] || page.thought,
        tutorial: page.tutorial ? translatedTutorials[0] : undefined,
        tutorials: page.tutorials ? translatedTutorials : undefined,
        action: page.action && actionCopy ? { ...page.action, label: actionCopy[0], hint: actionCopy[1] } : page.action,
      }
    })
    const coverCopy = locale?.cover
    if (coverCopy) {
      const eyebrow = root.querySelector('.storybook-cover-eyebrow')
      const subtitle = root.querySelector('.storybook-cover-subtitle')
      const lumaBubble = root.querySelector('.bubble-luma')
      const noviBubble = root.querySelector('.bubble-novi')
      const byline = root.querySelector('.storybook-cover-byline')
      const intro = root.querySelector('.storybook-cover-intro p')
      if (eyebrow) eyebrow.textContent = coverCopy[0]
      if (subtitle) subtitle.textContent = coverCopy[1]
      if (lumaBubble) lumaBubble.innerHTML = coverCopy[2] + '<br>' + coverCopy[3]
      if (noviBubble) noviBubble.innerHTML = coverCopy[4] + '<br>' + coverCopy[5]
      if (byline) byline.textContent = coverCopy[6]
      if (intro) intro.innerHTML = coverCopy[7] + '<br>' + coverCopy[8]
    }
    const uiCopy = locale?.ui
    if (uiCopy) {
      const clickHint = next.querySelector('.storybook-click-hint')
      if (clickHint) clickHint.textContent = uiCopy.tap
      wonderQuestion.textContent = uiCopy.wonder
    }
    currentIndex = 0
    cover.hidden = true
    pagePanel.hidden = false
    root.hidden = false
    document.body.classList.add('storybook-is-open')
    renderPage()
  }

  function open() {
    root.hidden = false
    document.body.classList.add('storybook-is-open')
    cover.hidden = false
    pagePanel.hidden = true
  }

  function closeStory() {
    finishTyping()
    root.hidden = true
    document.body.classList.remove('storybook-is-open')
    onClose()
  }

  async function advance() {
    const page = activePages[currentIndex]
    if (!page) return
    if (finishTyping()) return
    if (actionPending) return

    const tutorials = page.tutorials || (page.tutorial ? [page.tutorial] : [])
    if (tutorialIndex < tutorials.length) {
      const tutorial = tutorials[tutorialIndex++]
      typeDialogue([
        { element: luma, text: tutorial.text },
        { element: child, text: tutorial.prompt },
      ])
      thought.hidden = true
      wonderQuestion.hidden = true
      onTutorial?.(tutorial.id, page)
      next.setAttribute('aria-label', storyTranslations[storyLanguage]?.ui.continueHighlight || 'Continue after trying the highlighted control')
      return
    }

    if (!showingWonder && page.action && page.actionTiming !== 'on-entry' && !actionExecuted) {
      if (actionPending) return
      actionPending = true
      if (page.action.id === 'travel-to-moon' || page.action.id.startsWith('focus:')) {
        pagePanel.classList.remove('storybook-arrived')
      }
      try {
        await onAction?.(page.action.id, page)
        // The characters are hidden while the camera travels to a focused
        // object. Reveal them again once the focus action has completed.
        if (page.action.id.startsWith('focus:')) {
          pagePanel.classList.add('storybook-arrived')
        }
      } finally {
        actionPending = false
      }
      if (page.thought) {
        showWonder(page)
        return
      }
    } else if (!showingWonder && page.thought) {
      showWonder(page)
      return
    }

    if (currentIndex >= activePages.length - 1) {
      closeStory()
      return
    }
    currentIndex++
    renderPage()
  }

  /**
   * Complete a story action that the reader performed directly in the scene UI.
   * @param {string} actionId
   */
  function completeExternalAction(actionId) {
    const page = activePages[currentIndex]
    if (!page || page.action?.id !== actionId) return
    actionExecuted = true
    if (isTyping) finishTyping()
    void advance()
  }

  root.querySelector('[data-story-choice="begin"]')?.addEventListener('click', () => begin())
  root.querySelector('[data-story-choice="skip"]')?.addEventListener('click', closeStory)
  next.addEventListener('click', advance)

  return { open, begin, close: closeStory, completeExternalAction }
}
