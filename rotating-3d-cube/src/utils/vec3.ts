import { height, width } from "../lib/config";
import Vec2 from "./vec2";

export default class Vec3 {
  public x: number;
  public y: number;
  public z: number;

  constructor(x: number, y: number, z: number = 1) {
    this.x = x;
    this.y = y;
    this.z = z;
  }

  worldToScreen() {
    const min = Math.min(width, height);

    let x = (this.x / this.z) * min + width / 2;
    let y = (this.y / this.z) * min + height /2;

    return new Vec2(x, y);
  }

  rotatexz(angle: number, center: Vec3 = new Vec3(0, 0, 0)) {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);

    const dx = this.x - center.x;
    const dz = this.z - center.z;

    this.x = (dx * cos + dz * sin) + center.x;
    this.z = (-dx * sin + dz * cos) + center.z;
  }

  rotatexy(angle: number, center: Vec3 = new Vec3(0, 0, 0)) {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);

    const dx = this.x - center.x;
    const dy = this.y - center.y;

    this.x = (dx * cos + dy * sin) + center.x;
    this.y = (-dx * sin + dy * cos) + center.y;
  }

  rotateyz(angle: number, center: Vec3 = new Vec3(0, 0, 0)) {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);

    const dy = this.y - center.y;
    const dz = this.z - center.z;

    this.y = (dy * cos + dz * sin) + center.y;
    this.z = (-dy * sin + dz * cos) + center.z;
  }

  static add(a: Vec3, b: Vec3) {
    return new Vec3(a.x + b.x, a.y + b.y, a.z + b.z);
  }

  normalized() {
    const length = Math.hypot(this.x, this.y, this.z);

    if (!length) return new Vec3(0, 0, 0);

    return new Vec3(this.x / length, this.y / length, this.z / length);
  }

  static dot(a: Vec3, b: Vec3) {
    return a.x * b.x + a.y * b.y + a.z * b.z;
  }

  static sub(a: Vec3, b: Vec3) {
    return new Vec3(a.x - b.x, a.y - b.y, a.z - b.z);
  }
}
