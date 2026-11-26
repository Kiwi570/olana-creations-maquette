# Détoure les photos produits sur fond blanc : remplissage depuis les bords (pixels presque blancs), bord adouci.
import sys, os
from PIL import Image, ImageFilter, ImageChops
import numpy as np
from collections import deque
src, dst = sys.argv[1], sys.argv[2]
seuil = int(sys.argv[3]) if len(sys.argv) > 3 else 244
im = Image.open(src).convert('RGB')
a = np.asarray(im).astype(np.int16)
h, w, _ = a.shape
blanc = (a.min(axis=2) >= seuil) & ((a.max(axis=2) - a.min(axis=2)) <= 14)
fond = np.zeros((h, w), bool)
q = deque()
for x in range(w):
    for y in (0, h - 1):
        if blanc[y, x] and not fond[y, x]: fond[y, x] = True; q.append((y, x))
for y in range(h):
    for x in (0, w - 1):
        if blanc[y, x] and not fond[y, x]: fond[y, x] = True; q.append((y, x))
while q:
    y, x = q.popleft()
    for dy, dx in ((1,0),(-1,0),(0,1),(0,-1)):
        ny, nx = y + dy, x + dx
        if 0 <= ny < h and 0 <= nx < w and blanc[ny, nx] and not fond[ny, nx]:
            fond[ny, nx] = True; q.append((ny, nx))
alpha = Image.fromarray(np.where(fond, 0, 255).astype(np.uint8))
alpha = alpha.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
# défrange : éclaircir le liseré blanc en assombrissant légèrement les pixels de bord
rgba = im.copy(); rgba.putalpha(alpha)
bbox = alpha.point(lambda v: 255 if v > 20 else 0).getbbox()
if bbox:
    m = 6
    bbox = (max(0, bbox[0]-m), max(0, bbox[1]-m), min(w, bbox[2]+m), min(h, bbox[3]+m))
    rgba = rgba.crop(bbox)
rgba.save(dst)
print(os.path.basename(dst), rgba.size)
