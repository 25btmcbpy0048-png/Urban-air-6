// ============================================================
// src/components/IAQ/IAQCenter.tsx
// Indoor Air Quality (IAQ), Room CADR Calculator, and Low-Cost DIY Hack Center
// Per PROBLEM_ALIGNMENT.md §1.4 & EFFICIENCY.md §2
// ============================================================

import { memo, useState, useMemo, useCallback } from 'react';
import { useAppContext } from '@/context/useAppContext';
import {
  calculateRoomVolume,
  calculateRequiredCADR,
  estimatePurificationTime,
} from '@/lib/compute';
import { IAQ_DEFAULTS } from '@/lib/constants';
import { RoomCadrCalculator } from './RoomCadrCalculator';
import { WindowSchedule } from './WindowSchedule';
import { DIYHackGrid } from './DIYHackGrid';

/**
 * Indoor Air Quality center combining room CADR diagnostics, natural ventilation
 * window scheduling, and low-cost DIY air-cleaning guides.
 */
export const IAQCenter = memo(function IAQCenter() {
  const { rooms, updateRoom, selectedZone } = useAppContext();
  const [selectedRoomId, setSelectedRoomId] = useState<string>(rooms[0]?.roomId ?? '');

  const activeRoom = useMemo(() => {
    const found = rooms.find((r) => r.roomId === selectedRoomId) ?? rooms[0];
    if (!found) {
      throw new Error('At least one IAQRoomConfig must be configured');
    }
    return found;
  }, [rooms, selectedRoomId]);

  const roomVolumeM3 = useMemo(
    () => calculateRoomVolume(activeRoom.areaSqMeters, activeRoom.ceilingHeightMeters),
    [activeRoom.areaSqMeters, activeRoom.ceilingHeightMeters]
  );

  const requiredCadrM3H = useMemo(
    () => calculateRequiredCADR(roomVolumeM3, IAQ_DEFAULTS.TARGET_ACH),
    [roomVolumeM3]
  );

  const effectiveAch = useMemo(() => {
    if (activeRoom.purifierCadrM3H <= 0) return IAQ_DEFAULTS.PASSIVE_ACH;
    return Math.round((activeRoom.purifierCadrM3H / roomVolumeM3) * 10) / 10;
  }, [activeRoom.purifierCadrM3H, roomVolumeM3]);

  const purificationTimeMins = useMemo(() => {
    if (activeRoom.purifierCadrM3H <= 0) return IAQ_DEFAULTS.NO_PURIFIER_SENTINEL_MINS;
    return estimatePurificationTime(
      roomVolumeM3,
      activeRoom.purifierCadrM3H,
      IAQ_DEFAULTS.CLEAN_TARGET_RATIO
    );
  }, [roomVolumeM3, activeRoom.purifierCadrM3H]);

  const cadrDeficit = Math.max(0, requiredCadrM3H - activeRoom.purifierCadrM3H);

  const handleAreaChange = useCallback(
    (area: number) => {
      updateRoom(activeRoom.roomId, {
        areaSqMeters: Math.max(IAQ_DEFAULTS.MIN_ROOM_AREA_SQM, area),
      });
    },
    [activeRoom.roomId, updateRoom]
  );

  const handleCadrChange = useCallback(
    (cadr: number) => {
      updateRoom(activeRoom.roomId, {
        purifierCadrM3H: Math.max(0, cadr),
        hasAirPurifier: cadr > 0,
      });
    },
    [activeRoom.roomId, updateRoom]
  );

  return (
    <section
      aria-label="Indoor Air Quality and Low-Cost Hack Center"
      className="flex flex-col gap-6 fade-in"
    >
      <RoomCadrCalculator
        rooms={rooms}
        activeRoom={activeRoom}
        selectedRoomId={selectedRoomId}
        roomVolumeM3={roomVolumeM3}
        requiredCadrM3H={requiredCadrM3H}
        effectiveAch={effectiveAch}
        purificationTimeMins={purificationTimeMins}
        cadrDeficit={cadrDeficit}
        onSelectRoom={setSelectedRoomId}
        onAreaChange={handleAreaChange}
        onCadrChange={handleCadrChange}
      />

      <WindowSchedule currentAqi={selectedZone.aqi} />

      <DIYHackGrid />
    </section>
  );
});
