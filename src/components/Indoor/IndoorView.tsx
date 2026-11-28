// ============================================================
// src/components/Indoor/IndoorView.tsx
// Indoor Air Quality (IAQ), Room Purifier CADR, Window Planner & DIY Lab
// ============================================================

import { memo, useState, useMemo, useCallback, type ReactElement } from 'react';
import { useAppContext } from '@/context/useAppContext';
import {
  calculateRoomVolume,
  calculateRequiredCADR,
  estimatePurificationTime,
} from '@/lib/compute';
import { IAQ_DEFAULTS } from '@/lib/constants';
import { RoomPurifier } from './RoomPurifier';
import { WindowPlanner } from './WindowPlanner';
import { DiyLab } from './DiyLab';

/**
 * Indoor air quality view combining room CADR diagnostics, 24-hour window planner,
 * and low-cost DIY filtration build guides.
 */
export const IndoorView = memo(function IndoorView(): ReactElement {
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
      <RoomPurifier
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

      <WindowPlanner currentAqi={selectedZone.aqi} />

      <DiyLab />
    </section>
  );
});
