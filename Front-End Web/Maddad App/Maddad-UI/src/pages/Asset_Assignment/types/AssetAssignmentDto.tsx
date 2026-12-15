import type { AssetReturnStatusType } from './AsseignmentTypes';

export interface AssignAssetDto {
  assetId: number;
  userId: number;
}

export interface ReturnAssetDto {
  assetId: number;
  newAssetStatusId: AssetReturnStatusType;
}

export interface TransferAssetDto {
  assetId: number;
  newUserId: number;
}

export interface AssignmentHistoryDto {
  userName: string;
  assignedAt: string;
  returnedAt: string | null;
}
export interface AssignmenAssetsPageDto {
  items: AssignmentHistoryDto[];
  totalCount: number;
}
