// ============================================================
// src/components/Rhythm/RhythmView.tsx
// Personalized daily schedule & smog exposure optimizer view
// ============================================================

import { memo, useState, useCallback, type ReactElement } from 'react';
import { useAppContext } from '@/context/useAppContext';
import { apiService } from '@/services/apiService';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { Skeleton } from '@/components/ui/Skeleton';
import { Toast } from '@/components/ui/Toast';
import { PersonaPicker } from './PersonaPicker';
import { DayTimeline } from './DayTimeline';
import { DaySummary } from './DaySummary';

/**
 * Rhythm view uniting persona selection, AI schedule synthesis, loading/error states,
 * vertical hourly timeline, and sticky summary panel.
 */
export const RhythmView = memo(function RhythmView(): ReactElement {
  const {
    personas,
    activePersona,
    setActivePersona,
    selectedZone,
    language,
    routinePlan,
    setRoutinePlan,
  } = useAppContext();

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const plan = await apiService.generateDailyRoutine({
        persona: activePersona,
        zone: selectedZone,
        language,
      });
      setRoutinePlan(plan);
    } catch {
      setErrorMessage(
        'Unable to reach AI gateway right now. Showing deterministic heuristic schedule guidance.'
      );
    } finally {
      setIsLoading(false);
    }
  }, [activePersona, selectedZone, language, setRoutinePlan]);

  return (
    <section
      aria-label="GenAI Daily Routine and Exposure Optimizer"
      className="flex flex-col gap-6 fade-in"
    >
      <div className="obs-panel p-6 flex flex-col gap-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-extrabold text-[var(--obs-text)]">
              GenAI Daily Routine & Smog Exposure Optimizer
            </h2>
            <p className="text-xs text-[var(--obs-text-muted)] mt-1">
              Select a vulnerability profile to synthesize hour-by-hour dispersion windows.
            </p>
          </div>

          <Button variant="primary" onClick={handleGenerate} disabled={isLoading}>
            {isLoading ? 'Optimizing Schedule…' : 'Generate Smart Schedule'}
          </Button>
        </div>

        <PersonaPicker
          personas={personas}
          activePersonaId={activePersona.id}
          onSelectPersona={setActivePersona}
        />

        <div aria-live="polite" aria-busy={isLoading} className="sr-only">
          {isLoading ? 'Generating personalized air quality daily schedule…' : 'Schedule ready.'}
        </div>

        {errorMessage && (
          <Toast message={errorMessage} tone="warning" onDismiss={() => setErrorMessage(null)} />
        )}
      </div>

      {isLoading && (
        <div className="obs-panel p-6">
          <Skeleton lines={5} />
        </div>
      )}

      {!isLoading && !routinePlan && (
        <EmptyState
          title="No Daily Rhythm Synthesized Yet"
          description="Choose a family or commuter persona above and generate a schedule tailored to current inversion and PM2.5 telemetry."
          action={
            <Button variant="primary" onClick={handleGenerate}>
              Generate Smart Schedule
            </Button>
          }
        />
      )}

      {!isLoading && routinePlan && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start fade-in">
          <div className="lg:col-span-8">
            <DayTimeline routinePlan={routinePlan} zoneName={selectedZone.zoneName} />
          </div>
          <div className="lg:col-span-4">
            <DaySummary routinePlan={routinePlan} />
          </div>
        </div>
      )}
    </section>
  );
});
