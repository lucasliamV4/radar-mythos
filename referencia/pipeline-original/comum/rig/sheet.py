import sys, glob
from PIL import Image, ImageDraw
files = sorted(glob.glob(sys.argv[1] + "/*.png")); cols = int(sys.argv[3]) if len(sys.argv) > 3 else 6
ims = [Image.open(f) for f in files]; w, h = ims[0].size; rows = (len(ims) + cols - 1) // cols
S = Image.new("RGB", (w * cols, h * rows), "black"); d = ImageDraw.Draw(S)
for i, (f, im) in enumerate(zip(files, ims)):
    x, y = (i % cols) * w, (i // cols) * h; S.paste(im, (x, y)); d.text((x + 8, y + 8), f.split("/")[-1][1:5], fill="white")
S.save(sys.argv[2])
