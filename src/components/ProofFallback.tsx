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
  if (kind === 'eviews') {
    return (
      <div className={`w-full h-full p-4 sm:p-5 flex flex-col justify-between bg-slate-900 text-slate-200 font-mono text-xs ${className}`}>
        <div className="flex items-center justify-between border-b border-slate-700 pb-2">
          <span className="font-semibold text-white">EViews 13 · Equation &amp; Runtun Waktu</span>
          <span className="text-[11px] text-amber-200">Adj. R² = 0.8914</span>
        </div>
        <pre className="text-[11px] leading-relaxed text-amber-200 overflow-x-auto my-auto py-2">
{`Dependent Variable: GRDP_GROWTH
Method: Least Squares | Sample: 2015Q1 2025Q4

Variable      Coefficient   Std. Error   t-Statistic   Prob.
C                1.842105     0.410211      4.490628  0.0001
INVESTMENT       0.314520     0.068410      4.597573  0.0000
INFLATION       -0.219408     0.075120     -2.920767  0.0058`}
        </pre>
        <div className="flex items-center justify-between pt-2 border-t border-slate-700 text-[11px] text-slate-400">
          <span>Durbin-Watson stat: 1.964</span>
          <span className="text-emerald-400">F-statistic: 64.28 (0.0000)</span>
        </div>
      </div>
    );
  }

  if (kind === 'stata') {
    return (
      <div className={`w-full h-full p-4 sm:p-5 flex flex-col justify-between bg-slate-950 text-slate-200 font-mono text-xs ${className}`}>
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <span className="font-semibold text-white">Stata 17 · Regresi Data Panel</span>
          <span className="text-[11px] text-amber-200">R² within = 0.7842</span>
        </div>
        <pre className="text-[11px] leading-relaxed text-emerald-300 overflow-x-auto my-auto py-2">
{`. xtreg poverty_rate ln_grdp edu_index infra_spend, fe robust

Variable    |   Coef.    Std. Err.      t    P>|t|
------------+---------------------------------------
ln_grdp     |  -2.4182     0.5120    -4.72   0.000
edu_index   |  -0.3891
