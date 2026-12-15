import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import UserReduecer from './UserSlice';
import AssetReducer from '../pages/Assets/AssetSlice';
import AssetAssignmentReducer from '../pages/Asset_Assignment/assignmentSlice';
import TicketReducer from '../pages/Tickets/TicketSlice';
export const store = configureStore({
  reducer: {
    auth: authReducer,
    user: UserReduecer,
    asset: AssetReducer,
    assetAssignment: AssetAssignmentReducer,
    ticket: TicketReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
