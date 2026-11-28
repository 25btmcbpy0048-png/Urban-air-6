// ============================================================
// src/components/Commons/CommonsView.tsx
// Neighborhood collective pledges, live emission offsets, and broadcast ticker
// ============================================================

import { memo, useState, useMemo, useCallback, type ReactElement } from 'react';
import { useAppContext } from '@/context/useAppContext';
import { calculateCommunityOffset } from '@/lib/compute';
import { apiService } from '@/services/apiService';
import { TRANSLATIONS } from '@/lib/constants';
import { ImpactStrip } from './ImpactStrip';
import { BroadcastPanel } from './BroadcastPanel';
import { PledgeTile } from './PledgeTile';

/**
 * Commons view uniting collective emission offsets, emergency broadcast ticker,
 * and interactive neighborhood smog-reduction pledges.
 */
export const CommonsView = memo(function CommonsView(): ReactElement {
  const { pledges, togglePledge, alerts, dismissAlert, selectedZone, language } = useAppContext();

  const [aiAdvisory, setAiAdvisory] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [fallbackNotice, setFallbackNotice] = useState<string | null>(null);

  const t = TRANSLATIONS[language] ?? TRANSLATIONS['en'] ?? {};

  const collectiveMetrics = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const p of pledges) {
      counts[p.category] = p.currentParticipants;
    }
    return calculateCommunityOffset(counts);
  }, [pledges]);

  const handleGenerateAdvisory = useCallback(async () => {
    setIsGenerating(true);
    setFallbackNotice(null);
    try {
      const advisory = await apiService.generateEmergencyAdvisory(selectedZone, language);
      setAiAdvisory(advisory);
    } catch {
      setFallbackNotice('AI gateway offline — showing local emergency broadcast template.');
      setAiAdvisory(
        `URGENT NOTICE for ${selectedZone.zoneName}: AQI is ${selectedZone.aqi}. Activate indoor HEPA filtration, seal drafts, and assist vulnerable neighbors.`
      );
    } finally {
      setIsGenerating(false);
    }
  }, [selectedZone, language]);

  return (
    <section
      aria-label="Community Action and Collective Impact Hub"
      className="flex flex-col gap-6 fade-in"
    >
      <ImpactStrip
        totalCo2Kg={collectiveMetrics.totalCo2Kg}
        totalPm25Grams={collectiveMetrics.totalPm25Grams}
      />

      <BroadcastPanel
        language={language}
        aiAdvisory={aiAdvisory}
        isGenerating={isGenerating}
        fallbackNotice={fallbackNotice}
        alerts={alerts}
        onGenerateAdvisory={handleGenerateAdvisory}
        onDismissAlert={dismissAlert}
        onDismissNotice={() => setFallbackNotice(null)}
      />

      <div className="flex flex-col gap-4">
        <div>
          <h3 className="font-display text-lg font-bold text-[var(--obs-text)]">
            Neighborhood Emission Reduction Pledges
          </h3>
          <p className="text-xs text-[var(--obs-text-muted)] mt-0.5">
            Join collective community pacts to eliminate localized winter pollution hotspots.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pledges.map((pledge) => (
            <PledgeTile
              key={pledge.id}
              pledge={pledge}
              onToggle={togglePledge}
              pledgedLabel={t.pledged ?? 'Pledged Active'}
              pledgeNowLabel={t.pledgeNow ?? 'Take the Pledge'}
            />
          ))}
        </div>
      </div>
    </section>
  );
});
