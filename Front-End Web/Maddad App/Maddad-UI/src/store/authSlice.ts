import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';
// import { api } from '../../API/axiosInstance';
import { api } from '../API/axiosInstance';
import { jwtDecode } from 'jwt-decode';
import { toRole } from '../constants/role';
interface LoginCredentials {
  userName: string;
  password: string;
}

interface LoginResponse {
  accessToken: string;
  refreshToken: string;
}

interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  isLoading: boolean;
  error: string | null;
  Role: number | null;
  userName: string | null;
  name: string | null;
  isAuthenticated: boolean;
}

// before any login
const initialState: AuthState = {
  accessToken: null,
  refreshToken: null,
  isLoading: false,
  error: null,
  Role: null,
  userName: null,
  name: null,

  isAuthenticated: false,
};
interface DecodedToken {
  role: string | number;
  [key: string]: unknown;
  // [key: string]: unknown; // دعم لاحتمال أن يكون الرقم مخزناً كنص أو رقم داخل التوكن
  // [key: string]: unknown;
}
export const loginUser = createAsyncThunk<LoginResponse, LoginCredentials, { rejectValue: string }>(
  'Auth/login',
  async (credentials, { rejectWithValue }) => {
    // the Credentils from dispatch(loginUser({ username, password })) the result of this
    // dispatch will be credenital
    // input + config
    try {
      const res = await api.post<LoginResponse>('Auth/login', credentials);
      return res.data; //Ouput
    } catch (e) {
      if (axios.isAxiosError(e)) {
        // محاولة سحب رسالة الخطأ الحقيقية المرسلة من الباك إند إن وجدت
        const serverMessage = e.response?.data?.message || e.response?.data;
        const finalMsg = typeof serverMessage === 'string' ? serverMessage : e.message;
        console.log(finalMsg);
      }
      const msg = axios.isAxiosError(e) ? e.message : 'unkown error';
      return rejectWithValue(msg);
      // return rejectWithValue('حدث خطأ غير متوقع');
    }
  },
);
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.accessToken = null;
      state.refreshToken = null;
      state.Role = null;
      state.isAuthenticated = false;
    },
    setAccessToken: (state, action: PayloadAction<string>) => {
      state.accessToken = action.payload;
      state.isAuthenticated = true;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.accessToken = action.payload.accessToken;
        state.refreshToken = action.payload.refreshToken;
        state.isAuthenticated = true;

        try {
          const decode = jwtDecode<DecodedToken>(action.payload.accessToken);
          console.log('Decoded Token Payload:', decode); // <--- افتح الفتحص في المتصفح لرؤية المفاتيح الحقيقية

          const rawRole = decode['RoleId'];

          state.Role = rawRole !== undefined && rawRole !== null ? toRole(rawRole) : null;

          const rawUsername =
            decode['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress'];
          state.userName = typeof rawUsername === 'string' ? rawUsername : null;
          // const decode2 = jwtDecode<DecodedToken>(action.payload.accessToken);
          // state.Role = decode.role ? Number(decode.role) : null;

          const rawFullName = decode['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'];
          state.name = typeof rawFullName === 'string' ? rawFullName : null;
        } catch (e) {
          if (axios.isAxiosError(e)) {
            // محاولة سحب رسالة الخطأ الحقيقية المرسلة من الباك إند إن وجدت
            const serverMessage = e.response?.data?.message || e.response?.data;
            const finalMsg = typeof serverMessage === 'string' ? serverMessage : e.message;
            console.log(finalMsg);
          }
          // return rejectWithValue('حدث خطأ غير متوقع');
        }
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? action.error.message ?? 'Error';
        state.Role = null;
        state.isAuthenticated = false;
      });
  },
});

export const { logout, setAccessToken } = authSlice.actions;

export default authSlice.reducer;
