export type PartCategory =
  | 'power'
  | 'wood'
  | 'plastic'
  | 'wheels'
  | 'fasteners'
  | 'tools';

export interface PartSpec {
  id: string;
  name: string;
  nameEn: string;
  category: PartCategory;
  color: string;
  accentColor?: string;
  description: string;
  /** Whether this piece is a buildable part vs tool/booklet */
  isTool?: boolean;
}

export interface BrioSetDef {
  id: string;
  code: string;
  name: string;
  nameEn: string;
  pieceCount: number;
  tagline: string;
  year?: string;
  /** Default quantity owned by the user */
  defaultOwned: number;
  accentColor: string;
  parts: Record<string, number>;
}

export type MotionType =
  | 'spin'
  | 'oscillate'
  | 'translateOsc'
  | 'wheelRoll'
  | 'counterSpin';

export interface MotionGroupDef {
  id: string;
  parentId?: string;
  pivot: [number, number, number];
  type: MotionType;
  axis: 'x' | 'y' | 'z';
  /** Radians/sec for spin, or cycles multiplier for oscillate */
  speed: number;
  /** Radians for oscillate, units for translateOsc */
  amplitude?: number;
  /** Phase offset in radians */
  phaseOffset?: number;
  /** Optional secondary offset for crank-like motion */
  eccentricRadius?: number;
  eccentricAxes?: ['x' | 'y' | 'z', 'x' | 'y' | 'z'];
}

export interface PlacedPart {
  id: string;
  partType: string;
  step: number;
  pos: [number, number, number];
  rot?: [number, number, number];
  scale?: [number, number, number];
  /** Vector for exploded view & step fly-in animation */
  explode?: [number, number, number];
  /** Kinematic group id; if omitted, mounted to static frame */
  groupId?: string;
}

export interface AssemblyStepDef {
  step: number;
  title: string;
  instruction: string;
  tip?: string;
  /** Optional camera focus override [x, y, z] */
  focusTarget?: [number, number, number];
}

export type VisualEffectType =
  | 'road_scroll'
  | 'airflow'
  | 'radar_waves'
  | 'drum_beats'
  | 'mixer_tumble';

export interface ModelEffectDef {
  type: VisualEffectType;
  origin: [number, number, number];
  axis?: 'x' | 'y' | 'z';
  color?: string;
}

export type ModelCategory = 'creative' | 'official' | 'expansion' | 'custom';

export interface BrioModelDef {
  id: string;
  name: string;
  nameEn: string;
  subtitle: string;
  category: ModelCategory;
  difficulty: 1 | 2 | 3;
  motionTag: string;
  description: string;
  playIdea: string;
  /** Recommended sets hint when expansion parts are needed */
  recommendedSets?: string[];
  /** Explicit parts bill of materials (if omitted, computed from placed parts + fasteners) */
  extraFasteners?: Record<string, number>;
  cameraPos: [number, number, number];
  cameraTarget: [number, number, number];
  motionGroups: MotionGroupDef[];
  parts: PlacedPart[];
  steps: AssemblyStepDef[];
  effects?: ModelEffectDef[];
}

export interface ExpansionPackJSON {
  version: number;
  name: string;
  sets?: BrioSetDef[];
  models?: BrioModelDef[];
}

export type MotorDirection = -1 | 0 | 1;
