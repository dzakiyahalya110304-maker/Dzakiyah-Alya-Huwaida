```tsx
import React from 'react';
import { ImageOff } from 'lucide-react';
import { FallbackKind } from '../types/portfolio';

interface ProofFallbackProps {
  kind?: FallbackKind;
  title: string;
  className?: string;
}

export const ProofFallback: React.FC<ProofFallbackProps> = ({
  kind = 'generic',
  title,
  className = '',
}) => {
  const containerClass = 'w-full h-full p-4 sm:p-5 flex flex-col justify-between ' + className;

  if (kind === 'eviews') {
    return (
      <div className={`${containerClass} bg-slate-900 text-slate-200 font-mono text-xs`}>
        <div className="border-b border-slate-700 pb-2 font-semibold text-white">
          EViews 13 · Equation &amp; Runtun Waktu
        </div>
        <pre className="text-[11px] leading-relaxed text-amber-200 overflow-x-auto my-auto py-2">
{`Dependent Variable: GRDP_GROWTH
Method: Least Squares

Variable      Coefficient   Std. Error
C                1.842105     0.410211
INVESTMENT       0.314520     0.068410
INFLATION       -0.219408     0.075120`}
        </pre>
        <div className="border-t border-slate-700 pt-2 text-emerald-400">
          F-statistic: 64.28
        </div>
      </div>
    );
  }

  if (kind === 'stata') {
    return (
      <div className={`${containerClass} bg-slate-950 text-slate-200 font-mono text-xs`}>
        <div className="border-b border-slate-800 pb-2 font-semibold text-white">
          Stata 17 · Regresi Data Panel
        </div>
        <pre className="text-[11px] leading-relaxed text-emerald-300 overflow-x-auto my-auto py-2">
{`. xtreg poverty_rate ln_grdp edu_index infra_spend, fe robust

Variable    | Coef.    Std. Err.     t
------------+---------------------------
ln_grdp     | -2.4182    0.5120    -4.72
edu_index   | -0.3891    0.0945    -4.12
infra_spend | -0.1420    0.0481    -2.95`}
        </pre>
        <div className="border-t border-slate-800 pt-2 text-emerald-400">
          Model Efek Tetap
        </div>
      </div>
    );
  }

  if (kind === 'bigquery') {
    return (
      <div className={`${containerClass} bg-[#090E1A] text-slate-200 font-mono text-xs`}>
        <div className="border-b border-slate-800 pb-2 font-semibold text-white">
          Google Cloud BigQuery · SQL
        </div>
        <pre className="text-[11px] leading-relaxed text-sky-300 overflow-x-auto my-auto py-2">
{`SELECT
  A.pizza_name,
  SUM(A.quantity) AS total_quantity
FROM \`pizza_sales.order_details\` AS A
GROUP BY A.pizza_name
ORDER BY total_quantity DESC;`}
        </pre>
        <div className="border-t border-slate-800 pt-2 text-emerald-400">
          Kueri selesai
        </div>
      </div>
    );
  }

  if (kind === 'googlesites') {
    return (
      <div className={`${containerClass} bg-slate-50 text-slate-900`}>
        <div className="border-b border-slate-200 pb-2 text-xs font-bold">
          Google Sites · Katalog UMKM Dusun Padukan
        </div>
        <div className="my-auto space-y-2">
          <p className="text-sm font-bold">
            Katalog UMKM Dusun Padukan
          </p>
          <p className="text-xs text-slate-600">
            Halaman beranda, navigasi direktori, dan profil usaha mikro lokal.
          </p>
        </div>
        <div className="border-t border-slate-200 pt-2 text-[11px] text-slate-500">
          sites.google.com
        </div>
      </div>
    );
  }

  if (kind === 'arcgis') {
    return (
      <div className={`${containerClass} bg-slate-950 text-slate-100`}>
        <div className="border-b border-slate-700 pb-2 text-xs font-bold">
          ArcGIS · Analisis Spasial
        </div>
        <div className="my-auto space-y-3">
          <div className="grid grid-cols-3 gap-2">
            <div className="h-14 rounded bg-emerald-900 border border-emerald-700 flex items-center justify-center text-xs">
              Zona 1
            </div>
            <div className="h-14 rounded bg-emerald-700 border border-emerald-500 flex items-center justify-center text-xs">
              Zona 2
            </div>
            <div className="h-14 rounded bg-amber-700 border border-amber-500 flex items-center justify-center text-xs">
              Zona 3
            </div>
          </div>
          <p className="text-sm font-semibold">
            Peta dan Visualisasi Geospasial
          </p>
          <p className="text-xs text-slate-400">
            Pemetaan wilayah, pengolahan data spasial, dan analisis geografis menggunakan ArcGIS.
          </p>
        </div>
        <div className="border-t border-slate-700 pt-2 text-[11px] text-slate-400">
          GIS · Spatial Analysis
        </div>
      </div>
    );
  }

  if (kind === 'spss') {
    return (
      <div className={`${containerClass} bg-slate-950 text-slate-100 font-mono text-xs`}>
        <div className="border-b border-slate-700 pb-2 font-semibold text-white">
          IBM SPSS Statistics
        </div>
        <pre className="text-[11px] leading-relaxed text-sky-300 overflow-x-auto my-auto py-2">
{`DESCRIPTIVE STATISTICS

Variable       N       Mean      Std. Dev.
-------------------------------------------
Variable 1     100     45.32       8.421
Variable 2     100     52.18       9.315
Variable 3     100     61.45       7.824

CORRELATIONS

Pearson Correlation
Sig. (2-tailed)
N = 100`}
        </pre>
        <div className="border-t border-slate-700 pt-2 text-emerald-400">
          SPSS Output · Statistical Analysis
        </div>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={title}
      className={`w-full h-full flex flex-col items-center justify-center bg-zinc-100 dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400 p-6 text-center ${className}`}
    >
      <ImageOff
        className="w-6 h-6 mb-2 opacity-60"
        strokeWidth={1.5}
      />
      <span className="text-xs font-medium text-zinc-600 dark:text-zinc-300 max-w-[28ch] line-clamp-2">
        {title || 'Belum ada foto'}
      </span>
    </div>
  );
};
```
