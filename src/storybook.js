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
    thought: 'the Moon is slowly drifting away from Earth by about 3.8 centimetres every year.',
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
    luma: 'Now we could travel to Jupiter, the largest planet in our Solar System. It is a world of clouds, immense storms, and powerful gravity. Let us take a closer look.',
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
    thought: 'a comet’s tails are pushed away from the Sun by sunlight and the solar wind, so they do not simply trail behind the comet.',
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
    actionTiming: 'on-entry',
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
      {
        id: 'where-are-we',
        text: 'There is also a lovely place to learn about where we are. Open Learn from the bottom bar: you will find Where are we? with a little portrait and facts about temperature, atmosphere, pressure and gravity. As we travel, it changes to match our surroundings.',
        prompt: 'A little space guide! Now I can learn about every place we visit!',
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
      {
        id: 'hide-tutorial-button',
        text: 'You now know the most important things to explore out there, Novi. I’ll let you discover the rest at your own pace. And if you ever need me again, you can always bring me back from Settings.',
        prompt: 'Thank you, Luma! I know you’ll be nearby whenever I need you.',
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
      'jupiter-arrival': ['Le roi des planètes', 'Nous pourrions maintenant voyager jusqu’à Jupiter, la plus grande planète de notre système solaire. C’est un monde de nuages, de tempêtes gigantesques et d’une gravité puissante. Approchons-nous pour mieux le regarder.', 'Oh oui ! Allons voir cette planète géante !'],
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
      'moon-surface': 'la Lune s’éloigne lentement de la Terre d’environ 3,8 centimètres par an.',
      'mars-surface': 'Olympus Mons s’élève à environ 22 kilomètres au-dessus des plaines voisines, soit près de trois fois la hauteur de l’Everest.',
      'mars-moons': 'Phobos pourrait un jour se désagréger ou entrer en collision avec Mars, tandis que Déimos s’en éloigne lentement.',
      'jupiter-moons': 'Europe pourrait abriter sous sa croûte glacée davantage d’eau liquide que tous les océans de la Terre réunis.',
      'saturn-arrival': 'Les anneaux de Saturne s’étendent sur des centaines de milliers de kilomètres, mais leurs couches visibles sont remarquablement fines.',
      'saturn-moons': 'Titan est le seul monde connu, avec la Terre, à posséder des lacs et des mers stables à sa surface. Mais ses liquides sont des hydrocarbures.',
      'comets': 'les queues des comètes sont repoussées par la lumière du Soleil et le vent solaire : elles ne traînent donc pas simplement derrière la comète.',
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
      'where-are-we': ['Il existe aussi un endroit très pratique pour découvrir le lieu où nous nous trouvons. Ouvrons Apprendre depuis la barre du bas : tu y trouveras « Où sommes-nous ? », avec un petit portrait et des informations sur la température, l’atmosphère, la pression et la gravité. Cette fiche change au fil de nos voyages pour décrire notre environnement.', 'Un petit guide de l’espace ! Je vais pouvoir découvrir chaque endroit que nous visitons !'],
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
      'jupiter-arrival': ['König der Planeten', 'Jetzt könnten wir zum Jupiter reisen, dem größten Planeten unseres Sonnensystems. Er ist eine Welt voller Wolken, gewaltiger Stürme und starker Schwerkraft. Schauen wir ihn uns genauer an.', 'Oh ja! Lass uns den Riesenplaneten ansehen!'],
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
      'moon-surface': 'der Mond entfernt sich jedes Jahr um etwa 3,8 Zentimeter langsam von der Erde.',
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
      'where-are-we': ['Es gibt auch einen schönen Ort, an dem wir mehr über unsere Umgebung erfahren können. Öffnen wir Lernen über die Leiste unten: Dort findest du „Wo sind wir?“ mit einem kleinen Bild und Angaben zu Temperatur, Atmosphäre, Druck und Schwerkraft. Auf unseren Reisen passt sich die Karte immer an unseren Aufenthaltsort an.', 'Ein kleiner Weltraumführer! Jetzt kann ich an jedem besuchten Ort etwas lernen!'],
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

  nl: {
    chapters: {
      1: 'Ons thuis tussen de sterren', 2: 'Onze stille buur', 3: 'De rode planeet',
      4: 'De reuzenwerelden', 5: 'Reizigers en ontdekkingsreizigers', 6: 'Ons sterreneiland', 7: 'Voorbij de Melkweg',
    },
    pages: {
      'earth-home': ['Thuis onder de sterren', 'Kijk eens, kleintje. We staan op aarde, de plek waar je geboren bent. Het is hier nacht en boven ons strekt zich een hemel vol sterren uit. Wil je eens rondkijken?', 'Ja! Ik wil de sterren boven ons thuis zien!'],
      'earth-stars': ['De verhalen tussen de sterren', 'Kijk omhoog. Die kleine lichtjes zijn sterren, net als onze zon. Al duizenden jaren verbinden mensen ze tot figuren die sterrenbeelden worden genoemd. Ze hielpen reizigers hun weg te vinden, gemeenschappen de seizoenen te volgen en mensen verhalen te delen onder de nachtelijke hemel. Zal ik ze je laten zien?', 'O ja! Ik wil die patronen graag zien!'],
      'moon-invitation': ['Een zilveren wereld dichtbij', 'Kijk daar eens, Novi. Zie je die heldere wereld naast de sterren? Dat is onze maan. Zullen we erheen reizen en vanaf daar naar de aarde terugkijken?', 'O ja! Laten we naar de maan gaan en ons thuis bekijken!'],
      'moon-surface': ['Een wereld zonder blauwe hemel', 'Daar zijn we. De maan heeft geen dikke luchtlaag zoals de aarde. Daarom blijft de hemel zwart, zelfs wanneer de zon schijnt. Op het oppervlak zijn de sporen van oude inslagen bewaard gebleven. Kun je ons blauwe thuis zien?', 'Ik zie ons blauwe thuis! Het ziet er vanaf hier prachtig uit.'],
      'moon-farewell': ['De reis is nog maar net begonnen', 'Vanaf deze stille wereld lijkt ons thuis ver weg en toch kostbaar. Er wachten nog zoveel plekken op ons: rode woestijnen, reuzenplaneten, zwervende kometen en hele sterrenstelsels. Zullen we verder ontdekken?', 'O ja! Laten we de rode planeet ontmoeten!'],
      'mars-invitation': ['Een roestkleurige buur', 'Daar zijn we, Novi — op de rode planeet! Zijn roestkleur komt door stof dat rijk is aan ijzer. Laten we om ons heen kijken en ontdekken wat deze wereld zo bijzonder maakt.', 'Het is gelukt! Mars ziet er heel anders uit dan ons thuis!'],
      'mars-surface': ['Een landschap van reuzen', 'De roestkleurige vlakten van Mars lopen over in enorme bergen en diepe valleien. De atmosfeer is dun, koud en bestaat vooral uit koolstofdioxide. En kijk omhoog: twee piepkleine manen, Phobos en Deimos, trekken door de stoffige hemel. Phobos staat dichterbij en lijkt groter; Deimos is maar een klein stipje.', 'Ik zie ze! Ze zijn zo klein vergeleken met onze maan!'],
      'mars-moons': ['Twee piepkleine manen', 'Mars heeft twee kleine begeleiders: Phobos en Deimos. Ze zijn veel kleiner dan onze maan. Phobos beweegt langzaam naar binnen, terwijl Deimos een ruimere baan volgt.', 'Vanaf het oppervlak zien ze er zo verschillend uit! Hoe zouden ze om Mars heen bewegen?'],
      'jupiter-arrival': ['Koning van de planeten', 'Nu zouden we naar Jupiter kunnen reizen, de grootste planeet van ons zonnestelsel. Het is een wereld van wolken, enorme stormen en krachtige zwaartekracht. Laten we dichterbij gaan kijken.', 'O ja! Laten we de reuzenplaneet bekijken!'],
      'jupiter-reaction': ['Een reus tussen de planeten', 'Daar zijn we, Novi. Jupiter is zo groot dat er meer dan duizend aardes in zouden passen. De kleurrijke wolkenbanden worden voortgestuwd door krachtige winden.', 'Wauw! Jupiter is echt enorm!'],
      'jupiter-moons': ['Werelden rond een wereld', 'Jupiter heeft een hele familie manen. Io is vulkanisch, Europa verbergt misschien een oceaan onder het ijs, Ganymedes is groter dan Mercurius en Callisto is bedekt met oude kraters.', 'Vier kleine werelden om te ontdekken!'],
      'saturn-arrival': ['Een planeet met ringen', 'En hier is Saturnus. Zijn prachtige ringen bestaan grotendeels uit talloze stukjes waterijs, van piepkleine korrels tot grote brokken. Ze zijn heel breed, maar verbazingwekkend dun.', 'Ja! Ik wil de ringen van Saturnus zien!'],
      'saturn-reaction': ['Een wereld met ringen', 'Daar zijn ze! De ringen van Saturnus bestaan uit ontelbare stukjes ijs en steen die samen om de planeet draaien.', 'O, kijk eens hoe mooi die ringen zijn!'],
      'saturn-moons': ['Een maan met meren', 'Saturnus heeft veel manen. Op Titan zijn rivieren, meren en zeeën, maar ze zijn gevuld met vloeibaar methaan en ethaan. Enceladus, een andere maan, spuit ijzige pluimen de ruimte in.', 'O, ik denk niet dat ik daar zou kunnen wonen!'],
      'comets': ['Bezoekers van ver weg', 'Niet alle reizigers volgen een bijna cirkelvormige baan. Kometen komen uit de koude buitengebieden van het zonnestelsel. Wanneer zonlicht ze verwarmt, ontsnappen gas en stof en ontstaan een gloeiende coma en lange staarten.', 'Laten we er eentje volgen! Ik wil zijn lichtgevende staart zien!'],
      'comet-reaction': ['Een komeet in het zonlicht', 'Daar is hij, Novi. Wanneer zonlicht de komeet verwarmt, komen gas en stof vrij. Zo ontstaan de gloeiende coma en de staarten.', 'O, hij lijkt op een kleine ster met lichtgevend haar!'],
      'rosetta': ['Een bezoek aan een komeet', 'Mensen hebben ruimtesondes naar deze reizigers gestuurd. De Europese Rosetta-missie begeleidde komeet 67P, en de kleine lander Philae landde zelfs op het oppervlak.', 'Een ruimtesonde die een komeet bezoekt? Laten we gaan kijken!'],
      'rosetta-reaction': ['Een ruimtesonde bij een komeet', 'Rosetta vloog naast komeet 67P en keek hoe hij veranderde terwijl hij dichter bij de zon kwam. De lander Philae landde zelfs op de komeet.', 'We hebben echt een kleine ontdekkingsreiziger naar een komeet gestuurd!'],
      'voyagers': ['Berichten naar de interstellaire ruimte', 'Dit zijn Voyager 1 en Voyager 2. Ze werden in 1977 gelanceerd, vlogen langs de reuzenplaneten en vervolgden hun reis naar buiten. Beide zijn voorbij de heliopauze gevlogen en verkennen nu de interstellaire ruimte.', 'Laten we Voyager volgen op die ongelooflijke reis!'],
      'voyager-reaction': ['Nog steeds onderweg', 'Voyager 1 en Voyager 2 zijn verder van de zon dan alle andere ruimtesondes. Hun signalen bereiken nog steeds de grote antennes op aarde.', 'Ze reizen daar nog steeds? Wat ongelooflijk!'],
      'new-horizons': ['Voorbij de vertrouwde planeten', 'New Horizons nam onze nieuwsgierigheid mee naar Pluto en nog verder. De sonde onthulde een verrassend gevarieerde ijswereld en reisde daarna verder naar de Kuipergordel, waar veel kleine bevroren objecten om de zon draaien.', 'Er valt nog zoveel te ontdekken voorbij Neptunus!'],
      'new-horizons-reaction': ['Een nieuwe wereld onthuld', 'Dit is New Horizons, de ruimtesonde die ons Pluto van dichtbij liet zien. Ze bewees dat zelfs een kleine, verre wereld vol verrassingen kan zitten.', 'Er valt nog zoveel te ontdekken voorbij Neptunus!'],
      'milky-way-home': ['Onze plek in de Melkweg', 'Laten we de planeten achter ons laten en naar ons veel grotere thuis kijken. De zon is slechts een van de honderden miljarden sterren in de Melkweg, een enorm sterrenstelsel gevormd door zwaartekracht.', 'Onze zon is maar één ster tussen zóveel andere?'],
      'galactic-centre': ['Het hart van het sterrenstelsel', 'Ver weg tussen de sterren ligt het galactische centrum. Verborgen achter wolken van gas en stof bevindt zich Sagittarius A*: een superzwaar zwart gat waar sterren met enorme snelheid omheen draaien.', 'Een zwart gat in het hart van ons thuis!'],
      'beyond-the-milky-way': ['Een heelal vol sterrenstelsels', 'Onze Melkweg is niet alleen. Voorbij haar sterren liggen andere sterrenstelsels: enorme eilanden van sterren, gas en stof, elk met een eigen verhaal. Er zijn er zo veel in het waarneembare heelal dat astronomen ze met grote hemelonderzoeken bestuderen in plaats van ze één voor één te tellen.', 'Dus ons sterrenstelsel is er maar één van heel veel?'],
      'story-continues': ['De reis houdt nooit op', 'We zijn vertrokken van onze kleine wereld en hebben een veel groter verhaal ontdekt. Er zal altijd een volgende ster, een andere wereld en een nieuwe vraag zijn achter de volgende bladzijde. En nu, Novi, is het heelal van jou om te ontdekken.', 'Ik wil alles ontdekken!'],
    },
    thoughts: {
      'earth-stars': 'De sterren in een sterrenbeeld kunnen honderden lichtjaren van elkaar verwijderd zijn. Ze lijken alleen buren omdat we ze vanaf de aarde bijna in dezelfde richting zien.',
      'moon-surface': 'de maan verwijdert zich elk jaar ongeveer 3,8 centimeter van de aarde.',
      'mars-surface': 'Olympus Mons steekt ongeveer 22 kilometer boven de omliggende vlakten uit — bijna drie keer zo hoog als de Mount Everest.',
      'mars-moons': 'Phobos kan ooit uiteenvallen of op Mars neerstorten, terwijl Deimos langzaam verder weg beweegt.',
      'jupiter-moons': 'Onder Europa’s ijskorst kan meer vloeibaar water liggen dan in alle oceanen op aarde samen.',
      'saturn-arrival': 'De ringen van Saturnus strekken zich over honderdduizenden kilometers uit, maar de zichtbare lagen zijn opvallend dun.',
      'saturn-moons': 'Titan is naast de aarde de enige bekende wereld met stabiele meren en zeeën aan het oppervlak. De vloeistoffen bestaan daar uit koolwaterstoffen.',
      'comets': 'De staarten van kometen worden door zonlicht en de zonnewind van de zon af geduwd. Ze slepen dus niet simpelweg achter de komeet aan.',
      'rosetta': 'Rosetta bestudeerde komeet 67P meer dan twee jaar lang van dichtbij.',
      'voyagers': 'Voyager 1 draagt de Golden Record: geluiden en beelden die het leven en de cultuur op aarde vertegenwoordigen.',
      'new-horizons': 'De vlucht langs Pluto veranderde een ver puntje licht in een wereld met bergen, vlakten en complexe geologie.',
      'milky-way-home': 'De zon doet er ongeveer 225 tot 250 miljoen jaar over om één rondje om het centrum van de Melkweg te maken.',
      'galactic-centre': 'Sagittarius A* heeft ongeveer vier miljoen keer zoveel massa als onze zon.',
      'beyond-the-milky-way': 'Het Andromedastelsel is onze grote spiraalvormige buur, op ongeveer 2,5 miljoen lichtjaar afstand. Het licht ervan vertrok al lang voordat er mensen bestonden.',
      'story-continues': 'Elke keer dat we verder de ruimte in kijken, kijken we ook verder terug in de tijd.',
    },
    tutorials: {
      constellations: ['Kijk, Novi! Zie je het kleine tandwiel in de balk onderaan? Dat zijn de instellingen. Daar staan schakelaars waarmee we kunnen veranderen wat er aan onze hemel verschijnt. Laten we samen de sterrenbeelden zichtbaar maken.', 'O, geweldig! Laat me die lichtgevende hulpmiddelen proberen!'],
      'choose-moon': ['Voordat we vertrekken, laat ik je zien hoe je op ontdekking kunt gaan. Open Verkennen in de balk onderaan. Daar kun je kiezen welke wereld je wilt bezoeken. Laten we samen de maan kiezen!', 'Ik heb de wereldkeuze gevonden! Op naar de maan!'],
      'surface-compass': ['En kijk eens naar het kleine kompas op het scherm. Het helpt ons de richting te bepalen wanneer we het oppervlak van een wereld verkennen. Het rode uiteinde wijst naar het noorden.', 'Nu weet ik waar het noorden is!'],
      'search-object': ['In Verkennen is ook een zoekgedeelte. Dat is handig als we de naam van een komeet of ruimtesonde al kennen. Laten we samen een beroemde komeet zoeken.', 'Ik kan zijn naam hier invoeren. Laten we Halley zoeken!'],
      'galaxy-legend': ['In Verkennen helpt de legenda ons deze weergave te begrijpen. De warmgekleurde sterren zijn echte sterren die door de ruimtetelescoop Gaia zijn gemeten. De blauwe sterren zijn zorgvuldig gegenereerd om de vele verre sterren weer te geven die we nog niet afzonderlijk in kaart kunnen brengen. Samen helpen ze ons onze Melkweg voor te stellen.', 'Sommige sterren zijn dus gemeten en andere vullen het beeld aan!'],
      'galaxy-shortcut': ['Als we naar dit overzicht willen terugkeren, openen we Verkennen en kiezen we Melkweg bij Weergave en lagen.', 'Ik heb de snelkoppeling naar de Melkweg gevonden. Wat een prachtig uitzicht!'],
      'where-are-we': ['Er is ook een fijne plek waar we meer kunnen leren over onze omgeving. Open Leren via de balk onderaan: daar vind je ‘Waar zijn we?’ met een kleine afbeelding en informatie over temperatuur, atmosfeer, druk en zwaartekracht. Tijdens onze reis verandert de kaart mee met onze omgeving.', 'Een kleine ruimtegids! Nu kan ik iets leren over elke plek die we bezoeken!'],
      'drift-mode': ['Er is nog een fijne manier om te ontdekken: Drift. Open die optie in de balk onderaan en Stardrift neemt ons langzaam mee door de Melkweg of het zonnestelsel. Je kunt in stilte reizen, zachte achtergrondgeluiden inschakelen en de ademhalingshulp aan- of uitzetten.', 'Een rustige reis door de ruimte, met of zonder muziek? Dat klinkt heerlijk!'],
    },
    actions: {
      'show-constellations': ['Sterrenbeelden tonen', 'We kunnen de hemel vragen de patronen te tekenen die mensen tussen de sterren hebben gezien.'],
      'choose-moon': ['Naar de maan reizen', 'Laten we de aarde verlaten en onze stille buur bezoeken.'],
      'travel-to-moon': ['Naar de maan reizen', 'Laten we de aarde verlaten en onze stille buur bezoeken.'],
      'focus:Mars': ['Phobos ontmoeten', 'Laten we een van de kleine manen van Mars opzoeken.'],
      'focus:Jupiter': ['Jupiter bezoeken', 'De camera reist naar de reuzenplaneet.'],
      'focus:Europa': ['Europa vinden', 'Laten we een van de meest fascinerende manen van Jupiter bezoeken.'],
      'focus:Saturn': ['Saturnus bezoeken', 'Laten we de planeet met de ringen bewonderen.'],
      'focus:Titan': ['Titan ontdekken', 'Laten we de grootste maan van Saturnus opzoeken.'],
      'focus:1P/Halley': ['De komeet Halley vinden', 'Laten we een van de beroemdste periodieke kometen volgen.'],
      'focus:67P/Churyumov–Gerasimenko': ['Komeet 67P vinden', 'Laten we de komeet bezoeken die Rosetta heeft onderzocht.'],
      'focus:Voyager 1': ['Voyager 1 volgen', 'Laten we de verre ruimtesonde op haar reis naar buiten opzoeken.'],
      'focus:New Horizons': ['New Horizons volgen', 'Laten we de ruimtesonde opzoeken die Pluto heeft bezocht.'],
      'focus:Sun': ['Onze zon vinden', 'Laten we onze kleine ster in de grote spiraal lokaliseren.'],
      'focus:Sagittarius A*': ['Naar het galactische centrum kijken', 'Laten we dichter bij het hart van de Melkweg komen.'],
    },
    reactions: ['Hé, wat interessant!', 'Ongelooflijk! Dat wist ik niet!', 'Wat een prachtige ontdekking!', 'Ik vind het heerlijk om zulke kleine geheimen te leren!', 'Nu ben ik nog nieuwsgieriger!'],
    cover: ['EEN KLEIN BOEK VOL WONDEREN', 'Een verhaal over het heelal', 'Kom met me mee.', 'Laten we samen ontdekken!', 'Of ontdek alles op je eigen manier.', 'Ik ben vlakbij!', 'Een reis met Luma en Novi', 'Twee kleine lichtjes. Een eindeloos heelal.', 'Kies het pad dat je roept.'],
    ui: { continue: 'Ga verder met het verhaal', tap: 'TIK OM VERDER TE GAAN', wonder: 'Wil je onze reis voortzetten?', continuePart: 'Ga verder met het volgende deel van het verhaal', continueHighlight: 'Ga verder nadat je het gemarkeerde bedieningselement hebt geprobeerd', learn: 'Vind je deze kleine geheimen leuk? Tik dan op Leren om er nog veel meer te ontdekken! Als je even geduld hebt, verschijnt er af en toe vanzelf een nieuw geheim. Je kunt ze ook zelf ontdekken door op de kleine pijltjes te tikken en de volgende of vorige gedachte te bekijken.' },
  },
  pt: {
    chapters: {
      1: 'A nossa casa entre as estrelas', 2: 'A nossa vizinha tranquila', 3: 'O planeta vermelho',
      4: 'Os mundos gigantes', 5: 'Viajantes e exploradores', 6: 'A nossa ilha de estrelas', 7: 'Para lá da Via Láctea',
    },
    pages: {
      'earth-home': ['A nossa casa sob as estrelas', 'Olha, pequenino. Estamos na Terra — o lugar onde nasceste. Aqui é de noite e, por cima de nós, estende-se um céu cheio de estrelas. Queres olhar à tua volta?', 'Sim! Quero ver as estrelas por cima da nossa casa!'],
      'earth-stars': ['As histórias das estrelas', 'Olha para cima. Essas pequenas luzes são estrelas, tal como o nosso Sol. Há milhares de anos que as pessoas as unem em desenhos chamados constelações. Esses padrões ajudavam os viajantes a encontrar o caminho, as comunidades a acompanhar as estações e todos a partilhar histórias sob o céu noturno. Queres que te mostre?', 'Oh, sim! Adorava ver esses padrões!'],
      'moon-invitation': ['Um mundo prateado bem perto', 'Olha ali, Novi. Vês aquele mundo brilhante junto às estrelas? É a nossa Lua. Queres viajar comigo até lá e olhar para a Terra?', 'Oh, sim! Vamos à Lua ver a nossa casa!'],
      'moon-surface': ['Um mundo sem céu azul', 'Aqui estamos. A Lua não tem uma camada espessa de ar como a Terra. Por isso, o céu permanece negro mesmo quando o Sol brilha. A sua superfície conserva marcas de impactos muito antigos. Consegues ver a nossa casa azul?', 'Consigo ver a nossa casa azul! É tão bonita vista daqui.'],
      'moon-farewell': ['A viagem está apenas a começar', 'Deste mundo silencioso, a nossa casa parece distante e preciosa ao mesmo tempo. Há tantos lugares à nossa espera: desertos vermelhos, planetas gigantes, cometas errantes e galáxias inteiras. Continuamos a explorar?', 'Oh, sim! Vamos conhecer o planeta vermelho!'],
      'mars-invitation': ['Um vizinho cor de ferrugem', 'Chegámos, Novi — ao planeta vermelho! A sua cor enferrujada vem do pó rico em ferro. Vamos olhar à nossa volta e descobrir o que torna este mundo tão especial.', 'Conseguimos! Marte é tão diferente da nossa casa!'],
      'mars-surface': ['Uma paisagem de gigantes', 'As planícies avermelhadas de Marte estendem-se até montanhas enormes e vales profundos. A sua atmosfera é fina, fria e composta sobretudo por dióxido de carbono. E olha para cima: duas luas minúsculas, Fobos e Deimos, atravessam o céu poeirento. Fobos está mais perto e parece maior; Deimos é apenas um pequeno ponto.', 'Consigo vê-las! São tão pequenas comparadas com a nossa Lua!'],
      'mars-moons': ['Duas luas minúsculas', 'Marte tem dois pequenos companheiros: Fobos e Deimos. São muito mais pequenos do que a nossa Lua. Fobos está lentamente a aproximar-se, enquanto Deimos segue uma órbita mais afastada.', 'Vistas do solo, parecem tão diferentes! Como será que giram à volta de Marte?'],
      'jupiter-arrival': ['O rei dos planetas', 'Agora poderíamos viajar até Júpiter, o maior planeta do nosso Sistema Solar. É um mundo de nuvens, tempestades imensas e uma gravidade poderosa. Vamos aproximar-nos para o observar melhor.', 'Oh, sim! Vamos ver o planeta gigante!'],
      'jupiter-reaction': ['Um gigante entre os planetas', 'Aqui estamos, Novi. Júpiter é tão grande que caberiam mais de mil Terras no seu interior. As suas bandas coloridas de nuvens são empurradas por ventos poderosos.', 'Uau! Júpiter é mesmo enorme!'],
      'jupiter-moons': ['Mundos à volta de um mundo', 'Júpiter tem toda uma família de luas. Io é vulcânica, Europa poderá esconder um oceano sob o gelo, Ganimedes é maior do que Mercúrio e Calisto está coberta de crateras antigas.', 'Quatro pequenos mundos para explorar!'],
      'saturn-arrival': ['Um planeta com anéis', 'E aqui está Saturno. Os seus magníficos anéis são feitos sobretudo de incontáveis pedaços de gelo de água, desde grãos minúsculos a grandes blocos. São muito largos, mas surpreendentemente finos.', 'Sim! Quero ver os anéis de Saturno!'],
      'saturn-reaction': ['Um mundo rodeado de anéis', 'Aí estão eles! Os anéis de Saturno são feitos de inúmeros pedaços de gelo e rocha que orbitam juntos à volta do planeta.', 'Oh, olha como estes anéis são bonitos!'],
      'saturn-moons': ['Uma lua com lagos', 'Saturno tem muitas luas. Titã tem rios, lagos e mares — mas estão cheios de metano e etano líquidos. Encélado, outra lua, lança plumas de gelo para o espaço.', 'Oh, acho que não conseguiria viver lá!'],
      'comets': ['Visitantes vindos de longe', 'Nem todos os viajantes seguem órbitas quase circulares. Os cometas vêm das regiões frias e exteriores do Sistema Solar. Quando a luz do Sol os aquece, libertam gás e poeira, formando uma coma luminosa e longas caudas.', 'Vamos seguir um! Quero ver a sua cauda luminosa!'],
      'comet-reaction': ['Um cometa à luz do Sol', 'Aí está ele, Novi. Quando a luz do Sol aquece o cometa, o gás e a poeira libertam-se e formam a sua coma luminosa e as suas caudas.', 'Oh, parece uma pequena estrela com cabelos brilhantes!'],
      'rosetta': ['Uma visita a um cometa', 'Os humanos enviaram sondas espaciais ao encontro destes viajantes. A missão europeia Rosetta acompanhou o cometa 67P, e o pequeno módulo Philae chegou mesmo a pousar na sua superfície.', 'Uma sonda espacial visita um cometa? Vamos ver!'],
      'rosetta-reaction': ['Uma sonda junto de um cometa', 'A Rosetta viajou ao lado do cometa 67P e observou as suas mudanças à medida que se aproximava do Sol. O módulo Philae chegou mesmo a pousar no cometa.', 'Enviámos mesmo um pequeno explorador até um cometa!'],
      'voyagers': ['Mensagens para o espaço interestelar', 'Estas são a Voyager 1 e a Voyager 2. Foram lançadas em 1977, passaram pelos planetas gigantes e continuaram a sua viagem para o exterior. Ambas atravessaram a heliopausa e exploram agora o espaço interestelar.', 'Vamos acompanhar a Voyager nesta viagem incrível!'],
      'voyager-reaction': ['Ainda a caminho', 'A Voyager 1 e a Voyager 2 estão mais longe do Sol do que qualquer outra sonda espacial. Os seus sinais ainda chegam às grandes antenas na Terra.', 'Ainda continuam a viajar por lá? Que incrível!'],
      'new-horizons': ['Para lá dos planetas conhecidos', 'A New Horizons levou a nossa curiosidade até Plutão e ainda mais longe. A sonda revelou um mundo gelado surpreendentemente diverso e continuou depois para a Cintura de Kuiper, onde muitos pequenos corpos congelados orbitam o Sol.', 'Há tanto para descobrir para lá de Neptuno!'],
      'new-horizons-reaction': ['Um novo mundo revelado', 'Esta é a New Horizons, a sonda que nos mostrou Plutão de perto. Provou que até um pequeno mundo distante pode estar cheio de surpresas.', 'Há tanto para descobrir para lá de Neptuno!'],
      'milky-way-home': ['O nosso lugar na Via Láctea', 'Vamos deixar os planetas para trás e contemplar a nossa casa muito maior. O Sol é apenas uma das centenas de milhares de milhões de estrelas da Via Láctea, uma enorme galáxia moldada pela gravidade.', 'O nosso Sol é apenas uma estrela entre tantas outras?'],
      'galactic-centre': ['O coração da galáxia', 'Muito longe, entre as estrelas, fica o centro galáctico. Escondido atrás de nuvens de gás e poeira encontra-se Sagittarius A*, um buraco negro supermassivo em torno do qual as estrelas giram a enorme velocidade.', 'Um buraco negro no coração da nossa casa!'],
      'beyond-the-milky-way': ['Um Universo cheio de galáxias', 'A nossa Via Láctea não está sozinha. Para lá das suas estrelas existem outras galáxias: enormes ilhas de estrelas, gás e poeira, cada uma com a sua própria história. Há tantas no Universo observável que os astrónomos as estudam através de grandes levantamentos do céu, em vez de as contarem uma a uma.', 'Então a nossa galáxia é apenas uma entre tantas?'],
      'story-continues': ['A viagem nunca termina', 'Partimos do nosso pequeno mundo e descobrimos uma história muito maior. Haverá sempre outra estrela, outro mundo e uma nova pergunta à espera na página seguinte. E agora, Novi, o Universo é teu para descobrir.', 'Quero descobrir tudo!'],
    },
    thoughts: {
      'earth-stars': 'As estrelas de uma constelação podem estar separadas por centenas de anos-luz. Só parecem vizinhas porque, vistas da Terra, estão quase na mesma direção.',
      'moon-surface': 'a Lua afasta-se lentamente da Terra cerca de 3,8 centímetros por ano.',
      'mars-surface': 'O Monte Olimpo eleva-se cerca de 22 quilómetros acima das planícies à sua volta — quase três vezes a altura do Evereste.',
      'mars-moons': 'Fobos poderá um dia desfazer-se ou colidir com Marte, enquanto Deimos se afasta lentamente.',
      'jupiter-moons': 'Europa poderá conter, sob a sua crosta gelada, mais água líquida do que todos os oceanos da Terra juntos.',
      'saturn-arrival': 'Os anéis de Saturno estendem-se por centenas de milhares de quilómetros, mas as suas camadas visíveis são surpreendentemente finas.',
      'saturn-moons': 'Titã é, além da Terra, o único mundo conhecido com lagos e mares estáveis à superfície. Os seus líquidos são hidrocarbonetos.',
      'comets': 'As caudas dos cometas são empurradas para longe do Sol pela luz solar e pelo vento solar; não ficam simplesmente atrás do cometa.',
      'rosetta': 'A Rosetta estudou o cometa 67P de perto durante mais de dois anos.',
      'voyagers': 'A Voyager 1 transporta o Golden Record: sons e imagens escolhidos para representar a vida e a cultura na Terra.',
      'new-horizons': 'A passagem da New Horizons transformou Plutão, antes um ponto de luz distante, num mundo com montanhas, planícies e geologia complexa.',
      'milky-way-home': 'O Sol demora cerca de 225 a 250 milhões de anos a completar uma órbita em torno do centro da Via Láctea.',
      'galactic-centre': 'Sagittarius A* tem uma massa cerca de quatro milhões de vezes superior à do nosso Sol.',
      'beyond-the-milky-way': 'A galáxia de Andrómeda é a nossa grande vizinha espiral, a cerca de 2,5 milhões de anos-luz. A sua luz começou a viajar na nossa direção muito antes de existirem seres humanos.',
      'story-continues': 'Sempre que olhamos mais longe no espaço, também olhamos mais longe no passado.',
    },
    tutorials: {
      constellations: ['Olha, Novi! Vês a pequena engrenagem na barra inferior? São as Definições. Aí encontramos opções para mudar o que aparece no nosso céu. Vamos usá-las para mostrar as constelações.', 'Oh, fantástico! Deixa-me experimentar estas ferramentas luminosas!'],
      'choose-moon': ['Antes de partirmos, deixa-me mostrar-te como explorar. Abre Explorar na barra inferior. Aí podes escolher o mundo que queres visitar. Vamos selecionar a Lua juntos!', 'Encontrei o seletor de mundos! Vamos à Lua!'],
      'surface-compass': ['E olha para a pequena bússola no ecrã. Ajuda-nos a orientar-nos quando exploramos a superfície de um mundo. A ponta vermelha indica o norte.', 'Agora já sei onde fica o norte!'],
      'search-object': ['Em Explorar também existe uma área de pesquisa. É útil quando já sabemos o nome de um cometa ou de uma sonda espacial. Vamos procurar juntos um cometa famoso.', 'Posso escrever aqui o nome. Vamos procurar Halley!'],
      'galaxy-legend': ['Em Explorar, a legenda ajuda-nos a compreender esta vista. As estrelas de tons quentes são estrelas reais medidas pelo telescópio espacial Gaia. As estrelas azuis foram geradas cuidadosamente para representar as muitas estrelas distantes que ainda não conseguimos mapear individualmente. Juntas, ajudam-nos a imaginar a nossa galáxia.', 'Algumas estrelas foram medidas e outras completam a imagem!'],
      'galaxy-shortcut': ['Para regressarmos a esta vista geral, abrimos Explorar e escolhemos Galáxia na secção Vista e camadas.', 'Encontrei o atalho para a Galáxia. Que vista maravilhosa!'],
      'where-are-we': ['Há também um lugar muito interessante onde podemos aprender sobre o sítio onde estamos. Abre Aprender na barra inferior: encontrarás «Onde estamos?», com uma pequena imagem e informações sobre a temperatura, a atmosfera, a pressão e a gravidade. À medida que viajamos, o cartão adapta-se ao ambiente que nos rodeia.', 'Um pequeno guia espacial! Agora posso aprender sobre todos os lugares que visitamos!'],
      'drift-mode': ['Há outra forma bonita de explorar: Deriva. Abre-a na barra inferior e o Stardrift leva-nos lentamente pela Galáxia ou pelo Sistema Solar. Podes desfrutar da viagem em silêncio, ligar sons ambientes suaves e manter o guia de respiração ligado ou desligá-lo.', 'Uma viagem tranquila pelo espaço, com ou sem música? Gosto dessa ideia!'],
    },
    actions: {
      'show-constellations': ['Mostrar constelações', 'Podemos pedir ao céu que desenhe os padrões que as pessoas imaginaram entre as estrelas.'],
      'choose-moon': ['Viajar até à Lua', 'Vamos deixar a Terra e visitar a nossa vizinha tranquila.'],
      'travel-to-moon': ['Viajar até à Lua', 'Vamos deixar a Terra e visitar a nossa vizinha tranquila.'],
      'focus:Mars': ['Conhecer Fobos', 'Vamos encontrar uma das pequenas luas de Marte.'],
      'focus:Jupiter': ['Visitar Júpiter', 'A câmara vai viajar até ao planeta gigante.'],
      'focus:Europa': ['Encontrar Europa', 'Vamos visitar uma das luas mais intrigantes de Júpiter.'],
      'focus:Saturn': ['Visitar Saturno', 'Vamos admirar o planeta dos anéis.'],
      'focus:Titan': ['Descobrir Titã', 'Vamos procurar a maior lua de Saturno.'],
      'focus:1P/Halley': ['Encontrar o cometa Halley', 'Vamos seguir um dos cometas periódicos mais famosos.'],
      'focus:67P/Churyumov–Gerasimenko': ['Encontrar o cometa 67P', 'Vamos visitar o cometa estudado pela Rosetta.'],
      'focus:Voyager 1': ['Seguir a Voyager 1', 'Vamos encontrar a sonda distante na sua viagem para o exterior.'],
      'focus:New Horizons': ['Seguir a New Horizons', 'Vamos encontrar a sonda que visitou Plutão.'],
      'focus:Sun': ['Encontrar o nosso Sol', 'Vamos localizar a nossa pequena estrela nesta enorme espiral.'],
      'focus:Sagittarius A*': ['Olhar para o centro galáctico', 'Vamos aproximar-nos do coração da Via Láctea.'],
    },
    reactions: ['Ah, que interessante!', 'Incrível! Não sabia disso!', 'Que descoberta maravilhosa!', 'Adoro aprender estes pequenos segredos!', 'Agora estou ainda mais curioso!'],
    cover: ['UM PEQUENO LIVRO DE MARAVILHAS', 'Uma história sobre o Universo', 'Vem comigo.', 'Vamos descobrir juntos!', 'Ou explora livremente.', 'Estarei mesmo aqui!', 'Uma viagem com Luma e Novi', 'Duas pequenas luzes. Um Universo sem fim.', 'Escolhe o caminho que te chama.'],
    ui: { continue: 'Continuar a história', tap: 'TOCA PARA CONTINUAR', wonder: 'Queres continuar a nossa viagem?', continuePart: 'Continuar para a próxima parte da história', continueHighlight: 'Continuar depois de experimentar o controlo destacado', learn: 'Se gostas destes pequenos segredos, toca em Aprender para descobrires muitos mais! Se tiveres um pouco de paciência, surgirá automaticamente um novo segredo de vez em quando. Também os podes descobrir usando as pequenas setas para ver o pensamento seguinte ou o anterior.' },
  },

  es: {
    chapters: {
      1: 'Nuestro hogar entre las estrellas', 2: 'Nuestra tranquila vecina', 3: 'El planeta rojo',
      4: 'Los mundos gigantes', 5: 'Viajeros y exploradores', 6: 'Nuestra isla de estrellas', 7: 'Más allá de la Vía Láctea',
    },
    pages: {
  'earth-home': [
    "Nuestro hogar bajo las estrellas",
    "Mira, pequeño. Estamos en la Tierra, el planeta donde naciste. Es de noche y sobre nosotros se extiende un cielo lleno de estrellas. ¿Te gustaría mirar a tu alrededor?",
    "¡Sí! ¡Quiero ver las estrellas sobre nuestro hogar!"
  ],
  'earth-stars': [
    "Las historias de las estrellas",
    "Mira hacia arriba. Esas pequeñas luces son estrellas, como nuestro Sol. Durante miles de años, las personas las han unido en dibujos llamados constelaciones. Ayudaban a los viajeros a orientarse, a seguir las estaciones y a compartir historias bajo el cielo nocturno. ¿Quieres que te las enseñe?",
    "¡Sí! ¡Me encantaría ver esos dibujos!"
  ],
  'moon-invitation': [
    "Un mundo plateado cercano",
    "Mira allí, Novi. ¿Ves ese mundo brillante junto a las estrellas? Es nuestra Luna. ¿Viajamos hasta allí para contemplar la Tierra?",
    "¡Sí! ¡Visitemos la Luna y miremos nuestro hogar!"
  ],
  'moon-surface': [
    "Un mundo sin cielo azul",
    "Ya estamos aquí. La Luna no tiene una capa de aire tan espesa como la Tierra, así que su cielo permanece negro incluso cuando brilla el Sol. Su superficie conserva las huellas de impactos muy antiguos. ¿Ves nuestro hogar azul?",
    "¡Veo nuestro hogar azul! ¡Qué bonito se ve desde aquí!"
  ],
  'moon-farewell': [
    "El viaje no ha hecho más que empezar",
    "Desde este mundo silencioso, nuestro hogar parece lejano y precioso. Nos esperan desiertos rojos, planetas gigantes, cometas errantes y galaxias enteras. ¿Seguimos explorando?",
    "¡Sí! ¡Vamos a conocer el planeta rojo!"
  ],
  'mars-invitation': [
    "Una vecina de color rojizo",
    "Aquí estamos, Novi: ¡en el planeta rojo! Su color oxidado se debe al polvo rico en hierro. Miremos alrededor y descubramos qué hace tan especial a este mundo.",
    "¡Lo conseguimos! ¡Marte es tan distinto de nuestro hogar!"
  ],
  'mars-surface': [
    "Un paisaje de gigantes",
    "Las llanuras rojizas de Marte llegan hasta enormes montañas y profundos valles. Su atmósfera es tenue, fría y está compuesta sobre todo de dióxido de carbono. Mira arriba: dos lunas diminutas, Fobos y Deimos, cruzan el cielo polvoriento. Fobos está más cerca y parece mayor; Deimos es apenas un puntito.",
    "¡Las veo! ¡Son diminutas comparadas con nuestra Luna!"
  ],
  'mars-moons': [
    "Dos lunas diminutas",
    "Marte tiene dos pequeñas compañeras: Fobos y Deimos. Son mucho más pequeñas que nuestra Luna. Fobos se acerca lentamente a Marte, mientras Deimos sigue una órbita más lejana.",
    "¡Desde el suelo parecen tan diferentes! ¡Me pregunto cómo giran alrededor de Marte!"
  ],
  'jupiter-arrival': [
    "El rey de los planetas",
    "Ahora podríamos viajar hasta Júpiter, el planeta más grande del sistema solar. Es un mundo de nubes, tormentas inmensas y una gravedad poderosa. Acerquémonos para observarlo mejor.",
    "¡Sí! ¡Vamos a ver ese planeta gigante!"
  ],
  'jupiter-reaction': [
    "Un gigante entre los planetas",
    "Ya estamos aquí, Novi. Júpiter es tan grande que cabrían más de mil Tierras en su interior. Sus coloridas bandas de nubes son arrastradas por vientos muy potentes.",
    "¡Guau! ¡Júpiter es enorme!"
  ],
  'jupiter-moons': [
    "Mundos alrededor de un mundo",
    "Júpiter tiene toda una familia de lunas. Ío es volcánica, Europa quizá esconda un océano bajo el hielo, Ganímedes es mayor que Mercurio y Calisto está cubierta de cráteres antiguos.",
    "¡Cuatro pequeños mundos por explorar!"
  ],
  'saturn-arrival': [
    "Un planeta con anillos",
    "Y aquí está Saturno. Sus magníficos anillos están formados sobre todo por innumerables fragmentos de hielo de agua, desde granos diminutos hasta grandes bloques. Son muy extensos, pero sorprendentemente finos.",
    "¡Sí! ¡Quiero ver los anillos de Saturno!"
  ],
  'saturn-reaction': [
    "Un mundo de anillos",
    "¡Ahí están! Los anillos de Saturno están hechos de incontables fragmentos de hielo y roca que orbitan juntos alrededor del planeta.",
    "¡Oh, mira qué preciosos son esos anillos!"
  ],
  'saturn-moons': [
    "Una luna con lagos",
    "Saturno tiene muchas lunas. Titán posee ríos, lagos y mares llenos de metano y etano líquidos. Encélado, otra luna, lanza penachos de hielo al espacio.",
    "¡Oh, no creo que pudiera vivir allí!"
  ],
  'comets': [
    "Visitantes llegados de lejos",
    "No todos los viajeros siguen una órbita casi circular. Los cometas proceden de las regiones frías y exteriores del sistema solar. Cuando el Sol los calienta, liberan gas y polvo, creando una coma brillante y largas colas.",
    "¡Sigamos a uno! ¡Quiero ver su cola brillante!"
  ],
  'comet-reaction': [
    "Un cometa bajo la luz del Sol",
    "Ahí está, Novi. Cuando el Sol calienta el cometa, el gas y el polvo salen despedidos y forman su coma brillante y sus colas.",
    "¡Parece una pequeña estrella con el pelo luminoso!"
  ],
  'rosetta': [
    "Una visitante junto a un cometa",
    "La humanidad ha enviado sondas para encontrarse con estos viajeros. La misión europea Rosetta acompañó al cometa 67P, y su pequeño módulo Philae llegó a la superficie.",
    "¿Una nave que visita un cometa? ¡Vamos a encontrarla!"
  ],
  'rosetta-reaction': [
    "Una sonda junto a un cometa",
    "Rosetta viajó junto al cometa 67P y observó cómo cambiaba al acercarse al Sol. Su módulo Philae incluso llegó a tocar la superficie del cometa.",
    "¡Enviamos a un pequeño explorador a un cometa!"
  ],
  'voyagers': [
    "Mensajes hacia el espacio interestelar",
    "Estas son Voyager 1 y Voyager 2. Lanzadas en 1977, pasaron junto a los planetas gigantes y siguieron hacia el exterior. Ambas han cruzado la heliopausa y ahora exploran el espacio interestelar.",
    "¡Sigamos a Voyager en su increíble viaje!"
  ],
  'voyager-reaction': [
    "Todavía de viaje",
    "Voyager 1 y Voyager 2 han viajado más lejos del Sol que cualquier otra nave. Sus señales aún llegan a las grandes antenas de la Tierra.",
    "¿Todavía siguen viajando por ahí? ¡Qué increíble!"
  ],
  'new-horizons': [
    "Más allá de los planetas conocidos",
    "New Horizons llevó nuestra curiosidad hasta Plutón y más allá. Nos reveló un mundo helado sorprendentemente variado y después continuó hacia el cinturón de Kuiper, donde orbitan muchos pequeños cuerpos congelados.",
    "¡Hay tanto esperándonos más allá de Neptuno!"
  ],
  'new-horizons-reaction': [
    "Un mundo nuevo al descubierto",
    "Esta es New Horizons, la nave que nos permitió ver Plutón de cerca. Nos mostró que incluso un mundo pequeño y lejano puede estar lleno de sorpresas.",
    "¡Hay tanto esperándonos más allá de Neptuno!"
  ],
  'milky-way-home': [
    "Nuestro lugar en la Vía Láctea",
    "Dejemos atrás los planetas y contemplemos nuestro hogar mucho más grande. El Sol es solo una estrella entre los cientos de miles de millones de la Vía Láctea, una inmensa galaxia moldeada por la gravedad.",
    "¿Nuestro Sol es solo una estrella entre tantísimas?"
  ],
  'galactic-centre': [
    "El corazón de la galaxia",
    "Muy lejos, entre las estrellas, está el centro galáctico. Oculto tras nubes de gas y polvo se encuentra Sagitario A*, un agujero negro supermasivo alrededor del cual las estrellas se mueven a gran velocidad.",
    "¡Un agujero negro en el corazón de nuestro hogar!"
  ],
  'beyond-the-milky-way': [
    "Un universo de galaxias",
    "Nuestra Vía Láctea no está sola. Más allá de sus estrellas hay otras galaxias: enormes islas de estrellas, gas y polvo, cada una con su propia historia. En el universo observable hay tantas que los astrónomos las estudian mediante grandes sondeos en lugar de contarlas una a una.",
    "¿Nuestra galaxia es solo una entre muchas?"
  ],
  'story-continues': [
    "El viaje nunca termina",
    "Hemos viajado desde nuestro pequeño mundo hasta el umbral de una historia mucho más grande. Siempre habrá otra estrella, otro mundo y otra pregunta esperando más allá de la página. Y ahora, Novi, el universo es tuyo para explorar.",
    "¡Quiero descubrirlo todo!"
  ]
},
    thoughts: {
  'earth-stars': "Las estrellas de una constelación pueden estar separadas por cientos de años luz. Parecen vecinas solo porque desde la Tierra las vemos casi en la misma dirección.",
  'moon-surface': "La Luna se aleja lentamente de la Tierra unos 3,8 centímetros cada año.",
  'mars-surface': "El Monte Olimpo se eleva unos 22 kilómetros sobre las llanuras vecinas: casi tres veces la altura del Everest.",
  'mars-moons': "Fobos podría acabar fragmentándose o chocando con Marte, mientras Deimos se aleja lentamente.",
  'jupiter-moons': "Europa podría albergar bajo su corteza helada más agua líquida que todos los océanos de la Tierra juntos.",
  'saturn-arrival': "Los anillos de Saturno se extienden cientos de miles de kilómetros, pero sus capas visibles son extraordinariamente finas.",
  'saturn-moons': "Titán es el único mundo conocido, además de la Tierra, con lagos y mares estables en su superficie. Sus líquidos son hidrocarburos.",
  'comets': "La luz solar y el viento solar empujan las colas de los cometas en dirección contraria al Sol; no quedan simplemente detrás de ellos.",
  'rosetta': "Rosetta estudió de cerca el cometa 67P durante más de dos años.",
  'voyagers': "Voyager 1 lleva el Disco de Oro: sonidos e imágenes elegidos para representar la vida y la cultura de la Tierra.",
  'new-horizons': "El sobrevuelo de Plutón convirtió un lejano punto de luz en un mundo con montañas, llanuras y una geología compleja.",
  'milky-way-home': "El Sol tarda unos 225-250 millones de años en completar una órbita alrededor del centro de la Vía Láctea.",
  'galactic-centre': "Sagitario A* tiene una masa unas cuatro millones de veces mayor que la de nuestro Sol.",
  'beyond-the-milky-way': "La galaxia de Andrómeda es nuestra gran vecina espiral, a unos 2,5 millones de años luz. Su luz comenzó el viaje hacia nosotros mucho antes de que existieran los humanos.",
  'story-continues': "Cada vez que miramos más lejos en el espacio, también miramos más atrás en el tiempo."
},
    tutorials: {
  'constellations': [
    "¡Mira, Novi! ¿Ves el pequeño engranaje de la barra inferior? Son los Ajustes. Allí están los controles que cambian lo que aparece en nuestro cielo. Vamos a mostrar juntos las constelaciones.",
    "¡Qué bien! ¡Quiero probar esas herramientas iluminadas!"
  ],
  'choose-moon': [
    "Antes de viajar, déjame enseñarte a explorar. Abre Explorar desde la barra inferior. Allí puedes elegir el mundo que quieres visitar. ¡Seleccionemos la Luna!",
    "¡He encontrado el selector de mundos! ¡Vamos a la Luna!"
  ],
  'surface-compass': [
    "Mira también esa pequeña brújula en la pantalla. Nos ayuda a orientarnos mientras exploramos la superficie de un mundo. El extremo rojo señala el norte.",
    "¡Ahora ya sé dónde está el norte!"
  ],
  'search-object': [
    "Explorar también tiene una sección de búsqueda. Es útil cuando conocemos el nombre de un cometa o una nave espacial. Busquemos juntos un cometa famoso.",
    "Puedo escribir su nombre aquí. ¡Busquemos el Halley!"
  ],
  'galaxy-legend': [
    "En Explorar, la leyenda del mapa nos ayuda a interpretar esta vista. Las estrellas de tonos cálidos son estrellas reales medidas por el telescopio espacial Gaia. Las azules se han generado para representar las muchas estrellas lejanas que aún no podemos cartografiar una a una. Ambas nos ayudan a imaginar nuestra galaxia.",
    "¡Algunas estrellas se han medido y otras completan la imagen!"
  ],
  'galaxy-shortcut': [
    "Cuando queramos volver a esta vista panorámica, podemos abrir Explorar y elegir Galaxia en la sección Vistas y capas.",
    "¡He encontrado el acceso directo a la Galaxia! ¡Qué vista tan maravillosa!"
  ],
  'where-are-we': [
    "También hay un lugar estupendo para aprender dónde estamos. Abre Aprender desde la barra inferior: encontrarás ¿Dónde estamos?, con un pequeño retrato y datos sobre temperatura, atmósfera, presión y gravedad. A medida que viajamos, cambia para reflejar nuestro entorno.",
    "¡Una pequeña guía espacial! ¡Ahora puedo aprender sobre cada lugar que visitamos!"
  ],
  'drift-mode': [
    "Hay otra forma preciosa de explorar: Deriva. Ábrela desde la barra inferior y Stardrift nos llevará lentamente por la Galaxia o el Sistema Solar. Puedes disfrutar del viaje en silencio, activar un sonido ambiental suave y mantener la guía de respiración encendida o apagarla.",
    "¿Un viaje tranquilo por el espacio, con música o sin ella? ¡Me encanta!"
  ]
},
    actions: {
  'show-constellations': [
    "Mostrar las constelaciones",
    "Podemos pedir al cielo que dibuje los patrones que la gente imaginó entre las estrellas."
  ],
  'choose-moon': [
    "Viajar a la Luna",
    "Dejemos la Tierra y visitemos a nuestra tranquila vecina."
  ],
  'travel-to-moon': [
    "Viajar a la Luna",
    "Dejemos la Tierra y visitemos a nuestra tranquila vecina."
  ],
  'focus:Mars': [
    "Conocer Fobos",
    "Busquemos una de las pequeñas lunas de Marte en el Sistema Solar."
  ],
  'focus:Jupiter': [
    "Visitar Júpiter",
    "La cámara viajará hasta el planeta gigante."
  ],
  'focus:Europa': [
    "Encontrar Europa",
    "Visitemos una de las lunas más fascinantes de Júpiter."
  ],
  'focus:Saturn': [
    "Visitar Saturno",
    "Admiremos el planeta de los anillos."
  ],
  'focus:Titan': [
    "Descubrir Titán",
    "Busquemos la luna más grande de Saturno."
  ],
  'focus:1P/Halley': [
    "Encontrar el cometa Halley",
    "Sigamos a uno de los cometas periódicos más famosos."
  ],
  'focus:67P/Churyumov–Gerasimenko': [
    "Encontrar el cometa 67P",
    "Visitemos el cometa estudiado por Rosetta."
  ],
  'focus:Voyager 1': [
    "Seguir a Voyager 1",
    "Busquemos la sonda lejana en su viaje hacia el exterior."
  ],
  'focus:New Horizons': [
    "Seguir a New Horizons",
    "Busquemos la sonda que visitó Plutón."
  ],
  'focus:Sun': [
    "Encontrar nuestro Sol",
    "Localicemos nuestra pequeña estrella en esta enorme espiral."
  ],
  'focus:Sagittarius A*': [
    "Mirar hacia el centro galáctico",
    "Acerquémonos al corazón de la Vía Láctea."
  ]
},
    reactions: ['¡Qué interesante!', '¡Increíble! ¡No lo sabía!', '¡Qué descubrimiento tan maravilloso!', '¡Me encanta aprender estos pequeños secretos!', '¡Ahora tengo aún más curiosidad!'],
    cover: ['UN PEQUEÑO LIBRO DE MARAVILLAS', 'Una historia sobre el universo', 'Ven conmigo.', '¡Descubramos juntos!', 'O explora libremente.', '¡Estaré aquí mismo!', 'Un viaje con Luma y Novi', 'Dos pequeñas luces. Un universo infinito.', 'Elige el camino que te llame.'],
    ui: { continue: 'Continuar la historia', tap: 'TOCA PARA CONTINUAR', wonder: '¿Seguimos nuestro viaje?', continuePart: 'Continuar con la siguiente parte de la historia', continueHighlight: 'Continuar después de probar el control destacado', learn: 'Si te gustan estos pequeños secretos, toca Aprender para descubrir muchos más. Si tienes un poco de paciencia, aparecerá automáticamente un nuevo secreto de vez en cuando. También puedes descubrirlos usando las pequeñas flechas para ver el pensamiento siguiente o el anterior.' },
  },
  it: {
    chapters: {
      1: 'La nostra casa tra le stelle', 2: 'La nostra tranquilla vicina', 3: 'Il pianeta rosso',
      4: 'I mondi giganti', 5: 'Viaggiatori ed esploratori', 6: 'La nostra isola di stelle', 7: 'Oltre la Via Lattea',
    },
    pages: {
  'earth-home': [
    "La nostra casa sotto le stelle",
    "Guarda, piccolino. Siamo sulla Terra, il pianeta dove sei nato. È notte e sopra di noi si stende un cielo pieno di stelle. Ti va di guardarti intorno?",
    "Sì! Voglio vedere le stelle sopra la nostra casa!"
  ],
  'earth-stars': [
    "Le storie tra le stelle",
    "Alza gli occhi. Quelle piccole luci sono stelle, proprio come il nostro Sole. Per migliaia di anni le persone le hanno unite in disegni chiamati costellazioni. Queste figure aiutavano i viaggiatori a orientarsi, a seguire le stagioni e a condividere storie sotto il cielo notturno. Vuoi che te le mostri?",
    "Oh sì! Mi piacerebbe tantissimo vedere quei disegni!"
  ],
  'moon-invitation': [
    "Un mondo d’argento qui vicino",
    "Guarda laggiù, Novi. Vedi quel mondo luminoso accanto alle stelle? È la nostra Luna. Ti va di andarci e guardare la Terra da lassù?",
    "Oh sì! Andiamo sulla Luna a guardare la nostra casa!"
  ],
  'moon-surface': [
    "Un mondo senza cielo azzurro",
    "Eccoci. La Luna non ha uno spesso strato d’aria come la Terra, perciò il cielo resta nero anche quando splende il Sole. La sua superficie conserva i segni di impatti antichissimi. Riesci a vedere la nostra casa blu?",
    "Vedo la nostra casa blu! Da qui è così bella."
  ],
  'moon-farewell': [
    "Il viaggio è appena cominciato",
    "Da questo mondo silenzioso, la nostra casa sembra lontana e preziosa. Ci aspettano deserti rossi, pianeti giganti, comete vagabonde e intere galassie. Continuiamo a esplorare?",
    "Oh sì! Andiamo a conoscere il pianeta rosso!"
  ],
  'mars-invitation': [
    "Una vicina color ruggine",
    "Eccoci, Novi: sul pianeta rosso! Il suo colore è dovuto alla polvere ricca di ferro. Guardiamoci intorno e scopriamo cosa rende questo mondo così speciale.",
    "Ce l’abbiamo fatta! Marte è così diverso da casa nostra!"
  ],
  'mars-surface': [
    "Un paesaggio di giganti",
    "Le pianure color ruggine di Marte si estendono ai piedi di montagne immense e valli profonde. L’atmosfera è tenue, fredda e composta soprattutto da anidride carbonica. Guarda lassù: due minuscole lune, Fobos e Deimos, attraversano il cielo polveroso. Fobos è più vicina e sembra più grande; Deimos è appena un puntino.",
    "Le vedo! Sono così piccole rispetto alla nostra Luna!"
  ],
  'mars-moons': [
    "Due lune minuscole",
    "Marte ha due piccole compagne: Fobos e Deimos. Sono molto più piccole della nostra Luna. Fobos si avvicina lentamente a Marte, mentre Deimos segue un’orbita più lontana.",
    "Viste dal suolo sembrano così diverse! Mi chiedo come girino intorno a Marte!"
  ],
  'jupiter-arrival': [
    "Il re dei pianeti",
    "Ora potremmo viaggiare fino a Giove, il pianeta più grande del Sistema solare. È un mondo di nuvole, tempeste immense e gravità potentissima. Avviciniamoci per osservarlo meglio.",
    "Oh sì! Andiamo a vedere il pianeta gigante!"
  ],
  'jupiter-reaction': [
    "Un gigante tra i pianeti",
    "Eccoci, Novi. Giove è così grande che al suo interno potrebbero entrare più di mille Terre. Le sue bande colorate di nubi sono spinte da venti potentissimi.",
    "Wow! Giove è davvero enorme!"
  ],
  'jupiter-moons': [
    "Mondi intorno a un mondo",
    "Giove ha un’intera famiglia di lune. Io è vulcanica, Europa potrebbe nascondere un oceano sotto il ghiaccio, Ganimede è più grande di Mercurio e Callisto è ricoperta di antichi crateri.",
    "Quattro piccoli mondi da esplorare!"
  ],
  'saturn-arrival': [
    "Un pianeta con gli anelli",
    "Ed ecco Saturno. I suoi magnifici anelli sono composti soprattutto da innumerevoli frammenti di ghiaccio d’acqua, dai granelli minuscoli ai blocchi più grandi. Sono vastissimi, ma incredibilmente sottili.",
    "Sì! Voglio vedere gli anelli di Saturno!"
  ],
  'saturn-reaction': [
    "Un mondo di anelli",
    "Eccoli! Gli anelli di Saturno sono formati da innumerevoli frammenti di ghiaccio e roccia che orbitano insieme intorno al pianeta.",
    "Oh, guarda quanto sono belli questi anelli!"
  ],
  'saturn-moons': [
    "Una luna con i laghi",
    "Saturno ha molte lune. Titano possiede fiumi, laghi e mari pieni di metano ed etano liquidi. Encelado, un’altra luna, lancia pennacchi di ghiaccio nello spazio.",
    "Oh, non credo che potrei vivere lassù!"
  ],
  'comets': [
    "Visitatrici da lontano",
    "Non tutti i viaggiatori seguono un’orbita quasi circolare. Le comete arrivano dalle regioni fredde e lontane del Sistema solare. Quando il Sole le riscalda, liberano gas e polvere, formando una chioma luminosa e lunghe code.",
    "Seguiamone una! Voglio vedere la sua coda luminosa!"
  ],
  'comet-reaction': [
    "Una cometa alla luce del Sole",
    "Eccola, Novi. Quando il Sole riscalda la cometa, gas e polvere si disperdono formando la sua chioma luminosa e le sue code.",
    "Oh, sembra una piccola stella con i capelli luminosi!"
  ],
  'rosetta': [
    "Una visitatrice accanto a una cometa",
    "Gli esseri umani hanno inviato sonde per incontrare queste viaggiatrici. La missione europea Rosetta ha accompagnato la cometa 67P e il suo piccolo lander Philae è arrivato sulla superficie.",
    "Una sonda che visita una cometa? Andiamo a cercarla!"
  ],
  'rosetta-reaction': [
    "Una sonda accanto a una cometa",
    "Rosetta ha viaggiato insieme alla cometa 67P e l’ha osservata cambiare mentre si avvicinava al Sole. Il lander Philae è persino atterrato sulla cometa.",
    "Abbiamo davvero mandato un piccolo esploratore su una cometa!"
  ],
  'voyagers': [
    "Messaggi verso lo spazio interstellare",
    "Queste sono Voyager 1 e Voyager 2. Lanciate nel 1977, sono passate vicino ai pianeti giganti e hanno proseguito verso l’esterno. Entrambe hanno attraversato l’eliopausa e ora esplorano lo spazio interstellare.",
    "Seguiamo Voyager nel suo viaggio incredibile!"
  ],
  'voyager-reaction': [
    "Ancora in viaggio",
    "Voyager 1 e Voyager 2 si sono spinte più lontano dal Sole di qualsiasi altra sonda. I loro segnali raggiungono ancora le grandi antenne sulla Terra.",
    "Stanno ancora viaggiando là fuori? È incredibile!"
  ],
  'new-horizons': [
    "Oltre i pianeti conosciuti",
    "New Horizons ha portato la nostra curiosità fino a Plutone e oltre. Ci ha svelato un mondo ghiacciato sorprendentemente vario, poi ha proseguito verso la fascia di Kuiper, dove orbitano molti piccoli corpi gelati.",
    "Quante cose ci aspettano oltre Nettuno!"
  ],
  'new-horizons-reaction': [
    "Un nuovo mondo svelato",
    "Questa è New Horizons, la sonda che ci ha permesso di osservare Plutone da vicino. Ci ha mostrato che anche un piccolo mondo lontano può essere pieno di sorprese.",
    "Quante cose ci aspettano oltre Nettuno!"
  ],
  'milky-way-home': [
    "Il nostro posto nella Via Lattea",
    "Lasciamo i pianeti alle spalle e ammiriamo la nostra casa molto più grande. Il Sole è solo una delle centinaia di miliardi di stelle della Via Lattea, un’enorme galassia modellata dalla gravità.",
    "Il nostro Sole è solo una stella fra tantissime?"
  ],
  'galactic-centre': [
    "Il cuore della galassia",
    "Lontano, tra le stelle, si trova il Centro galattico. Nascosto dietro nubi di gas e polvere c’è Sagittarius A*, un buco nero supermassiccio attorno al quale le stelle corrono a grande velocità.",
    "Un buco nero nel cuore della nostra casa!"
  ],
  'beyond-the-milky-way': [
    "Un universo di galassie",
    "La nostra Via Lattea non è sola. Oltre le sue stelle si trovano altre galassie: immense isole di stelle, gas e polvere, ognuna con la propria storia. Nell’universo osservabile sono così numerose che gli astronomi le studiano con grandi campagne di osservazione invece di contarle una per una.",
    "Quindi la nostra galassia è solo una fra tante?"
  ],
  'story-continues': [
    "Il viaggio non finisce mai",
    "Abbiamo viaggiato dal nostro piccolo mondo fino alla soglia di una storia molto più grande. Ci sarà sempre un’altra stella, un altro mondo, un’altra domanda da esplorare oltre la pagina. E ora, Novi, l’universo è tutto tuo da scoprire.",
    "Voglio scoprire tutto!"
  ]
},
    thoughts: {
  'earth-stars': "Le stelle di una costellazione possono essere separate da centinaia di anni luce. Sembrano vicine solo perché dalla Terra le vediamo quasi nella stessa direzione.",
  'moon-surface': "La Luna si allontana lentamente dalla Terra di circa 3,8 centimetri all’anno.",
  'mars-surface': "L’Olympus Mons si innalza per circa 22 chilometri sopra le pianure circostanti: quasi tre volte l’altezza dell’Everest.",
  'mars-moons': "Fobos potrebbe un giorno disgregarsi o entrare in collisione con Marte, mentre Deimos si allontana lentamente.",
  'jupiter-moons': "Europa potrebbe nascondere sotto la sua crosta ghiacciata più acqua liquida di quanta ne contengano tutti gli oceani della Terra.",
  'saturn-arrival': "Gli anelli di Saturno si estendono per centinaia di migliaia di chilometri, ma i loro strati visibili sono incredibilmente sottili.",
  'saturn-moons': "Titano è l’unico mondo conosciuto, oltre alla Terra, ad avere laghi e mari stabili in superficie. I suoi liquidi, però, sono idrocarburi.",
  'comets': "Le code delle comete vengono spinte lontano dal Sole dalla luce solare e dal vento solare: non restano semplicemente dietro la cometa.",
  'rosetta': "Rosetta ha studiato da vicino la cometa 67P per più di due anni.",
  'voyagers': "Voyager 1 porta con sé il Disco d’Oro: suoni e immagini scelti per rappresentare la vita e la cultura sulla Terra.",
  'new-horizons': "Il sorvolo di Plutone di New Horizons ha trasformato un lontano punto luminoso in un mondo con montagne, pianure e una geologia complessa.",
  'milky-way-home': "Il Sole impiega circa 225-250 milioni di anni per completare un’orbita intorno al centro della Via Lattea.",
  'galactic-centre': "Sagittarius A* ha una massa circa quattro milioni di volte quella del nostro Sole.",
  'beyond-the-milky-way': "La galassia di Andromeda è la nostra grande vicina a spirale, a circa 2,5 milioni di anni luce. La sua luce ha iniziato il viaggio verso di noi molto prima della comparsa degli esseri umani.",
  'story-continues': "Ogni volta che guardiamo più lontano nello spazio, guardiamo anche più indietro nel tempo."
},
    tutorials: {
  'constellations': [
    "Guarda, Novi! Vedi il piccolo ingranaggio nella barra in basso? Sono le Impostazioni. Qui trovi gli interruttori che cambiano ciò che appare nel nostro cielo. Usiamoli per mostrare insieme le costellazioni.",
    "Che bello! Voglio provare quegli strumenti illuminati!"
  ],
  'choose-moon': [
    "Prima di partire, lascia che ti mostri come esplorare. Apri Esplora dalla barra in basso. Qui puoi scegliere il mondo che vuoi visitare. Selezioniamo insieme la Luna!",
    "Ho trovato il selettore dei mondi! Andiamo sulla Luna!"
  ],
  'surface-compass': [
    "Guarda quella piccola bussola sullo schermo. Ci aiuta a orientarci mentre esploriamo la superficie di un mondo. L’estremità rossa indica il nord.",
    "Oh, adesso so dov’è il nord!"
  ],
  'search-object': [
    "In Esplora c’è anche una sezione di ricerca. È utile quando conosciamo il nome di una cometa o di una sonda. Cerchiamo insieme una cometa famosa.",
    "Posso scrivere qui il suo nome. Troviamo Halley!"
  ],
  'galaxy-legend': [
    "In Esplora, la legenda della mappa ci aiuta a leggere questa vista. Le stelle dai colori caldi sono stelle reali misurate dal telescopio spaziale Gaia. Quelle blu sono generate per rappresentare le tante stelle lontane che non possiamo ancora mappare una per una. Entrambe ci aiutano a immaginare la nostra galassia.",
    "Quindi alcune stelle sono state misurate e altre completano il quadro!"
  ],
  'galaxy-shortcut': [
    "Quando vogliamo tornare a questa vista panoramica, possiamo aprire Esplora e scegliere Galassia nella sezione Viste e livelli.",
    "Ho trovato il collegamento rapido alla Galassia. Che vista meravigliosa!"
  ],
  'where-are-we': [
    "C’è anche un posto speciale dove imparare dove ci troviamo. Apri Impara dalla barra in basso: troverai Dove siamo?, con un piccolo ritratto e informazioni su temperatura, atmosfera, pressione e gravità. Durante il viaggio, i dati cambiano per adattarsi all’ambiente che ci circonda.",
    "Una piccola guida spaziale! Ora posso imparare qualcosa su ogni luogo che visitiamo!"
  ],
  'drift-mode': [
    "C’è un altro modo meraviglioso per esplorare: Deriva. Aprila dalla barra in basso e Stardrift ci accompagnerà lentamente attraverso la Galassia o il Sistema solare. Puoi goderti il viaggio in silenzio, attivare un delicato suono d’ambiente e tenere accesa la guida alla respirazione oppure spegnerla.",
    "Un viaggio tranquillo nello spazio, con o senza musica? Mi piace tantissimo!"
  ]
},
    actions: {
  'show-constellations': [
    "Mostra le costellazioni",
    "Possiamo chiedere al cielo di disegnare le figure che le persone hanno immaginato tra le stelle."
  ],
  'choose-moon': [
    "Viaggia verso la Luna",
    "Lasciamo la Terra e andiamo a trovare la nostra tranquilla vicina."
  ],
  'travel-to-moon': [
    "Viaggia verso la Luna",
    "Lasciamo la Terra e andiamo a trovare la nostra tranquilla vicina."
  ],
  'focus:Mars': [
    "Incontra Fobos",
    "Cerchiamo una delle piccole lune di Marte nel Sistema solare."
  ],
  'focus:Jupiter': [
    "Visita Giove",
    "La visuale si sposterà verso il pianeta gigante."
  ],
  'focus:Europa': [
    "Trova Europa",
    "Visitiamo una delle lune più affascinanti di Giove."
  ],
  'focus:Saturn': [
    "Visita Saturno",
    "Ammiriamo il pianeta degli anelli."
  ],
  'focus:Titan': [
    "Scopri Titano",
    "Cerchiamo la luna più grande di Saturno."
  ],
  'focus:1P/Halley': [
    "Trova la cometa Halley",
    "Seguiamo una delle comete periodiche più famose."
  ],
  'focus:67P/Churyumov–Gerasimenko': [
    "Trova la cometa 67P",
    "Visitiamo la cometa studiata dalla missione Rosetta."
  ],
  'focus:Voyager 1': [
    "Segui Voyager 1",
    "Troviamo la sonda lontana nel suo viaggio verso l’esterno."
  ],
  'focus:New Horizons': [
    "Segui New Horizons",
    "Troviamo la sonda che ha visitato Plutone."
  ],
  'focus:Sun': [
    "Trova il nostro Sole",
    "Individuiamo la nostra piccola stella in questa enorme spirale."
  ],
  'focus:Sagittarius A*': [
    "Guarda verso il Centro galattico",
    "Avviciniamoci al cuore della Via Lattea."
  ]
},
    reactions: ['Che interessante!', 'Incredibile! Non lo sapevo!', 'Che scoperta meravigliosa!', 'Adoro imparare questi piccoli segreti!', 'Ora sono ancora più curioso!'],
    cover: ['UN PICCOLO LIBRO DI MERAVIGLIE', 'Una storia sull’universo', 'Vieni con me.', 'Scopriamo insieme!', 'Oppure esplora liberamente.', 'Sarò proprio qui!', 'Un viaggio con Luma e Novi', 'Due piccole luci. Un universo senza fine.', 'Scegli il percorso che ti chiama.'],
    ui: { continue: 'Continua la storia', tap: 'TOCCA PER CONTINUARE', wonder: 'Continuiamo il nostro viaggio?', continuePart: 'Continua con la parte successiva della storia', continueHighlight: 'Continua dopo aver provato il controllo evidenziato', learn: 'Se ti piacciono questi piccoli segreti, tocca Impara per scoprirne molti altri. Se avrai un po’ di pazienza, ogni tanto ne apparirà automaticamente uno nuovo. Puoi anche scoprirli usando le piccole frecce per vedere il pensiero successivo o quello precedente.' },
  },
}

// Final tutorial moment: point out that Luma can be brought back from Settings.
storyTranslations.fr.tutorials['hide-tutorial-button'] = [
  'Tu connais maintenant les choses les plus importantes à explorer, Novi. Je vais te laisser découvrir le reste à ton rythme. Et si tu as de nouveau besoin de moi, tu pourras toujours me retrouver dans les paramètres.',
  'Merci, Luma ! Je sais que tu ne seras jamais bien loin si j’ai besoin de toi.',
]
storyTranslations.de.tutorials['hide-tutorial-button'] = [
  'Jetzt kennst du die wichtigsten Dinge, die es dort draußen zu entdecken gibt, Novi. Ich lasse dich den Rest ganz in deinem eigenen Tempo erkunden. Und wenn du mich wieder brauchst, kannst du mich jederzeit über die Einstellungen zurückholen.',
  'Danke, Luma! Ich weiß, dass du ganz in der Nähe bist, wenn ich dich brauche.',
]
storyTranslations.nl.tutorials['hide-tutorial-button'] = [
  'Nu weet je de belangrijkste dingen die je daarbuiten kunt ontdekken, Novi. Ik laat je de rest op je eigen tempo verkennen. En als je me ooit weer nodig hebt, kun je me altijd terughalen via Instellingen.',
  'Dank je, Luma! Ik weet dat je in de buurt bent als ik je nodig heb.',
]
storyTranslations.pt.tutorials['hide-tutorial-button'] = [
  'Agora já conheces as coisas mais importantes para explorar por aí, Novi. Vou deixar-te descobrir o resto ao teu próprio ritmo. E, se voltares a precisar de mim, podes sempre chamar-me novamente nas Definições.',
  'Obrigada, Luma! Sei que estarás por perto sempre que precisar de ti.',
]
storyTranslations.es.tutorials['hide-tutorial-button'] = [
  'Ahora ya conoces las cosas más importantes que puedes explorar ahí fuera, Novi. Te dejaré descubrir el resto a tu propio ritmo. Y, si alguna vez vuelves a necesitarme, siempre podrás recuperarme desde Ajustes.',
  '¡Gracias, Luma! Sé que estarás cerca cuando te necesite.',
]
storyTranslations.it.tutorials['hide-tutorial-button'] = [
  'Ora conosci le cose più importanti da esplorare là fuori, Novi. Ti lascio scoprire il resto con i tuoi tempi. E se avrai ancora bisogno di me, potrai sempre richiamarmi dalle Impostazioni.',
  'Grazie, Luma! So che sarai qui vicino ogni volta che avrò bisogno di te.',
]


/**
 * Create a reusable dialogue navigator. Novi's speech bubble is the only
 * page-advance control; on discovery pages it performs the scene action too.
 * @param {{
 *   root: HTMLElement,
 *   pages: StoryPage[],
 *   onPageChange: (page: StoryPage, index: number) => void | Promise<void>,
 *   onAction?: (actionId: string, page: StoryPage) => void | Promise<void>,
 *   onTutorial?: (tutorialId: string, page: StoryPage) => void,
 *   onComplete?: () => void,
 *   onClose: () => void
 * }} options
 */
export function createStorybook({ root, pages, onPageChange, onAction, onTutorial, onComplete, onClose }) {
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
        { element: luma, text: storyLanguage === 'fr' ? `Savais-tu : ${page.thought || ''}` : storyLanguage === 'de' ? `Wusstest du: ${page.thought || ''}` : storyLanguage === 'nl' ? `Wist je: ${page.thought || ''}` : storyLanguage === 'pt' ? `Sabias: ${page.thought || ''}` : storyLanguage === 'es' ? `¿Sabías que…? ${page.thought || ''}` : storyLanguage === 'it' ? `Lo sapevi? ${page.thought || ''}` : `Did you know: ${page.thought || ''}` },
        { element: child, text: wonderReactions[currentIndex % wonderReactions.length] },
        {
          element: learnIntro,
          text: storyTranslations[storyLanguage]?.ui.learn || 'If you like those little secrets, tap Learn to find plenty more! If you are patient, a new secret will appear automatically from time to time. You can also discover them yourself by clicking the little arrows to see the next or previous thought.',
        },
      ], () => onTutorial?.('learn-intro', page))
      learnIntro.hidden = true
    } else {
      typeDialogue([
        { element: luma, text: page.id === 'comets'
          ? (storyLanguage === 'fr' ? 'Bravo, tu as trouvé Halley ! Savais-tu que...' : storyLanguage === 'de' ? 'Toll, du hast Halley gefunden! Wusstest du, dass...' : storyLanguage === 'nl' ? 'Goed gedaan, je hebt Halley gevonden! Wist je dat...' : storyLanguage === 'pt' ? 'Muito bem, encontraste Halley! Sabias que...' : storyLanguage === 'es' ? '¡Muy bien, has encontrado a Halley! ¿Sabías que…?' : storyLanguage === 'it' ? 'Ben fatto, hai trovato Halley! Lo sapevi che…?' : 'Great, you found Halley! And did you know that...')
          : (storyLanguage === 'fr' ? 'Au fait, Novi, savais-tu :' : storyLanguage === 'de' ? 'Übrigens, Novi, wusstest du:' : storyLanguage === 'nl' ? 'Trouwens, Novi, wist je:' : storyLanguage === 'pt' ? 'A propósito, Novi, sabias:' : storyLanguage === 'es' ? 'A propósito, Novi, ¿sabías que…?' : storyLanguage === 'it' ? 'A proposito, Novi, lo sapevi?' : 'Oh, and by the way, Novi, did you know:') },
        ...(page.thought ? [{ element: thought, text: page.thought }] : []),
        { element: child, text: wonderReactions[currentIndex % wonderReactions.length] },
      ])
    }
    next.setAttribute('aria-label', storyTranslations[storyLanguage]?.ui.continuePart || 'Continue to the next part of the story')
  }
  /** @param {'en'|'fr'|'de'|'nl'|'pt'|'es'|'it'} [language='en'] */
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
      onComplete?.()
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
