// ============================================================
// src/components/IAQ/RoomCadrCalculator.tsx
// Interactive Room CADR, ACH, and clean-time diagnostic calculator card
// ============================================================

import { memo } from 'react';
import { IAQ_DEFAULTS } from '@/lib/constants';
import type { IAQRoomConfig } from '@/types';

interface RoomCadrCalculatorProps {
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

/**
 * Interactive room CADR calculator with area/purifier sliders and 4-ACH diagnostics.
 */
export const RoomCadrCalculator = memo(function RoomCadrCalculator({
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
}: RoomCadrCalculatorProps) {
  return (
    <div className="bg-slate-900/70 border border-slate-700/50 rounded-3xl p-6 backdrop-blur-md flex flex-col gap-5">
      <div>
        <h2 className="text-xl font-black text-white flex items-center gap-2">
          <span aria-hidden="true">💨</span> Room CADR & Indoor Air Quality (IAQ) Calculator
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Calculate Clean Air Delivery Rate (CADR) requirements, air changes per hour (ACH), and
          purification duration.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {rooms.map((room) => {
          const isSelected = room.roomId === selectedRoomId;
          return (
            <button
              key={room.roomId}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelectRoom(room.roomId)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                isSelected
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-950/40'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700/70'
              }`}
            >
              {room.roomName}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-5 bg-slate-800/40 border border-slate-700/50 rounded-2xl p-4 flex flex-col gap-4">
          <div>
            <div className="flex justify-between text-xs font-semibold text-slate-300">
              <label htmlFor="room-area-range">Floor Area:</label>
              <span className="text-emerald-400 font-bold">{activeRoom.areaSqMeters} m²</span>
            </div>
            <input
              id="room-area-range"
              type="range"
              min="6"
              max="80"
              step="1"
              value={activeRoom.areaSqMeters}
              onChange={(e) => onAreaChange(parseFloat(e.target.value))}
              className="w-full mt-2 accent-emerald-500 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold text-slate-300">
              <label htmlFor="room-cadr-range">Purifier Clean Air Delivery Rate (CADR):</label>
              <span className="text-emerald-400 font-bold">{activeRoom.purifierCadrM3H} m³/h</span>
            </div>
            <input
              id="room-cadr-range"
              type="range"
              min="0"
              max="600"
              step="20"
              value={activeRoom.purifierCadrM3H}
              onChange={(e) => onCadrChange(parseFloat(e.target.value))}
              className="w-full mt-2 accent-emerald-500 cursor-pointer"
            />
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-4 flex flex-col justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Target CADR ({IAQ_DEFAULTS.TARGET_ACH} ACH)
            </span>
            <div className="text-2xl font-black text-white mt-2">
              {requiredCadrM3H} <span className="text-xs font-normal text-slate-400">m³/h</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-2">
              Volume: {roomVolumeM3} m³ ({activeRoom.ceilingHeightMeters}m ceiling).
            </p>
          </div>

          <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-4 flex flex-col justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Effective Air Changes
            </span>
            <div className="text-2xl font-black text-emerald-400 mt-2">
              {effectiveAch} <span className="text-xs font-normal text-slate-400">ACH</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-2">
              {effectiveAch >= IAQ_DEFAULTS.TARGET_ACH
                ? '✅ Meets hospital-grade clean room target.'
                : '⚠️ Sub-optimal air recycling rate.'}
            </p>
          </div>

          <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-4 flex flex-col justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              80% Clean Time
            </span>
            <div className="text-2xl font-black text-sky-400 mt-2">
              {purificationTimeMins > IAQ_DEFAULTS.MAX_DISPLAY_CLEAN_MINS
                ? 'No Purifier'
                : `${purificationTimeMins} mins`}
            </div>
            <p className="text-[11px] text-slate-400 mt-2">
              Time required to filter out airborne ambient particles.
            </p>
          </div>
        </div>
      </div>

      {cadrDeficit > 0 && (
        <div className="bg-amber-950/40 border border-amber-500/50 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-amber-200">
          <div className="flex items-center gap-2">
            <span className="text-lg" aria-hidden="true">
              🛠️
            </span>
            <div>
              <strong>CADR Deficit Detected:</strong> Your current setup is short by{' '}
              <strong className="text-white">{cadrDeficit} m³/h</strong>. Build a low-cost DIY
              Corsi-Rosenthal Box to achieve full {IAQ_DEFAULTS.TARGET_ACH} ACH protection!
            </div>
          </div>
        </div>
      )}
    </div>
  );
});
