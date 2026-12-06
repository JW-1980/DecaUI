// echarts-gl levert geen typen; alleen de install-functies die `laden.ts` gebruikt.
declare module "echarts-gl/charts" {
  type Installeer = (registers: unknown) => void;
  export const Bar3DChart: Installeer;
  export const SurfaceChart: Installeer;
  export const Scatter3DChart: Installeer;
}
declare module "echarts-gl/components" {
  export const Grid3DComponent: (registers: unknown) => void;
}
