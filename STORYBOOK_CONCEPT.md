# Stardrift Storybook — Concept and Design Notes

> **Working title:** *Stardrift*  
> **Cover subtitle:** *A story about the universe*  
> **Status:** Concept agreed; visual design and implementation to follow.

This document preserves the storybook idea for Stardrift as a separate product-design brief. It is intentionally broader than an implementation checklist: it records the experience we want to create, the narrative structure, and the architectural principles that should guide the work.

## 1. The central idea

Stardrift should welcome people into the universe through the feeling of opening a beautifully illustrated storybook.

Rather than presenting a conventional tutorial made of tooltips and instructions, the first launch can open on an old-fashioned, Jules Verne-inspired book cover. The cover bears the title **Stardrift** and the subtitle **A story about the universe**.

Two fireflies appear with the book: an adult firefly and a young firefly. They become the storytellers and companions throughout the journey. The adult gently guides the child, while the child expresses the curiosity and wonder of someone discovering the universe for the first time.

The experience should feel warm, magical, curious, calm, and full of wonder—not like a game tutorial or a technical product tour.

## 2. The two fireflies

Fireflies are the chosen characters. Their natural light makes them an especially fitting pair of guides for a journey through the night sky.

- **Luma** — the adult firefly. Wise, patient, reassuring, and poetic. Luma tells the story, explains what they encounter, and gently invites exploration.
- **The young firefly** — curious, enthusiastic, and full of questions. The young companion reacts to discoveries, asks what a child might ask, and gives the reader a reason to keep turning the pages.

The young firefly's name is deliberately **still to be chosen**. It should pair naturally with Luma and evoke light, glow, or a small point of brightness, without sounding too similar. **Novi** is one promising candidate (evoking a nova); Auri and Flicker are other possibilities. Do not treat any of these as final until the name is agreed.

The characters should have distinct, recognizable silhouettes and expressions. Their design should be charming and expressive without becoming overly cartoonish. Their little lights can contribute to the visual language of the book.

## 3. The opening and reader choice

On the first launch, show the illustrated book cover. Opening it introduces the two fireflies and offers a simple choice:

- **Adult / experienced visitor:** skip the guided story and enter the existing Stardrift interface directly.
- **Child / curious explorer:** begin the storybook adventure.

The wording should be welcoming rather than implying that one choice is better than the other. The guided story should remain available later, so choosing to skip it does not mean losing it.

The opening should establish that the reader is about to accompany Luma and the young firefly on a journey—not that they are about to sit through a software tutorial.

## 4. Story structure and chapter journey

The story is told one page at a time. Turning a page advances both the narrative and the actual Stardrift experience. Each chapter should feel like a natural continuation of the previous one.

### Chapter 1 — Home: Earth and the night sky

Begin on Earth, the place where the reader was born.

Luma points out the night sky and explains that the bright points are stars. The young firefly notices patterns between them. The story introduces constellations and shows how the relevant Stardrift control can reveal the names humans have given those patterns.

A page might say:

> “Look, little one. That is Earth—the place where you were born. It is night here now. See all those tiny lights? They are stars. And when people imagined lines between some of them, they found pictures in the sky. We call those patterns constellations.”

The story can invite the reader to activate the constellation control. The view should respond in the real application, not in a fake illustration of the interface.

A shower thought can appear during this chapter. For example, the camera gently focuses on a constellation while a short, memorable fact or thought is displayed. The young firefly reacts with wonder.

### Chapter 2 — Our neighbour: the Moon

The young firefly asks about the bright world nearby. Luma suggests travelling to the Moon.

Turn the page and let the camera travel to the lunar surface. Explore its craters, rugged landscape, airless sky, and the sight of Earth above the horizon. The narration should explain what makes the Moon special in simple, evocative language.

### Chapter 3 — The red world: Mars

Continue to Mars. Discover its rusty landscapes, mountains, craters, thin atmosphere, and its small moons. The page should reveal the relevant destination and controls as the story needs them.

### Chapter 4 — The giant worlds: Jupiter and Saturn

Visit the giant planets and their remarkable systems. Explore Jupiter's immense scale and moons, then Saturn's rings and satellites. Let the young firefly's questions lead naturally from one discovery to the next.

### Chapter 5 — Wanderers and travellers: comets and spacecraft

Introduce comets as visitors from the distant reaches of the Solar System, and spacecraft as the machines humans have sent to explore it. Include the famous probes and the extraordinary idea that Voyager continues travelling outward.

### Chapter 6 — Our island of stars: the Milky Way

Pull back from the Solar System and reveal the Milky Way. Explain the Sun's place within the galaxy, its spiral structure, the galactic centre, and the immense scale of the stellar city we call home.

### Chapter 7 — Beyond the Milky Way

Continue outward to other galaxies and the wider universe. The final chapter should provide a sense of scale and perspective while preserving the story's intimate, contemplative tone.

These seven chapters are the agreed initial journey. They form a coherent first edition, while leaving room to add destinations, discoveries, and entirely new chapters later.

## 5. How a story page works

A page is not just a block of text placed over the application. It is a small narrative scene that coordinates the story and the live Stardrift world.

A page can define:

