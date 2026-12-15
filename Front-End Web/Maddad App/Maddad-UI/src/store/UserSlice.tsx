import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
// import { api } from '../../API/axiosInstance';
import { api } from '../API/axiosInstance';

// ---------------------------------------------------------------
// Types
// ---------------------------------------------------------------

// Data we send to the backend to create a user
export interface UserReques {
  userName: string;
  passwordHash: string; // The backend receives it as PasswordHash
  fullName: string;
  roleId: number;
}

export interface userDto {
  userID: number;
  userName: string;
  fullName: string;
  roleName: string; // The backend returns the role name, not the role id
  isActive: boolean;
  createdAt: string;
  roleId: number;
}
// A single user as returned by the backend
export interface UserResponse {
  userID: number;
  userName: string;
  fullName: string;
  roleName: string; // The backend returns the role name, not the role id
  isActive: boolean;
  createdAt: string;
}

// The paged response of GET User/All
interface UsersPageResponse {
  items: UserResponse[];
  totalCount: number;
}

// Query params we send to GET User/All
interface GetUsersParams {
  page: number; // starts from 1
  pageSize: number;
  search?: string;
  isActive?: boolean;
  roleId?: number;
}

// ---------------------------------------------------------------
// State
// ---------------------------------------------------------------
interface UserState {
  // Create user
  isCreated: boolean | null;
  UserName: string | null;
  PasswordHash: string | null;
  FullName: string | null;
  RoleId: number | null;

  // Users list
  users: UserResponse[];
  totalCount: number;

  // Shared
  isLoading: boolean | null;
  error: string | null;
}

const initialState: UserState = {
  // Create user
  isCreated: false,
  UserName: null,
  PasswordHash: null,
  FullName: null,
  RoleId: null,

  // Users list
  users: [],
  totalCount: 0,

  // Shared
  isLoading: false,
  error: null,
};

interface UpdateUserRequest {
  userName: string;
  fullName: string;
}
// The thunk takes one object: the id + the new data
interface UpdateUserArgs {
  id: number;
  data: UpdateUserRequest;
}
// ---------------------------------------------------------------
// Thunks (API calls)
// ---------------------------------------------------------------

// POST User -> create a new user
export const CreateUser = createAsyncThunk<UserResponse, UserReques, { rejectValue: string }>(
  'User/Create',
  async (Credential, { rejectWithValue }) => {
    try {
      const response = await api.post<UserResponse>('User', Credential);
      return response.data;
    } catch (e: unknown) {
      console.log('Actual error:', e);

      if (axios.isAxiosError(e)) {
        const serverMessage = e.response?.data?.message || e.response?.data;
        const finalMsg = typeof serverMessage === 'string' ? serverMessage : e.message;
        return rejectWithValue(finalMsg);
      }

      return rejectWithValue('An unknown error occurred');
    }
  },
);

// GET User/All -> get one page of users (with optional filters)
export const GetUser = createAsyncThunk<UsersPageResponse, GetUsersParams, { rejectValue: string }>(
  'User/getAll',
  async (params, { rejectWithValue }) => {
    try {
      const response = await api.get<UsersPageResponse>('User/All', { params });
      return response.data;
    } catch (e: unknown) {
      if (axios.isAxiosError(e)) {
        return rejectWithValue(e.response?.data?.message ?? e.message);
      }

      return rejectWithValue('An unknown error occurred');
    }
  },
);

export const DeleteUser = createAsyncThunk<void, number, { rejectValue: string }>(
  'User/DeleteUser',
  async (userId, { rejectWithValue }) => {
    try {
      await api.delete(`User/${userId}`);
    } catch (e: unknown) {
      if (axios.isAxiosError(e)) {
        return rejectWithValue(e.response?.data?.message ?? e.message);
      }

      return rejectWithValue('An unknown error occurred');
    }
  },
);

export const ActivationUser = createAsyncThunk<void, number, { rejectValue: string }>(
  'User/Activation',
  async (userId, { rejectWithValue }) => {
    try {
      await api.post(`User/${userId}/activate`);
    } catch (e: unknown) {
      if (axios.isAxiosError(e)) {
        return rejectWithValue(e.response?.data.message ?? e.message);
      }
      return rejectWithValue('An unknown error occurred');
    }
  },
);

export const UpdateUser = createAsyncThunk<UserResponse, UpdateUserArgs, { rejectValue: string }>(
  'User/Update',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await api.put<UserResponse>(`User/${id}`, data);
      return response.data;
    } catch (e: unknown) {
      if (axios.isAxiosError(e)) {
        return rejectWithValue(e.response?.data?.message ?? e.message);
      }
      return rejectWithValue('An unknown error occurred');
    }
  },
);
// ---------------------------------------------------------------
// Slice
// ---------------------------------------------------------------
const UserSlice = createSlice({
  name: 'User',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      // ----- CreateUser -----
      .addCase(CreateUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(CreateUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isCreated = true;
        state.users.unshift(action.payload);

        state.totalCount += 1;
      })
      .addCase(CreateUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? action.error.message ?? 'Error';
        state.RoleId = null;
        state.isCreated = false;
      })

      // ----- GetUser -----
      .addCase(GetUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(GetUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.users = action.payload.items;
        state.totalCount = action.payload.totalCount;
      })
      .addCase(GetUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? action.error.message ?? 'Error';
      })

      // ----- Delete User -----
      .addCase(DeleteUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(DeleteUser.fulfilled, (state, action) => {
        state.isLoading = false;
        // 🚀 Local state update: Find the user by the passed ID (action.meta.arg)
        // and update their status directly without refetching from the server.
        const user = state.users.find((u) => u.userID === action.meta.arg);
        if (user) user.isActive = false;
      })
      .addCase(DeleteUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? action.error.message ?? 'Error';
      })

      // ----- Activation User -----
      .addCase(ActivationUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(ActivationUser.fulfilled, (state, action) => {
        state.isLoading = false;
        // 🚀 Local state update: Find the user by the passed ID (action.meta.arg)
        // and update their status directly without refetching from the server.
        const user = state.users.find((u) => u.userID === action.meta.arg);
        if (user) user.isActive = true;
      })
      .addCase(ActivationUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? action.error.message ?? 'Error';
      })

      // ----- Update User -----
      .addCase(UpdateUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(UpdateUser.fulfilled, (state, action) => {
        state.isLoading = false;
        const u = state.users.find((x) => x.userID === action.payload.userID);
        if (u) {
          u.userName = action.payload.userName;
          u.fullName = action.payload.fullName;
        }
      })
      .addCase(UpdateUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? action.error.message ?? 'Error';
      });
  },
});

export const { clearError } = UserSlice.actions;
export default UserSlice.reducer;
