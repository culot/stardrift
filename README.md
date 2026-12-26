# Stardrift

Explore the Milky Way and beyond.

## Roadmap

<details>
<summary>Project roadmap</summary>

- [X] Migrate the initial javascript prototype to Electron + Vite + Three.js. (18 dec 2026)
- [X] ~~Add cepheids to improve the galaxy's spiral structure.~~ (cepheids did not improve the spiral structure)
- [X] Offline Gaia catalogue: bundle astronomical datasets locally rather than relying on GitHub-hosted files. (20 dec 2026)
- [ ] Large datasets: explore more efficient loading, caching and potentially Web Workers.
- [ ] Desktop interface: native menus, keyboard shortcuts, file import/export and configurable windows.
- [ ] Multiple views: separate galaxy, solar system and astronomical object inspection modules.
- [X] Add Pluto, Charon, Voyager 1, Voyager 2, New Horizons, a Kuiper Belt population layer and historical heliopause-crossing markers. (22 Dec 2026)
- [X] Enlarge the Sun, add a textured and slowly rotating photosphere with a soft corona, and improve inner-planet spacing while documenting the visual scale adjustment. (22 Dec 2026)
- [ ] Future extensions:
  - [X] Make the navigation sidebar foldable on desktop and browser layouts as well as mobile. (22 Dec 2026)
  - [X] Add a compact "Shower thoughts" hint panel in the navigation bar, cycling through short, surprising facts and perspective-shifting thoughts about the Solar System and Milky Way roughly once per minute. (22 Dec 2026)
  - [X] Add procedural surface textures to the planets, including Earth's oceans and continents, Jupiter's cloud bands and Great Red Spot, and surface details on the rocky planets. (22 Dec 2026)
  - [X] Add Earth's Moon as a textured, labelled and selectable satellite, with an illustrative orbital guide and documented visual exaggeration. (22 Dec 2026)
  - [X] Improve navigation between the Milky Way and Solar System with smooth, coordinated camera transitions: travel toward the Sun when entering the Solar System, and pull away like a spacecraft escaping the Solar System when returning to the Galaxy view. (22 Dec 2026)
  - [X] Simplify the View & Layers panel. (22 Dec 2026)
    - [X] Replace the separate top and edge galaxy-view controls with one **Galaxy** view, using a default intermediate camera angle (30°).
    - [X] Remove the Gaia-star and procedural-arm visibility toggles to make room for more useful controls.
    - [X] Present Galaxy and Solar System as a clear visual hierarchy, with Galaxy above Solar System and subtle downward arrows between them.
    - [X] Make the object-focus selector available in both views, rename it **Object to focus**, and include the Sun, Sagittarius A*, and other useful landmarks.
  - [X] Improve the galaxy rendering. (22 Dec 2026)
    - [X] Broaden and soften the procedural spiral arms so they blend naturally with the Gaia star distribution rather than appearing as thin lines.
    - [X] Add a sparse inter-arm stellar population, preserving the contrast between denser spiral arms and the less-populated regions between them.
    - [X] Adjust the Gaia-star legend colour to make it visibly distinct from the procedural stars and closer to the reddish appearance of the Gaia population in the galaxy view.
  - [X] Refine the galactic spiral arms with more natural density variations, softer transitions and subtle interstellar dust structures. (24 Dec 2026)
  - [ ] Refine the Solar System's visual presentation:
    - [X] Give Pluto and Charon distinctive surface textures, including Pluto's bright Sputnik Planitia region and Charon's reddish Mordor Macula, guided by New Horizons observations.
    - [X] Add an inclined elliptical guide for Pluto's solar orbit and a local barycentric guide for the Pluto-Charon binary, documenting their illustrative scale and fixed snapshot positions.
    - [ ] Enrich the Solar System background with a distant star field and subtle depth cues, without competing with nearby objects.
    - [ ] Review the visual balance of the Sun, planets, moons, comets, spacecraft and background at both system-wide and close-up camera distances.
  - [X] Expand the Solar System with major natural satellites of Mars and the outer planets, including distinctive surface textures, labels, selectable targets and illustrative orbital guides. (25 Dec 2026)
    - Included: Phobos and Deimos; Io, Europa, Ganymede and Callisto; Mimas, Enceladus, Tethys, Dione, Rhea, Titan and Iapetus; Miranda, Ariel, Umbriel, Titania and Oberon; Triton and Nereid.
  - [ ] Enrich planet and moon information panels with more substantial scientific context and distinctive facts, such as Io's volcanism, Europa's subsurface ocean, Enceladus's plumes, Titan's methane lakes and Miranda's dramatic cliffs.
  - [X] Generalize the Earth-sky experience into a **Planetary** surface view, retaining Earth as the default destination and adding selectable surface locations. (26 Dec 2026)
    - [X] Add an illustrative Venus surface destination with volcanic plains, tessera-like distant uplands and a dense amber atmospheric haze; keep the cloud deck opaque so stars are not shown from the surface. (26 Dec 2026)
    - [X] Add an illustrative Mercury surface destination with heavily cratered highlands, a sharply lit airless horizon and a black sky. (26 Dec 2026)
    - [X] Add an illustrative Mars surface destination with a natural rocky landscape, a distant horizon and a thin-atmosphere sky. (26 Dec 2026)
    - [ ] Add the Moon as the remaining planetary surface destination and include it in the destination selector; only bodies with a solid or accessible surface are included.
    - [X] Add a destination selector for Earth, Mercury, Venus and Mars; the Moon remains to be added.
    - [X] Adapt the ground, horizon, lighting and atmospheric treatment to each implemented destination, using suitable surface textures rather than reusing Earth's grass.
    - [X] Adapt the visible sky to each implemented body's environment, including its atmosphere (or lack of one), local horizon and astronomical objects.
    - [X] Reuse the observer-centred sky projection, object focus and label controls where they make sense, while preserving Earth's current experience as the reference implementation.
  - [X] Add an Earth-sky view: begin near the surface, looking outward into the sky, with a seamless, immersive transition from the ground to the Solar System and then the Galaxy. (25 Dec 2026)
    - [X] Establish an observer-centred sky projection from stellar right ascension and declination, local sidereal time, and editable latitude/longitude coordinates. The first offline catalogue contains a curated sample of bright stars.
    - [X] Expand the offline sky catalogue with 689 Bright Star Catalogue stars used by traditional stick figures for all 88 constellations. (25 Dec 2026)
    - [X] Refine the horizon and atmospheric treatment with a subtle atmospheric shell and a softer ground-to-sky boundary. (25 Dec 2026)
    - [X] Camera transitions between Earth, Solar System and Galaxy are complete; the remaining surface work is focused on the horizon and atmosphere.
  - [X] Add an optional Earth-sky constellation overlay with subtle connecting lines and labels for all 88 constellations; show it by default while retaining the unannotated star field when disabled. (25 Dec 2026)
    - The overlay uses J2000 right ascension and declination for the Bright Star Catalogue stars in traditional constellation stick figures, projected into the observer's local sky. These are illustrative asterisms, not official IAU boundaries or astrological signs.
  - [X] Add notable globular and open star clusters, with distinctive visual appearances. (24 Dec 2026)
  - [X] Add famous emission and reflection nebulae, plus interstellar cloud structures to increase galactic depth and colour. (25 Dec 2026)
    - [X] Add offline procedural nebula clouds for Orion, Pleiades, Lagoon, Eagle, Carina, North America and Rosette, positioned in the observer's local sky.
    - [X] Add optional readable nebula labels and separate constellation / nebula groups in the Earth-sky focus selector.
  - [ ] potentially integrate Python-based scientific calculations if we eventually need them.
  - [ ] Add **Drift Mode**, a coordinated experience for quiet space journeys, guided breathing and procedural ambient sound.
    - [X] Introduce a reusable session controller with start, pause, resume, stop and duration tracking. (23 Dec 2026)
    - [X] Add an optional guided breathing guide with a 5-second inhale / 5-second exhale rhythm, pause/resume support and session controls. (23 Dec 2026)
    - [X] Generate continuous ambient sound procedurally with the Web Audio API. (23 Dec 2026)
      - Design direction: a continuous, evolving soundscape inspired by the ambient approaches associated with Drouot and Sombrun, exploring a gentle ~4 Hz binaural-beat layer (headphones required) alongside organic tones and textures. This is an experimental listening experience, not a promise of altered states.
    - [X] Add automatic Galaxy and Solar System journeys, coordinated with existing camera transitions. (25 Dec 2026)
      - Continuous Catmull-Rom camera paths with gentle multi-axis orbital movement; further pacing refinements can be made if testing reveals issues.
    - [X] Add famous comets to the Solar System, including 1P/Halley, with illustrative orbital paths, nuclei and evolving coma/tails. (24 Dec 2026)
    - [X] Add internationalization (i18n), initially supporting French and German, with room for additional languages. (25 Dec 2026)
    - [X] Improve the density and spatial distribution of procedural stars so they complement the Gaia DR3 star population more naturally. (24 Dec 2026)
    - [X] Replace the plain blue Sagittarius A* sphere with a black-hole rendering inspired by NASA's visualization, featuring a dark shadow and a luminous, turbulent accretion disk. Keep the rendering focused on the shadow and disk; omit the optional photon ring for a cleaner, more natural appearance. (23 Dec 2026)

