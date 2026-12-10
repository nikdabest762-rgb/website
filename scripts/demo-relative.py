# Makes the static export work from any sub-path (used only for the hosted preview).
import os, re, sys
root = sys.argv[1]
for d, _, fs in os.walk(root):
    for f in fs:
        p = os.path.join(d, f)
        rel_dir = os.path.relpath(d, root)
        depth = 0 if rel_dir == "." else rel_dir.count(os.sep) + 1
        up = "../" * depth
        if f.endswith(".html"):
            s = open(p, encoding="utf-8").read()
            def fix(m):
                attr, path = m.group(1), m.group(2)
                if path.startswith("//"):
                    return m.group(0)
                core, sep, rest = re.match(r"([^?#]*)([?#]?)(.*)", path[1:]).groups()
                if core == "" or core.endswith("/"):
                    core += "index.html"
                return f'{attr}="{up or "./"}{core}{sep}{rest}"'
            s = re.sub(r'\b(href|src)="(/[^"]*)"', fix, s)
            boot = ('<script>window.__CF_BASE=new URL("%s",location.href).href;'
                    'addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(!a||e.button||e.metaKey||e.ctrlKey||e.shiftKey||a.target==="_blank")return;'
                    'var h=a.getAttribute("href");if(!h||h[0]==="#"||/^[a-z]+:/i.test(h))return;var u;'
                    'if(h[0]==="/"){var m=h.match(/^\\/([^?#]*)(.*)$/);var c=m[1];if(c===""||c.slice(-1)==="/")c+="index.html";u=window.__CF_BASE+c+m[2];}else{u=a.href;}'
                    'e.preventDefault();e.stopImmediatePropagation();location.href=u;},true);</script>') % (up or "./")
            s = s.replace('"/cf-static/', '"' + (up or "./") + 'cf-static/').replace('\\"/cf-static/', '\\"' + (up or "./") + 'cf-static/')
            s = s.replace("<head>", "<head>" + boot, 1)
            open(p, "w", encoding="utf-8").write(s)
        elif f.endswith(".css"):
            s = open(p, encoding="utf-8").read().replace("url(/cf-static/static/", "url(../")
            open(p, "w", encoding="utf-8").write(s)
        elif f.startswith("webpack-") and f.endswith(".js"):
            s = open(p, encoding="utf-8").read().replace('.p="/cf-static/"', '.p=(window.__CF_BASE||"/")+"cf-static/"')
            open(p, "w", encoding="utf-8").write(s)
