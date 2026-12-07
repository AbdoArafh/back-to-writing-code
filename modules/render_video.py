import os
import subprocess

def frames_to_video(directory):
    # Scan directory for matching PPM frame files
    frames = sorted(
        f for f in os.listdir(directory)
        if f.startswith("frame-") and f.endswith(".ppm")
    )
    frame_count = len(frames)

    if frame_count == 0:
        raise FileNotFoundError(f"No frame-*.ppm files found in '{directory}'")

    print(f"Found {frame_count} frames in '{directory}'. Rendering video...")

    output_path = os.path.join(directory, "output.mp4")

    command = [
        "ffmpeg",
        "-y",
        "-framerate", "30",
        "-i", os.path.join(directory, "frame-%04d.ppm"),
        "-frames:v", str(frame_count),
        "-c:v", "libx264",
        "-pix_fmt", "yuv420p",
        output_path
    ]

    subprocess.run(command, check=True)

    for frame in frames:
        os.remove(os.path.join(directory, frame))

    print(f"Saved video to {output_path}")
