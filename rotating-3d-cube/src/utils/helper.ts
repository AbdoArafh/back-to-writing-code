import { ctx, height, width } from "../lib/config";
import Vec2 from "./vec2";
import Vec3 from "./vec3";

export function clear() {
  ctx.fillStyle = "black";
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
