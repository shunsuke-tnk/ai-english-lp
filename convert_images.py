import os
from PIL import Image

image_dir = '/Users/tanakashunsuke/AI_English_LP/src/assets/images'

for filename in os.listdir(image_dir):
    if filename.endswith('.png'):
        filepath = os.path.join(image_dir, filename)
        img = Image.open(filepath)
        webp_path = os.path.splitext(filepath)[0] + '.webp'
        img.save(webp_path, 'WEBP', quality=80)
        print(f"Converted {filename} to {os.path.basename(webp_path)}")
