# Reach · Two-link inverse kinematics

Use 3 m and 4 m links. Put the target at (3, 4) and switch elbows. Both configurations reach the same point with a 90° bend.

**[Try Reach](https://walidsharif-dev.github.io/reach/)** · [Watch the 36-second film](https://walidsharif-dev.github.io/reach/watch.html) · [Transcript](media/TRANSCRIPT.md) · [Release notes](RELEASE.md)

[![A gold crane with two links, a blue container and the ring of reachable points](media/cover.jpg)](https://walidsharif-dev.github.io/reach/)

## How the arm moves

Pick up the blue container, move to bay B and place the cargo. Try steering with the arrow keys on the map. Hold Shift for a finer step. The numeric controls set the gripper's target in metres relative to the shoulder.

The model uses two rigid links in a horizontal plane. If their lengths are *a* and *b*, the gripper can reach any radius from |a − b| to a + b. The cosine rule gives the angle through which the forearm turns relative to the upper arm.

    cos(elbow) = (x² + y² − a² − b²) / (2ab)
    shoulder = atan2(y, x) − atan2(b sin(elbow), a + b cos(elbow))

Changing the elbow sign selects the other configuration. With lengths 3 m and 4 m, set X to 3 and Y to 4. The bend is 90° in either configuration. At X = 8, Y = 0, the gripper stops at the outer edge. At the origin it reaches the inner edge. Equal links can fold over the origin, where the model chooses a shoulder angle of zero.

The automatic transfer interpolates radius and bearing, keeping a valid starting pose within the shaded ring throughout. The gripper can release the container within 0.35 m of bay B and aligns it to the exact centre on placement.

## Limits and next experiment

This is a geometric demonstration. It ignores vertical lifting, joint limits, masses, structural deflection, inertia and collision clearance. The crane artwork is schematic. Changing the elbow sign selects a solution instantly and does not plan a physical transition between configurations.

Next, add a keep-out zone and compare the distance travelled by the gripper with the total angle turned by the joints.

## The gripper can hide an error

Set the links to 3 m and 4 m and the target to (3, 4). With the two bend directions the elbow joint sits at (3, 0) or approximately (−0.84, 2.88). Both give the same gripper position. A check on the final position alone cannot identify which arm configuration was used.

In the [Embodied Intelligence Lab](https://huggingface.co/spaces/walidsharif-dev/embodied-intelligence-lab), compare the raw wrist error with the corrected movement. That experiment uses a different arm and scale, so compare the type of error before comparing distances.

[Innovation Laboratory](https://walidsharif.com/lab/)

## Run and verify

Use Node.js 24. The build needs no package downloads, hosted model or API key.

```sh
node --test test.mjs verify-types.mjs
node build.mjs
```

[The model](engine.mjs) calculates the result. [The interface](app.mjs) reads inputs and draws the view. [The build](build.mjs) combines both with the styles and shell into `dist/index.html`. Open that file directly for a single experiment. For the full journey, serve sibling project folders under their repository names. [Setup and feedback](CONTRIBUTING.md) explains how.

[Full screenshot](preview.jpg) · [Animated excerpt](media/preview.webp) · [Download MP4](media/demo.mp4) · [English captions](media/demo.vtt)

## What comes next

Try a complete transfer with the keyboard. Record the focus order, target instructions and every point where a pointer feels necessary.

[Roadmap](ROADMAP.md) · [Issues](https://github.com/walidsharif-dev/reach/issues) · [Security](SECURITY.md) · [Changes](CHANGELOG.md) · [Editorial Policy](https://walidsharif.com/editorial-policy/)

## Credits

This fictional experiment is part of [Night Shift](https://walidsharif-dev.github.io/night-shift/), a portfolio by [Walid Sharif](https://walidsharif.com/) in Perth, Western Australia. The project uses simulated data. The GitHub mark identifies the profile link and belongs to GitHub. The recording shows the local application with simulated inputs. The code and artwork have no general reuse licence.
