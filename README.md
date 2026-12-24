# Canfetti 🎊

Celebrate more with this HTML5 canvas enabled confetti library 🎊 Built to be fast, easy to use and lightweight (less than 2kb minified and gzipped)

Celebrate _right now_ at the [demo page](https://danielsneijers.github.io/canfetti/)

![Canfetti demo](/demo/canfetti-demo.gif?raw=true)

## Installation

```sh
npm install canfetti-js
```

Or use a script tag, which makes `Canfetti` available as a global:

```html
<script src="https://cdn.jsdelivr.net/npm/canfetti-js@1"></script>
```

TypeScript types are included.

## Basic example

Using the code snippet below will render a full screen stream of confetti on a canvas.

```js
import Canfetti from 'canfetti-js';

const myCanfetti = new Canfetti({ canvasId: 'some-canvas-id' });

myCanfetti.startStream();
```

The canvas is sized to fill the window. Position it behind your content, so the page stays clickable:

```css
#some-canvas-id {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  z-index: -1;
}
```

## API

### Constructor Options

The Canfetti constructor (e.g. `new Canfetti()`) has the following options

| Option     | Type   | Default    | Description                                                |
| ---------- | ------ | ---------- | ---------------------------------------------------------- |
| `canvasId` | string | 'canfetti' | ID of the canvas HTMLElement that will render the confetti |

### Instance methods

| Method       | Description                                                                  |
| ------------ | ---------------------------------------------------------------------------- |
| startStream  | Start a stream of confetti from the top of the screen                        |
| stopStream   | Stop the stream of confetti                                                  |
| toggleStream | Toggle between starting and stopping the stream of confetti                  |
| startBurst   | Adds listener for mouse clicks, generating a burst of confetti on each click |
| stopBurst    | Removes the listener for mouse clicks                                        |
| destroy      | Removes all confetti and listeners, e.g. when unmounting (not chainable)     |

### Chaining

Canfetti allow for chaining of methods, like this:

```js
const myCanfetti = new Canfetti();

myCanfetti.startStream().startBurst();
```

## Development

Requires Node 22.12 or higher.

| Command          | Description                                        |
| ---------------- | -------------------------------------------------- |
| `npm start`      | Start the demo page with hot reload                |
| `npm test`       | Run the tests                                      |
| `npm run lint`   | Check linting and formatting                       |
| `npm run format` | Fix linting and formatting                         |
| `npm run build`  | Build the library and demo page to `dist`          |
| `npm run deploy` | Deploy the committed `dist` folder to GitHub Pages |

## License

MIT