</details>

## Navigation

<details open>
<summary>Navigation controls</summary>

| Action | Control |
|---|---|
| Orbit | Left mouse drag |
| Pan | Right mouse drag |
| Zoom | Mouse wheel / trackpad scroll |
| Inspect a rendered star | Left click |
| Pan with keyboard | WASD or arrow keys |
| Faster keyboard pan | Shift + WASD / arrows |
| Find a star | Enter a Gaia DR3 `source_id`, then press Enter or LOCATE |
| Find the Sun | Search `Sun` |
| Find the Galactic Centre | Search `Sgr A*` |

</details>

## Data and scientific limitations

<details open>
<summary>Data and scientific limitations</summary>

### Gaia DR3 field stars

The star field is loaded from the locally bundled `public/data/gaia/stars.bin` file, derived from Gaia DR3 data.
Its records contain eight little-endian float32 values per star:

`x, y, z, bp_rp, g_mag, red, green, blue`

The positions are galactocentric coordinates in kiloparsecs. The compact rendering file does **not** contain Gaia `source_id` values. Therefore, clicking a rendered point displays its position and photometry but cannot reveal its exact Gaia identifier.

The search box works around that limitation by querying the official ESA Gaia DR3 TAP service for a numeric `source_id`, converting its astrometry to galactocentric coordinates, and placing a highlighted marker in the scene. The displayed field-star catalogue is a subset, not all of Gaia DR3.

