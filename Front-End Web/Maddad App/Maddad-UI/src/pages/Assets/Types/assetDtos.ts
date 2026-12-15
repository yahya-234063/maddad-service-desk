// The backend DTOs: a copy of the JSON we receive / send.
// Defined ONCE here. The slice, the table and the form import from this file.
// (The names are the same as the backend classes, so they are easy to find.)

// ---------------------------------------------------------------
// AssetDto: what the API returns for the table (READ)
// ---------------------------------------------------------------

import type { AssetStatus } from './Types';
import type { Status } from './Types';
export interface AssetDto {
  assetId: number;
  assetTag: string | null;
  serialNumber: string;
  status: AssetStatus;
  assetStatusId: Status;
  purchaseDate: string; // DateTime arrives as an ISO text
  warrantyExpirationDate: string | null;
  assetTypeName: string;
  assetTypeId: number;
  locationID: number | null;
  locationName: string;
  model: string;
  assignTo: string;
  imageUri: string | null;
}

// ---------------------------------------------------------------
// CreateAssetDto: what we send to create an asset (CREATE)
// ---------------------------------------------------------------
export interface CreateAssetDto {
  assetTag: string | null;
  serialNo: string;
  assetTypeId: number;
  assetStatusId: Status;
  purchaseDate: string;
  warrantyExpiration: string | null;
  LocationID: number | null;
  model: string;
}

// ---------------------------------------------------------------
// UpdateAssetDto: what we send to update an asset
// Same fields as CreateAssetDto for now.
// If the backend DTOs become different, turn this into its own interface.
// ---------------------------------------------------------------
export type UpdateAssetDto = CreateAssetDto; //UPDATE

// the paged response of GET Asset/all
export interface AssetsPageDto {
  items: AssetDto[];
  totalCount: number;
}

// Query Params we send to Get Asset/all
export interface GetAssetsParams {
  Page: number;
  PageSize: number;
  AssetTypeId?: number;
  AssetStatusId?: Status;
  Search?: string;
  LocationID?: number;
  Model?: string;
  IsAssigned?: boolean;
}

// ---------------------------------------------------------------
// State
// ---------------------------------------------------------------
