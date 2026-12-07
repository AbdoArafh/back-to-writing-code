from colorsys import hsv_to_rgb
import math
from time import time

image_file = open(f"output/output-{int(time())}.ppm", "w");

width = 480
height = 320

colors = {
    "white": (1, 1, 1),
    "black": (0, 0, 0)
}

image_file.write(f"""P3
{width} {height}
255
""")

pixels = [(0, 0, 0) for _ in range(width * height)]

def set_pixel(x, y, color):
    if x < 0 or x >= width or y < 0 or y >= height:
        return

    try:
        pixels[(y * width) + x] = color
    except Exception:
        print(f"indecies out range: x => {x} | y => {y}")

# for i in range(width):
#     for j in range(height):
#         def set_pixel(value): pixels[i][j] = value

#         if random() > 0.5:
#             set_pixel(colors["white"])


center_x = width / 2
center_y = height / 2

def draw_circle(x, y, radius, starting_angle = 0.0, resolution = 100, color=colors["white"]):
    for i in range(resolution):
        angle = math.pi * 2 * (i / resolution) + starting_angle

        x = int(round(math.cos(angle) * radius) + center_x)
        y = int(round(math.sin(angle) * radius) + center_y)

        set_pixel(x, y, color)

for i in range(100):
    color = hsv_to_rgb(i / 100, 0.5, 1)
    draw_circle(center_x, center_y, i * 4, starting_angle=i / math.pi * 4, color=color)

for i in range(width * height):
        pixel = pixels[i]
        image_file.write(f"{int(round(pixel[0] * 255))} {int(round(pixel[1] * 255))} {int(round(pixel[2] * 255))} ")

image_file.close()
