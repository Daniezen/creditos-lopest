import type { Pesos } from "./inputs";

/**
 * Spanish short-text formatting used by agenda and avisos.
 *
 * Grouping is done by hand instead of `toLocaleString("es-CO")` on purpose: the `es`
 * CLDR data uses minimumGroupingDigits = 2, so 5000 renders as "5000" while 50000 renders
 * as "50.000", and the output can also vary with the ICU build of the runtime. The canvas
 * always groups ("$ 32.000"), so a deterministic formatter keeps tests and UI identical.
 * The minus sign is U+2212, as in the canvas ("−$ 1.499.000").
 */
function agrupar(entero: number): string {
  return String(entero).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

/**
 * Colombian pesos, always in full: "$ 1.787.000", "−$ 1.499.000", and the
 * cents when there are any ("$ 1.735.912,50"). The father asked for full
 * pesos everywhere (2-dic-2026): no "1,6 M" or "631 mil" abbreviations.
 * Cents are computed in integers (no float drift).
 */
export function pesos(n: Pesos): string {
  const centavos = Math.round(Math.abs(n) * 100);
  const entero = Math.floor(centavos / 100);
  const resto = centavos % 100;
  const texto = agrupar(entero) + (resto ? `,${String(resto).padStart(2, "0")}` : "");
  return (n < 0 ? "−$ " : "$ ") + texto;
}

/** "1 crédito" / "3 créditos". */
export function plural(
  n: number,
  singular: string,
  pluralForma = `${singular}s`,
): string {
  return `${n} ${n === 1 ? singular : pluralForma}`;
}
