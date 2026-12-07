# glyphs.py <font> <out.json>: D and G of Caveat at weight 600 as SVG paths, placed side by side in a 32 x 32 box
import json, sys
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
f = instantiateVariableFont(TTFont(sys.argv[1]), {"wght": 700})
gs = f.getGlyphSet(); cmap = f.getBestCmap(); upm = f['head'].unitsPerEm
names = [cmap[ord('D')], cmap[ord('G')]]
x, boxes = 0, []
for n in names:
    bp = BoundsPen(gs); gs[n].draw(bp); b = bp.bounds
    boxes.append((n, x, b)); x += gs[n].width - 20      # a touch tighter than the font's own spacing
xmin = min(bx + b[0] for _, bx, b in boxes); xmax = max(bx + b[2] for _, bx, b in boxes)
ymin = min(b[1] for _, _, b in boxes); ymax = max(b[3] for _, _, b in boxes)
size, pad = 32, 4
s = (size - 2 * pad) / max(xmax - xmin, ymax - ymin)
ox = (size - (xmax - xmin) * s) / 2; oy = (size - (ymax - ymin) * s) / 2
out = {}
for n, bx, b in boxes:
    pen = SVGPathPen(gs)
    gs[n].draw(TransformPen(pen, (s, 0, 0, -s, ox + (bx - xmin) * s, size - oy + ymin * s)))
    out[n] = pen.getCommands()
out['scale'] = s
json.dump(out, open(sys.argv[2], 'w'), indent=1)
print(names, 'scale', round(s, 5))
