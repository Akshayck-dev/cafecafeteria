import os
import glob
from PIL import Image

src_dir = "public/restaurant-sequence"
dest_dir = "public/restaurant-sequence"

png_files = glob.glob(os.path.join(src_dir, "*.png"))

def extract_number(filepath):
    filename = os.path.basename(filepath)
    num_str = filename.split('-')[-1].split('.')[0]
    return int(num_str)

png_files.sort(key=extract_number)

for i, filepath in enumerate(png_files):
    frame_number = i + 1
    new_filename = f"frame-{frame_number:04d}.webp"
    dest_path = os.path.join(dest_dir, new_filename)
    
    with Image.open(filepath) as img:
        img.save(dest_path, "webp", quality=85)
    
    # Remove original PNG to save space
    os.remove(filepath)
    
    if frame_number % 50 == 0:
        print(f"Processed {frame_number} frames...")

print(f"Total processed: {len(png_files)} frames.")
