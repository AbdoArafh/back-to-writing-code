from ast import ExtSlice
from colorsys import hsv_to_rgb
from concurrent.futures import ProcessPoolExecutor
import math
from os import listdir
import os
from modules.utils import map_value
from modules.render_video import frames_to_video

width = 720
height = 480

def draw_circles(modifier):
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

    def draw_circle(x, y, radius, starting_angle = 0.0, resolution = 100, color=(1, 1, 1)):
        for i in range(resolution):
            angle = math.pi * 2 * (i / resolution) + starting_angle

            x = int(round(math.cos(angle) * radius) + center_x)
            y = int(round(math.sin(angle) * radius) + center_y)

            set_pixel(x, y, color)

    for i in range(70):
        color = hsv_to_rgb(i / 100, 0.5, 1)
        draw_circle(center_x, center_y, i * 9, starting_angle=((i / math.pi * 4) + modifier) % math.pi * 2, color=color, resolution=int(map_value(i, 0, 70, 10, 100)))

    return pixels

os.makedirs("videos", exist_ok=True)
number_of_videos = len(listdir("videos"))

directory = f"videos/video-{str(number_of_videos + 1).zfill(2)}"

number_of_frames = 120

def render_frame(frame):
    os.makedirs(directory, exist_ok=True)
    image_file = open(f"{directory}/frame-{str(frame).zfill(4)}.ppm", "w")
    image_file.write(f"""P3
    {width} {height}
    255
    """)

    pixels = draw_circles((frame / number_of_frames) * math.pi)

    for i in range(width * height):
            pixel = pixels[i]
            image_file.write(f"{int(round(pixel[0] * 255))} {int(round(pixel[1] * 255))} {int(round(pixel[2] * 255))} ")

    image_file.close()


    print(f"Frame {frame} drawn!")

with ProcessPoolExecutor() as executor:
    executor.map(render_frame, range(number_of_frames))

frames_to_video(directory)
