# Reach v0.1.0

First experimental release candidate for this browser simulation. [Open Reach](https://walidsharif-dev.github.io/reach/) or [watch the walkthrough](https://walidsharif-dev.github.io/reach/watch.html).

## Try it

Use 3 m and 4 m links. Put the target at (3, 4) and switch elbows. Both configurations reach the same point with a 90° bend.

## Included

- A test for a transfer across the angle boundary.
- A 36-second recording, English captions, transcript and still preview.
- A method note, public roadmap and reporting guides.

## Verify locally

Run `node build.mjs` with Node.js 24. The build checks the model and creates `dist/index.html`. Open the file in a modern browser for the offline experiment. The walkthrough and related projects use separate files.

**Scope.** The arm is a planar geometry model. It omits loads, joint stops and clearance.
