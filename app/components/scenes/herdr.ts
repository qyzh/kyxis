import type { VectorSceneFactory } from "./dither";

export const terminals: VectorSceneFactory = (w, h) => {
  const cols = Math.max(2, Math.round(w / 290));
  const rows = Math.max(4, Math.round(h / 165));
  const commands = ["git worktree", "run coordinator", "read memory", "test --watch"];
  return {
    draw(ms, c) {
      const t = ms / 1000;
      c.clearRect(0, 0, w, h);
      c.font = "11px monospace";
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const id = j * cols + i;
          const focus = (i + 2 * j) % 4 === 0;
          const x = i * w / cols + 5, y = j * h / rows + 5;
          const width = w / cols - 10, height = h / rows - 10;
          c.fillStyle = focus ? "#341519" : "#151113";
          c.fillRect(x, y, width, height);
          c.strokeStyle = focus ? "#be464b" : "#4e3236";
          c.strokeRect(x, y, width, height);
          c.fillStyle = focus ? "#fb6767" : "#89555a";
          c.fillText(`+ pane ${String(id + 1).padStart(2, "0")}  ───`, x + 16, y + 23);
          c.fillText("$ " + commands[id % 4], x + 16, y + 49);
          const lines = Math.floor((height - 68) / 13);
          for (let k = 0; k < lines; k++) {
            const cursor = k === Math.floor(t * 2 + id) % lines;
            c.fillStyle = cursor ? "#f05a60" : "#58353a";
            const length = 16 + ((id * 37 + k * 53) % (width - 80));
            c.fillRect(x + 16, y + 63 + k * 13, length, 3);
            if (cursor) c.fillRect(x + 21 + length, y + 60 + k * 13, 6, 9);
          }
        }
      }
    },
  };
};
