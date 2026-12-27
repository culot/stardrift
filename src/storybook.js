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
 *   scene: 'earth' | 'moon',
 *   thought?: string,
 *   action?: { id: string, label: string, hint: string }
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
    luma: 'Look, little one. We are standing on Earth — the place where you were born. It is night here now. Above us stretches a sky full of stars, each one a distant sun.',
    child: 'So all those tiny lights are suns? The sky is full of them!',
  },
  {
    id: 'earth-stars',
    chapter: 1,
    chapterTitle: 'Home among the stars',
    title: 'The stories in the stars',
    scene: 'earth',
    luma: 'Look up. Those little lights are stars, just like our own Sun. People have spent thousands of years finding pictures among them. They call those patterns constellations. Would you like me to show you?',
    child: 'Yes, please!',
    thought: 'Some of the starlight reaching your eyes tonight began its journey long before the first cities were built.',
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
    scene: 'moon',
    luma: 'There is another world close to home. See that bright neighbour? It is the Moon. Shall we travel there and look back at the place we came from?',
    child: 'Yes, please! I want to see what it is like to stand on the Moon.',
  },
  {
    id: 'moon-surface',
    chapter: 2,
    chapterTitle: 'Our quiet neighbour',
    title: 'A world without a sky',
    scene: 'moon',
    luma: 'Here we are. The Moon has no thick blanket of air like Earth, so its sky stays black even when the Sun shines. Its surface keeps the marks of ancient impacts.',
    child: 'And Earth is still there! It looks like a little blue marble hanging in the darkness.',
    thought: 'The Moon is slowly drifting away from Earth by about 3.8 centimetres every year.',
  },
  {
    id: 'moon-farewell',
    chapter: 2,
    chapterTitle: 'Our quiet neighbour',
    title: 'The journey is only beginning',
    scene: 'moon',
    luma: 'From this quiet world, our home looks both distant and precious. There are many more places waiting for us — red deserts, giant planets, wandering comets, and whole galaxies.',
    child: 'Then let us keep going. I have so many things to discover!',
  },
]

/**
 * Create a reusable dialogue navigator. Novi's speech bubble is the only
 * page-advance control; on discovery pages it performs the scene action too.
 * @param {{
 *   root: HTMLElement,
 *   pages: StoryPage[],
 *   onPageChange: (page: StoryPage, index: number) => void,
 *   onAction?: (actionId: string, page: StoryPage) => void,
 *   onClose: () => void
 * }} options
 */
export function createStorybook({ root, pages, onPageChange, onAction, onClose }) {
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
        <button class="storybook-page-close" type="button" aria-label="Leave the story">×</button>
        <aside class="storybook-character-panel luma-panel">
          <div class="storybook-page-firefly luma-page-firefly" aria-hidden="true">
            <img class="storybook-character-art page-luma-art" src="${lumaImageUrl}" alt="" />
          </div>
          <div class="storybook-speech luma-speech">
            <div class="storybook-speech-name">Luma</div>
            <p class="storybook-luma"></p>
            <p class="storybook-thought" hidden></p>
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
  const wonderQuestion = /** @type {HTMLElement} */ (root.querySelector('.storybook-wonder-question'))
  const next = /** @type {HTMLButtonElement} */ (root.querySelector('.novi-speech'))
  const close = /** @type {HTMLButtonElement} */ (root.querySelector('.storybook-page-close'))
  let currentIndex = 0
  /** A page's teaching moment is a distinct dialogue beat after its discovery. */
  let showingWonder = false

  function renderPage() {
    const page = pages[currentIndex]
    if (!page) return
    showingWonder = false
    luma.textContent = page.luma
    child.textContent = page.child
    thought.textContent = page.thought || ''
    thought.hidden = true
    wonderQuestion.hidden = true
    next.setAttribute('aria-label', page.action ? page.action.label : 'Continue the story')
    onPageChange(page, currentIndex)
  }

  function showWonder(page) {
    showingWonder = true
    luma.textContent = 'Oh, and by the way, Novi, did you know that...'
    thought.textContent = page.thought || ''
    thought.hidden = !page.thought
    wonderQuestion.hidden = false
    child.textContent = 'Yes!'
    next.setAttribute('aria-label', 'Yes! Continue to the next part of the story')
  }

  function begin() {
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
    root.hidden = true
    document.body.classList.remove('storybook-is-open')
    onClose()
  }

  function advance() {
    const page = pages[currentIndex]
    if (!page) return

    if (!showingWonder && page.action) {
      onAction?.(page.action.id, page)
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

  root.querySelector('[data-story-choice="begin"]')?.addEventListener('click', begin)
  root.querySelector('[data-story-choice="skip"]')?.addEventListener('click', closeStory)
  next.addEventListener('click', advance)
  close.addEventListener('click', closeStory)

  return { open, begin, close: closeStory }
}
