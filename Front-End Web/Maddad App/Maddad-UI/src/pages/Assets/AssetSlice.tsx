import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
import { api } from '../../API/axiosInstance';
import type {
  AssetDto,
  CreateAssetDto,
  UpdateAssetDto,
  AssetsPageDto,
  GetAssetsParams,
} from './Types/assetDtos';

// ---------------------------------------------------------------
// Types
// ---------------------------------------------------------------
interface UpdateUserArgs {
  id: number;
  data: UpdateAssetDto;
}
interface AssetState {
  asset: AssetDto[];
  totalCount: number;
  isLoading: boolean;
  error: string | null;
}
const initialState: AssetState = {
  asset: [],
  totalCount: 0,
  isLoading: false,
  error: null,
};
export const GetAsset = createAsyncThunk<AssetsPageDto, GetAssetsParams, { rejectValue: string }>(
  'Asset/GetAll',
  async (params, { rejectWithValue }) => {
    try {
      const responose = await api.get<AssetsPageDto>('Assest/All', { params });
      return responose.data;
    } catch (e: unknown) {
      if (axios.isAxiosError(e)) {
        return rejectWithValue(e.response?.data?.message ?? e.message);
      }
      return rejectWithValue('An unknown error occurred');
    }
  },
);
export const CreateAsset = createAsyncThunk<AssetDto, CreateAssetDto, { rejectValue: string }>(
  'Asset/Create',
  async (Credential, { rejectWithValue }) => {
    try {
      const response = await api.post<AssetDto>('Assest/Create', Credential);
      return response.data;
    } catch (e: unknown) {
      if (axios.isAxiosError(e)) {
        return rejectWithValue(e.response?.data?.message ?? e.message);
      }
      return rejectWithValue('An unknown error occurred');
    }
  },
);
export const UpdateAsset = createAsyncThunk<AssetDto, UpdateUserArgs, { rejectValue: string }>(
  'Asset/Update',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = api.put<AssetDto>(`Assest/${id}`, data);
      return (await response).data;
    } catch (e: unknown) {
      if (axios.isAxiosError(e)) {
        return rejectWithValue(e.response?.data?.message ?? e.message);
      }
      return rejectWithValue('An unknown error occurred');
    }
  },
);

const AssetSlice = createSlice({
  name: 'Asset',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder // ----- GetAsset -----//
      .addCase(GetAsset.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(GetAsset.fulfilled, (state, action) => {
        state.isLoading = false;
        state.totalCount = action.payload.totalCount;
        state.asset = action.payload.items;
      })
      .addCase(GetAsset.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? action.error.message ?? 'Error';
      });

    builder // ----- createAsset -----//
      .addCase(CreateAsset.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(CreateAsset.fulfilled, (state, action) => {
        state.isLoading = false;
        state.asset.unshift(action.payload);
        state.totalCount += 1;
      })
      .addCase(CreateAsset.rejected, (state) => {
        state.isLoading = false;
        // state.error = action.payload ?? action.error.message ?? 'Error';
      });
    builder // ----- Update asset -----//
      .addCase(UpdateAsset.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(UpdateAsset.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.asset.findIndex((x) => x.assetId === action.payload.assetId);
        if (index !== -1) {
          state.asset[index] = action.payload;
        }
      })
      .addCase(UpdateAsset.rejected, (state) => {
        state.isLoading = false;
        // state.error = action.payload ?? action.error.message ?? 'Error';
      });
  },
});

export const { clearError } = AssetSlice.actions;
export default AssetSlice.reducer;
