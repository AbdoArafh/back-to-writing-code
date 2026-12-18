import "./style.css";
import { centerOfPoints, clear, drawLine, drawPoint } from "./utils/helper";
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
    drawPoint(points[i].worldToScreen())

    points[i].rotatexz(0.01, center);
    points[i].rotateyz(0.01, center);
    points[i].rotatexy(0.01, center);
  }

  for (let i = 0; i < faces.length; i++) {
    for (let j = 0; j < faces[i].length; j++) {
      drawLine(points[faces[i][j][0]].worldToScreen(), points[faces[i][j][1]].worldToScreen())
    }
  }

  requestAnimationFrame(draw);
}

draw();
