#!/bin/bash
# Auditoría de rendimiento: Lighthouse (móvil con red 4G simulada y CPU 4x, y escritorio)
# sobre las mismas páginas, intercalando dos servidores para repartir la deriva.
#
# Uso: BASE_URL_A=http://127.0.0.1:4200 BASE_URL_B=http://127.0.0.1:4100 OUT=./resultados RUNS=3 \
#      ./scripts/perf/lighthouse-matrix.sh
# Requiere Chromium en /opt/pw-browsers/chromium (o cambiar CHROME) y npx.
set -u
A=${BASE_URL_A:?definir BASE_URL_A}; B=${BASE_URL_B:?definir BASE_URL_B}
OUT=${OUT:-./resultados}; RUNS=${RUNS:-3}; CHROME=${CHROME:-/opt/pw-browsers/chromium}
PAGES=${PAGES:-"es es/formacion/diplomatura es/publicaciones/biblioteca es/novedades es/observatorio"}
for r in $(seq 1 "$RUNS"); do
  for label in A B; do
    base=$([ $label = A ] && echo "$A" || echo "$B")
    for u in $PAGES; do
      n=$(echo "$u" | tr '/' '_')
      for preset in mobile desktop; do
        P=""; [ "$preset" = desktop ] && P="--preset=desktop"
        dir="$OUT/$label/r$r"; mkdir -p "$dir"
        timeout 240 npx -y lighthouse@12.6.0 "$base/$u" --quiet $P --chrome-path="$CHROME" \
          --chrome-flags="--headless=new --no-sandbox" --only-categories=performance,accessibility,best-practices,seo \
          --output=json --output-path="$dir/$n.$preset.json" >/dev/null 2>&1
      done
    done
  done
done
echo "listo: $OUT"
