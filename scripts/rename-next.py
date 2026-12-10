# Rewrites the static export so assets live under /cf-static/ instead of /_next/ (for hosts that reserve "_" paths).
import os, sys
root = sys.argv[1]
os.rename(os.path.join(root, "_next"), os.path.join(root, "cf-static"))
for d, _, fs in os.walk(root):
    for f in fs:
        if f.endswith((".html", ".txt", ".js", ".css", ".json")):
            p = os.path.join(d, f)
            s = open(p, encoding="utf-8").read()
            n = s.replace("/_next/", "/cf-static/")
            if n != s:
                open(p, "w", encoding="utf-8").write(n)
