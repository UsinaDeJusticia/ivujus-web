"""Medianas y rangos de las mediciones de lighthouse-matrix.sh.

Uso: python3 aggregate.py <carpeta_resultados> [A B]   (A y B son las etiquetas de cada versión)
Compara las carpetas <resultados>/A/r*/ y <resultados>/B/r*/ por página y preset.
Una diferencia solo se considera clara si los rangos individuales no se solapan.
"""
import glob, json, os, statistics as st, sys

ROOT = sys.argv[1]
LA, LB = (sys.argv[2], sys.argv[3]) if len(sys.argv) > 3 else ('A', 'B')
PAGES = ['es', 'es_formacion_diplomatura', 'es_publicaciones_biblioteca', 'es_novedades', 'es_observatorio']

def metrics(path):
    j = json.load(open(path)); a = j['audits']; c = j['categories']
    items = a['network-requests']['details']['items']
    return {
        'perf': c['performance']['score'] * 100,
        'lcp': a['largest-contentful-paint']['numericValue'],
        'fcp': a['first-contentful-paint']['numericValue'],
        'tbt': a['total-blocking-time']['numericValue'],
        'cls': a['cumulative-layout-shift']['numericValue'],
        'kb': sum(i.get('transferSize', 0) for i in items) / 1024,
        'js': sum(i.get('transferSize', 0) for i in items if i.get('resourceType') == 'Script') / 1024,
    }

for preset in ['mobile', 'desktop']:
    for p in PAGES:
        runs = {}
        for lab in (LA, LB):
            runs[lab] = [metrics(f) for f in sorted(glob.glob(os.path.join(ROOT, lab, 'r*', f'{p}.{preset}.json')))]
        if not runs[LA] or not runs[LB]:
            continue
        print(f'\n{preset} {p} (n={len(runs[LA])}/{len(runs[LB])})')
        for k in ['perf', 'lcp', 'fcp', 'tbt', 'cls', 'kb', 'js']:
            a = [r[k] for r in runs[LA]]; b = [r[k] for r in runs[LB]]
            sep = 'separados' if max(b) < min(a) or min(b) > max(a) else 'solapados'
            print(f'  {k:4} {LA}: {st.median(a):9.3f} [{min(a):.3f}-{max(a):.3f}]  {LB}: {st.median(b):9.3f} [{min(b):.3f}-{max(b):.3f}]  {sep}')
