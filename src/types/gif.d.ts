declare module 'gif.js' {
  interface GIFOptions {
    workers?: number;
    quality?: number;
    width?: number;
    height?: number;
    repeat?: number;
  }

  interface GIFFrame {
    delay?: number;
  }

  class GIF {
    constructor(options?: GIFOptions);
    addFrame(element: HTMLCanvasElement | HTMLImageElement, options?: GIFFrame): void;
    on(event: string, callback: (blob: Blob) => void): void;
    render(): void;
  }

  export = GIF;
}