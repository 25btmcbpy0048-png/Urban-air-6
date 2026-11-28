// ============================================================
// src/components/Indoor/DiyLab.tsx
// Numbered DIY air-filtration build guide with cost & CADR stat chips
// ============================================================

import { memo, type ReactElement } from 'react';
import { DIY_HACKS } from '@/lib/constants';
import { Chip } from '@/components/ui/Chip';

/**
 * Numbered low-cost indoor air defense lab featuring Corsi-Rosenthal Box
 * build steps and cost/CADR stat chips.
 */
export const DiyLab = memo(function DiyLab(): ReactElement {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h3 className="font-display text-lg font-bold text-[var(--obs-text)]">
          Low-Cost DIY Indoor Air Defense Lab
        </h3>
        <p className="text-xs text-[var(--obs-text-muted)] mt-0.5">
          Numbered field-tested assemblies delivering hospital-grade CADR under $40.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {DIY_HACKS.map((hack, idx) => (
          <article key={hack.id} className="obs-panel p-5 flex flex-col justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono-num text-xs font-bold px-2 py-0.5 rounded-[var(--radius-sm)] bg-[var(--obs-breath-soft)] text-[var(--obs-breath)]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <Chip>{hack.category}</Chip>
                </div>
                <Chip tone="breath">{hack.costRating}</Chip>
              </div>

              <h4 className="font-display font-bold text-sm text-[var(--obs-text)]">
                {hack.title}
              </h4>
              <p className="text-xs text-[var(--obs-text-muted)] mt-1.5 leading-relaxed">
                {hack.instructions}
              </p>
            </div>

            <div className="pt-3 border-t border-[var(--obs-border)] flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <span className="text-[var(--obs-text-muted)]">
                <strong className="text-[var(--obs-text)]">Materials:</strong> {hack.materials}
              </span>
              <Chip tone="breath">{hack.cadrDelivery}</Chip>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
});
