# Auditoría de rendimiento — diciembre 2026

Rama: `perf/auditoria-rendimiento`, creada desde `46698e0`. No se hizo merge a `main`.
Medición reproducible: `scripts/perf/lighthouse-matrix.sh` y `scripts/perf/aggregate.py`.

## Método

- **Herramientas.** Chrome DevTools MCP no estaba disponible en la sesión. Se usaron
  Lighthouse 12.6 y Chromium (Playwright), que son las fuentes de las mismas métricas.
- **Condiciones.** Móvil: Lighthouse por defecto (red 4G simulada, CPU 4× más lenta).
  Escritorio: preset `desktop`. Las dos versiones se sirvieron en puertos distintos
  con `next start` y se midieron intercaladas para repartir la deriva de la máquina.
- **Repeticiones.** Tres completas en las cinco páginas. En móvil, cuatro adicionales
  en las tres páginas donde había señales de regresión (siete en total).
- **Páginas.** Portada, Diplomatura, Biblioteca, Novedades y Observatorio, en español.
- **Lectura de los datos.** Una diferencia se considera clara solo si los rangos
  individuales de las dos versiones no se solapan. La variación del LCP móvil en esta
  máquina es de 300 a 600 ms entre ejecuciones; por eso casi todas las diferencias de
  tiempo quedan dentro del ruido.

## Resultados (medianas; rangos entre paréntesis)

### Peso descargado (determinista, sin ruido)

| Página | Móvil original → cambios | Escritorio original → cambios |
|---|---|---|
| Portada | 378 → 359 KB (−19) | 365 → 355 KB (−10) |
| Diplomatura | 330 → 311 KB (−19) | 368 → 351 KB (−17) |
| Biblioteca | 366 → 347 KB (−19) | 536 → 518 KB (−18) |
| Novedades | 352 → 332 KB (−20) | 410 → 393 KB (−17) |
| Observatorio | 368 → 323 KB (−45) | 358 → 341 KB (−17) |

El JavaScript descargado no cambia (160 KB en portada, 162 KB en Biblioteca).

### LCP móvil (ms)

| Página | Original | Cambios | ¿Diferencia clara? |
|---|---|---|---|
| Portada (n=3) | 3263 (3252–3265) | 2575 (2559–3198) | Sí, rangos separados. Mejora ≈ −690 ms. |
| Diplomatura (n=7) | 3108 (2488–3129) | 3031 (2409–3044) | No, solapados |
| Biblioteca (n=7) | 3158 (2563–3204) | 3118 (3092–3180) | No, solapados |
| Novedades (n=7) | 3088 (2483–3100) | 3015 (2410–3036) | No, solapados |
| Observatorio (n=3) | 3079 (2413–3081) | 2340 (2335–2963) | No, solapados |

### TBT móvil (ms)

| Página | Original | Cambios | ¿Diferencia clara? |
|---|---|---|---|
| Portada (n=3) | 59 (46–61) | 53 (48–55) | No |
| Diplomatura (n=7) | 66 (44–70) | 60 (49–67) | No |
| Biblioteca (n=7) | 52 (48–72) | 60 (52–74) | No |
| Novedades (n=7) | 52 (46–57) | 52 (51–63) | No |
| Observatorio (n=3) | 48 (44–50) | 53 (49–65) | No |

### Puntuación de rendimiento

Móvil: portada 93 → 97; Observatorio 94 → 98; el resto sin cambio (94). Escritorio:
100 en todas, antes y después. Accesibilidad, buenas prácticas y SEO sin cambios.
CLS: 0 en todas las páginas, antes y después.

### Equivalencia visual

Se compararon 24 capturas de página completa (claro y oscuro, 390 y 1440 px, seis
páginas), original frente a cambios. Cuatro son idénticas píxel a píxel. En las demás,
las diferencias se limitan al logo de la cabecera y del pie: el navegador ahora usa una
variante más pequeña del mismo archivo y el remuestreo cambia los píxeles de los bordes.
La diferencia media es de 0,014 sobre 255 (peor página: 0,059). Visualmente el logo es
el mismo; se verificó con un recorte ampliado.

