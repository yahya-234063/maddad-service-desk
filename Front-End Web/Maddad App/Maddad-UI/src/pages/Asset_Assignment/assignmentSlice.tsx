import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
import { api } from '../../API/axiosInstance';

import type {
  AssignmentHistoryDto,
  AssignAssetDto,
  TransferAssetDto,
  ReturnAssetDto,
} from './types/AssetAssignmentDto';

// ---------------------------------------------------------------
// Types
// ---------------------------------------------------------------
interface AssetAssignmentState {
  assetAssignment: AssignmentHistoryDto[];
  totalCount: number;
  isLoading: boolean;
  error: string | null;
}
const initialState: AssetAssignmentState = {
  assetAssignment: [],
  totalCount: 0,
  isLoading: false,
  error: null,
};

export const GetAssetAssignHistory = createAsyncThunk<
  AssignmentHistoryDto[],
  number,
  { rejectValue: string }
>('AssetAssignments/GetHistory', async (assetId, { rejectWithValue }) => {
  try {
    const response = await api.get<AssignmentHistoryDto[]>(`AssetAssignments/${assetId}`);
    return response.data;
  } catch (e: unknown) {
    if (axios.isAxiosError(e)) {
      return rejectWithValue(e.response?.data?.message ?? e.message);
    }
    return rejectWithValue('An unknown error occurred');
  }
});

export const CreateAssign = createAsyncThunk<AssignmentHistoryDto, AssignAssetDto, { rejectValue: string }>(
  'AssetAssignments/assign',
  async (Credential, { rejectWithValue }) => {
    try {
      const response = await api.post<AssignmentHistoryDto>('AssetAssignments/assign', Credential);
      return response.data;
    } catch (e: unknown) {
      if (axios.isAxiosError(e)) {
        return rejectWithValue(e.response?.data?.message ?? e.message);
      }
      return rejectWithValue('An unknown error occurred');
    }
  },
);
export const TransferAssign = createAsyncThunk<
  AssignmentHistoryDto,
  TransferAssetDto,
  { rejectValue: string }
>('AssetAssignments/transfer', async (Credential, { rejectWithValue }) => {
  try {
    const response = await api.post<AssignmentHistoryDto>('AssetAssignments/transfer', Credential);
    return response.data;
  } catch (e: unknown) {
    if (axios.isAxiosError(e)) {
      return rejectWithValue(e.response?.data?.message ?? e.message);
    }
    return rejectWithValue('An unknown error occurred');
  }
});

export const ReturnAssign = createAsyncThunk<AssignmentHistoryDto, ReturnAssetDto, { rejectValue: string }>(
  'AssetAssignments/return',
  async (credential, { rejectWithValue }) => {
    try {
      const responose = await api.put<AssignmentHistoryDto>('AssetAssignments/return', credential);
      return responose.data;
    } catch (e: unknown) {
      if (axios.isAxiosError(e)) {
        return rejectWithValue(e.response?.data?.message ?? e.message);
      }
      return rejectWithValue('An unknown error occurred');
    }
  },
);

const AssetAssignmentSlice = createSlice({
  name: 'AssetAssignments',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // ----- GetAssetAssignments -----//
      .addCase(GetAssetAssignHistory.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        state.assetAssignment = [];
      })
      .addCase(GetAssetAssignHistory.fulfilled, (state, action) => {
        state.isLoading = false;
        state.assetAssignment = action.payload;
      })
      .addCase(GetAssetAssignHistory.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? action.error.message ?? 'Error';
      })

      // ----- AssignAssetAssignment -----//

      .addCase(CreateAssign.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(CreateAssign.fulfilled, (state, action) => {
        state.isLoading = false;
        state.assetAssignment.unshift(action.payload);
      })
      .addCase(CreateAssign.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? action.error.message ?? 'Error';
      })

      // ----- TransferAssetAssignment -----//

      .addCase(TransferAssign.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(TransferAssign.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(TransferAssign.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? action.error.message ?? 'Error';
      })

      // ----- ReturnAssetAssignment -----//

      .addCase(ReturnAssign.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(ReturnAssign.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(ReturnAssign.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? action.error.message ?? 'Error';
      });
  },
});

export default AssetAssignmentSlice.reducer;
