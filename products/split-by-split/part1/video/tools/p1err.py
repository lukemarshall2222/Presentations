# Runs the series' p1data.py (unchanged, its json.dump redirected) to get the pruning-set squared errors
# at full precision (DATA in frames.js keeps rounded points only). Writes tools/p1err.json for data.mjs.
import json, os, sys, io, contextlib
here = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(here, '..', '..', '..', 'src', 'p1data.py')).read()
src = src.replace("json.dump(D,open(", "_ = (D,(")
g = {}
with contextlib.redirect_stdout(io.StringIO()):
    exec(compile(src, 'p1data.py', 'exec'), g)
out = {'full': round(g['sse'](g['full'], g['xp'], g['rp']), 2), 'pruned': round(g['sse'](g['pr'], g['xp'], g['rp']), 2)}
json.dump(out, open(os.path.join(here, 'p1err.json'), 'w'))
print(out)
