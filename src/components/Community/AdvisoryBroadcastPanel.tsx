// ============================================================
// src/components/Community/AdvisoryBroadcastPanel.tsx
// Multilingual AI emergency smog advisory generator and alert list
// ============================================================

import { memo } from 'react';
import { Language, type CommunityAlert } from '@/types';

interface AdvisoryBroadcastPanelProps {
  language: Language;
  aiAdvisory: string | null;
  isGenerating: boolean;
  alerts: CommunityAlert[];
  onGenerateAdvisory: () => void;
  onDismissAlert: (id: string) => void;
}

/**
 * Renders the multilingual emergency advisory generator and active neighborhood alerts.
 */
export const AdvisoryBroadcastPanel = memo(function AdvisoryBroadcastPanel({
  language,
  aiAdvisory,
  isGenerating,
  alerts,
  onGenerateAdvisory,
  onDismissAlert,
}: AdvisoryBroadcastPanelProps) {
  return (
    <div className="bg-slate-900/60 border border-slate-700/50 rounded-3xl p-6 flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <span aria-hidden="true">📢</span> Multilingual Emergency Smog Advisories
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Live automated broadcast generation for neighborhood associations and school boards.
          </p>
        </div>

        <button
          type="button"
          onClick={onGenerateAdvisory}
          disabled={isGenerating}
          className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-500 transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500 disabled:opacity-50"
        >
          {isGenerating ? 'Synthesizing Broadcast…' : 'Generate Localized Advisory'}
        </button>
      </div>

      {aiAdvisory && (
        <section
          aria-label="Generated community advisory"
          className={`p-4 bg-slate-800/80 border border-slate-700 rounded-2xl text-slate-100 text-sm leading-relaxed ${
            language === Language.Arabic ? 'font-arabic text-right' : ''
          }`}
        >
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 mb-2">
            <span aria-hidden="true">📡</span>
            <span>Official Air Resilience Broadcast ({language.toUpperCase()}):</span>
          </div>
          <p>{aiAdvisory}</p>
        </section>
      )}

      <div className="flex flex-col gap-3">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            role="alert"
            aria-live="assertive"
            className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
              alert.severity === 'emergency'
                ? 'bg-red-950/30 border-red-500/50 text-red-200'
                : 'bg-amber-950/30 border-amber-500/50 text-amber-200'
            }`}
          >
            <div className="flex items-start gap-3">
              <span className="text-xl" aria-hidden="true">
                {alert.severity === 'emergency' ? '🚨' : '⚠️'}
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-900 border border-slate-700 text-slate-300">
                    {alert.zone}
                  </span>
                  <h4 className="font-bold text-sm text-white">{alert.headline}</h4>
                </div>
                <p className="text-xs text-slate-300 mt-1">{alert.instructions}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onDismissAlert(alert.id)}
              className="text-xs px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 self-end sm:self-center focus:outline-none focus:ring-2 focus:ring-slate-400"
            >
              Acknowledge
            </button>
          </div>
        ))}
      </div>
    </div>
  );
});
