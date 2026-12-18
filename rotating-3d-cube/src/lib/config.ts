const app = document.getElementById("app");

const canvas = document.createElement("canvas");
app.appendChild(canvas);

export let width = window.innerWidth;
export let height = window.innerHeight;

canvas.width = width;
canvas.height = height;

export const ctx = canvas.getContext("2d")!;

window.addEventListener("resize", () => {
  width = window.innerWidth;
  height = window.innerHeight;

  canvas.width = width;
  canvas.height = height;
})
