"""Build small gallery previews from existing assets; keep originals untouched."""
from pathlib import Path
from PIL import Image, ImageOps

root = Path(__file__).resolve().parent.parent
total = 0
count = 0
for source, target in [('image/planet-photos', 'image/previews/photos'),
                       ('textures/planets', 'image/previews/textures')]:
    output = root / target
    output.mkdir(parents=True, exist_ok=True)
    for file in sorted((root / source).iterdir()):
        if file.suffix.lower() not in {'.jpg', '.jpeg', '.png', '.gif', '.webp'}:
            continue
        with Image.open(file) as image:
            image = ImageOps.exif_transpose(image).convert('RGB')
            image.thumbnail((560, 420), Image.Resampling.LANCZOS)
            dest = output / (file.stem + '.webp')
            image.save(dest, 'WEBP', quality=82, method=4)
            total += dest.stat().st_size
            count += 1
print(f'{count} previews: {total:,} bytes; originals preserved')
