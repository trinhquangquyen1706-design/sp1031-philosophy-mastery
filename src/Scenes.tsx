import type { ReactNode } from "react";
const { sin, cos, PI } = Math;
const jade = "#287969",
  gold = "#d99735",
  blue = "#578db9",
  red = "#c96043",
  dark = "#204d47",
  light = "#b5d9bc";
type Point = [number, number, number];
export function Scene({
  id,
  t,
  yaw,
  flat,
  a,
  b,
  e,
}: {
  id: number;
  t: number;
  yaw: number;
  flat: boolean;
  a: number;
  b: number;
  c: number;
  d: number;
  e: number;
}) {
  const angle = flat ? 0 : (yaw * PI) / 180,
    tilt = flat ? 0 : 0.34,
    items: { z: number; node: ReactNode }[] = [];
  function project([x, y, z]: Point) {
    const depth = z * cos(angle) - x * sin(angle);
    return [
      320 + x * cos(angle) + z * sin(angle),
      169 - y * cos(tilt) + depth * sin(tilt),
      y * sin(tilt) + depth * cos(tilt),
    ];
  }
  function put(z: number, node: ReactNode) {
    items.push({ z, node });
  }
  function ball(x: number, y: number, z: number, r: number, color: string) {
    const [u, v, w] = project([x, y, z]);
    put(
      w,
      <g>
        <circle cx={u} cy={v} r={r} fill={color} />
        {!flat && <circle cx={u} cy={v} r={r} fill="url(#gloss)" />}
      </g>,
    );
  }
  function rod(p: Point, q: Point, width: number, color: string) {
    const [x, y, z] = project(p),
      [X, Y, Z] = project(q);
    put(
      (z + Z) / 2,
      <line
        x1={x}
        y1={y}
        x2={X}
        y2={Y}
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
      />,
    );
  }
  function box(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    l: number,
    color: string,
    rot = 0,
  ) {
    const pts = Array.from({ length: 8 }, (_, i) => {
      const u = i & 1 ? w / 2 : -w / 2,
        v = i & 2 ? h / 2 : -h / 2;
      return project([
        x + u * cos(rot) + v * sin(rot),
        y + v * cos(rot) - u * sin(rot),
        z + (i & 4 ? l : -l) / 2,
      ]);
    });
    [
      [0, 1, 3, 2],
      [4, 6, 7, 5],
      [0, 4, 5, 1],
      [2, 3, 7, 6],
      [0, 2, 6, 4],
      [1, 5, 7, 3],
    ].forEach((face, i) => {
      const points = face.map((j) => pts[j]),
        [A, B, C] = points;
      if ((B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]) <= 0)
        return;
      put(
        points.reduce((n, p) => n + p[2] / 4, 0),
        <g>
          <polygon
            points={points.map((p) => p.slice(0, 2).join(",")).join(" ")}
            fill={color}
            stroke={dark}
            strokeWidth=".7"
          />
          <polygon
            points={points.map((p) => p.slice(0, 2).join(",")).join(" ")}
            fill={i === 3 ? "white" : "black"}
            opacity={[0.14, 0, 0.25, 0.24, 0.18, 0.13][i]}
          />
        </g>,
      );
    });
  }
  function plant(x: number, z: number, g: number, size = 1) {
    const h = Math.min(1, g * 1.55) * 173 * size;
    ball(x, -84, z, 9 * size, gold);
    if (g <= 0) return;
    rod([x, -84, z], [x, h - 84, z], 5 * size, jade);
    for (let i = 0; i < 6; i++) {
      const u = i * 2.4,
        v = h * (0.13 + i * 0.115) - 84,
        r = h * 0.31;
      rod(
        [x, v, z],
        [x + r * cos(u), v + r * 0.8, z + r * sin(u)],
        9 * size,
        i % 2 ? jade : "#74a458",
      );
    }
    for (let i = 0; i < Math.floor(Math.max(0, g - 0.65) * 60); i++) {
      const r = i * 1.8 * size;
      ball(
        x + r * cos(i * 2.4),
        h - 84 + size * 24 - r,
        z + r * sin(i * 2.4),
        6 * size,
        gold,
      );
    }
  }
  if (id === 0) {
    for (let i = 0; i < 60; i++) {
      const x = ((i % 5) - 2) * 38,
        y = ((Math.floor(i / 5) % 4) - 1.5) * 34 - 26,
        z = (Math.floor(i / 20) - 1) * 40;
      const gas = i / 60 < Math.max(0, (t - 0.55) / 0.36),
        liquid = i / 60 < (t - 0.09) / 0.16;
      const r = gas ? 1 : liquid ? 0.22 : 0.018,
        u = t * 42 + i * 23;
      const X = x + r * 103 * sin(u),
        Y = gas ? 24 + 98 * cos(u * 1.1) : y + 55 * r * cos(u),
        Z = z + 76 * r * sin(u * 0.7);
      ball(X, Y, Z, 9, gas ? red : liquid ? blue : "#85c9ce");
      for (const j of [-1, 1])
        ball(
          X + 9 * cos(u * r + j * 0.92),
          Y + 9 * sin(u * r + j * 0.92),
          Z + 5,
          4,
          "#fff",
        );
    }
  } else if (id === 1) {
    for (const k of [-1, 1]) {
      const x = k * (128 - t * 75),
        y = k * (a - 50) * 0.7;
      rod([x * 1.65, y, 0], [x, y, 0], 18, k === 1 ? jade : red);
      for (const j of [-1, 1])
        rod([x, y, 0], [x + k * 25, y + j * 22, 0], 12, k === 1 ? jade : red);
    }
    const h = Math.min(a, 100 - a) * 2.2;
    box(0, -72 + h / 2, 0, 42, h + 1, 42, gold);
  } else if (id === 2) {
    box(0, -101, 0, 190, 16, 130, "#996746");
    if (a > 50 && t > 0.2) {
      for (let j = 0; j < 16; j++)
        ball(42 * sin(j * 5), -88, 30 * cos(j * 2), 4, gold);
    } else plant(0, 0, t);
  } else if (id === 3) {
    const spiral = (i: number): Point => [
      100 * cos(i * 0.15),
      -105 + i * 1.65,
      100 * sin(i * 0.15),
    ];
    for (let i = 0; i < 126; i++)
      rod(
        spiral(i),
        spiral(i + 1),
        i <= 126 * t ? 7 : 3,
        i <= 126 * t ? jade : "#a2c7b8",
      );
    ball(...spiral(t * 126), 14, gold);
  } else if (id === 4) {
    box(0, -66, 15, 344, 20, 50, dark);
    for (const k of [-1, 1]) {
      const x = k * 135;
      box(x, -91, 15, 20, 31, 40, jade);
      box(x, -29, -35, 49, 105, 47, blue);
      const arm: Point = [x - k * 39, 70, -30],
        hand: Point = [x - k * 76, 19 + 26 * sin(t * PI * 8 + k), 10];
      rod([x, 20, -30], arm, 18, gold);
      rod(arm, hand, 15, gold);
      ball(...arm, 14, dark);
      ball(...hand, 10, jade);
      for (const j of [-1, 1])
        rod(
          [hand[0] + j * 8, hand[1], 10],
          [hand[0] + j * 8, hand[1] - 21, 10],
          5,
          dark,
        );
    }
    for (let i = 0; i < 5; i++)
      box(
        ((i * 62 + t * 3 * a) % 310) - 155,
        -41,
        18,
        25,
        26,
        24,
        b < 45 ? red : gold,
      );
    box(0, -61, 80, 32, 53, 21, jade);
    ball(0, -20, 80, 16, "#c98551");
    ball(0, -13, 80, 16, gold);
    for (const i of [-1, 1])
      rod([i * 10, -84, 80], [i * 13, -107, 80], 11, dark);
  } else if (id === 5) {
    box(-145, 0, 0, 60, 60, 60, gold);
    for (let i = 0; i < 90; i++) {
      const v = 1 - (2 * i) / 90,
        r = Math.sqrt(1 - v * v),
        u = i * 2.4;
      ball(
        65 + r * cos(u) * 89,
        20 + v * 62,
        r * sin(u) * 70,
        18,
        i % 7 === Math.floor(t * 7) ? gold : i % 2 ? jade : "#61a895",
      );
    }
    rod([65, -31, 0], [83, -97, 0], 22, dark);
    ball(-114 + 155 * Math.min(1, t * 2), 0, 0, 8, red);
    if (t > 0.55) {
      rod([30, -88, 10], [-145, -88, 10], 5, jade);
      box(-145, -89, 10, 23, 23, 23, red);
    }
  } else if (id === 6) {
    for (let i = 0; i < 5; i++) {
      const x = (i - 2) * 71,
        h = 40 + ((i * 67) % 83) * (a / 75);
      box(x, h / 2 - 90, -40, 55, h, 48, i % 2 ? jade : blue);
      for (let j = 0; j < h / 24 - 1; j++)
        box(x, -75 + j * 24, -14, 29, 8, 3, gold);
    }
    box(0, -75, 53, 200, 12, 42, dark);
    for (let i = -2; i <= 2; i++) box(i * 38, -38, 53, 13, 65, 16, light);
    box(0, 0, 53, 200, 15, 45, gold);
    ball(t * 340 - 170, -103, 84, 8, b > 50 ? jade : red);
  } else if (id === 7) {
    for (let i = 0; i < 3; i++) {
      const h = 55 + Math.min(1, t * 3) * [31, 51, 71][i];
      box(-130 + i * 75, h / 2 - 70, 0, 36, h, 35, blue);
    }
    if (t > 0.32) rod([-130, 16, 25], [95, 76, 25], 5, red);
    if (t > 0.66) box(95, -70 + (a + 55) / 2, 0, 36, a + 55, 35, jade);
  } else if (id === 8) {
    for (let i = 0; i < 3; i++) {
      box((i - 1) * 120, 0, 0, 87, 158, 14, dark);
      box(
        (i - 1) * 120,
        0,
        9,
        75,
        138,
        5,
        a > 50 ? jade : [blue, jade, red][i],
      );
      ball((i - 1) * 120, 56, 13, 5, "white");
      box((i - 1) * 120, 4, 14, 18 + i * 8, 18, 4, gold, t * PI);
    }
  } else if (id === 9) {
    for (let i = 0; i < 8; i++) {
      const gap = 31 + a * 0.26,
        rot = Math.max(0, Math.min(1, t * 10 - i)) * (i && a > 68 ? 0 : 1.05);
      box(
        (i - 3.5) * gap + 24 * sin(rot),
        -37 + 24 * cos(rot),
        0,
        10,
        48,
        32,
        i % 2 ? jade : gold,
        rot,
      );
    }
  } else if (id === 10) {
    for (let i = 0; i < 5; i++)
      plant(
        (i - 2) * 74,
        0,
        a < 25 ? 0 : Math.max(0, t * (0.6 + a / 200) - ((i * 7 + e) % 5) / 13),
        0.6,
      );
  } else if (id === 11) {
    for (let i = 0; i < 4; i++) {
      const x = a < 33 ? 0 : a < 67 ? ((i % 2) - 0.5) * 145 : (i - 1.5) * 112,
        y = a < 33 ? 80 - i * 48 : a < 67 ? 55 - 100 * Math.floor(i / 2) : 0;
      box(x, y, 0, a < 33 ? 240 : 105, 38, 8, [jade, blue, gold, red][i]);
      for (let j = 0; j < 3; j++)
        box(x, y + 9 - 9 * j, 6, 42 + j * 10, 3, 2, "#fff");
    }
  } else if (id === 12) {
    for (const k of [-1, 1]) {
      const x = k * 55;
      ball(x, 0, 0, 49, jade);
      for (let i = 0; i < 12; i++) {
        const u = (i * PI) / 6 + k * t * PI * 4 + (k === 1 ? PI / 12 : 0);
        box(x + 52 * sin(u), 52 * cos(u), 0, 12, 15, 20, gold, u);
      }
      rod(
        [x, 0, 40],
        [x + 30 * sin(k * t * PI * 4), 30 * cos(k * t * PI * 4), 40],
        6,
        "white",
      );
    }
    if (a > 50) box(0, 0, 78, 268, 174, 19, blue);
  } else if (id === 13) {
    for (let i = 0; i < 4; i++) {
      const x = ((i % 2) - 0.5) * 180,
        z = (Math.floor(i / 2) - 0.5) * 106;
      rod([x, -90, z], [x, 82, z], 3, blue);
      if (t > 0.25 && a >= 40) box(x, -15, z, 16, 150, 16, jade);
    }
    if (t > 0.55 && a >= 70) box(0, 72, 0, 210, 19, 135, gold);
    if (t > 0.85 && a >= 90) box(0, -82, 0, 206, 14, 134, dark);
  }
  return (
    <svg
      viewBox="0 0 640 340"
      role="img"
      aria-label="Minh họa không gian theo thông số đang chọn"
    >
      <defs>
        <radialGradient id="gloss" cx=".3" cy=".24" r=".8">
          <stop stopColor="white" stopOpacity=".6" />
          <stop offset=".55" stopColor="white" stopOpacity="0" />
          <stop offset="1" stopColor="#102e29" stopOpacity=".36" />
        </radialGradient>
      </defs>
      <ellipse
        cx="320"
        cy="287"
        rx="193"
        ry="21"
        fill="#17483a"
        opacity=".08"
      />
      {items
        .sort((a, b) => a.z - b.z)
        .map((x, i) => (
          <g key={i}>{x.node}</g>
        ))}
    </svg>
  );
}
