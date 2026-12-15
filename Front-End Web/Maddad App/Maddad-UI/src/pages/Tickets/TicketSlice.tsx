import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
import { api } from '../../API/axiosInstance';
import type { TicketDto, TicketPageDto, GetTicketsParams } from './Types/TicketDtos';
// import { ticketStatuses } from './constants/constants';

interface TicketState {
  ticket: TicketDto[];
  totalCount: number;
  isLoading: boolean;
  error: string | null;
}
const initialState: TicketState = {
  ticket: [],
  totalCount: 0,
  isLoading: false,
  error: null,
};

export const GetTicket = createAsyncThunk<TicketPageDto, GetTicketsParams, { rejectValue: string }>(
  'Tickets',
  async (params, { rejectWithValue }) => {
    try {
      const response = await api.get<TicketPageDto>('Tickets', { params });
      return response.data;
    } catch (e: unknown) {
      if (axios.isAxiosError(e)) {
        return rejectWithValue(e.response?.data?.message ?? e.message);
      }
      return rejectWithValue('An unknown error occurred');
    }
  },
);
export const AssignTicket = createAsyncThunk<
  void, // مفيش داتا راجعة (لأننا هنعمل Refetch)
  { ticketId: number; technicianId: number }, // الداتا اللي بنبعتها
  { rejectValue: string }
>('Tickets/assign', async ({ ticketId, technicianId }, { rejectWithValue }) => {
  try {
    // 1. الـ ticketId في الـ URL
    // 2. الـ technicianId في الـ Body
    await api.post(`Tickets/${ticketId}/assign`, { technicianId });
  } catch (e: unknown) {
    if (axios.isAxiosError(e)) {
      return rejectWithValue(e.response?.data?.message ?? e.message);
    }
    return rejectWithValue('An unknown error occurred');
  }
});
const TicketSlice = createSlice({
  name: 'Ticket',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder // ----- GetTickets -----//
      .addCase(GetTicket.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(GetTicket.fulfilled, (state, action) => {
        state.isLoading = false;
        state.totalCount = action.payload.totalCount;
        state.ticket = action.payload.items;
      })
      .addCase(GetTicket.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? action.error.message ?? 'Error';
      });

    builder // ----- Assign Ticket -----//
      .addCase(AssignTicket.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(AssignTicket.fulfilled, (state) => {
        state.isLoading = false;
        // state.totalCount = action.payload.totalCount;
        // state.ticket = action.payload.items;
        // state.ticket.unshift(action.payload);
      })
      .addCase(AssignTicket.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? action.error.message ?? 'Error';
      });
  },
});

export default TicketSlice.reducer;
