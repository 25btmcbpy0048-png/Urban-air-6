// ============================================================
// src/components/Indoor/RoomPurifier.tsx
// Interactive Room CADR calculator with live Stat cards and decay-curve SVG
// ============================================================

import { memo, type ReactElement } from 'react';
import { IAQ_DEFAULTS } from '@/lib/constants';
import type { IAQRoomConfig } from '@/types';
import { Stat } from '@/components/ui/Stat';
import { AlertIcon } from '@/components/ui/icons';

interface RoomPurifierProps {
  rooms: IAQRoomConfig[];
  activeRoom: IAQRoomConfig;
  selectedRoomId: string;
  roomVolumeM3: number;
  requiredCadrM3H: number;
  effectiveAch: number;
  purificationTimeMins: number;
  cadrDeficit: number;
  onSelectRoom: (roomId: string) => void;
  onAreaChange: (area: number) => void;
  onCadrChange: (cadr: number) => void;
}

function buildDecayCurvePath(effectiveAch: number): string {
  const points: string[] = [];
  for (let min = 0; min <= 60; min += 5) {
    const x = 16 + (min / 60) * 268;
    const remaining = Math.exp(-effectiveAch * (min / 60));
    const y = 76 - remaining * 60;
    points.push(`${min === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return points.join(' ');
}

/**
 * Room CADR calculator with live-updating diagnostic cards and exponential decay-curve SVG.
 */
export const RoomPurifier = memo(function RoomPurifier({
  rooms,
  activeRoom,
  selectedRoomId,
  roomVolumeM3,
  requiredCadrM3H,
  effectiveAch,
  purificationTimeMins,
  cadrDeficit,
  onSelectRoom,
  onAreaChange,
  onCadrChange,
}: RoomPurifierProps): ReactElement {
  const decayPath = buildDecayCurvePath(effectiveAch);

  return (
    <div className="obs-panel p-6 flex flex-col gap-5">
      <div>
        <h2 className="font-display text-xl font-extrabold text-[var(--obs-text)]">
          Room CADR & Indoor Air Quality (IAQ) Calculator
        </h2>
        <p className="text-xs text-[var(--obs-text-muted)] mt-1">
          Calculate Clean Air Delivery Rate (CADR), Air Changes per Hour (ACH), and particulate
          decay.
        </p>
      </div>

      {/* Room Selector */}
      <div className="flex flex-wrap gap-2">
        {rooms.map((room) => {
          const isSelected = room.roomId === selectedRoomId;
          return (
            <button
              key={room.roomId}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelectRoom(room.roomId)}
              className={`min-h-[44px] px-4 py-2 rounded-[var(--radius-sm)] text-xs font-semibold transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-[var(--obs-breath)] text-[var(--obs-on-breath)]'
                  : 'obs-subpanel text-[var(--obs-text-muted)] hover:text-[var(--obs-text)]'
              }`}
            >
              {room.roomName}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Sliders + Decay Curve */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="obs-subpanel p-4 flex flex-col gap-4">
            <div>
              <div className="flex justify-between text-xs font-semibold text-[var(--obs-text)]">
                <label htmlFor="room-area-range">Floor Area:</label>
                <span className="font-mono-num text-[var(--obs-breath)]">
                  {activeRoom.areaSqMeters} m²
                </span>
              </div>
              <input
                id="room-area-range"
                type="range"
                min="6"
                max="80"
                step="1"
                value={activeRoom.areaSqMeters}
                onChange={(e) => onAreaChange(parseFloat(e.target.value))}
                className="w-full mt-2 accent-[var(--obs-breath)] cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-[var(--obs-text)]">
                <label htmlFor="room-cadr-range">Purifier Clean Air Delivery Rate (CADR):</label>
                <span className="font-mono-num text-[var(--obs-breath)]">
                  {activeRoom.purifierCadrM3H} m³/h
                </span>
              </div>
              <input
                id="room-cadr-range"
                type="range"
                min="0"
                max="600"
                step="20"
                value={activeRoom.purifierCadrM3H}
                onChange={(e) => onCadrChange(parseFloat(e.target.value))}
                className="w-full mt-2 accent-[var(--obs-breath)] cursor-pointer"
              />
            </div>
          </div>

          <div className="obs-subpanel p-4">
            <div className="flex items-center justify-between text-[11px] text-[var(--obs-text-muted)] mb-2">
              <span className="font-semibold text-[var(--obs-text)]">60-Min PM2.5 Decay Curve</span>
              <span className="font-mono-num">{effectiveAch} ACH</span>
            </div>
            <span className="sr-only">
              First-order particulate decay curve at {effectiveAch} air changes per hour: 80 percent
              filtration takes{' '}
              {purificationTimeMins > IAQ_DEFAULTS.MAX_DISPLAY_CLEAN_MINS
                ? 'over 120 minutes without a purifier'
                : `${purificationTimeMins} minutes`}
              .
            </span>
            <svg
              viewBox="0 0 300 92"
              className="w-full h-20"
              aria-hidden="true"
              role="presentation"
            >
              <line
                x1="16"
                y1="76"
                x2="284"
                y2="76"
                stroke="var(--obs-border-strong)"
                strokeWidth="1"
              />
              <path
                d={decayPath}
                fill="none"
                stroke="var(--obs-breath)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <text
                x="16"
                y="88"
                fontSize="9"
                fill="var(--obs-text-subtle)"
                className="font-mono-num"
              >
                0m
              </text>
              <text
                x="268"
                y="88"
                fontSize="9"
                fill="var(--obs-text-subtle)"
                className="font-mono-num"
              >
                60m
              </text>
            </svg>
          </div>
        </div>

        {/* Diagnostic Metrics */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Stat
            label={`Target CADR (${IAQ_DEFAULTS.TARGET_ACH} ACH)`}
            value={requiredCadrM3H}
            unit="m³/h"
            note={`Volume: ${roomVolumeM3} m³ (${activeRoom.ceilingHeightMeters}m ceiling).`}
          />
          <Stat
            label="Effective Air Changes"
            value={effectiveAch}
            unit="ACH"
            accentClass={
              effectiveAch >= IAQ_DEFAULTS.TARGET_ACH
                ? 'text-[var(--obs-breath)]'
                : 'text-[var(--aqi-moderate)]'
            }
            note={
              effectiveAch >= IAQ_DEFAULTS.TARGET_ACH
                ? 'Meets 4 ACH clean-room target.'
                : 'Below 4 ACH target rate.'
            }
          />
          <Stat
            label="80% Clean Time"
            value={
              purificationTimeMins > IAQ_DEFAULTS.MAX_DISPLAY_CLEAN_MINS
                ? 'No Purifier'
                : `${purificationTimeMins}m`
            }
            note="Time to clear 80% of indoor PM2.5."
          />
        </div>
      </div>

      {cadrDeficit > 0 && (
        <div className="bg-[var(--aqi-moderate)]/10 border border-[var(--aqi-moderate)]/40 rounded-[var(--radius-md)] p-4 flex items-center gap-2.5 text-xs text-[var(--obs-text)]">
          <AlertIcon className="w-4 h-4 text-[var(--aqi-moderate)] shrink-0" />
          <div>
            <strong>CADR Deficit Detected:</strong> Short by{' '}
            <span className="font-mono-num font-bold">{cadrDeficit} m³/h</span>. Build a DIY
            Corsi-Rosenthal Box below to reach {IAQ_DEFAULTS.TARGET_ACH} ACH.
          </div>
        </div>
      )}
    </div>
  );
});