### Spiral arms and masers

The four spiral-arm curves are schematic logarithmic guides, not measured physical boundaries.
The prototype bundles the Reid et al. (2019) maser anchors locally in `public/data/masers/masers.json`,
so they are available without an internet connection. The current maser layer is still a simple point overlay,
not a full arm-classified scientific visualization.

### Star clusters

The galaxy view includes deterministic illustrative member-star samples for Omega Centauri and 47 Tucanae, plus the Pleiades, Hyades, Beehive Cluster, Double Cluster, Wild Duck Cluster and Jewel Box Cluster. Globular clusters use compact, centrally concentrated distributions; open clusters use looser stellar associations. Their reference centres are positioned from published-style equatorial coordinates and heliocentric distances, transformed into the scene's galactocentric coordinate system. Individual rendered members are procedural visual samples, not Gaia source records or a dynamical model. Their internal distributions are visually magnified so the clusters remain discernible in the galaxy-wide view; their reference centre positions are not shifted. Cluster names and common catalogue designations can be entered in Search.

### Solar System and deep-space references

The Solar System view includes the eight planets, Pluto and Charon, an illustrative Kuiper Belt population, Voyager 1, Voyager 2 and New Horizons. A faint spherical guide marks an approximate heliopause distance; separate wireframe markers indicate the two Voyager heliopause crossings.

The spacecraft radial distances are rounded reference snapshots for 21 December 2026 (Voyager 1: about 172.7 AU; Voyager 2: about 144.8 AU; New Horizons: about 66.35 AU). Their displayed 3D directions are schematic placements, not precision ephemerides. Pluto and Charon positions are likewise illustrative; Charon's separation is exaggerated. The Kuiper Belt is a procedural visual population, not a measured object catalogue. These layers are offline and deterministic. Pluto's orbit guide uses its measured semimajor axis, eccentricity and inclination, with its orientation fitted through the current fixed illustrative Pluto position; it is not an epoch-specific ephemeris. Charon's near-circular path is drawn around the displayed Pluto-Charon barycentre, with the binary separation exaggerated for visibility.

The Solar System also includes five famous comets: 1P/Halley, 2P/Encke, 67P/Churyumov–Gerasimenko, C/1995 O1 (Hale–Bopp) and C/2020 F3 (NEOWISE). Their orbital eccentricities and perihelion distances are representative reference values, but displayed phases are fixed illustrative placements rather than current ephemerides. To keep the long-period comets within the scene, their aphelia are compressed to about 55 AU and very small perihelia are expanded beyond the visually enlarged Sun. Comet nuclei are exaggerated; comae and anti-solar dust/ion tails are illustrative animated effects, not physical simulations.

