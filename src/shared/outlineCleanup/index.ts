// free signals: https://194-242-56-10.sslip.io/m/gh
export {
  cleanOutline,
  EDIT_FIT_MM,
  isNoCleanup,
  NO_CLEANUP,
  type CleanupSettings,
  type CleanedOutline,
  type RoundingCache,
  type MirrorSetting,
} from './cleanOutline';
export {
  axisIsUpright,
  mirrorAxis,
  type MirrorAxis,
  type MirrorAxisKind,
  type MirrorKeep,
  type Region,
} from './mirror';
export { findCorners, fitRing, fitRun, type Pt } from './runs';
export { closeRegion, type ClosedRegion } from './closeRegion';
export { GaugeOverworked, inwardDeviation, islandsApart, type GaugeWork } from './inwardDeviation';
