// ============================================================
// src/types/routine.ts
// Persona profiles, hourly schedules, and GenAI routine plans
// ============================================================

export type SensitivityLevel = 'high' | 'moderate' | 'low';

export type SlotRecommendation =
  'safe-outdoor' | 'moderate-caution' | 'indoor-only' | 'mask-required';

export type RiskLevel = 'low' | 'moderate' | 'high';

export interface PersonaProfile {
  id: string;
  name: string;
  subCategory:
    | 'infant'
    | 'elderly'
    | 'asthmatic'
    | 'school-run'
    | 'cyclist'
    | 'transit-rider'
    | 'neighborhood-lead';
  sensitivityLevel: SensitivityLevel;
  preferredStartHour: number;
  preferredEndHour: number;
  description: string;
}

export interface RoutineHour {
  hour: number;
  timeLabel: string;
  activity: string;
  recommendation: SlotRecommendation;
  predictedAQI: number;
  smogDispersionFactor: number;
  inversionLikelihood: RiskLevel;
  healthImpactNotes: string;
  environmentalOffsetNotes: string;
}

export interface DailyRoutinePlan {
  generatedAt: number;
  persona: string;
  optimalOutdoorWindow: {
    startHour: number;
    endHour: number;
    rationale: string;
  };
  hourlySchedule: RoutineHour[];
  totalExposureScore: number;
  carbonOffsetKg: number;
  generalAdvice: string[];
}
