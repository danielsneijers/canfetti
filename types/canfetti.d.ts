declare namespace Canfetti {
  interface Options {
    /**
     * ID of the canvas element that will render the confetti
     * @default 'canfetti'
     */
    canvasId?: string;
  }
}

declare class Canfetti {
  /** @throws when there is no canvas element with the given ID */
  constructor(options?: Canfetti.Options);

  /** Start a stream of confetti from the top of the screen */
  startStream(): this;

  /** Stop the stream of confetti */
  stopStream(): this;

  /** Toggle between starting and stopping the stream of confetti */
  toggleStream(): this;

  /** Generate a burst of confetti on each mouse click */
  startBurst(): this;

  /** Stop generating bursts of confetti on mouse clicks */
  stopBurst(): this;

  /** Remove all confetti and listeners, e.g. when unmounting */
  destroy(): void;
}

export = Canfetti;
export as namespace Canfetti;
