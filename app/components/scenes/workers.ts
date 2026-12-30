import type { VectorSceneFactory } from "./dither";

const colors = ["#ffa445", "#45dafa", "#bc94ff", "#7797b9"];

// Illustrative status marks only. Opposite rows move by a full four-mark cycle.
export const workerStates: VectorSceneFactory = (w, h) => {
  const unit = Math.min(100, Math.max(48, w / 13));
  const span = Math.ceil(Math.hypot(w, h) / unit / 2) + 2;
  return {
    draw(t, ctx) {
      ctx.clearRect(0, 0, w, h);
      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.rotate(-.32);
      ctx.scale(unit, unit);
      for (let row = -span; row <= span; row++) {
        const shift = ((t / 6200) % 4) * (row % 2 ? 1 : -1);
        for (let col = -span - 4; col <= span + 4; col++) {
          const mark = (col + row) & 3;
          ctx.save();
          ctx.translate(col + shift, row);
          ctx.fillStyle = ctx.strokeStyle = colors[mark];
          ctx.globalAlpha = .25 + .65 * Math.pow(Math.cos(row + (col + shift) * .52 + t / 2300), 6);
          ctx.lineWidth = .095;
          ctx.beginPath();
          if (!mark) ctx.fillRect(-.25, -.25, .5, .5);
          else if (mark === 2) {
            ctx.moveTo(-.29, 0);
            ctx.lineTo(-.1, .19);
            ctx.lineTo(.29, -.23);
            ctx.stroke();
          } else {
            ctx.arc(0, 0, .26, 0, Math.PI * 2);
            if (mark === 1) ctx.fill();
            else ctx.stroke();
          }
          ctx.restore();
        }
      }
      ctx.restore();
    },
  };
};
