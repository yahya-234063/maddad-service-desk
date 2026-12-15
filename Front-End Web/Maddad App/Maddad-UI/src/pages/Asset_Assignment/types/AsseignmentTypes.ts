export const AssetReturnStatus = {
  Available: 1,
  InMaintenance: 3,
} as const;

export type AssetReturnStatusType = (typeof AssetReturnStatus)[keyof typeof AssetReturnStatus];
