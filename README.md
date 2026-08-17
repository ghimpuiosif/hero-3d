# hero-3d

A scroll-driven WebGL hero section, built to answer a practical question: how much
motion can a landing page carry before it stops feeling fast?

Balloons are simulated as real rigid bodies, a line follows the pointer, and the whole
scene is driven by scroll position rather than by a timeline — so the animation belongs
to the reader, not to an autoplay loop.

## Built with

| | |
|---|---|
| **React Three Fiber** | the scene graph, as React components |
| **@react-three/drei** | helpers — environment, camera rig |
| **@react-three/rapier** | rigid-body physics for the floating objects |
| **GSAP** | choreography and easing |
| **Lenis** | smoothed scroll that the scene reads from |
| **Vite + Tailwind v4** | build and styling |

## Components

```
src/components/
  CanvasComponent.jsx   the R3F canvas, lights, physics world
  Balloon.jsx           one rigid body + its material
  Pointer.jsx           an invisible collider that follows the cursor
  LineComponent.jsx     the trailing line
  HeroUI.jsx            DOM layer on top of the canvas
```

## Running it

```bash
npm install
npm run dev      # vite dev server
npm run build    # production bundle
npm run lint     # oxlint
```

## Notes

This is an experiment, not a library — it exists so the technique can be lifted into
client work. No analytics, no external calls, no keys of any kind: everything renders
locally in the browser.

## Licence

MIT — see [LICENSE](LICENSE).
