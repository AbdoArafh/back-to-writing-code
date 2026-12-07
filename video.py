from colorsys import hsv_to_rgb
import math
from os import listdir
from modules.utils import try_mkdir
from modules.render_video import frames_to_video

width = 480
height = 320

colors = {
    "white": (1, 1, 1),
    "black": (0, 0, 0)
}

pixels = [(0, 0, 0) for _ in range(width * height)]

def set_pixel(x, y, color):
    if x < 0 or x >= width or y < 0 or y >= height:
        return

    try:
        pixels[(y * width) + x] = color
    except Exception:
        print(f"indecies out range: x => {x} | y => {y}")

center_x = width / 2
center_y = height / 2

def draw_circle(x, y, radius, starting_angle = 0.0, resolution = 100, color=colors["white"]):
    for i in range(resolution):
        angle = math.pi * 2 * (i / resolution) + starting_angle

        x = int(round(math.cos(angle) * radius) + center_x)
        y = int(round(math.sin(angle) * radius) + center_y)

        set_pixel(x, y, color)

def draw_circles(modifier):
    for i in range(100):
        color = hsv_to_rgb(i / 100, 0.5, 1)
        draw_circle(center_x, center_y, i * 4, starting_angle=((i / math.pi * 4) + modifier) % math.pi * 2, color=color)

try_mkdir("videos")
number_of_videos = len(listdir("videos"))

directory = f"videos/video-{str(number_of_videos + 1).zfill(2)}"

modifier = 0
for frame in range(120):
    try_mkdir(directory)
    image_file = open(f"{directory}/frame-{str(frame).zfill(4)}.ppm", "w")
    image_file.write(f"""P3
    {width} {height}
    255
    """)

    pixels = [(0, 0, 0) for _ in range(width * height)]

    draw_circles(modifier)

    for i in range(width * height):
            pixel = pixels[i]
            image_file.write(f"{int(round(pixel[0] * 255))} {int(round(pixel[1] * 255))} {int(round(pixel[2] * 255))} ")

    image_file.close()


    print(f"Frame {frame} drawn!")

    modifier += 0.1

frames_to_video(directory)
