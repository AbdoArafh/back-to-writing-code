import { ctx, height, width } from "../lib/config";
import Vec2 from "./vec2";
import Vec3 from "./vec3";

export function clear() {
  ctx.fillStyle = "#1e1e1e";
  ctx.fillRect(0, 0, width, height);
}

export function drawPoint(coords: Vec2, color: string = "blue") {
  const r = 5;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(coords.x, coords.y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function drawLine(from: Vec2, to: Vec2, color: string = "blue") {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(from.x, from.y);
  ctx.lineTo(to.x, to.y);
  ctx.stroke();
}

export function drawFace(points: Vec3[], vertices: number[][], color: string = "white") {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.beginPath();
  ctx.moveTo(points[vertices[0][0]].worldToScreen().x, points[vertices[0][0]].worldToScreen().y);
  for (let i = 0; i < vertices.length; i++) {
    // const from = points[vertices[i][0]].worldToScreen();
    const to = points[vertices[i][1]].worldToScreen();
    ctx.lineTo(to.x, to.y);
  }

  ctx.fill();
}

export function random(start?: number, end?: number) {
  if (isNaN(+start) && isNaN(+end)) return Math.random();
  if (!isNaN(+start) && isNaN(+end)) return Math.random() * start;
  return start + Math.random() * (end - start);
}

export function centerOfPoints(points: Vec3[]) {
  const sum = points.reduce((a, b) => Vec3.add(a, b), new Vec3(0, 0, 0));
  const count = points.length;

  return new Vec3(sum.x / count, sum.y / count, sum.z / count);
}

export function centerOfFace(points: Vec3[], face: number[][]) {
  const uniquePoints = new Set<number>();
  face.forEach(line => uniquePoints.add(line[0]) && uniquePoints.add(line[1]));

  return centerOfPoints([...uniquePoints].map(index => points[index]));
}

//----------------------- COLORS ---------------------------------
export function brightness(color: string, percentage: number) {
  const r = parseInt(color.substring(1, 3), 16);
  const g = parseInt(color.substring(3, 5), 16);
  const b = parseInt(color.substring(5, 7), 16);

  return `rgb(${Math.round(r * percentage)}, ${Math.round(g * percentage)}, ${Math.round(b * percentage)})`;
}
