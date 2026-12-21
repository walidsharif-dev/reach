# Reach

Can the crane reach that container?

**[Try Reach](https://walidsharif-dev.github.io/reach/)** · [Night Shift portfolio](https://walidsharif-dev.github.io/night-shift/) · [Walid Sharif](https://github.com/walidsharif-dev)

[![Reach running in a desktop browser](preview.jpg)](https://walidsharif-dev.github.io/reach/)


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

## Run and verify

Use Node.js 24. There are no package downloads, API keys or runtime dependencies. Run these commands from this repository.

```sh
node --test test.mjs verify-types.mjs
node build.mjs
```

Open `dist/index.html` directly for this experiment. To follow links between projects, serve sibling folders under their repository names or use the published sites. The preview in the release bundle includes all six pages in one file.

The build checks syntax, runtime data types and model behaviour before producing a self-contained HTML page. The Pages workflow tests pull requests. It publishes successful builds from main when Pages uses GitHub Actions. The standalone browser entry point is `app.mjs`, and `engine.mjs` contains the calculation model.

## Credits

Part of Walid Sharif’s Night Shift, developed with AI assistance from OpenAI Codex. The fictional data, graphics and interface were created for this project. The GitHub mark identifies the profile link and belongs to GitHub. No third-party runtime libraries, tracking scripts or hosted fonts are included.