- **Narrative content:** chapter/page title, Luma's dialogue, the young firefly's dialogue or reaction, and optional narration.
- **Stardrift scene:** the destination or view to activate.
- **Camera direction:** where to travel, what to focus on, and how the camera should move.
- **Contextual interface guidance:** which real control or panel to highlight, explain, or invite the reader to use.
- **Discovery:** an optional shower thought, scientific fact, object description, or short reflection.
- **Interaction:** an optional action for the reader, such as enabling constellations or selecting a destination.
- **Progression:** what happens when the reader turns the page, completes an interaction, skips, or revisits a page.

The story should reveal interface elements only when they are relevant. Avoid overwhelming the reader with controls that have not yet been introduced.

Dialogue bubbles should feel like part of an illustrated book or comic. The two characters can appear beside the relevant part of the scene, with their expressions and poses supporting the dialogue. The actual Stardrift view remains the centre of the experience.

## 6. A reusable, data-driven story framework

Build a generic story/page framework rather than implementing each chapter as a separate, hard-coded tutorial.

The framework should separate **story content** from **application behaviour**. A page definition describes what should be shown and what Stardrift should do; reusable runtime code interprets that definition.

Conceptually, a page definition may contain:

- stable page ID and chapter ID;
- title and narrative/dialogue content;
- character speaking and optional character pose/expression;
- scene or destination identifier;
- camera transition and focus target;
- optional highlighted interface element and explanatory prompt;
- optional shower thought or discovery;
- optional reader interaction and completion condition;
- next/previous navigation and optional branching.

The exact schema should be designed against the existing Stardrift architecture before implementation. These fields are a conceptual guide, not a requirement to adopt a particular data format.

Important principles:

1. **Keep content separate from mechanics.** Changing a line of dialogue should not require changing camera code.
2. **Reuse existing Stardrift features.** Pages should activate the real destinations, overlays, controls, object information, and camera behaviour.
3. **Make chapters extensible.** Adding a new page or chapter should primarily mean adding content and connecting it to existing capabilities.
4. **Support localisation.** Keep reader-facing text in translatable content resources so French, German, and other languages can be added without rewriting the story engine.
5. **Allow optional interactions.** Some pages can invite exploration; others can simply tell a story and move the camera.
6. **Make navigation resilient.** Readers should be able to go back, skip ahead, pause, replay the story, or leave it and return to normal exploration.
7. **Avoid coupling story progress to one rigid sequence.** The framework should be able to support future branches or optional pages without needing a redesign.

## 7. Visual and interaction direction

The visual identity should bring together the atmosphere of a classic illustrated adventure book and Stardrift's immersive 3D universe.

- A richly illustrated, old-fashioned book cover inspired by the spirit of Jules Verne.
- Elegant, readable typography and subtle printed-page details.
- A page layout that feels like a book, with clear page boundaries and a satisfying page-turn transition.
- Dialogue bubbles integrated into the illustration rather than generic software tooltips.
- Luma and the young firefly recurring as visual guides.
- Gentle transitions and restrained animation that preserve Stardrift's calm, relaxing character.
- Responsive layouts for desktop and mobile.
- Clear, accessible text and controls; the story must not rely on colour or animation alone to communicate.

The book should frame the experience without obscuring the universe. The reader should always feel that the story is happening inside Stardrift.

## 8. Navigation and reader control

The reader should remain in control. The experience should provide:

- previous and next page;
- a clear way to skip the story and enter Stardrift;
- pause/resume;
- replay or restart;
- a way to leave the story and return to free exploration;
- optional narration in a later iteration.

Interactions should be invitations, not obstacles. Where a page asks the reader to try a control, provide a clear way to continue if they prefer not to.

## 9. A future printed book / PDF edition

The story could eventually become a real illustrated children's book, exported as a print-ready PDF.

This should be treated as a distinct publishing layout using the same underlying story content—not as a collection of screenshots from the application.

A future edition could include:

- illustrated cover and chapter openers;
- Luma and the young firefly's dialogue;
- selected Stardrift scenes re-composed for print;
- shower thoughts and memorable scientific facts;
- short, child-friendly explanations;
- a small glossary of astronomical terms.

The digital story and printed book can share narrative content while using layouts suited to their different media. PDF export is a later milestone, after the story and its visual identity are established.

## 10. Suggested implementation stages

Work incrementally, establishing the visual language before building the full journey.

1. **Visual identity:** design Luma and the young firefly, settle the young character's name, define the book cover, typography, page treatment, and dialogue bubbles.
2. **Opening experience:** create the first-launch cover, introduce the characters, offer the adult/child choice, and provide the transition into Stardrift.
3. **Framework and first pages:** implement the reusable page/story model and the first Earth pages, including one contextual interaction and one shower thought.
4. **First complete chapter transition:** add the Moon journey and verify that page turns coordinate narrative, camera travel, and real application controls.
5. **Extend the journey:** add Mars, the giant planets, comets and spacecraft, the Milky Way, and beyond.
6. **Polish and accessibility:** refine mobile layouts, navigation, reading comfort, reduced-motion behaviour, and optional narration.
7. **Printed edition:** design and implement a dedicated PDF book layout once the story content and illustrations are mature.

## 11. Guiding principle

**The goal is not to teach someone how to use Stardrift. The goal is to make them fall in love with exploring the universe.**

The interface is the instrument; the story is the invitation. Luma and the young firefly should make the immense universe feel welcoming, understandable, and full of small moments of wonder.
