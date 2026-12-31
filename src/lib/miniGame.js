export const START = { x: 760, y: 590 };
export const TARGET = { x: 130, y: 255 };
export const STAR = { x: 430, y: 350, radius: 70 };

// Physics numbers come from the approved design. Changing any of them changes
// which shots hit.
export function simulate(angle, power) {
  const a = (angle * Math.PI) / 180;
  const v = power / 10;
  let vx = Math.sin(a) * v;
  let vy = -Math.cos(a) * v;
  let { x, y } = START;
  let near = 1e9;
  const pts = [[x, y]];

  for (let i = 0; i < 900; i++) {
    const dx = STAR.x - x;
    const dy = STAR.y - y;
    const d = Math.hypot(dx, dy);
    if (d < STAR.radius) return { pts, end: "star" };

    const g = 2500 / (d * d * d);
    vx += dx * g;
    vy += dy * g;
    x += vx;
    y += vy;
    pts.push([x, y]);

    const t = Math.hypot(TARGET.x - x, TARGET.y - y);
    near = Math.min(near, t);
    if (t < 32) return { pts, end: "hit" };
    if (x < -700 || x > 1500 || y < -600 || y > 1300) break;
  }

  return { pts, end: "miss", near: Math.round(near) };
}

export function toPath(pts) {
  return pts
    .map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`)
    .join("");
}

export function makeContours() {
  let d = "";
  [58, 45, 32, 18].forEach((r, k) => {
    for (let i = 0; i <= 60; i++) {
      const t = (i / 60) * Math.PI * 2;
      const q = r + Math.sin(t * 3 + k * 1.7) * 4.5 + Math.sin(t * 7 + k) * 2.2;
      d += `${i ? "L" : "M"}${(STAR.x + Math.cos(t) * q).toFixed(1)} ${(
        STAR.y +
        Math.sin(t) * q
      ).toFixed(1)}`;
    }
    d += "Z";
  });
  return d;
}