Sources for spacecraft context:
- NASA/JPL Horizons: <https://ssd.jpl.nasa.gov/horizons/>
- NASA Voyager mission position overview: <https://science.nasa.gov/mission/voyager/where-are-voyager-1-and-voyager-2-now/>
- NASA/JPL Horizons API documentation: <https://ssd-api.jpl.nasa.gov/doc/horizons.html>

### Coordinate convention

The source catalogue stores Galactic Cartesian coordinates `(X, Y, Z)`. In the Three.js scene, the vertical scene axis is Galactic `Z`, so the mapping is `(scene X, scene Y, scene Z) = (Galactic X, Galactic Z, Galactic Y)`.

</details>

## Sources and credits

<details open>
<summary>Sources and credits</summary>

- **Gaia DR3**: ESA Gaia Archive and documentation. Gaia-derived data are subject to the applicable ESA/Gaia attribution and licence terms.
  - <https://www.cosmos.esa.int/web/gaia>
  - <https://gea.esac.esa.int/archive/documentation/GDR3/>
  - TAP service: <https://gea.esac.esa.int/tap-server/tap/sync>
- **Milky Way field-star binary and reference implementation**: <https://github.com/hertjo/milky-way-sim>
- **Reid et al. (2019)**, *Trigonometric Parallaxes of High-Mass Star Forming Regions: Our View of the Milky Way*, ApJ 885, 131; VizieR catalogue J/ApJ/885/131.
- **Constellation stick figures**: Marc van der Sluys, [ConstellationLines](https://github.com/MarcvdSluys/ConstellationLines), CC BY 4.0, DOI [10.5281/zenodo.10397192](https://doi.org/10.5281/zenodo.10397192).
- **Constellation star positions and magnitudes**: HYG Database v3 / Yale Bright Star Catalogue, CC BY-SA 2.5; [HYG-Database](https://github.com/astronexus/HYG-Database).

The upstream repository describes its code as MIT-licensed and its bundled Gaia-derived data as CC-BY-SA; retain the relevant attribution and licence notices when redistributing data. The Stardrift prototype does not bundle the remote astronomical catalogues.

</details>

## Known limitations / next steps

<details open>
<summary>Known limitations and architecture</summary>

- The bundled Gaia field-star and maser catalogues work offline. Searching for an individual Gaia DR3 `source_id` still requires an internet connection to query the ESA Gaia Archive.
- Gaia source lookup currently accepts numeric DR3 `source_id` values, not common star names.
- Search results require a positive Gaia parallax to calculate a 3D position.
- **Firefox breathing-animation limitation (23 Dec 2026):** the Drift Mode breathing orb animates smoothly in Chromium but appears jerky in Firefox, while other Stardrift animations remain smooth. Switching between the Web Animations API and CSS keyframes, and testing an isolated paint/layout layer, did not resolve it. The current Web Animations API implementation is retained; revisit this browser-specific rendering issue later.
- Search results are highlighted with a marker; they are not inserted into the precompiled field-star point cloud.
- Spiral-arm guides remain illustrative. A future version can add dedicated Cepheid and arm-coloured maser layers, plus object detail cards and a larger locally cached catalogue.
- Goal architecture:
```
  +-----------------------------------------------------------+
  |                         STARDRIFT                         |
  |             Explore the Milky Way and beyond              |
  +-----------------------------------------------------------+
                                |
                   +------------+------------+
                   |                         |
             SHARED SOURCE              BUILD SYSTEM
                   |                         |
          +--------+--------+          +-----+-----+
          |        |        |          |           |
      JavaScript  JSDoc  Three.js     Vite       npm
      ES Modules  Types  Rendering   Dev/Build  Packages
          |        |        |          |
          +--------+--------+----------+
                                |
                      +---------+---------+
                      |                   |
                      v                   v
               WEB APPLICATION     DESKTOP APPLICATION
                      |                   |
                  Vite Build          Electron Main
                      |                   |
                  Browser             Preload / IPC
                      |                   |
                GitHub Pages         Renderer Process
                                          |
                                    Chromium Runtime
                                          |
                                Linux / Windows / macOS
```

</details>

