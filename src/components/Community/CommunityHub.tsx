// ============================================================
// src/components/Community/CommunityHub.tsx
// Neighborhood collective pledges, live emission offsets, and multilingual advisories
// Per PROBLEM_ALIGNMENT.md §1.5 & ACCESSIBILITY.md §7
// ============================================================

import { memo, useState, useMemo, useCallback } from 'react';
import { useAppContext } from '@/context/useAppContext';
import { calculateCommunityOffset } from '@/lib/compute';
import { apiService } from '@/services/apiService';
import { TRANSLATIONS } from '@/lib/constants';
import { PledgeCard } from './PledgeCard';
import { CollectiveImpactBanner } from './CollectiveImpactBanner';
import { AdvisoryBroadcastPanel } from './AdvisoryBroadcastPanel';

/**
 * Community action hub displaying collective emission offsets, localized emergency
 * broadcasts, and household smog-abatement pledges.
 */
export const CommunityHub = memo(function CommunityHub() {
  const { pledges, togglePledge, alerts, dismissAlert, selectedZone, language } = useAppContext();

  const [aiAdvisory, setAiAdvisory] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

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
    try {
      const advisory = await apiService.generateEmergencyAdvisory(selectedZone, language);
      setAiAdvisory(advisory);
    } catch {
      setAiAdvisory(
        `URGENT NOTICE for ${selectedZone.zoneName}: AQI is ${selectedZone.aqi}. Please activate indoor filtration, seal doors, and assist vulnerable neighbors.`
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
      <CollectiveImpactBanner
        totalCo2Kg={collectiveMetrics.totalCo2Kg}
        totalPm25Grams={collectiveMetrics.totalPm25Grams}
      />

      <AdvisoryBroadcastPanel
        language={language}
        aiAdvisory={aiAdvisory}
        isGenerating={isGenerating}
        alerts={alerts}
        onGenerateAdvisory={handleGenerateAdvisory}
        onDismissAlert={dismissAlert}
      />

      <div className="flex flex-col gap-4">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <span aria-hidden="true">🤝</span> Neighborhood Emission Reduction Pledges
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Join collective community pacts to eliminate localized winter pollution hotspots.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pledges.map((pledge) => (
            <PledgeCard
              key={pledge.id}
              pledge={pledge}
              onToggle={togglePledge}
              pledgedLabel={t.pledged || 'Pledged Active'}
              pledgeNowLabel={t.pledgeNow || 'Take the Pledge'}
            />
          ))}
        </div>
      </div>
    </section>
  );
});