## Cambios implementados

1. **Logo de la cabecera** (`src/components/layout/Header.tsx`): `sizes="54px"` en ambas
   versiones. Sin este atributo Next pedía variantes de 640 y 828 px para una imagen que
   se muestra a 54 px. El logo claro baja de 7 KB a 2 KB.
2. **Logo del pie** (`src/components/layout/Footer.tsx`): `sizes="120px"`. Antes pedía
   hasta 640 px para un logo de unos 120 px.
3. **Copia ordenada** (`src/lib/novedades/index.ts`): `toSorted` en lugar de
   `[...arr].sort()`. Lo detectó `modern-web-guidance legacy-scan` (regla
   `js/copying-array-methods`). No cambia el resultado ni el rendimiento medible; el
   `browserslist` por defecto de Next (Chrome 111, Safari 16.4) ya soporta `toSorted`, y
   `tsconfig` incluye ES2023.

## Hallazgo descartado: carga diferida de las versiones ocultas del logo

Las versiones oscuras del logo están ocultas con el tema claro. Probé cargarlas de forma
diferida (`loading="lazy"`), en cabecera y en la portada. Resultado (siete mediciones):

- El TBT móvil pasó de ~50 ms a 102–117 ms en Diplomatura, Biblioteca y Novedades.
- Con `priority` restaurado en esas versiones, el TBT volvió a 58–61 ms.
- Con `fetchpriority="low"`, que recomienda la guía `optimize-image-priority` de
  Modern Web Guidance, el TBT medio subió a 94–95 ms en dos páginas con rangos amplios.

Se descartaron ambas alternativas. El ahorro de bytes que aportaba la carga diferida no
justifica el costo en el hilo principal. No se aisló el mecanismo exacto. Quedó como
evidencia en el informe para no repetir la prueba sin datos nuevos.

## Lo que no se cambió y por qué

- **Polyfills de 14 KB en el bundle compartido** (`Array.prototype.at`, `flat`,
  `Object.hasOwn`…). Los inyecta Next. Su `browserslist` por defecto ya apunta a Chrome
  111+, así que configurar objetivos no los elimina. Requiere tocar el comportamiento
  interno de Next: no se hizo.
- **CSS bloqueante de 10 KB** (≈10 ms estimados). Impacto pequeño; se deja.
- **Biblioteca en escritorio: 296 KB de JavaScript** (Three.js). Se carga solo cuando la
  escena está cerca de la pantalla, y la escena es una función aprobada. Dividirla más
  es posible pero no se hizo para no tocar la funcionalidad.
- **28 KB de JavaScript sin usar en el bundle compartido.** No se investigó con un
  analizador de bundles; queda como pendiente.

## Pruebas de no regresión

- `bun run typecheck`: OK.
- `bun run check:i18n`: OK (10 datasets, 3 idiomas).
- `bun run build`: OK, 167 páginas.
- Navegación de escritorio y móvil, microinteracciones (flecha, desplegables, índice
  lateral, teclado y movimiento reducido), pestañas del Simposio y preguntas frecuentes:
  mismos resultados que antes de la auditoría.
- `bun run lint`: **falla en la línea base también**. El script usa `next lint`, que Next
  16 retiró. No se corrigió en esta rama.

## Pendiente

1. **Datos de campo.** Lighthouse simula la red y tiene ruido de ±300–600 ms en LCP. Para
   confirmar la mejora de LCP hace falta Speed Insights de Vercel (usuarios reales).
2. Investigar los 28 KB sin usar del bundle compartido con un analizador de bundles.
3. Decidir si se acepta el soporte mínimo que fija Next por defecto, o si se revisa.
4. Corregir el script `lint` (`eslint` directo, como ya hizo la rama de Codex).
