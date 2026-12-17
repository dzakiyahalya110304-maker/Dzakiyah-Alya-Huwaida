
import React from 'react';
import {
  Database,
  BarChart3,
  Globe,
  TrendingUp,
  Map,
  Calculator,
  Image as ImageIcon,
} from 'lucide-react';

import type { FallbackKind } from '../types/portfolio';

interface ProofFallbackProps {
  kind?: FallbackKind;
  containerClass?: string;
}

const FALLBACK_CONFIG: Record<
  FallbackKind,
  {
    title: string;
    subtitle: string;
    icon: React.ElementType;
    code: string[];
  }
> = {
  bigquery: {
    title: 'Google BigQuery',
    subtitle: 'SQL Data Analytics',
    icon: Database,
    code: [
      'SELECT',
      '  pizza_name,',
      '  SUM(quantity) AS total_quantity',
      'FROM sales',
      'GROUP BY pizza_name',
      'ORDER BY total_quantity DESC;',
    ],
  },

  stata: {
    title: 'Stata 17',
    subtitle: 'Panel Data Regression',
    icon: TrendingUp,
    code: [
      'xtset id year',
      'xtreg Y X1 X2 X3, fe',
      'estimates store FEM',
      'hausman FEM REM',
      'vif',
      'reg Y X1 X2 X3, robust',
    ],
  },

  googlesites: {
    title: 'Google Sites',
    subtitle: 'Katalog UMKM Dusun Padukan',
    icon: Globe,
    code: [
      'KATALOG UMKM',
      'Dusun Padukan',
      'Direktori Usaha Masyarakat',
      'Produk Lokal',
      'Informasi UMKM',
      'Potensi Ekonomi Desa',
    ],
  },

  eviews: {
    title: 'EViews 13',
    subtitle: 'Econometric Analysis',
    icon: BarChart3,
    code: [
      'equation eq01.ls Y C X1 X2 X3',
      'eq01.makeresids resid',
      'freeze(table01) eq01.output',
      'show eq01',
    ],
  },

  arcgis: {
    title: 'ArcGIS',
    subtitle: 'Spatial Mapping & Analysis',
    icon: Map,
    code: [
      'PROJECT: MALANG 2025',
      'THEMATIC RAINFALL MAP',
      '01. VERY LOW',
      '02. LOW',
      '03. HIGH',
      '04. VERY HIGH',
      'SPATIAL ANALYSIS',
    ],
  },

  spss: {
    title: 'IBM SPSS Statistics',
    subtitle: 'Multiple Linear Regression',
    icon: Calculator,
    code: [
      'REGRESSION',
      ' /DEPENDENT Y',
      ' /METHOD=ENTER X1 X2 X3.',
      'COEFFICIENTS',
      'TOLERANCE & VIF',
      'MODEL SUMMARY',
    ],
  },

  generic: {
    title: 'Project Preview',
    subtitle: 'Portfolio Documentation',
    icon: ImageIcon,
    code: [
      'PROJECT DOCUMENTATION',
      'Analysis & Research',
      'Data Processing',
      'Visualization',
      'Final Results',
    ],
  },
};

export const ProofFallback: React.FC<ProofFallbackProps> = ({
  kind = 'generic',
  containerClass = '',
}) => {
  const config = FALLBACK_CONFIG[kind] ?? FALLBACK_CONFIG.generic;
  const Icon = config.icon;

  return (
    <div
      className={`${containerClass} relative flex min-h-[220px] w-full items-center justify-center overflow-hidden rounded-xl bg-slate-950 p-5 text-slate-200`}
    >
      <div className="absolute inset-0 opacity-20">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              'linear-gradient(rgba(148,163,184,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.15) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-md">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
            <Icon size={23} />
          </div>

          <div>
            <h3 className="text-base font-bold text-white">
              {config.title}
            </h3>
            <p className="text-xs text-slate-400">
              {config.subtitle}
            </p>
          </div>
        </div>

        <div className="overflow-hidden rounded-lg border border-slate-700 bg-slate-900/90 shadow-xl">
          <div className="flex items-center gap-1.5 border-b border-slate-700 px-3 py-2">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
            <span className="ml-2 text-[10px] text-slate-500">
              project-preview
            </span>
          </div>

          <div className="space-y-2 p-4 font-mono text-xs">
            {config.code.map((line, index) => (
              <div key={index} className="flex gap-3">
                <span className="w-4 shrink-0 text-right text-slate-600">
                  {index + 1}
                </span>
                <span className="break-all text-emerald-300">
                  {line}
                </span>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-3 text-center text-[10px] tracking-wider text-slate-500">
          PROJECT DOCUMENTATION
        </p>
      </div>
    </div>
  );
};

export default ProofFallback;
