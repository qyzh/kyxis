import { BAYER, type VectorSceneFactory } from "./dither";

// Discord mark from https://herdr-dcp.thisnot.my.id/discord-light.svg
const mark = "M433.7 91a416.5 416.5 0 0 0-105.6-33.2c-4.6 8.2-9.9 19.3-13.5 28.1-39.4-5.9-78.4-5.9-117.1 0-3.7-8.8-9.1-19.9-13.7-28.1-37.1 6.4-72.6 17.7-105.7 33.3-66.8 101-85 199.5-75.9 296.6 44.3 33.1 87.3 53.2 129.6 66.4 10.4-14.4 19.7-29.6 27.7-45.7-15.3-5.8-29.9-13-43.7-21.3 3.7-2.7 7.2-5.6 10.7-8.5 84.2 39.4 175.8 39.4 259 0 3.5 2.9 7.1 5.8 10.7 8.5-13.9 8.3-28.5 15.5-43.8 21.3 8 16 17.3 31.3 27.7 45.7 42.3-13.2 85.3-33.3 129.6-66.4 10.8-112.5-18-210.1-76-296.7M170.9 328c-25.3 0-46-23.6-46-52.4s20.3-52.4 46-52.4 46.5 23.6 46 52.4c.1 28.8-20.2 52.4-46 52.4m170.2 0c-25.3 0-46-23.6-46-52.4s20.3-52.4 46-52.4 46.5 23.6 46 52.4c0 28.8-20.3 52.4-46 52.4";

// Use the space between the nav and the chapter heading.
function band(h: number) {
  const room = Math.max(0, h / 2 - 300);
  return { y: 58 + room / 2, size: Math.min(room * .85, 206) };
}

export const discord: VectorSceneFactory = (w, h) => {
  const { y, size } = band(h);
  // Sample the silhouette once at layout time, independent of canvas DPR.
  const path = new Path2D(mark);
  const mask = document.createElement("canvas").getContext("2d")!;
  const dots: [number, number][] = [];
  for (let j = 0; j < 46; j++) {
    for (let i = 0; i < 46; i++) {
      if (mask.isPointInPath(path, (i + .5) * 512 / 46, (j + .5) * 512 / 46)) {
        dots.push([i, j]);
      }
    }
  }
  const cell = size / 46;
  // Leave space for the controls, footer and pointer parallax. On short
  // screens the lower ribbon flattens and fades as that gap closes.
  const lowerY = h - y - 20;
  const depth = Math.min(1, Math.max(0, (h - 700) / 150));
  return {
    draw(ms, c) {
      c.clearRect(0, 0, w, h);
      const t = ms / 1100;
      c.fillStyle = "#fff";
      for (let x = 0; x < w; x += 4) {
        const u = (x - w / 2) / w;
        const fade = Math.min(1, Math.max(0, (Math.abs(u * w) - size / 2) / 48));
        for (let j = -10; j <= 10; j++) {
          const phase = 16 * u + t + .07 * j;
          c.globalAlpha = fade * (.5 - Math.abs(j) * .036);
          c.fillRect(x, y + Math.sin(phase) * 26 + j * 2, 1.5, 1.5);
        }
        if (depth > 0) {
          for (let j = -8; j <= 8; j++) {
            const phase = 12 * u - t * .65 + .09 * j;
            const offset = Math.sin(phase) * 22 + j * 2;
            c.globalAlpha = depth * (.24 - Math.abs(j) * .024);
            c.fillRect(x, lowerY + offset * depth, 1.5, 1.5);
          }
        }
      }
      c.globalAlpha = 1;
      if (!size) return;
      for (const [i, j] of dots) {
        const light = .7 + .26 * Math.sin(i * .12 + j * .07 + t);
        if (light > BAYER[(i % 4) + 4 * (j % 4)]) {
          c.fillRect(w / 2 + (i - 23) * cell, y + (j - 23) * cell, cell + .25, cell + .25);
        }
      }
    },
  };
};
