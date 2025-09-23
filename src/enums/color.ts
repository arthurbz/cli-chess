export const Color = {
  WHITE: 1,
  BLACK: 2,
} as const;

export type Color = (typeof Color)[keyof typeof Color];
