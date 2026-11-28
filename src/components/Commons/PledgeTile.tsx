// ============================================================
// src/components/Commons/PledgeTile.tsx
// Interactive neighborhood pledge card with check animation & native progress
// ============================================================

import { memo, type ReactElement } from 'react';
import type { CommunityPledge } from '@/types';
import { Chip } from '@/components/ui/Chip';
import { CheckIcon } from '@/components/ui/icons';

interface PledgeTileProps {
  pledge: CommunityPledge;
  onToggle: (pledgeId: string) => void;
  pledgedLabel: string;
  pledgeNowLabel: string;
}

/**
 * Interactive household smog-reduction pledge tile with check state and native progress bar.
 */
export const PledgeTile = memo(function PledgeTile({
  pledge,
  onToggle,
  pledgedLabel,
  pledgeNowLabel,
}: PledgeTileProps): ReactElement {
  const progress = Math.min(
    100,
    Math.round((pledge.currentParticipants / pledge.targetParticipants) * 100)
  );

  return (
    <div
      className={`obs-panel p-5 flex flex-col justify-between gap-4 transition-colors ${
        pledge.userPledged ? 'border-[var(--obs-breath)]' : ''
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <Chip tone={pledge.userPledged ? 'breath' : 'neutral'}>
            {pledge.category.replace('-', ' ')}
          </Chip>
          {pledge.userPledged && <Chip tone="breath">Active</Chip>}
        </div>

        <h3 className="font-display font-bold text-base text-[var(--obs-text)] mt-3 leading-snug">
          {pledge.title}
        </h3>
        <p className="text-xs text-[var(--obs-text-muted)] mt-1.5 leading-relaxed">
          {pledge.impactDescription}
        </p>
      </div>

      <div className="flex flex-col gap-2.5">
        <div className="flex justify-between text-xs text-[var(--obs-text-muted)]">
          <span>
            Participation:{' '}
            <strong className="font-mono-num text-[var(--obs-text)]">
              {pledge.currentParticipants}
            </strong>{' '}
            / <span className="font-mono-num">{pledge.targetParticipants}</span> households
          </span>
          <span className="font-mono-num font-bold text-[var(--obs-breath)]">{progress}%</span>
        </div>

        <progress
          className="w-full h-2 rounded-full overflow-hidden accent-[var(--obs-breath)] bg-[var(--obs-elevated)]"
          value={pledge.currentParticipants}
          max={pledge.targetParticipants}
          aria-label={`${pledge.title} progress`}
        />

        <div className="flex items-center justify-between pt-3 border-t border-[var(--obs-border)] mt-1">
          <span className="text-xs text-[var(--obs-text-muted)]">
            Est. Relief:{' '}
            <strong className="font-mono-num text-[var(--obs-text)]">
              ~{pledge.estimatedEmissionReductionKg} kg CO₂ / wk
            </strong>
          </span>

          <button
            type="button"
            onClick={() => onToggle(pledge.id)}
            aria-pressed={pledge.userPledged}
            className={`inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-[var(--radius-sm)] text-xs font-semibold transition-colors cursor-pointer ${
              pledge.userPledged
                ? 'bg-[var(--obs-breath)] text-[var(--obs-on-breath)]'
                : 'obs-subpanel text-[var(--obs-text)] hover:border-[var(--obs-border-strong)]'
            }`}
          >
            {pledge.userPledged && <CheckIcon className="w-3.5 h-3.5" />}
            <span>{pledge.userPledged ? `Cancel Pledge (${pledgedLabel})` : pledgeNowLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
});
