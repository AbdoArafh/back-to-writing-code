import "./style.css";
import { centerOfFace, centerOfPoints, clear, drawFace } from "./utils/helper";
import Vec3 from "./utils/vec3";

const points = [
  new Vec3(-0.5, -0.5, 4),
  new Vec3(0.5, -0.5, 4),
  new Vec3(0.5, 0.5, 4),
  new Vec3(-0.5, 0.5, 4),

  new Vec3(-0.5, -0.5, 3),
  new Vec3(0.5, -0.5, 3),
  new Vec3(0.5, 0.5, 3),
  new Vec3(-0.5, 0.5, 3),
]

const faces = [
  // Back
  [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 0]
  ],
  // Front
  [
    [4, 5],
    [5, 6],
    [6, 7],
    [7, 4],
  ],
  // Top
  [
    [0, 4],
    [4, 5],
    [5, 1],
    [1, 0]
  ],
  // Right
  [
    [1, 5],
    [5, 6],
    [6, 2],
    [2, 1]
  ],
  // Bottom
  [
    [3, 7],
    [7, 6],
    [6, 2],
    [2, 3]
  ],
  // Left
  [
    [0, 4],
    [4, 7],
    [7, 3],
    [3, 0]
  ],
]

function draw() {
  clear();

  const center = centerOfPoints(points);

  for (let i = 0; i < points.length; i++) {
    points[i].rotatexz(0.01, center);
    points[i].rotateyz(0.02, center);
    points[i].rotatexy(0.01, center);
  }

  const oceanSunset = new Map([
    '#264653', // Deep Charcoal Teal
    '#2a9d8f', // Seafoam Green
    '#e9c46a', // Warm Sand Yellow
    '#f4a261', // Soft Tangerine
    '#e76f51', // Terracotta Coral
    '#8ab17d'  // Sage Olive
    ].map((color, i) => [faces[i], color]));

  const sortedFaces = [...faces].sort((a, b) => centerOfFace(points, b).z - centerOfFace(points, a).z);

  for (let i = 0; i < sortedFaces.length; i++) {
    drawFace(points, sortedFaces[i], oceanSunset.get(sortedFaces[i]));
  }

  requestAnimationFrame(draw);
}

draw();
