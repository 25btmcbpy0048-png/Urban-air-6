// ============================================================
// src/components/Rhythm/PersonaPicker.tsx
// Illustrated persona selector cards with custom SVG icons
// ============================================================

import { memo, type ReactElement } from 'react';
import type { PersonaProfile } from '@/types';
import { Chip } from '@/components/ui/Chip';
import { PersonaIcon } from '@/components/ui/icons';

interface PersonaPickerProps {
  personas: PersonaProfile[];
  activePersonaId: string;
  onSelectPersona: (persona: PersonaProfile) => void;
}

/**
 * Illustrated persona selector grid for personalized smog-defense routine generation.
 */
export const PersonaPicker = memo(function PersonaPicker({
  personas,
  activePersonaId,
  onSelectPersona,
}: PersonaPickerProps): ReactElement {
  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="text-xs font-semibold text-[var(--obs-text-muted)] mb-1">
        Target Family & Commuter Persona:
      </legend>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {personas.map((persona) => {
          const isSelected = persona.id === activePersonaId;
          return (
            <button
              key={persona.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelectPersona(persona)}
              className={`p-4 rounded-[var(--radius-md)] border text-left transition-all cursor-pointer flex items-start gap-3.5 ${
                isSelected
                  ? 'bg-[var(--obs-elevated)] border-[var(--obs-breath)] ring-1 ring-[var(--obs-breath)]/40'
                  : 'bg-[var(--obs-elevated)]/50 border-[var(--obs-border)] hover:border-[var(--obs-border-strong)]'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-[var(--radius-sm)] flex items-center justify-center shrink-0 ${
                  isSelected
                    ? 'bg-[var(--obs-breath-soft)] text-[var(--obs-breath)]'
                    : 'bg-[var(--obs-surface)] text-[var(--obs-text-muted)]'
                }`}
              >
                <PersonaIcon subCategory={persona.subCategory} className="w-6 h-6" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-bold text-sm text-[var(--obs-text)] truncate">
                    {persona.name}
                  </span>
                  <Chip tone={persona.sensitivityLevel === 'high' ? 'danger' : 'warning'}>
                    {persona.sensitivityLevel}
                  </Chip>
                </div>
                <p className="text-xs text-[var(--obs-text-muted)] mt-1 line-clamp-2 leading-relaxed">
                  {persona.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
});
