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
    luma: 'Now we meet Jupiter, the largest planet in our Solar System. It is a world of clouds, immense storms, and powerful gravity. Let us take a closer look.',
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
    const page = pages[currentIndex]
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
    next.setAttribute('aria-label', page.action ? page.action.label : 'Continue the story')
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
    const wonderReactions = [
      'Ahah, that is interesting!',
      'Amazing! I never knew that!',
      'What a wonderful discovery!',
      'I love learning those little secrets!',
      'That makes me even more curious!',
    ]
    const isMoonLearningMoment = page.id === 'moon-surface'
    if (isMoonLearningMoment) {
      typeDialogue([
        { element: luma, text: `Did you know that ${page.thought || ''}` },
        { element: child, text: wonderReactions[currentIndex % wonderReactions.length] },
        {
          element: learnIntro,
          text: 'If you like those little secrets, tap Learn to find plenty more! If you are patient, a new secret will appear automatically from time to time. You can also discover them yourself by clicking the little arrows to see the next or previous thought.',
        },
      ], () => onTutorial?.('learn-intro', page))
      learnIntro.hidden = true
    } else {
      typeDialogue([
        { element: luma, text: 'Oh, and by the way, Novi, did you know that...' },
        ...(page.thought ? [{ element: thought, text: page.thought }] : []),
        { element: child, text: wonderReactions[currentIndex % wonderReactions.length] },
      ])
    }
    next.setAttribute('aria-label', 'Continue to the next part of the story')
  }
  function begin(language = 'en') {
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
    const page = pages[currentIndex]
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
      next.setAttribute('aria-label', 'Continue after trying the highlighted control')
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

    if (currentIndex >= pages.length - 1) {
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
    const page = pages[currentIndex]
    if (!page || page.action?.id !== actionId) return
    actionExecuted = true
    if (isTyping) finishTyping()
    void advance()
  }

  root.querySelector('[data-story-choice="begin"]')?.addEventListener('click', begin)
  root.querySelector('[data-story-choice="skip"]')?.addEventListener('click', closeStory)
  next.addEventListener('click', advance)

  return { open, begin, close: closeStory, completeExternalAction }
}
