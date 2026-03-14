import { getDeviceProfile } from "@/lib/deviceUtils";

export type QualityTier = "high" | "medium" | "low";

export function getInitialQuality(): QualityTier {
  if (typeof window === "undefined") return "high";
  const { isMobile, isTablet } = getDeviceProfile();
  if (isMobile) return "low";
  if (isTablet) return "medium";
  return "high";
}

export function getQualityConfig(tier: QualityTier) {
  switch (tier) {
    case "low":
      return {
        dpr: 1,
        antialias: false,
        cameraPosition: [0, 0.2, 5] as [number, number, number],
        autoRotate: true
      };
    case "medium":
      return {
        dpr: 1.5,
        antialias: true,
        cameraPosition: [0, 0.3, 4.5] as [number, number, number],
        autoRotate: true
      };
    case "high":
    default:
      return {
        dpr: [1.5, 2],
        antialias: true,
        cameraPosition: [0, 0.4, 4] as [number, number, number],
        autoRotate: false
      };
  }
}
