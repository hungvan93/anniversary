export type FlowerBurstIntensity = "gentle" | "celebrate" | "grand";

export interface FlowerBurstDetail {
  intensity: FlowerBurstIntensity;
  /** Tọa độ tương đối 0..1 trên khung sân khấu */
  xRatio?: number;
  yRatio?: number;
}

export const FLOWER_CANNON_EVENT = "vuon-hoa:flower-cannon";

/**
 * Kích hoạt pháo hoa toàn bằng hoa thật (Hồng Sophia, Cúc Tana, hoa 5 cánh, cánh hoa)
 * bắn tung tóe khắp khung sân khấu 390x844px.
 */
export function triggerFlowerCannon(
  intensity: FlowerBurstIntensity = "celebrate",
  origin?: { xRatio?: number; yRatio?: number }
) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<FlowerBurstDetail>(FLOWER_CANNON_EVENT, {
      detail: {
        intensity,
        xRatio: origin?.xRatio,
        yRatio: origin?.yRatio,
      },
    })
  );
}
